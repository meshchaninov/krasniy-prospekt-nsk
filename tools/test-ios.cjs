'use strict'
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const code=fs.readFileSync(path.join(__dirname,'../src/rev/ios68.js'),'utf8')
const store=new Map()
function start(userAgent,query='',blocked=false){
 const nodes={load:{hidden:true},status:{},retry68:{hidden:true,parentNode:true},world:{addEventListener(type,f){this[type]=f}}}
 const location=new URL('https://example.invalid/'+query+'#tram')
 location.replace=href=>{location.href=href}
 const sessionStorage={
   getItem(key){if(blocked)throw Error('blocked');return store.get(key)},
   setItem:(key,v)=>store.set(key,v),removeItem:key=>store.delete(key)
 }
 const navigator={userAgent,platform:'MacIntel',maxTouchPoints:userAgent==='iPadDesktop'?5:0}
 if(userAgent==='iPadDesktop')navigator.userAgent='Macintosh'
 const view=vm.runInNewContext(code+'\n;({mobile68,safe68,ready68,levels68,loadSet68,reduce68})',{
   navigator,location,sessionStorage,URL,URLSearchParams,$:id=>nodes[id],requestAnimationFrame:setImmediate
 })
 return {...view,location,nodes}
}
async function test(){
 const desktop=start('Macintosh')
 assert(!desktop.mobile68&&!desktop.safe68)
 assert.deepEqual([...desktop.levels68(i=>i)],[0,1,2])
 assert.equal(store.size,0)
 const first=start('iPhone')
 assert(first.mobile68&&!first.safe68)
 assert.deepEqual([...first.levels68(i=>i)],[1,1,2])
 const retry=start('iPhone')
 assert(retry.safe68)
 retry.ready68()
 assert.equal(store.size,0)
 assert(!start('iPhone','',true).safe68)
 const ipad=start('iPadDesktop')
 assert(ipad.mobile68&&!ipad.safe68)
 ipad.ready68()
 assert(start('Macintosh','?ios=safe').safe68)
 const phone=start('Macintosh','?ios=1')
 assert(phone.mobile68&&!phone.safe68)
 phone.nodes.world.webglcontextlost({preventDefault(){}})
 assert(!phone.nodes.retry68.hidden&&!phone.nodes.load.hidden)
 phone.nodes.retry68.onclick()
 assert.equal(phone.location.search,'?ios=safe')
 assert.equal(phone.location.hash,'#tram')
 const image={width:8,height:4,data:new Uint16Array(128).map((_,i)=>i)}
 const t={image,isDataTexture:true}
 phone.reduce68(t,4)
 assert.equal(t.image.data.length,32)
 assert.equal(t.image.data[16],64)
 let active=0,peak=0
 const seen=[]
 await phone.loadSet68([0,1,2,3,4,5],async i=>{
   peak=Math.max(peak,++active)
   await new Promise(setImmediate)
   seen.push(i);active--
 })
 assert.equal(peak,2)
 assert.deepEqual(seen.sort(),[0,1,2,3,4,5])
 console.log('OK · iOS profiles, restart, storage denied, context loss, HDR resizing, texture queue')
}
test().catch(e=>{console.error(e);process.exitCode=1})
