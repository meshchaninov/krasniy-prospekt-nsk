'use strict'
const fs = require('node:fs')
const http = require('node:http')
const { gzipSync } = require('node:zlib')
const { createHash } = require('node:crypto')
const path = require('node:path')
const dir = path.resolve(__dirname, '../src/rev/dist')
const qa = path.resolve(__dirname, '../src/qa')
const testing = process.argv.includes('--qa')
const port = Number(process.env.PORT || (testing ? 8081 : 8080))
const host = '127.0.0.1:' + port
const origin = 'http://' + host
const formats = { js: 'text/javascript', html: 'text/html; charset=utf-8', json: 'application/json',
  jpg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml', txt: 'text/plain; charset=utf-8', LICENSE: 'text/plain' }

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
    .replace('function size(){', 'let testingViewport64;function size(){')
    .replace('w=Math.round(innerWidth*ratio);h=Math.round(innerHeight*ratio)', code => code + `
      if (testingViewport64) {
        const zoom=ratio/Math.min(devicePixelRatio,1.65)
        w=Math.round(testingViewport64[0]*zoom);h=Math.round(testingViewport64[1]*zoom)
        aspect=testingViewport64[0]/testingViewport64[1]
      }`)
    .replace('function progress(v,t){', 'function progress(v,t){performance.mark(t+" "+Math.round(v));')
    .replace('cube.update(renderer,scene)', 'performance.mark("probe");cube.update(renderer,scene);performance.mark("filtered")')
    .replace('renderer.shadowMap.enabled=true', () =>
      "const storage22=new URLSearchParams(location.search).has('storage22')?readStorage22():null;function readStorage22(){" +
      storage + ";return storage22}\nrenderer.shadowMap.enabled=true")
}
const files = new Set(fs.readdirSync(dir, { withFileTypes: true }).filter(f => f.isFile()).map(f => f.name))
const compressed = new Map()
const versions = new Map()
function fingerprint(file, stat) {
  const key = stat.size + '-' + stat.mtimeMs + '-' + stat.ctimeMs
  if (versions.get(file)?.key !== key) {
    const digest = createHash('sha256').update(fs.readFileSync(file)).digest('base64url')
    versions.set(file, { key, digest })
  }
  return versions.get(file).digest
}
http.createServer((req, res) => {
  if (req.headers.host !== host) return res.writeHead(403).end()
  const url = req.url.split('?')[0]
  const match = /^\/save\/([a-zA-Z0-9_-]{1,24})\/(\d{2,3}\.jpg|info\.json)$/.exec(url)
  if (testing && match && req.method === 'POST' && req.headers.origin === origin) return save(req, res, match)
  if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405).end()
  const file = url === '/' ? 'index.html' : url.slice(1)
  if (!files.has(file)) return res.writeHead(404).end()
  res.setHeader('Content-Type', formats[file.split('.').pop()] || 'application/octet-stream')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  if (testing && file === 'main.js') {
    res.setHeader('Cache-Control', 'no-store')
    return res.end(req.method === 'HEAD' ? undefined : capture())
  }
  const filename = path.join(dir, file)
  const stat = fs.statSync(filename, { throwIfNoEntry: false })
  if (!stat) return res.writeHead(404).end()
  // Binary light fields and traffic already carry an application gzip layer.
  const text = /\.(js|svg|json|html|txt)$/.test(file) && stat.size > 1024
  if (text) res.setHeader('Vary', 'Accept-Encoding')
  const gzip = text && (req.headers['accept-encoding'] || '').split(',').some(token =>
    /^gzip(?:\s*;\s*q=(?:1(?:\.0*)?|0?\.\d*[1-9]\d*))?$/i.test(token.trim()))
  const etag = 'W/"' + fingerprint(filename, stat) + (gzip ? '-gz' : '') + '"'
  res.setHeader('ETag', etag)
  res.setHeader('Cache-Control', 'private, no-cache')
  if (gzip) res.setHeader('Content-Encoding', 'gzip')
  if (req.headers['if-none-match'] === etag) return res.writeHead(304).end()
  if (gzip) {
    const cached = compressed.get(file)
    const body = cached?.etag === etag ? cached.body : gzipSync(fs.readFileSync(filename), { level: 3 })
    if (body !== cached?.body) compressed.set(file, { etag, body })
    res.setHeader('Content-Length', body.length)
    return res.end(req.method === 'HEAD' ? undefined : body)
  }
  res.setHeader('Content-Length', stat.size)
  if (req.method === 'HEAD') return res.end()
  fs.createReadStream(filename).on('error', () => res.destroy()).pipe(res)
}).listen(port, '127.0.0.1', () => console.log(origin + (testing ? '/?pass=tour&study=1&field41=1&w=1920&q=2' : '/')))
