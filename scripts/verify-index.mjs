#!/usr/bin/env node
/**
 * Fail-closed validator for BIMCC's DSH 0.3.0-rc.2 Git Plugin Marketplace:
 * - Validates BOTH `index.json` (GitHub) and `index.cn.json` (BIMCC GitLab)
 *   against every DSH `plugin-market-index` Format-1 rule.
 * - Validates every `plugins/*` package manifest, `cordis.patch.yml`, prebuilt
 *   `index.js` & `client.js`, zero `react/jsx-runtime` requires, zero lifecycle
 *   install hooks, zero `workspace:` references, and zero embedded secrets.
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const DEFAULT_ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)))

export const MAX_INLINE_ICON_BYTES = 32 * 1024
export const MAX_PUBLISH_TIMESTAMP = 1e11

const LANGUAGE_ID_RE = /^[a-z]{2,8}(?:-[a-z0-9]{1,8})*$/u
const PACKAGE_NAME_RE = /^(?:@[a-z0-9][a-z0-9._~-]*\/)?[a-z0-9][a-z0-9._~-]*$/u
const PACKAGE_NAME_MAX_LENGTH = 214
const NUMERIC_SEMVER = '(?:0|[1-9]\\d*)'
const PRERELEASE_PART = `(?:${NUMERIC_SEMVER}|\\d*[a-zA-Z-][0-9a-zA-Z-]*)`
const SEMVER_RE = new RegExp(
  `^(${NUMERIC_SEMVER})\\.(${NUMERIC_SEMVER})\\.(${NUMERIC_SEMVER})(?:-(${PRERELEASE_PART}(?:\\.${PRERELEASE_PART})*))?(?:\\+([0-9a-zA-Z-]+(?:\\.[0-9a-zA-Z-]+)*))?$`,
  'u',
)
const SEMVER_RANGE_TOKEN_RE = /^(?:>=|<=|>|<|=|\^|~)?\d+(?:\.\d+|\.x|\.\*){0,2}(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/u
const COMMIT_SHA_RE = /^[0-9a-f]{40}$/u
const PATH_SEGMENT_RE = /^[A-Za-z0-9._@+-]+$/u
const DATA_ICON_RE = /^data:(?:image\/svg\+xml|image\/png|image\/jpeg|image\/webp);base64,([A-Za-z0-9+/]*={0,2})$/u
const BASE64_RE = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/u

const FORBIDDEN_PROTO_KEYS = new Set(['__proto__', 'constructor', 'prototype'])
const FORBIDDEN_LIFECYCLE_SCRIPTS = ['preinstall', 'install', 'postinstall', 'prepare']
const FORBIDDEN_JSX_RUNTIME_RE = /require\(\s*['"]react\/jsx-(?:dev-)?runtime['"]\s*\)/u

const SECRET_PATTERNS = [
  { label: 'API key (sk-*)', regex: /\bsk-(?:proj-|live-|test-|ant-)?[A-Za-z0-9_-]{8,}\b/ },
  { label: 'GitHub token (gh*_*)', regex: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{8,}\b/ },
  { label: 'GitHub fine-grained PAT', regex: /\bgithub_pat_[A-Za-z0-9_]{10,}\b/ },
  { label: 'GitLab token (gl*-*)', regex: /\b(?:glpat|gldt|glrt|gloas)-[A-Za-z0-9_-]{8,}\b/ },
  { label: 'Slack token', regex: /\bxox[baprs]-[A-Za-z0-9-]{8,}\b/ },
  { label: 'AWS access key ID', regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { label: 'PEM private key block', regex: /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----/ },
  { label: 'JWT token', regex: /\beyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/ },
  { label: 'Bearer authorization token', regex: /\bBearer\s+[A-Za-z0-9._~+/=-]{12,}/i },
  {
    label: 'URL credential query param',
    regex: /[?&](?:token|private_token|access_token|api_key|apikey|password|passwd|secret)=[^&\s]+/i,
  },
]

function isPlainObject(value) {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  const proto = Object.getPrototypeOf(value)
  return proto === Object.prototype || proto === null
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0
}

export function scanForSecrets(text, contextPath, errors) {
  if (typeof text !== 'string' || text.length === 0) return
  for (const { label, regex } of SECRET_PATTERNS) {
    if (regex.test(text)) {
      errors.push(`${contextPath}: embedded secret detected (${label})`)
    }
  }
}

function scanJsonTree(value, path, errors, checkWorkspace = false) {
  if (typeof value === 'string') {
    scanForSecrets(value, path, errors)
    if (checkWorkspace && /\bworkspace:/u.test(value)) {
      errors.push(`${path}: forbidden workspace: reference "${value}"`)
    }
    return
  }
  if (Array.isArray(value)) {
    value.forEach((item, idx) => scanJsonTree(item, `${path}[${idx}]`, errors, checkWorkspace))
    return
  }
  if (isPlainObject(value)) {
    for (const key of Object.keys(value)) {
      if (FORBIDDEN_PROTO_KEYS.has(key)) {
        errors.push(`${path}.${key}: forbidden prototype-pollution key`)
        continue
      }
      scanForSecrets(key, `${path}.${key}`, errors)
      scanJsonTree(value[key], `${path}.${key}`, errors, checkWorkspace)
    }
  }
}

/** Parse and compare exact SemVer 2.0.0 strings; returns >0 if a > b, <0 if a < b, 0 if equal. */
export function compareSemver(a, b) {
  const ma = SEMVER_RE.exec(a)
  const mb = SEMVER_RE.exec(b)
  if (!ma || !mb) return 0
  for (let i = 1; i <= 3; i += 1) {
    const diff = Number(ma[i]) - Number(mb[i])
    if (diff !== 0) return diff
  }
  const preA = ma[4]
  const preB = mb[4]
  if (!preA && !preB) return 0
  if (!preA) return 1
  if (!preB) return -1
  const partsA = preA.split('.')
  const partsB = preB.split('.')
  const len = Math.max(partsA.length, partsB.length)
  for (let i = 0; i < len; i += 1) {
    const pa = partsA[i]
    const pb = partsB[i]
    if (pa === undefined) return -1
    if (pb === undefined) return 1
    const numA = /^\d+$/.test(pa)
    const numB = /^\d+$/.test(pb)
    if (numA && numB) {
      const diff = Number(pa) - Number(pb)
      if (diff !== 0) return diff
    } else if (numA !== numB) {
      return numA ? -1 : 1
    } else if (pa !== pb) {
      return pa < pb ? -1 : 1
    }
  }
  return 0
}

