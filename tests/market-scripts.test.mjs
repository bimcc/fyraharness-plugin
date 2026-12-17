import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { after, describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'
import { buildPluginDirectory } from '../scripts/build-plugins.mjs'
import { buildMarketIndexes } from '../scripts/build-index.mjs'
import {
  compareSemverDesc,
  validateMarketIndexObject,
  verifyMarketplaceRepository,
} from '../scripts/verify-index.mjs'

const REPO_ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)))
const COMMIT_SHA = '1111111111111111111111111111111111111111'
const tempDirs = []

function createTempFixtureRepo() {
  const dir = mkdtempSync(join(tmpdir(), 'fyra-market-test-'))
  tempDirs.push(dir)
  writeFileSync(
    join(dir, 'market.config.json'),
    readFileSync(join(REPO_ROOT, 'market.config.json'), 'utf8'),
    'utf8',
  )
  const pluginDir = join(dir, 'plugins', 'demo-deck')
  mkdirSync(join(pluginDir, 'src', 'host'), { recursive: true })
  mkdirSync(join(pluginDir, 'src', 'client'), { recursive: true })

  writeFileSync(
    join(pluginDir, 'package.json'),
    JSON.stringify(
      {
        name: '@bimcc/plugin-demo-deck',
        version: '0.2.0',
        type: 'module',
        description: 'Fixture deck plugin for build and Format-1 index verification.',
        author: 'BIMCC FyraX Platform Team',
        keywords: ['demo', 'ppt-deck'],
        engines: { dsh: '>=0.3.0-rc.2' },
        exports: { '.': './index.js', './client': './client.js', './icon': './icon.svg' },
        peerDependencies: { react: '^19.0.0' },
        dsh: {
          manifestVersion: 1,
          bundle: { patch: './cordis.patch.yml' },
          market: {
            category: 'reporting',
            labels: ['official', 'ppt-deck'],
            title: { en: 'Demo Deck Studio', zh: '演示 PPT 演播室' },
            description: { en: 'Demo deck studio plugin.', zh: '演示用 PPT 演播室插件。' },
          },
        },
      },
      null,
      2,
    ),
    'utf8',
  )

  writeFileSync(
    join(pluginDir, 'cordis.patch.yml'),
    "- insert:\n    - id: demo-deck\n      name: '@bimcc/plugin-demo-deck'\n",
    'utf8',
  )

  writeFileSync(
    join(pluginDir, 'icon.svg'),
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#2563eb"/><path d="M18 22h28v20H18z" fill="#fff"/></svg>',
    'utf8',
  )

  writeFileSync(
    join(pluginDir, 'src', 'host', 'index.ts'),
    `import { buildWeeklyReportFromWorkbench } from '@bimcc/fyra-deck-core'
export function createDemoDeck() {
  return buildWeeklyReportFromWorkbench({ workspaceName: 'Fixture Space' })
}
export function apply() { return () => {} }
`,
    'utf8',
  )

  writeFileSync(
    join(pluginDir, 'src', 'client', 'index.tsx'),
    `import React from 'react'
import { buildWeeklyReportFromWorkbench } from '@bimcc/fyra-deck-core'
import { DeckStudio } from '@bimcc/fyra-deck-ui'

export function DemoView() {
  const [deck, setDeck] = React.useState(() => buildWeeklyReportFromWorkbench())
  return <DeckStudio decks={[deck]} onChangeDeck={setDeck} />
}

export function createClientPlugin() {
  return { name: '@bimcc/plugin-demo-deck', inject: ['slots'], apply: () => () => {} }
}
`,
    'utf8',
  )

  return { dir, pluginDir }
}

after(() => {
  for (const dir of tempDirs) {
    rmSync(dir, { recursive: true, force: true })
  }
})

