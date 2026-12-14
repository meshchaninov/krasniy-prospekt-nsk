// Keep a continuous passage down each yard. Place raised beds only on dry, usable
// land, leaving clear walks along entrances, directions of travel and marked bays.
{
 const saved=seq
 const occupied=(x,z)=>data.buildings.some(b=>inside(x,z,b.p))||data.parking.some(p=>inside(x,z,p))||
  !walks.some(p=>inside(x,z,p))||trees.some(t=>hypot(t.x-x,t.z-z)<1.25)||
  solids.some(([a,b,u,v,w,d])=>abs((x-a)*u+(z-b)*v)<w+.74&&abs((z-b)*u-(x-a)*v)<d+.74)
 const seatShape=new T.TorusGeometry(.26,.031,6,12,PI)
 const wood=[0x926b44,0x8e6841,0x7b5734,0x825b36]
 function rest(u,v,a,slats=mat){
  const {b,p,block}=wall(u,v,a)
  for(let i=-2;i<=2;i++)b(0,.642,i*.093,1.88,.045,.081,wood[(i+2)%4],slats,1)
  for(let j=0;j<3;j++)b(0,.785+j*.118,-.224-j*.022,1.88,.097,.045,wood[j],slats,1)
  for(let i of [-1,1]){
   let x=i*.724
   for(let j of [-1,1]){b(x,.383,j*.176,.068,.425,.067,0x424542,metal,1);b(x,.208,j*.176,.093,.058,.12,0x41403b,mat,2)}
   bar(p(x,-.187,.55),p(x,-.305,1.108),.032,0x414244,metal,1)
   b(x,.589,0,.062,.062,.512,0x3d4040,metal,1)
   const h=p(x,0,.604)
   instance(seatShape,metal,h.x,h.y,h.z,1,1,1,0x343433,a+PI/2,2)
   for(let k=0;k<3;k++)b(x,.785+k*.118,-.2-k*.022,.017,.017,.008,0x44484c,metal,2)
   if(slats!==mat)for(let k=-2;k<=2;k++)b(x,.665,k*.093,.016,.004,.016,0x686558,metal,2)
  }
  block(0,0,1.9,.52)
 }
 for(let [A,B,r] of [
  [[65,214.8],[113.7,208],1],[[73.5,227],[108,222],-1],[[129,133],[148,120],1],
  [[133,106],[157,91],-1],[[91,113],[109,102],1],[[107,146],[125,134],-1],
  [[-153,-88],[-118,-77],1],[[-167,-103],[-113,-88],-1],[[-158,-139],[-118,-125],1],
  [[-172,-17],[-219,15],-1],[[-185,12],[-230,42],1],[[-151,52],[-200,85],-1],
  [[-108,109],[-156,141],1],[[-123,125],[-184,166],-1],[[-33,190],[-30,213],1],
  [[175,-40],[210,-64],1],[[182,11],[224,-17],-1],[[182,42],[222,15],1],
  [[168,-69],[217,-99],-1],[[94,-169],[118,-185],1],[[-10,-212],[-15,-250],1],
  [[-69,-185],[-75,-227],1],[[-79,-182],[-85,-222],-1],[[136,162],[180,133],-1]
 ]){
  let {p,b,len,a}=edge(A,B)
  for(let d=3;d<len-3;d+=R(11,16)){
   let w=min(R(5,9),2*min(d,len-d)),h=R(2.3,3.62),pos=p(d,0)
   let free=true
   for(let i=-w*.5-1;i<=w*.5+1;i+=1)for(let j=-h*.5-1;j<=h*.5+1;j+=1){
    let pt=p(d+i,j)
    if(occupied(pt.x,pt.z))free=false
   }
   if(!free)continue
   bed(pos.x,pos.z,a,w,h,true)
   let o=p(d-w*.23,R(-.44,.44))
   place(o.x,o.z,R(6.3,13.76),I(0,5),false,a)
   for(let u=.44;u<w*.5-.1;u+=R(.92,1.33)){
    let v=p(d+u,R(-.71,.71))
    place(v.x,v.z,R(.63,1.35),6,false,a)
   }
   let off=r*(h*.5+.52),pt=p(d+.75,off)
   if(random()<.32&&!occupied(pt.x,pt.z))rest(pt.x,pt.z,a+(r<0?PI:0))
   // Curbside guard rails with painted collars around selected plantings.
   else if(random()<.43){
    let s=r*(h*.5-.09)
    for(let j=0;j<=4;j++){
     let u=d+w*(j/4-.5),v=p(u,s)
     b(u,.47,s,.047,.569,.047,0x434744,metal,1)
     b(u,.74,s,.057,.042,.057,0x655e50,metal,2)
    }
    for(let y of [.384,.695])b(d,y,s,w,.036,.035,0x374737,metal,1)
   }
  }
 }
 // Faded varnish, lengthwise checks and exposed fibres on the yard seats.
 seq=9321
 const slatFinish=standard(0xffffff,.674,0,{map:textureCanvas(768,96,(ctx,w,h)=>{
  ctx.fillStyle='#eeeae4';ctx.fillRect(0,0,w,h)
  for(let j=0;j<520;j++){
   let x=R(-w*.34,w),z=R(0,h),d=R(9,462),dy=R(-2.1,2.1)
   ctx.strokeStyle=random()<.48?'rgba(69,50,33,.26)':'rgba(255,250,235,.65)'
   ctx.lineWidth=R(.37,1.43)
   ctx.beginPath();ctx.moveTo(x,z)
   ctx.bezierCurveTo(x+d*.31,z-dy,x+d*.82,z+dy,x+d,z+dy*.36);ctx.stroke()
  }
  for(let j=0;j<290;j++){
   let x=R(0,w),z=(random()<.5?0:h)+R(-3.1,3.1)
   ctx.fillStyle='rgba(255,255,249,.84)'
   ctx.fillRect(x,z,R(.8,17),R(1,4))
  }
 })})
 // OSM service and foot routes leave triangular pockets of ground beside the
 // paved clearways. Use surveyed street directions, not the plot boundaries,
 // to set the long axis of each bed. Entries use local metres along/across.
 const corners=[
  // Krasny 186 / 186-1. Keep both approaches to the small service hut open.
  [119.72,80.31,-1.532,6.06,3.67, [[-1.38,.2,7.07,3]], [[.29,.94,.72,3,.99],[.8,.91,-.34,2,.73]], [0,-1]],
  [119.43,92.19,.045,4.83,3.63, [[1.13,.19,8.64,0]], [[-1.7,.83,-.53,2,.91],[-1.6,.96,.62,2,.69]]],
  [108.83,93.13,-1.533,6.32,3.38, [], [[-2.35,.95,.44,3,.91],[.68,.91,-.46,2,.67]], [1.08,1]],
  [76.21,103.53,.677,7.94,4.07, [[1.86,.38,8.41,0]], [[-3.25,.99,-.68,5,.83],[-1.66,1.09,.64,2,1.03]], [-.29,-1]],

  // Wedge between the service road 153575559 and footways 67370858,
  // 959659563. Leave a diagonal passage from the junction to the flats.
  [-215.39,-66.17,-.329,14.36,4.68, [[-4.91,-.29,10.31,5],[4.91,.45,8.17,3]], [[-2.84,1.04,-1.04,6,.88],[.98,1.04,.89,3,.69]], [-.84,1]],
  [-213.29,-52.2,-.981,12.4,4.93, [[-3.77,.3,9.93,1],[3.86,-.63,7.77,0]], [[-1.91,1.19,-.68,4,1.22],[-.8,1.16,1.16,3,.73]], [.13,1]],
  [-202.54,-54.89,-1.866,6.74,3.7, [[1.85,-.16,6.2,3]], [[-2.53,.87,.38,3,.77]]],

  // Southwest parking frontage. Preserve the turning space at the mouth
  // of the parking court and both ends of the marked pedestrian route.
  [-181.67,89.56,.595,8.54,3.75, [[1.69,-.27,9.65,4]], [[-3.2,1.04,-.52,4,.97]], [-1.15,-1]],
  [-173.92,98.77,.595,6.54,2.85, [], [[-2.36,1.04,.21,5,.71]]],
  [-185.38,106.29,.595,7.01,2.81, [], [[-2.61,1.03,.17,6,.85]]],
  [-207.46,121.35,.595,7.62,2.81, [], [[-2.91,1.09,.15,6,.81]]],
  [-215.8,113.7,.595,10.84,3.94, [[-2.75,-.17,9.17,3]], [[.06,.99,.61,5,1.07],[2.16,.91,-.58,3,.67]], [.69,1]],

  // Along Krasny south of the crossing. An open walk separates the tall
  // street trees from the short verge returning into the residential yard.
  [60.31,213.33,-1.443,7.39,3.22, [[1.84,-.11,6.35,3]], [[-2.79,1.13,.06,3,.89]], [-.86,-1]],
  [63.41,225.34,-1.443,8.88,4.13, [[-2.23,.51,8.92,5]], [[-.13,1.06,-.85,4,.68],[1.74,1.1,.56,2,.84]]]
 ]
 for(let [x,z,a,width,depth,canopy,groups,seat] of corners){
  const {p}=wall(x,z,a)
  // Check the actual lot perimeter and interior against the living scene.
  // No plot is expanded into a path just because its centre is clear.
  const du=Math.ceil(width/.87),dv=Math.ceil(depth/.87)
  let free=true
  for(let j=0;j<=du&&free;j++)for(let k=0;k<=dv;k++){
   const at=p(width*(j/du-.5),depth*(k/dv-.5))
   if(occupied(at.x,at.z)){free=false;break}
  }
  if(!free)continue
  seq=Math.round(2371*x+9187*z)>>>0
  const start=stalks.length
  bed(x,z,a,width,depth,true)
  // A mown yard gets sparser, shorter blades than the inner-avenue banks.
  let end=start
  for(let i=start;i<stalks.length;i+=2){
   const tuft=stalks[i]
   tuft.h*=.83
   stalks[end++]=tuft
  }
  stalks.length=end
  for(let [u,v,h,species] of canopy){
   let o=p(u,v)
   place(o.x,o.z,h,species,false,a)
  }
  for(let [first,gap,side,count,size] of groups){
   for(let i=0;i<count;i++){
    let at=p(first+i*gap+R(-.074,.074),side+R(-.21,.21))
    place(at.x,at.z,size*R(.82,1.13),6,false,a)
   }
  }
  if(seat){
   let [u,sign]=seat,v=sign*(depth*.5+.54),centre=p(u,v)
   let open=true
   for(let dx of [-1,0,1])for(let dz of [0,.81]){
    let at=p(u+dx,v+sign*dz)
    if(occupied(at.x,at.z))open=false
   }
   if(open)rest(centre.x,centre.z,a+(sign<0?PI:0),slatFinish)
  }
 }
 seq=saved
}