export function compareSemverDesc(a, b) {
  return compareSemver(b, a)
}

function isValidSemverRange(range) {
  if (!isNonEmptyString(range)) return false
  if (range.startsWith('workspace:')) return false
  const trimmed = range.trim()
  if (trimmed === '*') return true
  const orBranches = trimmed.split('||').map(s => s.trim())
  if (orBranches.some(b => b.length === 0)) return false
  for (const branch of orBranches) {
    const comparators = branch.split(/\s+/).filter(Boolean)
    if (comparators.length === 0) return false
    for (const token of comparators) {
      if (token === '-') continue
      if (!SEMVER_RANGE_TOKEN_RE.test(token)) return false
    }
  }
  return true
}

function validateLocalizedText(value, path, errors) {
  if (!isPlainObject(value)) {
    errors.push(`${path}: must be a LocalizedText object`)
    return
  }
  for (const [lang, text] of Object.entries(value)) {
    if (!LANGUAGE_ID_RE.test(lang)) {
      errors.push(`${path}.${lang}: invalid lowercase language id`)
    }
    if (!isNonEmptyString(text)) {
      errors.push(`${path}.${lang}: must be a non-empty string`)
    }
  }
  if (!Object.hasOwn(value, 'en')) {
    errors.push(`${path}: must contain required "en" translation`)
  }
}

