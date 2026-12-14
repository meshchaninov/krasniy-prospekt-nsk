'use strict'
const fs = require('node:fs')
const path = require('node:path')
const { execFileSync, execFile } = require('node:child_process')
const generate = require('node:util').promisify(execFile)
const { createHash } = require('node:crypto')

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
// The expensive offline generators are deterministic. Do not use mtimes,
// since a branch switch can restore inputs with different contents.
const cache = path.join(root, 'outputs', 'bakes.json')
const hash = names => {
  const h = createHash('sha256').update(process.version)
  for (const file of names) h.update(file).update(fs.readFileSync(path.join(src, file)))
  return h.digest('hex')
}
let stamps = {}
try { stamps = JSON.parse(fs.readFileSync(cache, 'utf8')) || {} } catch {}
async function bake(script, inputs, outputs) {
  const fingerprint = hash([script, ...inputs])
  const last = stamps[script]
  if (!process.argv.includes('--force') && last?.input === fingerprint &&
      outputs.every(file => fs.existsSync(path.join(src, file))) && last.output === hash(outputs)) {
    console.log('✓', script, '(cache)')
    return
  }
  console.log('→', script)
  await generate(process.execPath, [path.join(src, script)], { cwd: src, windowsHide: true })
  stamps[script] = { input: fingerprint, output: hash(outputs) }
}
const map = ['rev/dist/map.json', 'rev/dist/district.json']
module.exports = Promise.all([
  bake('vehicles/build.cjs', [], ['vehicles/transport.bin', 'vehicles/transport.json']),
  bake('rev/bake47.cjs', [...map, 'rev/emit47.json'], ['rev/dist/night47.bin']),
  bake('rev/bake52.cjs', map, ['rev/dist/transport52.bin'])
]).then(() => {
  fs.mkdirSync(path.dirname(cache), { recursive: true })
  fs.writeFileSync(cache, JSON.stringify(stamps))
  run('rev/build.cjs')
  if (process.argv.includes('--offline')) run('rev/offline.cjs')
  console.log('✓ src/rev/dist')
})
