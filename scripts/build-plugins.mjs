#!/usr/bin/env node
/**
 * Builds prebuilt DSH 0.3.0-rc.2 host (`index.js`, ESM) and client (`client.js`,
 * `window.__ModuleLoader__.load` envelope) bundles for every plugin in `plugins/*`.
 *
 * CRITICAL React 19 rule:
 * DSH's `__ModuleLoader__` injects `require('react')`, NOT `react/jsx-runtime`.
 * Client bundles are compiled with esbuild classic `jsx: 'transform'`
 * (`React.createElement` / `React.Fragment`) and `external: ['react']`, then
 * fail-closed verified to contain ZERO `react/jsx-runtime` requires.
 */

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import * as esbuild from 'esbuild'

const DEFAULT_ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)))
const FORBIDDEN_JSX_RUNTIME = /require\(\s*['"]react\/jsx-(?:dev-)?runtime['"]\s*\)/u

function createWorkspaceAliasPlugin(repoRoot) {
  const aliasMap = new Map([
    ['@bimcc/fyra-deck-core', join(repoRoot, 'packages', 'deck-core', 'src', 'index.ts')],
    ['@bimcc/fyra-deck-ui', join(repoRoot, 'packages', 'deck-ui', 'src', 'index.ts')],
  ])
  return {
    name: 'bimcc-workspace-aliases',
    setup(build) {
      build.onResolve({ filter: /^@bimcc\/fyra-deck-(?:core|ui)$/ }, args => {
        const resolved = aliasMap.get(args.path)
        if (resolved && existsSync(resolved)) {
          return { path: resolved }
        }
        return null
      })
    },
  }
}

function firstExisting(dir, candidates) {
  for (const rel of candidates) {
    const full = join(dir, rel)
    if (existsSync(full)) return full
  }
  return null
}

function wrapClientModuleLoader(packageName, cjsCode) {
  const normalizedBody = cjsCode.replace(/\r\n/g, '\n').trimEnd()
  return [
    'window.__ModuleLoader__.load({',
    `  id: ${JSON.stringify(packageName)},`,
    '  factory(require) {',
    "    const React = require('react');",
    '    const exports = {};',
    '    const module = { exports };',
    '    (function(require, module, exports) {',
    normalizedBody,
    '    })(require, module, exports);',
    "    return typeof module.exports.createClientPlugin === 'function'",
    '      ? module.exports.createClientPlugin(React)',
    '      : (module.exports.default ?? module.exports);',
    '  },',
    '});',
    '',
  ].join('\n')
}

export async function buildPluginDirectory(pluginDir, options = {}) {
  const repoRoot = resolve(options.repoRoot ?? DEFAULT_ROOT)
  const minify = Boolean(options.minify)
  const manifestPath = join(pluginDir, 'package.json')
  if (!existsSync(manifestPath)) {
    throw new Error(`Plugin manifest not found: ${manifestPath}`)
  }

  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
  if (typeof manifest.name !== 'string' || manifest.name.trim().length === 0) {
    throw new Error(`${manifestPath}: missing valid package "name"`)
  }

  const aliasPlugin = createWorkspaceAliasPlugin(repoRoot)
  const hostEntry = firstExisting(pluginDir, [
    'src/host/index.ts',
    'src/host/index.mts',
    'src/host/index.js',
  ])
  const clientEntry = firstExisting(pluginDir, [
    'src/client/index.tsx',
    'src/client/index.ts',
    'src/client/index.jsx',
    'src/client/index.js',
  ])

  const outputs = {
    name: manifest.name,
    dir: pluginDir,
    hostBuilt: false,
    clientBuilt: false,
  }

  if (hostEntry) {
    const hostExternals = ['node:*']
    if (manifest.peerDependencies && typeof manifest.peerDependencies === 'object') {
      for (const peer of Object.keys(manifest.peerDependencies)) {
        if (peer !== 'react') hostExternals.push(peer)
      }
    }
    await esbuild.build({
      entryPoints: [hostEntry],
      outfile: join(pluginDir, 'index.js'),
      bundle: true,
      platform: 'node',
      target: 'node22',
      format: 'esm',
      external: hostExternals,
      minify,
      plugins: [aliasPlugin],
    })
    outputs.hostBuilt = true
  }

  if (clientEntry) {
    const result = await esbuild.build({
      entryPoints: [clientEntry],
      write: false,
      bundle: true,
      platform: 'browser',
      target: 'es2022',
      format: 'cjs',
      jsx: 'transform',
      jsxFactory: 'React.createElement',
      jsxFragment: 'React.Fragment',
      tsconfigRaw: {
        compilerOptions: {
          jsx: 'react',
          jsxFactory: 'React.createElement',
          jsxFragmentFactory: 'React.Fragment',
        },
      },
      external: ['react'],
      define: {
        'process.env.NODE_ENV': '"production"',
      },
      minify,
      plugins: [aliasPlugin],
    })

    const outputFile = result.outputFiles?.[0]
    if (!outputFile) {
      throw new Error(`esbuild produced no client output for ${manifest.name}`)
    }

    const cjsCode = outputFile.text
    if (FORBIDDEN_JSX_RUNTIME.test(cjsCode)) {
      throw new Error(
        `Fail-closed: client bundle for ${manifest.name} referenced react/jsx-runtime. Ensure classic JSX transform is preserved.`,
      )
    }

    const wrapped = wrapClientModuleLoader(manifest.name, cjsCode)
    writeFileSync(join(pluginDir, 'client.js'), wrapped, 'utf8')
    outputs.clientBuilt = true
  }

  return outputs
}

export async function buildAllPlugins(options = {}) {
  const repoRoot = resolve(options.repoRoot ?? DEFAULT_ROOT)
  const pluginsRoot = join(repoRoot, 'plugins')
  const filterName = options.pluginFilter ?? null

  if (!existsSync(pluginsRoot)) {
    return []
  }

  const entries = readdirSync(pluginsRoot, { withFileTypes: true })
    .filter(d => d.isDirectory() && !d.name.startsWith('.'))
    .map(d => d.name)
    .sort()
    .filter(name => !filterName || name === filterName)

  const built = []
  for (const dirName of entries) {
    const pluginDir = join(pluginsRoot, dirName)
    if (!existsSync(join(pluginDir, 'package.json'))) continue
    const result = await buildPluginDirectory(pluginDir, {
      repoRoot,
      minify: Boolean(options.minify),
    })
    built.push(result)
  }

  return built
}

function parseCliArgs(argv) {
  const args = { repoRoot: DEFAULT_ROOT, pluginFilter: null, minify: false }
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i]
    if (token === '--root' && argv[i + 1]) {
      args.repoRoot = resolve(argv[++i])
    } else if (token === '--plugin' && argv[i + 1]) {
      args.pluginFilter = argv[++i]
    } else if (token === '--minify') {
      args.minify = true
    }
  }
  return args
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href
if (isMain) {
  const cli = parseCliArgs(process.argv.slice(2))
  buildAllPlugins(cli)
    .then(results => {
      if (results.length === 0) {
        console.log('[build:plugins] No plugins found under plugins/; nothing to build.')
        return
      }
      for (const item of results) {
        const parts = [
          item.hostBuilt ? 'index.js (ESM)' : null,
          item.clientBuilt ? 'client.js (ModuleLoader)' : null,
        ].filter(Boolean)
        console.log(`[build:plugins] Built ${item.name}: ${parts.join(', ') || 'no src entrypoints'}`)
      }
    })
    .catch(err => {
      console.error(`[build:plugins] ERROR: ${err instanceof Error ? err.message : String(err)}`)
      process.exitCode = 1
    })
}
