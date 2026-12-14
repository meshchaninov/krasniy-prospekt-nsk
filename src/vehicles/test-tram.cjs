'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
process.chdir(__dirname)
const T=require('../rev/dist/three.core.min.js'),data=require('../rev/dist/map.json')
const {PI,sin,cos,hypot,min,max,abs,exp,sqrt,atan2,floor}=Math,TAU=2*PI,clamp=T.MathUtils.clamp
const V=(x,y,z)=>new T.Vector3(x,y,z),C=c=>new T.Color(c),solids=[],parked=[]
const code=fs.readFileSync('../rev/dist/main.js','utf8')
function part(a,b){
 const i=code.indexOf(a),j=code.indexOf(b,i+1)
 assert(i>=0&&j>i,a)
 return code.slice(i,j)
}
const rail=new T.CatmullRomCurve3(data.tram.map(([x,z])=>V(x,0,z)))
rail.arcLengthDivisions=4096
const {models}=require('./transport.json')
const {fleet,tram,feet,cross}=eval([
 part('function wall(x,z,a){','function poly('),
 part('const lightPhase=','// Service ways'),
 part('function inside(x,z,P)','function noiseTex()'),
 part('const walks=','const roadRoutes20='),
 part('const roadRoutes20=','// Project the approach'),
 fs.readFileSync('tram-service.js','utf8'),
 part('function trafficSystem(models){','const {drive,vehicles}=await'),
 ';({fleet:trafficSystem(models),tram:tram65,feet:onFoot,cross:crossingLocation})'
].join('\n'))
const {tick,cars,overlap}=fleet,v=tram.v
let hits=0,peds=0,stops=0,still=0,stuck=0
const hz=24,seconds=Number(process.argv[2]||420)
for(let i=0;i<seconds*hz;i++){
 const t=i/hz,old=v.at,was=v.dwell
 tick(1/hz,t,null)
 if(!was&&v.dwell)stops++
 if(v.at===old)still++;else still=0
 stuck=max(stuck,still)
 if(process.env.TRACE65&&i%(5*hz)===0)console.log(t,v.at.toFixed(1),v.speed.toFixed(2),cars.filter(c=>overlap(v.bound,c.bound,3)).map(c=>[c.serial,c.path?.id,c.at.toFixed(0)]))
 assert(v.door===0||v.speed===0)
 assert(Number.isFinite(v.bound.x)&&Number.isFinite(v.bound.z))
 for(const c of cars)if(overlap(v.bound,c.bound,0))hits++
 for(const p of feet)if(p.id===3){
   const pos=cross(p,t)
   if(tram.occupied(pos.x,pos.z))peds++
 }
}
console.log({seconds,trips:v.trips,stops,stuck:stuck/hz,hits,peds,position:v.at})
assert.equal(hits+peds,0)
assert(stuck<50*hz)
assert(v.trips>=floor(seconds/200))
assert(stops>=v.trips)