function validateRelativePosixPath(value, path, errors) {
  if (!isNonEmptyString(value)) {
    errors.push(`${path}: must be a non-empty relative POSIX path`)
    return
  }
  const segments = value.split('/')
  if (segments.some(seg => seg === '' || seg === '.' || seg === '..' || !PATH_SEGMENT_RE.test(seg))) {
    errors.push(`${path}: invalid relative POSIX path "${value}"`)
  }
}

function validateStrictHttpsGitUrl(value, path, errors, expectedHost = null) {
  if (!isNonEmptyString(value)) {
    errors.push(`${path}: must be a non-empty https:// URL`)
    return
  }
  let parsed
  try {
    parsed = new URL(value)
  } catch {
    errors.push(`${path}: invalid URL "${value}"`)
    return
  }
  if (parsed.protocol !== 'https:') {
    errors.push(`${path}: must use https: protocol`)
  }
  if (parsed.username !== '' || parsed.password !== '') {
    errors.push(`${path}: must not contain credentials`)
  }
  if (parsed.href.includes('?') || parsed.href.includes('#')) {
    errors.push(`${path}: must not contain query or fragment`)
  }
  if (parsed.href !== value) {
    errors.push(`${path}: must be canonical URL ("${parsed.href}")`)
  }
  if (!/^(?:\/[^/]+){2,}$/u.test(parsed.pathname)) {
    errors.push(`${path}: must name a repository with at least two path segments`)
  }
  if (/\.(?:tgz|tar\.gz)$/iu.test(parsed.pathname)) {
    errors.push(`${path}: must not name a tarball`)
  }
  if (expectedHost && parsed.hostname.toLowerCase() !== expectedHost.toLowerCase()) {
    errors.push(`${path}: expected host "${expectedHost}", received "${parsed.hostname}"`)
  }
}

function validateInlineIcon(value, path, errors) {
  if (!isNonEmptyString(value)) {
    errors.push(`${path}: must be a non-empty data: URL`)
    return
  }
  const match = DATA_ICON_RE.exec(value)
  const payload = match?.[1]
  if (!payload || !BASE64_RE.test(payload)) {
    errors.push(`${path}: must be an inline base64 data:image/(svg+xml|png|jpeg|webp) URL`)
    return
  }
  const decodedBytes =
    (payload.length / 4) * 3 - (payload.endsWith('==') ? 2 : payload.endsWith('=') ? 1 : 0)
  if (decodedBytes > MAX_INLINE_ICON_BYTES) {
    errors.push(`${path}: decoded inline icon (${decodedBytes} bytes) exceeds 32 KiB limit`)
  }
}

/**
 * Validate a parsed Format-1 market index object against every DSH 0.3.0-rc.2 rule.
 */
