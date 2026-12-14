process.chdir(__dirname)
const fs=require('fs'),T=require('../kalinin/dist/three.core.min.js'),{models}=require('./transport.json')
const src=fs.readFileSync('../kalinin/dist/main.js','utf8'),{PI,sin,cos,hypot,max,min,sqrt,abs,floor,atan2}=Math,TAU=2*PI,clamp=T.MathUtils.clamp
const C=c=>new T.Color(c),V=(x,y,z)=>new T.Vector3(x,y,z),solids=[],paint={},box=()=>{}
const data=require('../kalinin/dist/map.json');const park=fs.readFileSync('parking.js','utf8')
let sim=eval("'use strict';"+src.slice(src.indexOf('let seed='),src.indexOf('function progress'))+src.slice(src.indexOf('function wall('),src.indexOf('function poly('))+src.slice(src.indexOf('function inside('),src.indexOf('function noiseTex'))+src.slice(src.indexOf('const walks='),src.indexOf('let plane='))+park+fs.readFileSync('traffic.js','utf8')+'\n;({s:trafficSystem(models),inside,walks})')
let {s:{cars,moving,routes,tick,overlap},walks,inside}=sim
// Test clearance against the revised outer kerbs in the assembled renderer.
const revised=fs.readFileSync('../rev/dist/main.js','utf8')
walks=JSON.parse(revised.split('const walks=')[1].split('\n]\n')[0]+'\n]')
console.log('N',cars.length,moving.length)
for(let v of cars.filter(v=>v.bus||!v.path))console.log(v.serial,v.type,...Object.values(v.bound).map(x=>x.toFixed(2)))
for(let r of routes){
 let spots=[]
 for(let j=0;j<r.L;j+=1){
  let {x,z,s,c}=r.pose(j)
  if(hypot(x,z)>295)continue
  if(walks.some(p=>inside(x+1.3*c,z-1.3*s,p)||inside(x-1.3*c,z+1.3*s,p)))spots.push([x,z])
 }
 if(spots.length)console.log('curb',r.id,spots.length,spots[0],spots.at(-1))
}
let duration=+(process.argv[2]||130),hz=Number(process.argv[3]||24),dt=1/hz,total=0,red=0,all=0
for(let v of moving)v.prevAt=v.at
for(let i=0;i<duration/dt;i++){
 let t=i*dt,start=process.hrtime.bigint();tick(dt,t,null)
 total+=Number(process.hrtime.bigint()-start)/1e6
 for(let v of moving){
  for(let [stop,off] of v.path.lights)if(v.prevAt+v.bound.l<stop&&v.at+v.bound.l>=stop){
   all++;if((t+(off?34:0))%68>=32)red++
  }
  v.prevAt=v.at
 }
 if(i%hz===0){
  for(let v of moving)for(let u of cars)if(v!==u&&overlap(v.bound,u.bound,0))throw Error('overlap '+v.serial+' '+u.serial)
 }
 if(i%(20*hz)===0)console.log(t, 'moving',moving.filter(v=>v.speed>.5).length,'avg',moving.reduce((a,v)=>a+v.speed,0)/moving.length)
}
console.log('Mean physics step ms',total*dt/duration, 'signal crossings',all,'red',red)
for(let v of moving)if(v.dist<duration*2.55)console.log('blocked',v.serial,v.path.id,v.dist.toFixed(1),v.bound.x.toFixed(1),v.bound.z.toFixed(1))

for(let g of sim.s.gates){
 let occ=g.map(q=>q.path.users.filter(v=>v.at-v.bound.l<q.end+5&&v.at+v.bound.l>q.start-6).map(v=>[v.serial,v.at.toFixed(1),v.speed.toFixed(2)]))
 console.log('g',JSON.stringify(g.map(({start,end,red,path})=>[path.id,start,end,red])),JSON.stringify(occ))
}
for(let v of moving)if(v.speed<.1){
 let b=v.path.pose(v.at+.12);b.l=v.bound.l;b.w=v.bound.w
 for(let u of cars)if(u!==v&&overlap(b,u.bound,.12))console.log('near',v.serial,u.serial,v.path.id,u.path?.id)
}
let poles=[]
for(let i=0;i<10;i++){
 let a=i*TAU/10+.16
 let x=.6+89*sin(a),z=-1.1+89*cos(a)
 poles.push(hypot(x-79.78,z+41.74)<.2?[88,-34]:hypot(x+78.58,z-39.54)<.2?[-83.2,36.5]:[x,z])
}
for(let [p,q,n] of [[[5,115],[37,323],6],[[37,117],[69,330],7],[[-36,-102],[-69,-298],6],[[12,-92],[-18,-295],6],[[-90,44],[-264,162],7],[[-85,70],[-255,185],6],[[94,-40],[292,-180],7],[[73,-71],[271,-205],6],[[-89,-46],[-275,-110],6]])for(let i=0;i<=n;i++)poles.push([p[0]+(q[0]-p[0])*i/n,p[1]+(q[1]-p[1])*i/n])
for(let p of poles)if(p[0]===-52.5&&p[1]===-200){p[0]-=4.04*33/hypot(33,196);p[1]-=4.04*196/hypot(33,196)}
for(let p of poles)if(Math.abs(p[0]-7)<.01&&Math.abs(p[1]+125.833)<.01){p[0]=10.48;p[1]=-126.52}
poles.push([33,89],[-4.5,95],[-35,-90],[7,-95],[-78,68],[-94,44],[81,-68],[91,-42],[-90,-36])
for(let [x,z] of poles)for(let r of routes){
 let bus=[4,5,10].includes(r.id),l=bus?6.22:2.5,w=bus?1.515:1.11
 let nearest=r.nearest(x,z)
 for(let s=nearest-l;s<nearest+l;s+=.4){
  let o=r.pose(s)
  if(overlap({...o,l,w},{x,z,l:.25,w:.25,s:0,c:1},.05)){console.log('pole collision',r.id,x.toFixed(2),z.toFixed(2));break}
 }
}




