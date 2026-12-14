// Crowd corridors in metres. Optimise the full curve once, so each
// walker passes on one side of a narrow obstacle for the whole approach.
const bundles=new Map(),fixed=solids.slice(),mobile=[]
for(const p of stairs){
 const [x,z,c,s,w]=p
 fixed.push([x-1.07*s,z+1.07*c,c,s,w,1.08])
}
fixed.push([-110.2,18.9,.059,.998,5.03,1.53])
const blockers=fixed.slice()
for(let c of citizens){
 c.motion={x:c.points[0][0],z:c.points[0][1],angle:c.angle,dist:c.offset,walk:0,y:.174,dx:0,dz:0,vx:0,vz:0,hidden:false,free:!!c.path&&c.mode!=='cross'}
 if(!c.path){
  const {x,z}=c.motion
  blockers.push([x,z,1,0,.248,.248])
 }else if(c.mode!=='cross')mobile.push(c)
}
const occupancy=box=>{
 let [x,z,c,s,w,d]=box
 return [x,z,c,s,w,d,Math.abs(w*c)+Math.abs(d*s),Math.abs(d*c)+Math.abs(w*s)]
}
const layout=blockers.map(occupancy)
const sq=(x)=>x*x
const fieldGap=(o,x,z)=>{
 const dx=x-o[0],dz=z-o[1]
 return max(abs(dx*o[2]+dz*o[3])-o[4],abs(dz*o[2]-dx*o[3])-o[5])
}
function fitCorridor(c){
 const line=c.path,len=c.len,l=c.lateral||0,entrance=!!c.door
 const n=Math.ceil(len/(entrance?.36:.72)),delta=len/n
 const ring=entrance?7:13,step=entrance?.133:.218,M=2*ring+1
 const history=[],all=[],nearby=new Set()
 let last=new Float32Array(M),next=new Float32Array(M)
 for(let i=0;i<=n;i++){
   const a=line.getPointAt(i/n),f=line.getTangentAt(i/n),t=i/n
   const row=[],back=new Int16Array(M),zones=[]
   for(const o of layout){
    const range=(entrance?2.25:4.8)
    if(abs(o[0]-a.x)<range+o[6]&&abs(o[1]-a.z)<range+o[7]){
      zones.push(o)
      nearby.add(o)
    }
   }
   for(let j=0;j<M;j++){
     const shift=(j-ring)*step+l,x=a.x+f.z*shift,z=a.z-f.x*shift
     let clear=1.24
     for(let k=0;k<zones.length;k++)clear=min(clear,fieldGap(zones[k],x,z))
     let cost=sq(shift-l)*.197+sq(max(0,.99-clear))*2.4+sq(max(0,.59-clear))*69+sq(max(0,.405-clear))*800
     if(entrance&&t>.6)cost+=sq(shift)*(t-.6)*8600
     let value=1e8,best=j
     for(let prev=max(0,j-3);prev<=min(j+3,M-1);prev++){
       let v=last[prev]+sq((prev-j)*step/delta)*5.22
       if(v<value){best=prev;value=v}
     }
     row.push(V(x,0,z));next[j]=value+cost;back[j]=best
   }
   history.push(back);all.push(row)
   let tmp=last;last=next;next=tmp
 }
 let idx=last.indexOf(min(...last)),pts=[]
 for(let i=n;i>=0;i--){pts[i]=all[i][idx];idx=history[i][idx]}
 for(let j=0;j<5;j++){
  const pass=pts.slice()
  for(let i=1;i<n;i++){
    const q=pts[i].clone().multiplyScalar(.39).addScaledVector(pts[i-1],.305).addScaledVector(pts[i+1],.305)
    let safe=true
    for(const o of nearby)if(fieldGap(o,q.x,q.z)<.423){safe=false;break}
    if(safe)pass[i]=q
  }
  pts=pass
 }
 const p=new T.CatmullRomCurve3(pts)
 p.arcLengthDivisions=max(180,n*4)
 return {path:p,len:p.getLength()}
}
for(const c of mobile){
 let key=c.lateral?c:c.points,b=bundles.get(key)
 if(!b){b=fitCorridor(c);bundles.set(key,b)}
 c.path=b.path;c.len=b.len
 c.edges=fixed.filter(o=>c.path.points.some(p=>abs(o[0]-p.x)<o[4]+o[5]+2.4&&abs(o[1]-p.z)<o[4]+o[5]+2.4))
}
const pairLen=min(citizens[pairStart].len,citizens[pairStart+1].len)
citizens[pairStart].len=citizens[pairStart+1].len=pairLen

