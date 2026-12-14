// The overhead is an interpretation of the mapped approaches, with contacts
// suspended on the same supports used by the lighting and collision models.
{
 const P=(a,r,h)=>V(sin(a)*r+.6,h,cos(a)*r-1.1)
 const uprights=[],edges=[]
 const polePlan=/* street pole plan */ null
 const steel=0x666b6a,zinc=0x90918c,oxide=0x454746,ebony=0x2b2824
 const nut=new T.CylinderGeometry(1,1,1,6)
 function clampBar(a,b,r,c=steel){
   const d=b.clone().sub(a),mid=mixAt(a,b,.5)
   instance(nut,metal,mid.x,mid.y,mid.z,r,d.length(),r,c,q.setFromUnitVectors(up,d.normalize()),1)
 }
 const above=(p,h)=>V(p.x,h,p.z)
 const mixAt=(p,q,u)=>p.clone().lerp(q,u)
 const slant=(p,q)=>atan2(p.z-q.z,q.x-p.x)
 const gauge=(x,z)=>hypot(x-.6,z+1.1)
 const grip=new T.CylinderGeometry(.91,1,1,12)
 const stem=new T.CylinderGeometry(.69,1,1,12)
 const cap=new T.CylinderGeometry(.6,1,1,12)
 const addR=(x,y,z,r,h,c,m=metal)=>instance(nut,m,x,y,z,r,h,r,c,0,1)
 function bead(p,r,c){addR(p.x,p.y,p.z,r,1.56*r,c)}
 // A single continuous strip of tube faces per conductor. Five-sided wires
 // with shared joints avoid the flared ends and gaps of stacked cylinders.
 const xyz=[],nrm=[],rgb=[],ix=[],pathRadius=[]
 function strand(points,r,col){
   const tint=C(col),sides=5
   for(let j=0;j<points.length;j++){
     const a=points[j],d=points[min(points.length-1,j+1)].clone().sub(points[max(0,j-1)]).normalize()
     const u=V(d.z,0,-d.x).normalize(),v=d.clone().cross(u)
     for(let k=0;k<sides;k++){
       const t=TAU*k/sides,n=u.clone().multiplyScalar(cos(t)).addScaledVector(v,sin(t))
       const i=xyz.length/3,b=(k===sides-1?i-sides+1:i+1)
       xyz.push(a.x+n.x*r,a.y+n.y*r,a.z+n.z*r)
       nrm.push(n.x,n.y,n.z);rgb.push(tint.r,tint.g,tint.b);pathRadius.push(r)
       if(j)ix.push(i-sides,b-sides,b,b,i,i-sides)
     }
   }
 }
 function span(a,b,sag,r,c,stops=[]){
   const d=a.distanceTo(b)
   if(d<.018)return
   const n=clamp(Math.ceil(d/4.1),2,13)
   const gaps=Array.from({length:n+1},(_,i)=>i/n).concat(stops).sort((a,b)=>a-b)
   let row=[]
   for(let t of gaps){
     let p=mixAt(a,b,t)
     p.y-=4*sag*t*(1-t)
     if(!row.length||row.at(-1).distanceToSquared(p)>.000001)row.push(p)
   }
   strand(row,r,c)
 }
 function mast(x,z,a,pair=false,turn=1){
   const {p,b,block}=wall(x,z,a)
   block(0,0,.32,.32)
   const id=uprights.length,body=V(x,7.34,z)
   uprights.push(body)
   instance(stem,concrete,x,5.87,z,.145,7.83,.145,id%3?0xa6a7a4:0x979998)
   instance(grip,concrete,x,1.44,z,.187,2.88,.187,id%4?0xb6b2aa:0xa19d99)
   instance(cap,metal,x,9.808,z,.123,.099,.123,steel)
   for(const y of [.239,.312,2.817,2.876,6.98,7.315,7.595,9.36,9.54])
     addR(x,y,z,y<3?.196:y<8?.139:.122,y<3?.049:.059,y<3?0x575959:steel)
   // A grounded access door with folded lip, fasteners and a conduit rising
   // to the insulated cable clamps. All fittings sit on the original shaft.
   b(0,1.092,.176,.196,.532,.039,0x494c4d,metal,1)
   b(0,1.092,.2,.164,.491,.019,0x858986,metal,1)
   b(0,1.356,.196,.195,.028,.064,0x575a58,metal,1)
   for(let j of [-1,1])for(let l of [-1,1])bead(p(j*.062,.212,1.092+l*.214),.011,0x393e3d)
   for(let j=0;j<3;j++)b(0,1.22+j*.023,.212,.084,.008,.008,0x444845,metal,1)
   const foot=p(-.059,-.133,2.78),head=p(-.052,-.10,7.66)
   clampBar(foot,head,.018,0x383c3b)
   for(let y of [3.04,4.66,6.88])addR(x,y,z,y<4?.151:.142,.03,0x5e625e)
   for(let side of pair?[-1,1]:[turn]){
     let last=p(0,0,9.43)
     for(let j=1;j<=9;j++){
       let t=j/9,q=p(side*(2.63*t*t+.12*t),0,9.43+2.71*t-1.205*t*t)
       bar(last,q,.046,0x868985)
       if(j===9)clampBar(mixAt(last,q,.16),mixAt(last,q,.48),.062,oxide)
       last=q
     }
     b(side*2.81,10.944,0,1.076,.12,.368,0x606462,metal)
     b(side*2.835,10.878,0,1.019,.031,.344,0x252728,metal)
     b(side*2.906,10.856,0,.82,.023,.292,0xffecd4,light)
     for(let k=0;k<6;k++)b(side*(2.48+.101*k),11.024,0,.038,.048,.33,0x525755,metal,1)
   }
   return body
 }
 for(let i=0;i<10;i++){
   // The tram loop is eccentric. Three former evenly spaced lamp sites
   // lay between the rails or in the tram envelope. Stay on the stone apron.
   const a=.16+i*TAU/10,turn=a+(i===5?.115:0)
   const base=P(turn,i===1?42.66:i===2?44.25:45.36,7.34)
   mast(base.x,base.z,turn,true)
   let outer=P(a,89,6.7);/* curb corrections */
   mast(outer.x,outer.z,a+PI/2)
 }
 // Retain the footprint and collision order of each approach. On opposite
 // sides of a street the lamp arms turn inwards.
 const banks=polePlan.map(([a,b,n],i)=>{
   const e=edge(a,b),poles=[]
   let turn=PI/2
   if(i<8){
     const [q]=polePlan[i^1]
     const offset=e.p(0,1)
     if((q[0]-a[0])*(offset.x-a[0])+(q[1]-a[1])*(offset.z-a[1])>0)turn=-PI/2
   }
   for(let j=0;j<=n;j++){
     const pt=e.p(e.len*j/n,0)
     // Keep the previous collision orientation independent of lamp direction.
     poles.push(mast(pt.x,pt.z,e.a+PI/2,false,turn<0?-1:1))
   }
   return poles
 })
 const tied=new Set()
 function strain(a,b){
   const d=a.distanceTo(b)
   if(d<2)return
   const key=[a.x,a.z,Math.round(slant(a,b)*9),Math.round(a.y*10)].join('/')
   if(tied.has(key))return
   tied.add(key)
   const at=t=>mixAt(a,b,t/d)
   // Smooth metallic lug, ceramic disks, a dark crimp and the bridle eye.
   clampBar(at(.085),at(.295),.054,zinc)
   clampBar(at(.23),at(.75),.026,ebony)
   for(let j=0;j<4;j++)clampBar(at(.32+.079*j),at(.359+.079*j),.064,j%2?0x4d4540:0x5c5248)
   clampBar(at(.685),at(.92),.034,steel)
   bead(at(.925),.043,oxide)
 }
 // Span ends are fixed to the same indexed mast points as the bodies.
 function carrier(a,b,sag,r=.012){
   const cuts=[0,1]
   const at=t=>{const q=mixAt(a,b,t);q.y-=4*t*(1-t)*sag;return q}
   return {
     point(t){cuts.push(t);return at(t)},
     finish(){
       const d=a.distanceTo(b)
       if(d<.1)return
       for(let j=1;j<=2;j++){cuts.push(.91*j/d,1-.91*j/d)}
       const l=at(min(.98,.925/d)),h=at(max(.02,1-.925/d))
       strain(a,l.clone().sub(a).multiplyScalar(3).add(a))
       strain(b,h.clone().sub(b).multiplyScalar(3).add(b))
       span(a,b,sag,r,0x4a4b47,cuts)
     }
   }
 }
 // Main pair and the tram pole each have their own hanger assembly.
 // The endpoints of each drop are exact vertices on the support and wire.
 function shoe(point,top,a,tram){
   bar(point,top,.015,oxide)
   const {b}=wall(point.x,point.z,a)
   b(0,point.y+.036,0,tram?.312:.238,.059,.078,0x433e34,metal,1)
   b(0,point.y+.082,0,.111,.049,.085,steel,metal,1)
   addR(top.x,top.y-.035,top.z,.045,.089,zinc)
   if(top.y>point.y+.24){
     addR(point.x,point.y+.153,point.z,.041,.072,0x3d3630)
     addR(point.x,point.y+.19,point.z,.055,.023,0x5e5141)
   }
 }
 function yoke(mid,normal,y=5.89){
   const plus=mid.clone().addScaledVector(normal,.316),minus=mid.clone().addScaledVector(normal,-.316)
   const axis=atan2(normal.x,normal.z)
   const contacts=[above(minus,y),above(plus,y)]
   bar(minus,plus,.029,steel)
   bead(mid,.057,zinc)
   for(let i of [0,1])shoe(contacts[i],i?plus:minus,axis,false)
   return contacts
 }
 function connect(a,b,tram=false){
   const l=a.distanceTo(b)
   if(l<.075)return
   const sag=clamp(l*l*.000148,.011,.175)
   span(a,b,sag,tram?.0167:.0159,tram?0x382e28:0x3f352c)
   edges.push({a,b,sag,tram})
 }
 function link(a,b){connect(a[0],b[0]);connect(a[1],b[1])}
 function oriented(a,b){
   return a[0].distanceToSquared(b[0])+a[1].distanceToSquared(b[1])<=a[1].distanceToSquared(b[0])+a[0].distanceToSquared(b[1])?a:[a[1],a[0]]
 }
 // Short rail pull-offs use a tubular bracket. Longer curves are carried
 // by a tension span between two existing poles on opposite sides.
 function anchor(mid,normal,bracket){
   const near=uprights.map(p=>({p,d:p.distanceTo(mid)})).sort((a,b)=>a.d-b.d).slice(0,8)
   const first=near[0]
   if(bracket&&first.d<6.05){
     const a=above(first.p,6.985),b=above(first.p,7.595)
     const knee=mixAt(a,mid,.83)
     bar(a,mid,.042,steel);bar(b,knee,.019,oxide)
     clampBar(mixAt(a,mid,.13),mixAt(a,mid,.21),.067,ebony)
     bead(knee,.062,steel)
     return
   }
   let best=1e6,pair
   for(let j=0;j<near.length-1;j++)for(let k=j+1;k<near.length;k++){
     const u=near[j],v=near[k]
     const du=u.p.clone().sub(mid).normalize(),dv=v.p.clone().sub(mid).normalize()
     const angle=du.dot(dv),cross=abs(du.dot(normal))+abs(dv.dot(normal))
     const radial=gauge(mid.x,mid.z)
     const sector=radial>55&&radial<65&&!bracket
     const sameBank=(gauge(u.p.x,u.p.z)<50)===(gauge(v.p.x,v.p.z)<50)
     const cost=u.d+v.d+48*(1+angle)-9*cross+(sameBank&&sector?83:0)
     if(cost<best){best=cost;pair=[u.p,v.p]}
   }
   for(let p of pair){
     const m=above(p,p===pair[0]?7.315:7.595)
     const sag=min(.192,m.distanceTo(mid)*.0041)
     span(m,mid,sag,.0115,0x484743)
     strain(m,mid)
   }
 }
 // Line-line intersection measured along each leg of a polyline in plan.
 function crossing(a,b,c,d){
   const ux=b.x-a.x,uz=b.z-a.z,vx=d.x-c.x,vz=d.z-c.z
   const denom=ux*vz-uz*vx
   if(abs(denom)<1e-6)return
   const x=c.x-a.x,z=c.z-a.z
   const t=(x*vz-z*vx)/denom,u=(x*uz-z*ux)/denom
   if(t<0||t>1||u<0||u>1)return
   return [t,u]
 }
 const wiresAboveRail=[],railPoints=rail.getSpacedPoints(1100)
 function railDrop(top,tangent){
   const pt=above(top,5.82)
   shoe(pt,top,atan2(-tangent.z,tangent.x),true)
   return pt
 }
 // Opposite rows do not always have equal spacing. Use a common cross-street
 // span with actual mast ends, including the two rail crossings in Dusi.
 const approaches=[]
 for(let i=0;i<8;i+=2){
   const a=banks[i],b=banks[i+1],n=max(a.length,b.length)-1
   const rows=[[],[]]
   for(let j=0;j<=n;j++){
     const first=a[Math.round((a.length-1)*j/n)],last=b[Math.round((b.length-1)*j/n)]
     const start=above(first,7.315),end=above(last,7.315)
     const width=start.distanceTo(end),normal=end.clone().sub(start).normalize()
     const support=carrier(start,end,clamp(width*.018,.38,.85),.014)
     const offset=[8.31,8.66,6.63,7.21][i/2]/width
     for(let side of [0,1]){
       let top=support.point(side?1-offset:offset)
       let pair=yoke(top,normal)
       if(j)link(rows[side].at(-1),pair)
       rows[side].push(pair)
       if(j===n){
         for(const wire of pair){
           const m=side?last:first
           const pull=above(m,6.98)
           span(wire,pull,.035,.011,steel)
           strain(pull,wire)
         }
       }
     }
     if(i===6)for(let k=1;k<railPoints.length;k++){
       const u=railPoints[k-1],v=railPoints[k],hit=crossing(start,end,u,v)
       if(!hit||hit[1]===1)continue
       const top=support.point(hit[0]),pt=railDrop(top,v.clone().sub(u))
       wiresAboveRail.push({pt,j,t:(k-1+hit[1])/1100})
     }
     support.finish()
   }
   approaches.push(...rows.map(x=>x[0]))
 }
 // The unpaired northwest spur carries lighting, without a trolley lane.
 for(const row of banks)for(let j=1;j<row.length;j++){
   const a=above(row[j-1],6.98),b=above(row[j],6.98)
   span(a,b,min(.66,.011*a.distanceTo(b)),.0108,0x41413f)
 }
 // A common pair circles the island. The through routes meet it at eight
 // tangential junctions. Keep its tension supports outside the memorial.
 const ringPair=[]
 for(let j=0;j<30;j++){
   const a=.16+j*TAU/30,mid=P(a,60.25,6.47),normal=V(sin(a),0,cos(a))
   anchor(mid,normal,false)
   ringPair.push(yoke(mid,normal))
 }
 for(let j=0;j<30;j++)link(ringPair[j],ringPair[(j+1)%30])
 // Control points follow the mapped one-way slips. Ring station numbers
 // are measured from the southern sector, increasing towards the east.
 const turns=[
   [28,[.6,66.8],[7.22,81.4],[10.5,99]],
   [2,[25.85,60.34],[24.65,75.5],[26.12,94.72]],
   [18,[-32.4,-56.9],[-28.26,-72.16],[-27.04,-86.52]],
   [12,[14.05,-62.65],[6.89,-74.82],[4.92,-84.22]],
   [22,[-63.06,17.65],[-71.65,32.86],[-80.84,43.64]],
   [27,[-42.34,47.65],[-57.42,49.17],[-72.51,54.32]],
   [7,[65.29,-20.92],[73.3,-33.45],[81.06,-41.69]],
   [11,[46.38,-50.37],[56.84,-53.71],[66.72,-58.58]]
 ]
 for(let leg=0;leg<turns.length;leg++){
   const [node,...via]=turns[leg],base=ringPair[node],finish=approaches[leg]
   const pts=[mixAt(...base,.5),...via.map(([x,z])=>V(x,6.52,z)),mixAt(...finish,.5)]
   let last=base
   for(let k=1;k<pts.length-1;k++){
     const d=pts[k+1].clone().sub(pts[k-1])
     const normal=V(-d.z,0,d.x).normalize()
     anchor(pts[k],normal,false)
     const pair=oriented(yoke(pts[k],normal),last)
     link(last,pair)
     if(k===1)for(let side of [0,1]){
       // Paired curved switch housings with a keeper over the outgoing fork.
       const a=last[side],b=pair[side]
       let e=wall(a.x,a.z,slant(a,b))
       e.b(.276,a.y+.086,0,.701,.078,.112,0x575247,metal,1)
       e.b(.186,a.y+.154,0,.324,.065,.154,0x3e4342,metal,1)
     }
     last=pair
   }
   link(last,oriented(finish,last))
 }
 // One continuous conductor follows both approaches of the tram spline
 // and the tight inner loop. Its clamp points are evaluated on that spline.
 const bound=wiresAboveRail.filter(k=>!k.j).sort((a,b)=>a.t-b.t)
 if(bound.length===2){
   const from=bound[0].t,to=bound[1].t,L=rail.getLength()
   const count=Math.ceil((to-from)*L/6.65)
   for(let j=1;j<count;j++){
     const t=from+(to-from)*j/count,pt=rail.getPointAt(t),d=rail.getTangentAt(t)
     const normal=V(d.z,0,-d.x)
     const top=above(pt,6.37)
     anchor(top,normal,true)
     wiresAboveRail.push({pt:railDrop(top,d),t})
   }
 }
 wiresAboveRail.sort((a,b)=>a.t-b.t)
 for(let j=1;j<wiresAboveRail.length;j++)connect(wiresAboveRail[j-1].pt,wiresAboveRail[j].pt,true)
 for(let e of [wiresAboveRail[0],wiresAboveRail.at(-1)])if(e){
   const mast=banks[6+(e.t<.5?1:0)].at(-1)
   const end=above(mast,6.98)
   span(e.pt,end,.036,.011,steel)
   strain(end,e.pt)
 }
 // Insulated frogs at each junction crossover and where the tram passes
 // under the trolley pair. A clamped keeper lies over each contact groove.
 for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++){
   const r=edges[i],b=edges[j]
   if(r.tram&&b.tram)continue
   const hit=crossing(r.a,r.b,b.a,b.b)
   if(!hit||hit.some(t=>t<.001||t>.999))continue
   for(const [edge,t] of [[r,hit[0]],[b,hit[1]]]){
     const p=mixAt(edge.a,edge.b,t)
     p.y-=4*t*(1-t)*edge.sag
     const e=wall(p.x,p.z,slant(edge.a,edge.b))
     e.b(0,p.y+.039,0,.42,.082,.097,0x413d37,metal,1)
     for(let sign of [-1,1])e.b(sign*.18,p.y+.063,0,.029,.118,.136,zinc,metal,1)
   }
 }
 const all=new T.BufferGeometry()
 for(let [key,array,num] of [['position',xyz,3],['normal',nrm,3],['color',rgb,3],['radiusWire',pathRadius,1]])
   all.setAttribute(key,new T.Float32BufferAttribute(array,num))
 all.setIndex(ix);all.computeBoundingSphere()
 const alloy=new T.MeshLambertMaterial({vertexColors:true})
 alloy.onBeforeCompile=s=>{
   // Keep the smallest exposed runs legible when projected below one pixel.
   s.vertexShader='attribute float radiusWire;\n'+s.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     float spanRange=length(cameraPosition-position);
     transformed+=normal*clamp(spanRange*.000283-radiusWire,0.,.025);
   `)
 }
 const network=mesh(all,alloy,0,0,0,scene,false)
 network.name='Контактная сеть'
}
