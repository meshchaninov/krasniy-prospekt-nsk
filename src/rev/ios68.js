// Select the mobile budget before any large assets or GPU targets exist.
// The explicit switch lets desktop QA run the same WebGL path.
const platform68=/iPhone|iPad|iPod/.test(navigator.userAgent)||
 (navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
const requested68=new URLSearchParams(location.search).get('ios')
const mobile68=platform68||requested68==='1'||requested68==='safe'
let safe68=requested68==='safe',failed68=false
const launch68='kalinin-68-starting'
const signs68=[]
// Also tolerate the previous index.html while a static host updates its cache.
const retry68=$('retry68')||document.createElement('button')
if(!retry68.parentNode){
 retry68.hidden=true;retry68.className='pill'
 retry68.textContent='Перезапустить в лёгком режиме'
 $('status').after(retry68)
}
if(mobile68){
 // A terminated WebKit process cannot run a context-loss callback. Leave a
 // per-tab marker only for the interval between allocation and first frames.
 try{
   if(!requested68&&sessionStorage.getItem(launch68))safe68=true
   sessionStorage.setItem(launch68,'1')
 }catch{}
}
function recover68(reason){
 if(failed68)return
 failed68=true
 $('load').hidden=false
 $('status').textContent=reason
 retry68.hidden=false
}
retry68.onclick=()=>{
 const url=new URL(location.href)
 url.searchParams.set('ios','safe')
 location.replace(url.href)
}
$('world').addEventListener('webglcontextlost',e=>{
 if(!mobile68)return
 e.preventDefault()
 recover68('Браузер остановил 3D-графику. Перезапустите сцену в облегчённом режиме.')
})
function ready68(){
 if(mobile68)try{sessionStorage.removeItem(launch68)}catch{}
}
function levels68(make){
 if(!mobile68)return [0,1,2].map(make)
 const medium=make(1)
 return [medium,medium,make(2)]
}
function reduce68(t,limit){
 const image=t.image,{width,height}=image
 if(Math.max(width,height)<=limit)return
 let step=1
 while(Math.max(width,height)>step*limit)step*=2
 const w=Math.ceil(width/step),h=Math.ceil(height/step)
 if(t.isDataTexture){
   const pixels=new image.data.constructor(w*h*4)
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
     const src=(y*step*width+x*step)*4
     for(let c=0;c<4;c++)pixels[4*(y*w+x)+c]=image.data[src+c]
   }
   t.image={data:pixels,width:w,height:h}
 }else{
   const b=document.createElement('canvas')
   b.width=w;b.height=h
   const g=b.getContext('2d')
   if(!g)throw Error('Недостаточно памяти для материалов')
   g.drawImage(image,0,0,w,h)
   t.image=b
   if(image instanceof HTMLCanvasElement)image.width=image.height=1
 }
 t.needsUpdate=true
}
async function loadSet68(files,read){
 if(!mobile68)return Promise.all(files.map(read))
 // Avoid retaining a batch of decoded originals while waiting for the GPU.
 let next=0
 async function worker(){
   while(next<files.length){
     const i=next++
     await read(files[i])
     if(i%5===0)await new Promise(requestAnimationFrame)
   }
 }
 await Promise.all([worker(),worker()])
}
