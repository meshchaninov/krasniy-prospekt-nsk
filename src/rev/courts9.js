// Imperfect cast edges, occasional surface channels and worn lane paint.
{
 const save=seed;seed=418909
 const rim=standard(0xe4d9c6,.824,0,{map:tex.concrete_diff,normalMap:tex.concrete_nor,normalScale:new T.Vector2(.39,.39)})
 const drainMetal=standard(0xfff6ef,.58,.589,{normalMap:tex.concrete_nor,normalScale:new T.Vector2(.18,.18)})
 const strip=standard(0xfff8dc,.764,.042,{map:tex.concrete_diff})
 strip.onBeforeCompile=s=>{
   s.uniforms.flake9={value:noise}
   s.fragmentShader='uniform sampler2D flake9;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    vec3 age=texture2D(flake9,vMapUv*1.29).rgb;
    diffuseColor.rgb*=.84+age.b*.64;
   `)
 }
 const safe=(x,z,r)=>walks.some(P=>inside(x,z,P))&&!data.buildings.some(b=>inside(x,z,b.p))&&!solids.some(([a,b,c,s,w,d])=>abs((x-a)*c+(z-b)*s)<w+r&&abs((z-b)*c-(x-a)*s)<d+r)
 for(let [id,,points] of serviceWays9){
  if(!['1580762350','136400676','66985226','80629406','242790888','379060733','136400675','33338557','112785810','115389078'].includes(id))continue
  let width=id==='112785810'?5.8:id==='1580762350'?3.71:id==='66985226'?4.1:3.68+.95*((Number(id)*.63841)%1)
  pathLines(points,({p,b,a,len},index)=>{
   if(len<11)return
   const side=index%2?1:-1,at=side*(width*.5+.061)
   const pieces=floor((len-6)/.953)
   for(let i=0;i<pieces;i++){
    let u=3+(i+.5)*.953
    if(i%13>=11||i<1||i>pieces-2)continue
    const v=p(u,at)
    if(max(abs(v.x),abs(v.z))>224||!safe(v.x,v.z,.61)||data.parking.some(P=>inside(v.x,v.z,P)))continue
    b(u,.179+range(-.004,.004),at,.941,.035,.142,pick([0xb1ada6,0xc3bcb1,0xa39d95,0x9a9590]),rim,1)
    if(i%4===2){
     const mark=p(u+.211,at-side*.091)
     instance(gritGeo,mat,mark.x,.175,mark.z,.046,.008,.029,0x88755d,a+range(-.8,.8),2)
    }
   }
   // Slotted cover set in iron angle section.
   const n=len*.68,v=side*(width*.5-.241),o=p(n,v)
   if(max(abs(o.x),abs(o.z))>211||!safe(o.x,o.z,.63))return
   b(n,.174,v,.87,.008,.357,0x201d1b,mat,1)
   for(let s of [-1,1]){
    b(n,.183,v+s*.17,.873,.012,.038,0x726757,drainMetal,1)
    b(n+s*.417,.183,v,.037,.012,.337,0x756d66,drainMetal,1)
   }
   for(let j=-9;j<=9;j++)b(n+j*.042,.181,v,.023,.013,.309,0x696663,drainMetal,1)
   b(n,.184,v,.858,.012,.016,0x827666,drainMetal,1)
   for(let j=0;j<12;j++){
    let r=p(n+range(-.61,.61),v+side*range(.06,.246))
    instance(gritGeo,mat,r.x,.18,r.z,.013,.009,.034,pick([0x776046,0x695a42,0x8f7a5f]),range(-1,2),2)
   }
  })
 }
 // Edge of mapped parking, outside the parked car envelopes.
 for(let [A,B,side] of [[[138.4,-145.7],[196.86,-184.17],1],[[159.5,-138.3],[207.93,-171.4],-1],[[111.1,-111.16],[143.8,-133.21],1],[[-205.8,103.3],[-195.03,96.22],1]]){
   const {p,b,len}=edge(A,B),num=floor(len/2.83),w=len/num
   for(let i=0;i<num;i++){
    const t=(i+.5)*w,s=-side*.24,r=p(t,s)
    if(!safe(r.x,r.z,.39))continue
    b(t,.216,s,1.718,.096,.18,0x464240,rim,1)
    b(t,.276,s,1.642,.044,.126,0x383630,mat,1)
    for(let j of [-1,1]){
     b(t+.567*j,.299,s,.237,.006,.102,0xbb9648,strip,1)
     b(t+.567*j,.261,s+.086*side,.235,.059,.018,0xcdaf52,strip,1)
    }
   }
 }
 const ledge=edge([-127.92,-181.44],[-118.64,-121.51])
 for(let j=0;j<9;j++){
  const t=j*6.7+2.94
  if(j===5)continue
  for(let i=0;i<13;i++){
    if(rnd()>.934)continue
    ledge.b(t,.175,.442+i*.276,.089,.009,range(.226,.271),0xbeb4a1,strip,1)
  }
 }
 seed=save
}
