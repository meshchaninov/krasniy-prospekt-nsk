'use strict'
const fs = require('node:fs')
const http = require('node:http')
const path = require('node:path')
const dir = path.resolve(__dirname, '../src/rev/dist')
const qa = path.resolve(__dirname, '../src/qa')
const testing = process.argv.includes('--qa')
const port = Number(process.env.PORT || (testing ? 8081 : 8080))
const host = '127.0.0.1:' + port
const origin = 'http://' + host
const formats = { js: 'text/javascript', html: 'text/html; charset=utf-8', json: 'application/json',
  jpg: 'image/jpeg', webp: 'image/webp', txt: 'text/plain; charset=utf-8', LICENSE: 'text/plain' }

if (!fs.existsSync(path.join(dir, 'main.js'))) throw Error('Сначала выполните node tools/build.cjs')

// Only a separate local QA process accepts captures from its own page.
function save(req, res, match) {
  let bytes = 0
  const chunks = []
  req.on('data', chunk => {
    bytes += chunk.length
    if (bytes > 20_000_000) return req.destroy()
    chunks.push(chunk)
  })
  req.on('end', async () => {
    try {
      const folder = path.join(qa, 'shots', match[1])
      await fs.promises.mkdir(folder, { recursive: true })
      await fs.promises.writeFile(path.join(folder, match[2]), Buffer.concat(chunks))
      res.writeHead(204).end()
    } catch {
      res.writeHead(500).end()
    }
  })
}
function capture() {
  const game = fs.readFileSync(path.join(dir, 'main.js'), 'utf8')
  const study = fs.readFileSync(path.join(qa, 'capture.js'), 'utf8')
  const storage = fs.readFileSync(path.join(qa, 'storage22.js'), 'utf8')
  return game.replace(/requestAnimationFrame\(loop\)\s*$/, () => study)
    .replace('renderer.shadowMap.enabled=true', () =>
      "const storage22=new URLSearchParams(location.search).has('storage22')?readStorage22():null;function readStorage22(){" +
      storage + ";return storage22}\nrenderer.shadowMap.enabled=true")
}
const files = new Set(fs.readdirSync(dir, { withFileTypes: true }).filter(f => f.isFile()).map(f => f.name))
http.createServer((req, res) => {
  if (req.headers.host !== host) return res.writeHead(403).end()
  const url = req.url.split('?')[0]
  const match = /^\/save\/([a-zA-Z0-9_-]{1,24})\/(\d{2,3}\.jpg|info\.json)$/.exec(url)
  if (testing && match && req.method === 'POST' && req.headers.origin === origin) return save(req, res, match)
  if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405).end()
  const file = url === '/' ? 'index.html' : url.slice(1)
  if (!files.has(file)) return res.writeHead(404).end()
  res.setHeader('Content-Type', formats[file.split('.').pop()] || 'application/octet-stream')
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  if (req.method === 'HEAD') return res.end()
  if (testing && file === 'main.js') return res.end(capture())
  fs.createReadStream(path.join(dir, file)).on('error', () => res.destroy()).pipe(res)
}).listen(port, '127.0.0.1', () => console.log(origin + (testing ? '/?pass=tour&study=1&field41=1&w=1920&q=2' : '/')))
