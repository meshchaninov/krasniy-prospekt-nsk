'use strict'
const fs=require('fs'),path=require('path')
module.exports=function(src,dist){
 const file=name=>path.join(__dirname,name),read=name=>fs.readFileSync(file(name),'utf8')
 const splice=(start,end,body)=>{
  let a=src.indexOf(start),b=src.indexOf(end,a)
  if(a<0||b<0)throw Error('transport marker '+start+' or '+end+' absent')
  src=src.slice(0,a)+body+'\n'+src.slice(b)
 }
 splice('const parked=[]','// Monument.',read('parking.js'))
 splice('// Assemble a vehicle','flush()\nconst drops=',read('traffic.js')+'\n'+read('runtime.js').replace('__TRANSPORT_INDEX__',read('transport.json')))
 // Move four original pole bases to their curb faces clear of the swept paths.
 src=src.replace('let outer=P(a,89,6.7);mast','let outer=P(a,89,6.7);if(Math.hypot(outer.x-79.78,outer.z+41.74)<.2)outer.set(88,6.7,-34);if(Math.hypot(outer.x+78.58,outer.z-39.54)<.2)outer.set(-83.2,6.7,36.5);mast')
   .replace('[[91,-43],[292,-180],7]','[[94,-40],[292,-180],7]')
   .replace('[-1,92,3.29,0]','[-4.5,95,3.29,0]')
 fs.copyFileSync(file('transport.bin'),path.join(dist,'transport.bin'))
 return src
}