export function validateMarketIndexObject(index, options = {}) {
  const {
    label = 'index.json',
    allowEmptyPlugins = false,
    expectedHost = null,
  } = options
  const errors = []

  if (!isPlainObject(index)) {
    return [`${label}: root must be a JSON object`]
  }

  scanJsonTree(index, `${label}:$`, errors, false)

  if (index.format !== 1) {
    errors.push(`${label}:$.format: must equal 1`)
  }

  validateLocalizedText(index.title, `${label}:$.title`, errors)
  if (index.description !== undefined) {
    validateLocalizedText(index.description, `${label}:$.description`, errors)
  }

  const meta = isPlainObject(index.metadata) ? index.metadata : null
  if (!meta) {
    errors.push(`${label}:$.metadata: must be an object`)
  }

  const categories = isPlainObject(meta?.categories) ? meta.categories : {}
  const labels = isPlainObject(meta?.labels) ? meta.labels : {}
  const sortKeys = isPlainObject(meta?.sortKeys) ? meta.sortKeys : {}

  for (const [id, decl] of Object.entries(categories)) {
    if (!id) errors.push(`${label}:$.metadata.categories: empty id`)
    else if (!isPlainObject(decl)) errors.push(`${label}:$.metadata.categories.${id}: must be an object`)
    else validateLocalizedText(decl.title, `${label}:$.metadata.categories.${id}.title`, errors)
  }
  for (const [id, decl] of Object.entries(labels)) {
    if (!id) errors.push(`${label}:$.metadata.labels: empty id`)
    else if (!isPlainObject(decl)) errors.push(`${label}:$.metadata.labels.${id}: must be an object`)
    else validateLocalizedText(decl.title, `${label}:$.metadata.labels.${id}.title`, errors)
  }
  for (const [id, decl] of Object.entries(sortKeys)) {
    if (!id) errors.push(`${label}:$.metadata.sortKeys: empty id`)
    else if (!isPlainObject(decl)) {
      errors.push(`${label}:$.metadata.sortKeys.${id}: must be an object`)
    } else {
      validateLocalizedText(decl.title, `${label}:$.metadata.sortKeys.${id}.title`, errors)
      if (decl.order !== 'asc' && decl.order !== 'desc') {
        errors.push(`${label}:$.metadata.sortKeys.${id}.order: must be "asc" or "desc"`)
      }
    }
  }

  if (!Array.isArray(index.plugins)) {
    errors.push(`${label}:$.plugins: must be an array`)
    return errors
  }

  if (index.plugins.length === 0 && !allowEmptyPlugins) {
    errors.push(`${label}:$.plugins: must not be empty (pass --allow-empty-plugins if intentionally empty)`)
  }

  const seenNames = new Set()
  index.plugins.forEach((plugin, idx) => {
    const pp = `${label}:$.plugins[${idx}]`
    if (!isPlainObject(plugin)) {
      errors.push(`${pp}: must be an object`)
      return
    }
    if (
      typeof plugin.name !== 'string' ||
      plugin.name.length > PACKAGE_NAME_MAX_LENGTH ||
      !PACKAGE_NAME_RE.test(plugin.name)
    ) {
      errors.push(`${pp}.name: invalid npm package name "${String(plugin.name)}"`)
    } else if (seenNames.has(plugin.name)) {
      errors.push(`${pp}.name: duplicate package "${plugin.name}"`)
    } else {
      seenNames.add(plugin.name)
    }

    if (plugin.title !== undefined) validateLocalizedText(plugin.title, `${pp}.title`, errors)
    if (plugin.description !== undefined) {
      validateLocalizedText(plugin.description, `${pp}.description`, errors)
    }
    if (plugin.icon !== undefined) {
      validateInlineIcon(plugin.icon, `${pp}.icon`, errors)
    }
    if (plugin.author !== undefined && !isNonEmptyString(plugin.author)) {
      errors.push(`${pp}.author: must be a non-empty string`)
    }
    if (plugin.homepage !== undefined) {
      try {
        const hp = new URL(String(plugin.homepage))
        if (hp.protocol !== 'https:' && hp.protocol !== 'http:') {
          errors.push(`${pp}.homepage: must use https: or http:`)
        }
        if (hp.username !== '' || hp.password !== '') {
          errors.push(`${pp}.homepage: must not contain credentials`)
        }
      } catch {
        errors.push(`${pp}.homepage: invalid absolute URL`)
      }
    }

    if (plugin.repository !== undefined) {
      if (!isPlainObject(plugin.repository)) {
        errors.push(`${pp}.repository: must be an object`)
      } else {
        validateStrictHttpsGitUrl(plugin.repository.url, `${pp}.repository.url`, errors, expectedHost)
        if (plugin.repository.directory !== undefined) {
          validateRelativePosixPath(plugin.repository.directory, `${pp}.repository.directory`, errors)
        }
      }
    }

    if (!isPlainObject(plugin.metadata)) {
      errors.push(`${pp}.metadata: must be an object`)
    } else {
      const pm = plugin.metadata
      if (pm.category !== undefined) {
        if (typeof pm.category !== 'string' || !Object.hasOwn(categories, pm.category)) {
          errors.push(`${pp}.metadata.category: undeclared category "${String(pm.category)}"`)
        }
      }
      if (pm.keywords !== undefined) {
        if (!Array.isArray(pm.keywords) || pm.keywords.some(k => typeof k !== 'string')) {
          errors.push(`${pp}.metadata.keywords: must be an array of strings`)
        }
      }
      if (pm.labels !== undefined) {
        if (!Array.isArray(pm.labels)) {
          errors.push(`${pp}.metadata.labels: must be an array`)
        } else {
          const seenLabels = new Set()
          pm.labels.forEach((lbl, li) => {
            if (typeof lbl !== 'string' || !Object.hasOwn(labels, lbl)) {
              errors.push(`${pp}.metadata.labels[${li}]: undeclared label "${String(lbl)}"`)
            } else if (seenLabels.has(lbl)) {
              errors.push(`${pp}.metadata.labels[${li}]: duplicate label "${lbl}"`)
            } else {
              seenLabels.add(lbl)
            }
          })
        }
      }
      if (pm.sortKeys !== undefined) {
        if (!isPlainObject(pm.sortKeys)) {
          errors.push(`${pp}.metadata.sortKeys: must be an object`)
        } else {
          for (const [sk, val] of Object.entries(pm.sortKeys)) {
            if (!Object.hasOwn(sortKeys, sk)) {
              errors.push(`${pp}.metadata.sortKeys.${sk}: undeclared sortKey`)
            }
            if (typeof val !== 'number' || !Number.isFinite(val)) {
              errors.push(`${pp}.metadata.sortKeys.${sk}: must be a finite number`)
            }
          }
        }
      }
    }

    if (!Array.isArray(plugin.versions) || plugin.versions.length === 0) {
      errors.push(`${pp}.versions: must be a non-empty array`)
      return
    }

    const seenVersions = new Set()
    let prevVersion = null
    plugin.versions.forEach((ver, vi) => {
      const vp = `${pp}.versions[${vi}]`
      if (!isPlainObject(ver)) {
        errors.push(`${vp}: must be an object`)
        return
      }
      if (typeof ver.version !== 'string' || !SEMVER_RE.test(ver.version)) {
        errors.push(`${vp}.version: must be an exact SemVer 2.0.0 string`)
      } else {
        if (seenVersions.has(ver.version)) {
          errors.push(`${vp}.version: duplicate version "${ver.version}"`)
        }
        seenVersions.add(ver.version)
        if (prevVersion !== null && compareSemver(prevVersion, ver.version) < 0) {
          errors.push(`${vp}.version: versions must be sorted in descending SemVer order (${prevVersion} < ${ver.version})`)
        }
        prevVersion = ver.version
      }

      if (
        typeof ver.publishTimestamp !== 'number' ||
        !Number.isInteger(ver.publishTimestamp) ||
        ver.publishTimestamp < 0 ||
        ver.publishTimestamp >= MAX_PUBLISH_TIMESTAMP
      ) {
        errors.push(`${vp}.publishTimestamp: must be an integer Unix seconds timestamp in [0, 10^11)`)
      }

      if (!isPlainObject(ver.source) || ver.source.type !== 'git') {
        errors.push(`${vp}.source: must be a git source with type "git"`)
      } else {
        validateStrictHttpsGitUrl(ver.source.url, `${vp}.source.url`, errors, expectedHost)
        if (typeof ver.source.commit !== 'string' || !COMMIT_SHA_RE.test(ver.source.commit)) {
          errors.push(`${vp}.source.commit: must be a lowercase 40-hex-digit commit SHA`)
        }
        if (ver.source.path !== undefined) {
          validateRelativePosixPath(ver.source.path, `${vp}.source.path`, errors)
        }
      }

      if (ver.engines !== undefined) {
        if (!isPlainObject(ver.engines)) {
          errors.push(`${vp}.engines: must be an object`)
        } else if (ver.engines.dsh !== undefined) {
          if (!isValidSemverRange(ver.engines.dsh)) {
            errors.push(`${vp}.engines.dsh: invalid DSH SemVer range "${String(ver.engines.dsh)}"`)
          }
        }
      }
    })
  })

  return errors
}

