const fs=require('fs'),path=require('path')
process.chdir(__dirname)
const dir='dist/',out=path.resolve('../../outputs/Kalinin-Square.html')
const assets=fs.readdirSync(dir).filter(f=>!f.endsWith('html')&&!f.endsWith('.js'))
const sources=['three.core.min.js','three.module.min.js','RGBELoader.js','RoundedBoxGeometry.js','output.js','main.js']
const entries=[...assets,...sources].map(name=>[name,fs.readFileSync(dir+name).toString('base64')])
let doc=fs.readFileSync(dir+'index.html','utf8').replace(/<script type=importmap>.*?<\/script>/,'')
doc=doc.replace(/<link data-start64[^>]+>/g,'')
doc=doc.replace('src="avenue.jpg"','src="data:image/jpeg;base64,'+fs.readFileSync(dir+'avenue.jpg').toString('base64')+'"')
const js=String.raw`
(async()=>{
let ownScript=document.currentScript
const urls=new Map(),decoder=new TextDecoder()
for(const pair of embedded){
 const [file,payload]=pair
 const bytes=Uint8Array.fromBase64?Uint8Array.fromBase64(payload):(()=>{const bin=atob(payload),b=new Uint8Array(bin.length);for(let i=0;i<b.length;i++)b[i]=bin.charCodeAt(i);return b})()
 let mime=({js:'text/javascript',txt:'text/plain;charset=utf-8',json:'application/json;charset=utf-8',jpg:'image/jpeg',webp:'image/webp',LICENSE:'text/plain;charset=utf-8'})[file.split('.').pop()]||'application/octet-stream'
 if(file.endsWith('.svg'))mime='image/svg+xml'
 let data=bytes
 if(file.endsWith('.js')){
 let src=decoder.decode(bytes)
 for(const [name,address] of urls){
 if(!name.endsWith('.js'))continue
 for(let quote of ["'",'"'])src=src.split(quote+'./'+name+quote).join(quote+address+quote)
 }
 if(file!=='three.core.min.js'&&file!=='three.module.min.js')src=src.replace(/from\s*['"]three['"]/g,()=> "from '"+urls.get('three.module.min.js')+"'")
 if(file==='main.js'){
 src=src.replaceAll("fetch('","fetch(localFile('").replace(/fetch\(localFile\('([^']+)'\)/g,(_,f)=>"fetch(localFile('"+f+"'))").replace('loadAsync(f)','loadAsync(localFile(f))')
 src=src.replace("loadAsync('Razliv-12.svg')","loadAsync(localFile('Razliv-12.svg'))")
   .replace('loader.loadAsync(f)','loader.loadAsync(localFile(f))')
 src='const localFile=n=>window.__rainAsset(n);\n'+src
 }
 data=src
 }
 urls.set(file,URL.createObjectURL(new Blob([data],{type:mime})))
 pair[1]=null
}
// The assets have been decoded. Drop the data carriers before initializing WebGL.
embedded.length=0
ownScript?.remove();ownScript=null
window.__rainAsset=n=>{if(!urls.has(n))throw new Error('Нет файла '+n);return urls.get(n)}
for(let a of document.querySelectorAll('a[href]'))if(urls.has(a.getAttribute('href')))a.href=urls.get(a.getAttribute('href'))
const links=new Set([...document.querySelectorAll('a[href]')].map(a=>a.href))
try{
 await import(urls.get('main.js'))
}finally{
 // All model, image, data and module requests use top-level await. Keep attribution downloads available.
 for(const url of urls.values())if(!links.has(url))URL.revokeObjectURL(url)
 urls.clear();delete window.__rainAsset
}
})().catch(e=>{console.error(e);document.getElementById('status').textContent='Ошибка при запуске. '+e.message})
`
doc=doc.replace('<script type="module" src="main.js"></script>',()=>'<script>const embedded='+JSON.stringify(entries.filter(([n])=>n!=='avenue.jpg'))+';\n'+js+'</script>')
fs.mkdirSync(path.dirname(out),{recursive:true})
fs.writeFileSync(out,doc)
console.log(out,fs.statSync(out).size,'bytes')


