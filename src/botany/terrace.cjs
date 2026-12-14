const fs=require('node:fs'),path=require('node:path')
module.exports=(src,distPath)=>{
 const get=f=>fs.readFileSync(path.join(__dirname,f+'.js'),'utf8').replace(/\r/g,'')
 const rep=(old,now)=>{
   if(!src.includes(old))throw Error('terrace: missing '+old)
   src=src.replace(old,()=>now)
 }
 const put=(start,end,now)=>{
   const i=src.indexOf(start),j=src.indexOf(end,i+1)
   if(i<0||j<=i)throw Error('terrace: missing '+start+' -> '+end)
   src=src.slice(0,i)+now+'\n'+src.slice(j)
 }
 rep('const center=[.6,-1.1]','const center=[.6,-1.1]\n'+get('terraceStone'))
 put('function ring(radius,y,material', 'ring(46,.145,stone)',get('terraceSod'))
 put('for(let [r,y] of [[46,.13]','const ramps=',get('terraceCoping'))
 rep('for(let a of ramps){','polishCoping(graniteStep)\n for(let a of ramps){')
 rep('w,.026,.028,0xcac5b9,mat,1','w-.006,.021,.028,0xb8b5a9,graniteStep,1')
 put('// Tapered curved blades',' seed=save',get('terraceBlades'))
 rep('function draw(dt){','function draw(dt){\n updateSward()')
 return src
}