/**
 * Validate one plugin package directory on disk (`plugins/<dir>`).
 */
export function validatePluginDirectory(pluginDir, relLabel = pluginDir) {
  const errors = []
  const manifestPath = join(pluginDir, 'package.json')
  if (!existsSync(manifestPath)) {
    return { manifest: null, errors: [`${relLabel}: missing package.json`] }
  }

  let manifest
  try {
    manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
  } catch (err) {
    return {
      manifest: null,
      errors: [`${relLabel}/package.json: invalid JSON (${err instanceof Error ? err.message : String(err)})`],
    }
  }

  scanJsonTree(manifest, `${relLabel}/package.json:$`, errors, true)

  if (!isNonEmptyString(manifest.name) || !PACKAGE_NAME_RE.test(manifest.name)) {
    errors.push(`${relLabel}/package.json: invalid npm package name`)
  }
  if (typeof manifest.version !== 'string' || !SEMVER_RE.test(manifest.version)) {
    errors.push(`${relLabel}/package.json: version must be exact SemVer 2.0.0`)
  }

  // Lifecycle install scripts strictly forbidden.
  if (isPlainObject(manifest.scripts)) {
    for (const hook of FORBIDDEN_LIFECYCLE_SCRIPTS) {
      if (Object.hasOwn(manifest.scripts, hook)) {
        errors.push(`${relLabel}/package.json: forbidden lifecycle script "scripts.${hook}"`)
      }
    }
  }

  // DSH manifestVersion & bundle patch checks.
  if (!isPlainObject(manifest.dsh) || manifest.dsh.manifestVersion !== 1) {
    errors.push(`${relLabel}/package.json: dsh.manifestVersion must equal 1`)
  }

  const patchSpec = manifest.dsh?.bundle?.patch
  const patchFiles =
    typeof patchSpec === 'string'
      ? [patchSpec]
      : Array.isArray(patchSpec)
        ? patchSpec.filter(p => typeof p === 'string')
        : []
  if (patchFiles.length === 0) {
    errors.push(`${relLabel}/package.json: dsh.bundle.patch must declare cordis.patch.yml`)
  } else {
    for (const relPatch of patchFiles) {
      const fullPatch = join(pluginDir, relPatch)
      if (!existsSync(fullPatch)) {
        errors.push(`${relLabel}: declared bundle patch file not found (${relPatch})`)
      } else {
        scanForSecrets(readFileSync(fullPatch, 'utf8'), `${relLabel}/${relPatch}`, errors)
      }
    }
  }

  // Required exports '.' and './client' + prebuilt files existence.
  const exportsField = manifest.exports
  if (!isPlainObject(exportsField)) {
    errors.push(`${relLabel}/package.json: exports must be an object declaring "." and "./client"`)
  } else {
    const hostRel = exportsField['.']
    const clientRel = exportsField['./client']
    if (!isNonEmptyString(hostRel)) {
      errors.push(`${relLabel}/package.json: missing exports["."]`)
    } else {
      const hostFull = join(pluginDir, hostRel)
      if (!existsSync(hostFull)) {
        errors.push(`${relLabel}: prebuilt host bundle missing (${hostRel})`)
      } else {
        scanForSecrets(readFileSync(hostFull, 'utf8'), `${relLabel}/${hostRel}`, errors)
      }
    }

    if (!isNonEmptyString(clientRel)) {
      errors.push(`${relLabel}/package.json: missing exports["./client"]`)
    } else {
      const clientFull = join(pluginDir, clientRel)
      if (!existsSync(clientFull)) {
        errors.push(`${relLabel}: prebuilt client bundle missing (${clientRel})`)
      } else {
        const clientText = readFileSync(clientFull, 'utf8')
        const trimmed = clientText.replace(/^\uFEFF/, '').trimStart()
        if (!trimmed.startsWith('window.__ModuleLoader__.load(')) {
          errors.push(
            `${relLabel}/${clientRel}: client bundle must start with "window.__ModuleLoader__.load("`,
          )
        }
        if (FORBIDDEN_JSX_RUNTIME_RE.test(clientText)) {
          errors.push(
            `${relLabel}/${clientRel}: forbidden require("react/jsx-runtime") detected; compile with classic React.createElement transform`,
          )
        }
        scanForSecrets(clientText, `${relLabel}/${clientRel}`, errors)
      }
    }
  }

  // Optional icon.svg size check.
  const iconPath = join(pluginDir, 'icon.svg')
  if (existsSync(iconPath)) {
    const size = statSync(iconPath).size
    if (size === 0 || size > MAX_INLINE_ICON_BYTES) {
      errors.push(`${relLabel}/icon.svg: icon size (${size} bytes) must be within 1..32768 bytes`)
    }
    scanForSecrets(readFileSync(iconPath, 'utf8'), `${relLabel}/icon.svg`, errors)
  }

  return { manifest, errors }
}