describe('marketplace build, dual-mirror index & fail-closed verification', () => {
  it('builds ESM host + classic-JSX ModuleLoader client (zero react/jsx-runtime), generates dual-mirror indexes, and passes verification', async () => {
    const { dir, pluginDir } = createTempFixtureRepo()

    // Build using repo root packages (@bimcc/fyra-deck-core & @bimcc/fyra-deck-ui)
    const built = await buildPluginDirectory(pluginDir, { repoRoot: REPO_ROOT })
    assert.equal(built.hostBuilt, true)
    assert.equal(built.clientBuilt, true)

    const clientJs = readFileSync(join(pluginDir, 'client.js'), 'utf8')
    assert.ok(clientJs.startsWith('window.__ModuleLoader__.load('))
    assert.doesNotMatch(clientJs, /require\(\s*['"]react\/jsx-(?:dev-)?runtime['"]\s*\)/)
    assert.match(clientJs, /\.createElement\(/)

    // Execute the compiled client.js in a simulated DSH __ModuleLoader__ runtime!
    const React = await import('react')
    let registeredPayload = null
    const fakeWindow = {
      __ModuleLoader__: {
        load(payload) {
          registeredPayload = payload
        },
      },
    }
    const runner = new Function('window', clientJs)
    runner(fakeWindow)
    assert.ok(registeredPayload)
    assert.equal(registeredPayload.id, '@bimcc/plugin-demo-deck')
    const pluginInstance = registeredPayload.factory(specifier => {
      if (specifier === 'react') return React.default ?? React
      throw new Error(`Unexpected module require in DSH client runtime: ${specifier}`)
    })
    assert.equal(pluginInstance.name, '@bimcc/plugin-demo-deck')
    assert.equal(typeof pluginInstance.apply, 'function')

    const emitted = buildMarketIndexes({
      repoRoot: dir,
      commit: COMMIT_SHA,
      timestamp: 1797500000,
    })
    assert.equal(emitted.length, 2)

    const ghIndex = JSON.parse(readFileSync(join(dir, 'index.json'), 'utf8'))
    const cnIndex = JSON.parse(readFileSync(join(dir, 'index.cn.json'), 'utf8'))
    assert.equal(ghIndex.format, 1)
    assert.equal(cnIndex.format, 1)
    assert.equal(
      ghIndex.plugins[0].versions[0].source.url,
      'https://github.com/bimcc/fyraharness-plugin.git',
    )
    assert.equal(
      cnIndex.plugins[0].versions[0].source.url,
      'https://git.bimcc.com/fyraopen/fyraharness-plugin.git',
    )
    assert.ok(ghIndex.plugins[0].icon.startsWith('data:image/svg+xml;base64,'))

    const verified = verifyMarketplaceRepository({ repoRoot: dir })
    assert.equal(verified.ok, true, verified.errors.join('\n'))
    assert.equal(verified.pluginCount, 1)
    assert.deepEqual(verified.checkedIndexes, ['index.json', 'index.cn.json'])
  })

  it('rejects postinstall hooks, workspace:* dependencies, react/jsx-runtime requires, oversized icons, and embedded secrets', async () => {
    const { dir, pluginDir } = createTempFixtureRepo()
    await buildPluginDirectory(pluginDir, { repoRoot: REPO_ROOT })
    buildMarketIndexes({ repoRoot: dir, commit: COMMIT_SHA, timestamp: 1797500000 })

    // Inject forbidden manifest fields & bad client.js
    const pkgPath = join(pluginDir, 'package.json')
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
    pkg.scripts = { postinstall: 'echo bad' }
    pkg.dependencies = { '@bimcc/fyra-deck-core': 'workspace:*' }
    writeFileSync(pkgPath, JSON.stringify(pkg, null, 2), 'utf8')
    writeFileSync(
      join(pluginDir, 'client.js'),
      `window.__ModuleLoader__.load({ id: 'x', factory(require){ require("react/jsx-runtime"); const tok = "ghp_1234567890abcdef"; } });`,
      'utf8',
    )

    const verified = verifyMarketplaceRepository({ repoRoot: dir })
    assert.equal(verified.ok, false)
    assert.ok(verified.errors.some(e => e.includes('postinstall')))
    assert.ok(verified.errors.some(e => e.includes('workspace:')))
    assert.ok(verified.errors.some(e => e.includes('react/jsx-runtime')))
    assert.ok(verified.errors.some(e => e.includes('embedded secret')))

    // Oversized icon (> 32 KiB) rejected by index validator
    const gh = JSON.parse(readFileSync(join(dir, 'index.json'), 'utf8'))
    gh.plugins[0].icon = `data:image/svg+xml;base64,${Buffer.alloc(33 * 1024, 65).toString('base64')}`
    const iconErrors = validateMarketIndexObject(gh, { label: 'index.json', expectedHost: 'github.com' })
    assert.ok(iconErrors.some(e => e.includes('32 KiB')))

    // SemVer descending check
    assert.ok(compareSemverDesc('1.0.0', '1.0.0-rc.1') < 0)
    assert.ok(compareSemverDesc('0.2.0', '0.1.9') < 0)
  })
})
