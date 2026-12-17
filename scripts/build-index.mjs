#!/usr/bin/env node
/**
 * Generates dual-mirror DSH 0.3.0-rc.2 Format-1 Plugin Market Index files:
 * - `index.json`    (Global GitHub primary: https://github.com/bimcc/fyraharness-plugin.git)
 * - `index.cn.json` (China BIMCC GitLab mirror: https://git.bimcc.com/fyraopen/fyraharness-plugin.git)
 *
 * Encodes each plugin's `icon.svg` to inline `data:image/svg+xml;base64,...` (<= 32 KiB)
 * and fail-closed validates both generated files before writing.
 */

import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import {
  MAX_INLINE_ICON_BYTES,
  compareSemverDesc,
  validateMarketIndexObject,
} from './verify-index.mjs'

const DEFAULT_ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)))
const COMMIT_SHA_RE = /^[0-9a-f]{40}$/u

function resolveGitCommit(repoRoot, explicitCommit) {
  if (explicitCommit) {
    const normalized = explicitCommit.trim().toLowerCase()
    if (!COMMIT_SHA_RE.test(normalized)) {
      throw new Error(`Invalid --commit SHA "${explicitCommit}": must be 40 lowercase hex digits`)
    }
    return normalized
  }
  const sha = execFileSync('git', ['rev-parse', 'HEAD'], {
    cwd: repoRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  })
    .trim()
    .toLowerCase()
  if (!COMMIT_SHA_RE.test(sha)) {
    throw new Error(`Unable to resolve 40-hex git HEAD commit SHA (got "${sha}")`)
  }
  return sha
}

function resolvePublishTimestamp(repoRoot, commit, explicitTimestamp) {
  if (explicitTimestamp !== undefined && explicitTimestamp !== null) {
    const n = Number(explicitTimestamp)
    if (!Number.isInteger(n) || n < 0 || n >= 1e11) {
      throw new Error(`Invalid --timestamp "${explicitTimestamp}": must be integer Unix seconds`)
    }
    return n
  }
  try {
    const ts = execFileSync('git', ['show', '-s', '--format=%ct', commit], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim()
    const parsed = Number(ts)
    if (Number.isInteger(parsed) && parsed > 0 && parsed < 1e11) return parsed
  } catch {
    // Commit may be a future/synthetic pin; fall back to current Unix seconds.
  }
  return Math.floor(Date.now() / 1000)
}

function encodeInlineSvgIcon(pluginDir, manifest) {
  const relIcon =
    typeof manifest.icon === 'string' && !manifest.icon.startsWith('data:')
      ? manifest.icon
      : 'icon.svg'
  if (typeof manifest.icon === 'string' && manifest.icon.startsWith('data:')) {
    return manifest.icon
  }
  const fullPath = join(pluginDir, relIcon)
  if (!existsSync(fullPath)) return undefined
  const rawBytes = readFileSync(fullPath)
  if (rawBytes.byteLength === 0) {
    throw new Error(`${fullPath}: icon file is empty`)
  }
  if (rawBytes.byteLength > MAX_INLINE_ICON_BYTES) {
    throw new Error(
      `${fullPath}: icon size (${rawBytes.byteLength} bytes) exceeds DSH 32 KiB inline limit`,
    )
  }
  return `data:image/svg+xml;base64,${rawBytes.toString('base64')}`
}

function normalizeLocalized(value, fallbackEn, fallbackZh) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    const out = {}
    for (const [k, v] of Object.entries(value)) {
      if (typeof v === 'string' && v.trim().length > 0) out[k] = v.trim()
    }
    if (!out.en && fallbackEn) out.en = fallbackEn
    if (!out.zh && fallbackZh) out.zh = fallbackZh
    if (out.en) return out
  }
  if (typeof value === 'string' && value.trim().length > 0) {
    return {
      en: value.trim(),
      ...(fallbackZh ? { zh: fallbackZh } : {}),
    }
  }
  return {
    en: fallbackEn,
    ...(fallbackZh ? { zh: fallbackZh } : {}),
  }
}