/**
 * Full marketplace repository verification (market.config.json, plugins/*, index.json & index.cn.json).
 */
export function verifyMarketplaceRepository(options = {}) {
  const repoRoot = resolve(options.repoRoot ?? DEFAULT_ROOT)
  const allowEmptyPlugins = Boolean(options.allowEmptyPlugins)
  const errors = []
  const warnings = []

  const configPath = join(repoRoot, 'market.config.json')
  if (!existsSync(configPath)) {
    errors.push('market.config.json: missing required market configuration file')
  } else {
    try {
      const cfg = JSON.parse(readFileSync(configPath, 'utf8'))
      scanJsonTree(cfg, 'market.config.json:$', errors, false)
      validateLocalizedText(cfg.title, 'market.config.json:$.title', errors)
      if (cfg.description !== undefined) {
        validateLocalizedText(cfg.description, 'market.config.json:$.description', errors)
      }
    } catch (err) {
      errors.push(`market.config.json: invalid JSON (${err instanceof Error ? err.message : String(err)})`)
    }
  }

  // Discover and validate plugins/*
  const pluginsRoot = join(repoRoot, 'plugins')
  const discoveredPlugins = []
  if (existsSync(pluginsRoot)) {
    const dirs = readdirSync(pluginsRoot, { withFileTypes: true })
      .filter(d => d.isDirectory() && !d.name.startsWith('.'))
      .map(d => d.name)
      .sort()
    for (const dirName of dirs) {
      const fullDir = join(pluginsRoot, dirName)
      if (!existsSync(join(fullDir, 'package.json'))) continue
      const { manifest, errors: pluginErrors } = validatePluginDirectory(fullDir, `plugins/${dirName}`)
      errors.push(...pluginErrors)
      if (manifest && manifest.private !== true) {
        discoveredPlugins.push({ dirName, name: manifest.name, version: manifest.version })
      }
    }
  }

  const effectiveAllowEmpty = allowEmptyPlugins || discoveredPlugins.length === 0
  const indexFiles = [
    { file: 'index.json', expectedHost: 'github.com' },
    { file: 'index.cn.json', expectedHost: 'git.bimcc.com' },
  ]

  const parsedIndexes = new Map()
  for (const spec of indexFiles) {
    const full = join(repoRoot, spec.file)
    if (!existsSync(full)) {
      if (discoveredPlugins.length > 0) {
        errors.push(`${spec.file}: missing required Format-1 index file (run pnpm run build:index)`)
      } else {
        warnings.push(`${spec.file}: not generated yet (no plugins under plugins/)`)
      }
      continue
    }
    let parsed
    try {
      parsed = JSON.parse(readFileSync(full, 'utf8'))
    } catch (err) {
      errors.push(`${spec.file}: invalid JSON (${err instanceof Error ? err.message : String(err)})`)
      continue
    }
    parsedIndexes.set(spec.file, parsed)
    errors.push(
      ...validateMarketIndexObject(parsed, {
        label: spec.file,
        allowEmptyPlugins: effectiveAllowEmpty,
        expectedHost: spec.expectedHost,
      }),
    )

    // Ensure every discovered non-private plugin is listed in index.
    if (Array.isArray(parsed.plugins)) {
      const indexedNames = new Set(parsed.plugins.map(p => p?.name))
      for (const diskPlugin of discoveredPlugins) {
        if (!indexedNames.has(diskPlugin.name)) {
          errors.push(`${spec.file}: missing plugin "${diskPlugin.name}" found in plugins/${diskPlugin.dirName}`)
        }
      }
    }
  }

  // Dual-mirror parity check when both index.json and index.cn.json exist.
  const gh = parsedIndexes.get('index.json')
  const cn = parsedIndexes.get('index.cn.json')
  if (gh && cn && Array.isArray(gh.plugins) && Array.isArray(cn.plugins)) {
    if (gh.plugins.length !== cn.plugins.length) {
      errors.push(`dual-mirror parity: index.json (${gh.plugins.length}) and index.cn.json (${cn.plugins.length}) plugin count mismatch`)
    } else {
      for (let i = 0; i < gh.plugins.length; i += 1) {
        const a = gh.plugins[i]
        const b = cn.plugins[i]
        if (a.name !== b.name) {
          errors.push(`dual-mirror parity: plugins[${i}] name mismatch ("${a.name}" vs "${b.name}")`)
          continue
        }
        const aVers = (a.versions ?? []).map(v => `${v.version}@${v.source?.commit}:${v.source?.path ?? ''}`).join(',')
        const bVers = (b.versions ?? []).map(v => `${v.version}@${v.source?.commit}:${v.source?.path ?? ''}`).join(',')
        if (aVers !== bVers) {
          errors.push(`dual-mirror parity: plugin "${a.name}" version/commit mismatch between index.json and index.cn.json`)
        }
        if ((a.icon ?? '') !== (b.icon ?? '')) {
          errors.push(`dual-mirror parity: plugin "${a.name}" icon mismatch between index.json and index.cn.json`)
        }
      }
    }
  }

  return {
    ok: errors.length === 0,
    pluginCount: discoveredPlugins.length,
    checkedIndexes: [...parsedIndexes.keys()],
    errors,
    warnings,
  }
}

function parseCliArgs(argv) {
  const args = { repoRoot: DEFAULT_ROOT, allowEmptyPlugins: false }
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i]
    if (token === '--root' && argv[i + 1]) {
      args.repoRoot = resolve(argv[++i])
    } else if (token === '--allow-empty-plugins') {
      args.allowEmptyPlugins = true
    }
  }
  return args
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href
if (isMain) {
  const cli = parseCliArgs(process.argv.slice(2))
  const result = verifyMarketplaceRepository(cli)
  for (const warn of result.warnings) {
    console.log(`[verify:index] NOTE: ${warn}`)
  }
  if (!result.ok) {
    console.error(`[verify:index] FAILED with ${result.errors.length} error(s):`)
    for (const err of result.errors) {
      console.error(`  - ${err}`)
    }
    process.exitCode = 1
  } else {
    console.log(
      `[verify:index] OK (${result.pluginCount} plugin(s), checked indexes: ${result.checkedIndexes.join(', ') || 'none yet'}).`,
    )
  }
}
