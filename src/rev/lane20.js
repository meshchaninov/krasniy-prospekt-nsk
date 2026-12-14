// Project the approach curves onto a common station axis. Offsets are positive
// on the right when facing away from the centre of the island.
function approaches20(routes){
 const arms=[]
 for(let [dx,dz,ids] of [[.153,.988,[7,2,3,10,6]],[-.153,-.988,[8,2,3,9]],[1,-.686,[9,5,4,6]],[-1,.686,[8,10,5,4,7]]]){
  let L=hypot(dx,dz);dx/=L;dz/=L
  let point=(t,h)=>[t*dx-h*dz,t*dz+h*dx]
  let offsets=ids.map(id=>{
   let r=routes[id],a=r.sample(0),b=r.sample(r.L),i=(a[0]-b[0])*dx+(a[1]-b[1])*dz>0?0:r.L,step=i?-1:1
   const values=[]
   let prev=null
   for(;i>=0&&i<=r.L;i+=step){
    const [x,z]=r.sample(i),t=x*dx+z*dz,h=z*dx-x*dz
    if(t<65)break
    if(prev)for(let j=Math.ceil(t);j<=prev[0];j++)values[j]=h+(prev[1]-h)*(j-t)/(prev[0]-t)
    prev=[t,h]
   }
   return values
  })
  arms.push({ids,dx,dz,point,at:t=>offsets.map(v=>v[t])})
 }
 return arms
}
function ribbons20(arm,i,t){
 const [a,b,c,d,e]=arm.at(t),mid=(l,r)=>(l+r)*.5
 // The northern boulevard tapers from three inbound lanes to two wider
 // running lanes and a narrow auxiliary lane alongside the planted island.
 if(i===1)return [[a,b,min(b+3.42,-10.6)],[c,mid(c,d),d]]
 if(i===2)return [[a,mid(a,b),b],[c,mid(c,d),d]]
 // The south-west approach has room for the five running paths across
 // the two carriageways. The bus rounds off the tighter inside bend.
 if(i===3)return [[a,b,c],[d,e]]
 return [[a,(2*a+b)/3,(a+2*b)/3,b],[c,d,e,e-3.38]]
}
function tread20(wheels){
 for(const [i,arm] of pavement20.entries()){
  const first=[91,94,102,105][i]
  let tracks=[]
  for(let t=first;t<=496;t++){
   let k=0
   for(let bank of ribbons20(arm,i,t))for(let h of bank){
    if(i===1&&k===4&&t<174){k+=2;continue}
    for(let side of [-1,1]){
     const line=tracks[k]??=[]
     const drift=.071*sin(.183*t+k)+.054*sin(t*.085+k*.44)
     line.push(arm.point(t,h+.809*side+drift));k++
    }
   }
  }
  for(let line of tracks)if(line)wheels(line)
 }
}
function linework20(draw){
 for(const [i,arm] of pavement20.entries()){
  // Keep both the crossing and the braking area ahead of it unpainted.
  const start=[105,109,119,130][i]
  function seams(t){
   const banks=ribbons20(arm,i,t),separators=[]
   for(let j=0;j<banks.length;j++){
    let bank=banks[j]
    for(let k=1;k<bank.length;k++){
     let v=(bank[k]+bank[k-1])*.5
     if(i===1&&j===0&&k===2)v=t<174?null:bank[1]+1.68
     // Keep the wider route 95 body away from the nearest stripe.
     if(i===0&&j===1&&k<3)v+=k===1?.064:-.11
     separators.push(v)
    }
   }
   if(i===0||i===3){
    const centre=(banks[0].at(-1)+banks[1][0])*.5
    separators.push(centre-.137,centre+.137)
   }
   return separators
  }
  for(let t=start;t<490;t+=3){
   const a=seams(t),b=seams(t+3)
   for(let k=0;k<a.length;k++){
    if(a[k]==null||b[k]==null)continue
    const central=(i===0||i===3)&&k>=a.length-2
    if(!central&&(t-start)%9!==0)continue
    const p=arm.point(t,a[k]),q=arm.point(t+3,b[k])
    if(walks.some(P=>inside(...p,P)||inside(...q,P)))continue
    let w=.136+.008*sin(k*4.31+.059*t)
    draw(p,q,w,central,i,k)
   }
  }
 }
}
