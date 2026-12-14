// Preserve existing kerb extents. At driveways the lips slope to a
// flush dropped section. Right and left ends of the run are mirrored.
 const cast36=new RoundedBoxGeometry(.941,.09,.154,1,.009)
 const strap36=new RoundedBoxGeometry(.023,.021,.302,1,.003)
 function gutter36(p,a,i,u,at,noise,tone,side){
   const pos=p(u,at,.184+noise)
   instance(cast36,rim,pos.x,pos.y,pos.z,1,1,1,tone,a,1)
   const center=p(u,at-side*.083)
   box(center.x,.176,center.z,.94,.014,.034,0x443930,a,rim,1)
   const edge=p(u,at+side*.076)
   box(edge.x,.179,edge.z,.946,.019,.021,0x423929,a,mat,1)
   // Vertical dark mortar between stones.
   const m=p(u+.4765,at)
   box(m.x,.19,m.z,.014,.053,.119,0x4b453a,a,rim,1)
   let state=42943+i*81
   const r=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
   const n=(i===15||i===16)?52:i%3===1?29:9
   for(let j=0;j<n;j++){
     const t=.004+.013*r()**3
     const d=u+.463- .893*r()**1.7
     const v=at-side*(.097+.123*r()**3)
     if(abs(d-18.386)<.463&&abs(v-1.809)<.191)continue
     const q=p(d,v,.171)
     instance(gritGeo,mat,q.x,q.y,q.z,t,t*(.45+.28*r()),t*(.9+.73*r()),[0x695847,0x443927,0x51443b,0x35312b,0xae977b,0x776c5a][j%6],a+5*r(),2)
   }
   // A short ramp at either end of each continuous run.
   const turn=i===1||i===13?-1:i===10||i===20?1:0
   if(turn){
     const q=p(u+.719*turn,at,.158)
     const rotation=new T.Quaternion().setFromAxisAngle(up,a).multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),-turn*.103))
     instance(cast36,rim,q.x,q.y,q.z,.503,1,1,tone,rotation,1)
   }
 }
