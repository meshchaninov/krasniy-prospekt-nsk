'use strict'
const fs = require('node:fs')
const path = require('node:path')
const { execFileSync } = require('node:child_process')
const assert = require('node:assert/strict')
const dir = path.resolve(__dirname, '../src/rev/dist')
const read = name => fs.readFileSync(path.join(dir, name), 'utf8')
const scene = read('main.js')
assert.match(scene, /loadAsync\('Razliv-12.svg'\)/)
assert.match(read('Razliv-12.svg'), /<svg/)
assert(scene.length < 2500000, 'Keep large resources outside the main module')
const files = new Set(fs.readdirSync(dir))

for (const name of files) {
  const file = path.join(dir, name)
  assert(fs.statSync(file).size > 0, name)
  if (name.endsWith('.js')) execFileSync(process.execPath, ['--check', file])
  if (name.endsWith('.json')) JSON.parse(read(name))
}

const refs = [...(scene + read('index.html').replace(/download="[^"]+"/g, "")).matchAll(/["'](?:\.\/)?([a-zA-Z][\w.-]{0,80}\.(?:webp|hdr|bin|jpg|js|json|txt))["']/g)]
for (const key of ['road', 'grass', 'concrete', 'tiles', 'paving']) {
  for (const map of ['diff', 'nor', 'arm']) refs.push([null, key + '_' + map + '.jpg'])
}
assert(refs.length > 45)
for (const [, name] of refs) assert(files.has(name), 'Missing ' + name)
assert.deepEqual(JSON.parse(read('map.json')).origin, [55.05942, 82.912506])
assert.match(read('index.html'), /type="module" src="main.js"/)
const settings = read('index.html').match(/<aside id="panel"[^>]*>([\s\S]*?)<\/aside>/)[1]
for (const id of ['panel40', 'o-quality', 'o-hdr', 'info']) {
  assert.equal(settings.split('id="' + id + '"').length, 2, 'Missing or duplicate control ' + id)
}
assert.doesNotMatch(settings, /id="(?:film51|looks51|tune51)"/)
assert.doesNotMatch(scene, /\$\('o-(?!quality'|hdr')/)
assert.match(scene, /profile51:5,amount51:100/)
assert.match(scene, /requestAnimationFrame\(loop\)\s*$/)
const fleet = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../src/vehicles/transport.json')))
for (const lod of [0, 1, 2]) assert(fleet.sections.some(row => row[1] === lod))
console.log('OK ·', files.size, 'files ·', refs.length, 'asset references · 3 vehicle LODs')
