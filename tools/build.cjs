'use strict'
const fs = require('node:fs')
const path = require('node:path')
const { execFileSync } = require('node:child_process')

const root = path.resolve(__dirname, '..')
const src = path.join(root, 'src')
const target = path.join(src, 'rev', 'dist')
const run = file => {
  console.log('→', file)
  execFileSync(process.execPath, [path.join(src, file)], { cwd: src, stdio: ['ignore', 'pipe', 'inherit'] })
}

fs.mkdirSync(target, { recursive: true })
for (const entry of fs.readdirSync(path.join(root, 'assets'))) {
  fs.copyFileSync(path.join(root, 'assets', entry), path.join(target, entry))
}
for (const entry of ['three.core.min.js', 'three.module.min.js', 'LICENSE', 'map.json']) {
  fs.copyFileSync(path.join(src, 'kalinin', 'dist', entry), path.join(target, entry))
}
run('vehicles/build.cjs')
run('rev/bake47.cjs')
run('rev/bake52.cjs')
run('rev/build.cjs')
if (process.argv.includes('--offline')) run('rev/offline.cjs')
console.log('✓ src/rev/dist')