function readLocaleHint(pluginDir, lang) {
  const p = join(pluginDir, 'locale', `${lang}.json`)
  if (!existsSync(p)) return {}
  try {
    return JSON.parse(readFileSync(p, 'utf8'))
  } catch {
    return {}
  }
}

function normalizeAuthor(authorField, fallbackAuthor) {
  if (typeof authorField === 'string' && authorField.trim().length > 0) {
    return authorField.trim()
  }
  if (authorField && typeof authorField === 'object' && typeof authorField.name === 'string') {
    return authorField.name.trim()
  }
  return fallbackAuthor
}

export function buildMarketIndexes(options = {}) {
  const repoRoot = resolve(options.repoRoot ?? DEFAULT_ROOT)
  const outDir = resolve(options.outDir ?? repoRoot)
  const configPath = join(repoRoot, 'market.config.json')
  if (!existsSync(configPath)) {
    throw new Error(`Missing market.config.json at ${configPath}`)
  }
  const config = JSON.parse(readFileSync(configPath, 'utf8'))
  const commit = resolveGitCommit(repoRoot, options.commit)
  const publishTimestamp = resolvePublishTimestamp(repoRoot, commit, options.timestamp)
  const allowEmptyPlugins = Boolean(options.allowEmptyPlugins)

  const pluginsRoot = join(repoRoot, 'plugins')
  const pluginDirs = existsSync(pluginsRoot)
    ? readdirSync(pluginsRoot, { withFileTypes: true })
        .filter(d => d.isDirectory() && !d.name.startsWith('.'))
        .map(d => d.name)
        .sort()
    : []

  const rawPlugins = []
  let orderIndex = 1
  for (const dirName of pluginDirs) {
    const pluginDir = join(pluginsRoot, dirName)
    const manifestPath = join(pluginDir, 'package.json')
    if (!existsSync(manifestPath)) continue
    const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
    if (manifest.private === true) continue

    const marketMeta = manifest.dsh?.market ?? manifest.market ?? {}
    const enLocale = readLocaleHint(pluginDir, 'en')
    const zhLocale = readLocaleHint(pluginDir, 'zh')

    const title = normalizeLocalized(
      marketMeta.title,
      enLocale.title ?? manifest.name,
      zhLocale.title ?? enLocale.title ?? manifest.name,
    )
    const description = normalizeLocalized(
      marketMeta.description ?? manifest.description,
      enLocale.description ?? manifest.description ?? `${manifest.name} plugin for DeepSeek Harness`,
      zhLocale.description ?? manifest.description,
    )
    const icon = encodeInlineSvgIcon(pluginDir, manifest)
    const author = normalizeAuthor(manifest.author, config.defaultAuthor ?? 'BIMCC FyraX Platform Team')
    const category =
      typeof marketMeta.category === 'string' && Object.hasOwn(config.metadata.categories, marketMeta.category)
        ? marketMeta.category
        : Object.keys(config.metadata.categories)[0]
    const labels = Array.isArray(marketMeta.labels) && marketMeta.labels.length > 0
      ? [...new Set(marketMeta.labels)]
      : ['official']
    const keywords = Array.isArray(manifest.keywords)
      ? manifest.keywords.filter(k => typeof k === 'string' && k.trim().length > 0)
      : []

    const sortKeys = {
      featured:
        typeof marketMeta.sortKeys?.featured === 'number'
          ? marketMeta.sortKeys.featured
          : typeof marketMeta.featuredOrder === 'number'
            ? marketMeta.featuredOrder
            : orderIndex,
      updated:
        typeof marketMeta.sortKeys?.updated === 'number'
          ? marketMeta.sortKeys.updated
          : publishTimestamp,
    }
    orderIndex += 1

    const dshRange =
      typeof manifest.engines?.dsh === 'string' && manifest.engines.dsh.trim().length > 0
        ? manifest.engines.dsh.trim()
        : config.defaultDshEngine ?? '>=0.3.0-rc.2'

    const relPath = `plugins/${dirName}`
    const versionEntries = [
      {
        version: manifest.version,
        publishTimestamp:
          typeof marketMeta.publishTimestamp === 'number'
            ? marketMeta.publishTimestamp
            : publishTimestamp,
        commit,
        path: relPath,
        dshRange,
      },
    ]

    if (Array.isArray(marketMeta.previousVersions)) {
      for (const prev of marketMeta.previousVersions) {
        if (prev && typeof prev.version === 'string' && typeof prev.commit === 'string') {
          versionEntries.push({
            version: prev.version,
            publishTimestamp: prev.publishTimestamp ?? publishTimestamp,
            commit: prev.commit.toLowerCase(),
            path: prev.path ?? relPath,
            dshRange: prev.dshRange ?? dshRange,
          })
        }
      }
    }

    versionEntries.sort((a, b) => compareSemverDesc(a.version, b.version))

    rawPlugins.push({
      dirName,
      relPath,
      name: manifest.name,
      title,
      description,
      icon,
      author,
      metadata: {
        category,
        keywords,
        labels,
        sortKeys,
      },
      versionEntries,
    })
  }

  const emitted = []
  for (const [mirrorKey, mirrorSpec] of Object.entries(config.mirrors)) {
    const mirrorHost = new URL(mirrorSpec.sourceUrl).hostname
    const indexDoc = {
      format: 1,
      title: config.title,
      description: config.description,
      metadata: config.metadata,
      plugins: rawPlugins.map(plugin => ({
        name: plugin.name,
        title: plugin.title,
        description: plugin.description,
        ...(plugin.icon ? { icon: plugin.icon } : {}),
        author: plugin.author,
        homepage: `${mirrorSpec.homepageBase}/${plugin.relPath}`,
        repository: {
          url: mirrorSpec.repositoryUrl,
          directory: plugin.relPath,
        },
        metadata: plugin.metadata,
        versions: plugin.versionEntries.map(v => ({
          version: v.version,
          publishTimestamp: v.publishTimestamp,
          source: {
            type: 'git',
            url: mirrorSpec.sourceUrl,
            commit: v.commit,
            path: v.path,
          },
          engines: {
            dsh: v.dshRange,
          },
        })),
      })),
    }

    const errors = validateMarketIndexObject(indexDoc, {
      label: mirrorSpec.file,
      allowEmptyPlugins: allowEmptyPlugins || rawPlugins.length === 0,
      expectedHost: mirrorHost,
    })
    if (errors.length > 0) {
      throw new Error(`Fail-closed validation failed for ${mirrorSpec.file}:\n  - ${errors.join('\n  - ')}`)
    }

    const outputPath = join(outDir, mirrorSpec.file)
    writeFileSync(outputPath, `${JSON.stringify(indexDoc, null, 2)}\n`, 'utf8')
    emitted.push({ mirrorKey, file: mirrorSpec.file, outputPath, pluginCount: rawPlugins.length, commit })
  }

  return emitted
}

function parseCliArgs(argv) {
  const args = {
    repoRoot: DEFAULT_ROOT,
    outDir: undefined,
    commit: undefined,
    timestamp: undefined,
    allowEmptyPlugins: false,
  }
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i]
    if (token === '--root' && argv[i + 1]) args.repoRoot = resolve(argv[++i])
    else if (token === '--out-dir' && argv[i + 1]) args.outDir = resolve(argv[++i])
    else if (token === '--commit' && argv[i + 1]) args.commit = argv[++i]
    else if (token === '--timestamp' && argv[i + 1]) args.timestamp = argv[++i]
    else if (token === '--allow-empty-plugins') args.allowEmptyPlugins = true
  }
  return args
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href
if (isMain) {
  try {
    const cli = parseCliArgs(process.argv.slice(2))
    const emitted = buildMarketIndexes(cli)
    for (const item of emitted) {
      console.log(
        `[build:index] Wrote ${item.file} (${item.pluginCount} plugin(s), commit ${item.commit.slice(0, 12)}).`,
      )
    }
  } catch (err) {
    console.error(`[build:index] ERROR: ${err instanceof Error ? err.message : String(err)}`)
    process.exitCode = 1
  }
}
