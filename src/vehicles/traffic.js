// Signal groups share the same clock. Offset values are legacy group IDs.
const lightPhase=(t,g)=>(t+(g?34:0))%68
const footways=[
 [[1,100],[35,95],-2.62,34.86,0,[[1,-1.23,1.57,1.12],[0,-.35,1.45,2.3],[3,.64,1.61,2.09],[5,1.46,1.39,1.48]]],
 [[-39,-96],[7,-103],.04,46.68,0,[[7,-1.11,1.57,1.06],[5,.02,1.71,2.52],[0,1.09,1.59,1.24]]],
 [[-108,49],[-90,73],7.8,29.62,1,[[1,-1.14,1.25,2.47],[2,.15,1.39,1.81],[4,1.21,1.18,1.21]]],
 [[85,-79],[103,-53],-1.34,32.71,1,[[3,-1.19,1.46,1.21],[2,-.16,1.29,2.07],[0,.8,1.49,2.24],[7,1.55,1.52,1.31]]],
 [[-99,-49],[-102,-38],-.95,10.74,1,[[4,.4,1.14,1.9],[6,-.8,1.04,3.7]]]
]
const onFoot=[]
for(let [id,[a,b,lo,hi,g,list]] of footways.entries()){
 let len=hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/len,dz=(b[1]-a[1])/len
 let point=(u,k)=>[a[0]+dx*u-dz*k,a[1]+dz*u+dx*k]
 for(let [j,[model,k,speed,delay]] of list.entries()){
  let p=point(lo-.31*(j%2),k),q=point(hi+.18*(j%3),k)
  let reverse=(j+id)%2
  if(reverse)[p,q]=[q,p]
  let dist=hypot(q[0]-p[0],q[1]-p[1])
  onFoot.push({id,p,q,g,speed,delay,model,k,trip:dist/speed})
 }
}
function crossingPhase(a,t){
 let elapsed=t+(a.g?34:0),rev=floor(elapsed/68)%2===1
 let ts=clamp(elapsed%68-34-a.delay,0,a.trip+2.17)
 return {rev,ts}
}
function crossingLocation(a,t){
 let {rev,ts}=crossingPhase(a,t),u=clamp(ts/a.trip,0,1)
 if(rev)u=1-u
 return {x:a.p[0]+u*(a.q[0]-a.p[0]),z:a.p[1]+u*(a.q[1]-a.p[1]),l:.31,w:.31,s:0,c:1,walking:ts>0&&ts<a.trip}
}


// Lane vectors in metres relative to the surveyed island. Vehicle +Z points forward.
function trafficSystem(models){
 let seed1=98213
 const rand=()=>{seed1=(Math.imul(seed1,1664525)+1013904223)>>>0;return seed1/4294967296}
 const routes=[],cars=[],moving=[],colours=[0xd6dadb,0x16212f,0xf4f4ef,0x775f4d,0x2e343a,0x263e57,0x9da5ad,0xa8181d,0x465054,0x1c1b1c,0xf3efe8,0xa7a09c,0x455662,0xebe8df,0x777876,0xb4b8b0,0x26202d,0x224745,0x91513a,0x546276,0x6a121c,0x111215]
 function radial(r,a){return [.6+r*sin(a),-1.1+r*cos(a)]}
 function arc(r,a,b){
  let n=Math.ceil((b-a)*8)
  return Array.from({length:n+1},(_,i)=>radial(r,a+(b-a)*i/n))
 }
 function lane(knots,closed=false,stops=[],speed=12.2){
  const curve=new T.CatmullRomCurve3(knots.map(([x,z])=>V(x,0,z)),closed)
  curve.arcLengthDivisions=1600
  const core=curve.getLength(),n=Math.ceil(core*2),pts=curve.getSpacedPoints(n)
  // Continue parallel approaches beyond the pedestrian limit. Keep inner samples, stops and gates registered.
  const extra=closed?0:260,L=core+extra*2
  function extension(p){
    if(abs(p.z)>300)return V(.153,0,.988226).normalize().multiplyScalar(Math.sign(p.z))
    return V(1,0,-.686).normalize().multiplyScalar(Math.sign(p.x))
  }
  const head=extension(pts[0]),tail=extension(pts[n])
  function nearest(X,Z){
   let b=1e6,k=0
   for(let i=0;i<=n;i++){let d=(X-pts[i].x)**2+(Z-pts[i].z)**2;if(d<b){b=d;k=i}}
   return extra+k*core/n
  }
  function sample(s){
   if(!closed){
     if(s<extra)return [pts[0].x+head.x*(extra-s),pts[0].z+head.z*(extra-s)]
     if(s>core+extra)return [pts[n].x+tail.x*(s-core-extra),pts[n].z+tail.z*(s-core-extra)]
     s-=extra
   }
   let h=(closed?(s%L+L)%L:clamp(s,0,core))*n/core,i=min(n-1,floor(h)),p=pts[i],q=pts[i+1],t=h-i
   return [p.x+t*(q.x-p.x),p.z+t*(q.z-p.z)]
  }
  function pose(s,base=2.68){
   const a=sample(s-.5*base),b=sample(s+.5*base),dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz)||1
   return {x:(a[0]+b[0])/2,z:(a[1]+b[1])/2,s:dx/l,c:dz/l}
  }
  const path={L,extra,core,pose,sample,nearest,closed,speed,id:routes.length,lights:stops.map(([x,z,off])=>[nearest(x,z),off])}
  routes.push(path);return path
 }
 for(let r of [48.41,52.26])lane(arc(r,0,TAU).slice(0,-1),true,[],r===48.41?10.5:9.25)
 const south=[[23,101,0],[-1,-96,0]],north=[[-26,-102,0],[8,94,0]],west=[[-101,69,16],[89,-50,16]],east=[[95.8,-73,16],[-97,48,16]]
 function sw(i){return [277,210,150,120,106,98,93,89,85].map(x=>[-x,56.92+i*4.38+(x-100)*.686])}
 // Through lanes, inner pair on Krasny and next pair on Dusi Kovalchuk.
 lane([[-66.8,-344],[-38.8,-164],[-24,-98],[-25,-76],[-30,-56],...arc(56.25,3.875,5.939),[-6,69],[10.8,98],[24,165],[51,337]],false,north)
 lane([[60,339],[33,183],[21,104],[21.2,77],[27,56],...arc(56.25,.691,2.76),[14,-56],[9,-62],[3,-79],[-2.7,-102],[-12.8,-168],[-40,-342]],false,south)
 lane([...sw(3),[-75,53.7],[-63,47.2],[-53,44.3],[-43,45.8],...arc(60.3,-.565,1.684),[61,-17],[66,-26],[72,-34],[94,-60],[169,-111],[279,-186]],false,west)
 lane([[278,-198],[157,-115],[91,-68],[68,-57],[51,-53],[40,-52.3],...arc(60.3,2.7,4.788),[-70.3,42.36],...sw(2).reverse()],false,east)
 // Right-turn lanes keep to the outer edge.
 lane([[66,336],[39,184],[28.4,105],[29,83],[34,67],...arc(68.2,.65,1.632),[69,-16],[74,-24],[82,-32],[101,-57],[173,-105],[285,-181]],false,[south[0],west[1]])
 lane([...sw(4),[-71,60],[-45,58],[-22,65],[-6,81],[5.4,106],[15.5,172],[42,338]],false,[west[0],north[1]])
 lane([[-71.8,-342],[-43,-163],[-31,-96],[-35,-74],[-49,-48],[-64,-20],[-71,19],[-77.02,37.8],...sw(0).reverse()],false,[north[0],east[1]])
 lane([[274,-204],[154,-122],[86,-74],[60,-63],[40,-64],[13,-77],[2.98,-102],[-5.8,-168],[-33,-342]],false,[east[0],south[1]])
 // Route 95, from the south via the roundabout towards Заельцовский park.
 lane([[63,339],[36,182],[24.7,104],[24.7,82],[30,63],...arc(64.27,.65,4.74),[-72.2,38.2],...sw(1).reverse()],false,[south[0],east[1]],10.55)
 function overlap(a,b,pad=.21){
   let dx=b.x-a.x,dz=b.z-a.z
   if(abs(dx)+abs(dz)>(a.l+b.l+a.w+b.w+pad*2)*1.42)return false
   let co=abs(a.s*b.s+a.c*b.c),si=abs(a.s*b.c-a.c*b.s)
   return abs(dx*a.s+dz*a.c)<a.l+b.l*co+b.w*si+pad&&abs(dx*a.c-dz*a.s)<a.w+b.w*co+b.l*si+pad&&abs(dx*b.s+dz*b.c)<b.l+a.l*co+a.w*si+pad&&abs(dx*b.c-dz*b.s)<b.w+a.w*co+a.l*si+pad
 }
 function pose(v,t){
   let o=v.path.pose(t,v.m.f-v.m.r)
   o.l=v.bound.l;o.w=v.bound.w;return o
 }
 function add(id,path,t,at,route=0){
  let m=models[id],l=m.L/2+.056,w=m.W/2+(m.bus?.26:.125)
  const color=id===6?0xd96522:id===7?0x1867a1:id===8?0xf4f3e8:colours[floor(rand()*colours.length)]
  const v={m,path,at:t,paint:C(color),type:id,bus:m.bus,trolley:m.trolley,length:m.L,limit:path?(m.bus?10.4:path.speed)*(.94+.105*rand()):0,route,
    speed:0,dist:0,body:new T.Object3D(),distance:999,bound:{l,w},serial:cars.length,braking:false,acc:0,angle:0}
  if(path){
   v.bound=pose(v,t)
   v.speed=path.closed?v.limit:8.4
   for(let [stop,off] of path.lights){
    let gap=stop-t-l
    if(off===16&&gap>-m.L&&gap<12)return
    if(off===16&&gap>0&&gap<28)v.speed=min(8.4,sqrt(4*gap))
   }
  }else{
   let [x,z,a]=at;v.bound={l,w,x,z,s:sin(a),c:cos(a)}
  }
  if(cars.some(b=>overlap(v.bound,b.bound,.64)))return
  cars.push(v)
  if(path)moving.push(v)
  return v
 }
 // An interurban white city bus at its stand and the orange 95 turning north.
 add(8,null,0,[82.65,17.4,-PI+.032],5)
 add(6,routes[10],routes[10].nearest(61,22),null,95)
 add(7,routes[4],routes[4].nearest(-42,42),null,24)
 add(7,routes[5],routes[5].nearest(212,-153),null,25)
 let prev=-1
 function model(){let a=floor(rand()*6);if(a===prev)a=(a+1)%6;prev=a;return a}
 for(let r of routes){
   if(r.id===10)continue
   let N=r.closed?9:r.id>5?8:15
   for(let j=0;j<N;j++)add(model(),r,r.extra+(j+.12+.6*rand())*r.core/N)
 }
 // Require that the full vehicle envelope fits the mapped or modelled bay.
 function fits(o,lot){
  for(let s of [-1,0,1])for(let j of [-1,0,1]){
   let x=o.x+j*o.s*o.l+s*o.c*o.w,z=o.z+j*o.c*o.l-s*o.s*o.w
   if(lot){if(!inside(x,z,Array.isArray(lot)?lot:data.parking[lot])||!walks.some(P=>inside(x,z,P))||data.buildings.some(b=>inside(x,z,b.p)))return false}else if(walks.some(P=>inside(x,z,P))||hypot(x-.6,z+1.1)<71.9)return false
   for(let [a,b,c,d,w,h] of solids)if(abs((x-a)*c+(z-b)*d)<w+.38&&abs((z-b)*c-(x-a)*d)<h+.39)return false
  }
  for(let r of routes.slice(2)){
   let at=r.nearest(o.x,o.z)
   if(overlap(o,{...r.pose(at),l:3.21,w:1.61},.31))return false
  }
  return true
 }
 for(let at of parked){
  let [x,z,a]=at,id=model(),m=models[id]
  let o={x,z,s:sin(a),c:cos(a),l:m.L*.5+.095,w:m.W*.5+.105}
  if(fits(o,at[3])&&hypot(x+46,z+71)>5.2){
   let v=add(id,null,0,at)
   if(v){v.elevation=at[3]?.18:0;wall(x,z,a).block(0,0,m.W,m.L)}
  }
 }
 wall(82.65,17.4,-PI+.032).block(0,0,2.56,12.25)
 // Seed both outlying stretches without changing the parked fleet or in-town starts.
 for(let r of routes.slice(2)){
   let n=r.id===10?0:r.id>5?2:4
   for(let j=0;j<n;j++)for(let s of [0,r.extra+r.core]){
     add(model(),r,s+(j+.26+.41*rand())*r.extra/n)
   }
 }
 // Inferred short-stay bays opposite the garage doors. Append these after seeding all traffic.
 {
  const save=seed1
  const apron=[[-137.36,-180.66],[-128.39,-182.03],[-119.1,-120.8],[-128.12,-119.27],[-137.36,-180.66]]
  const row=edge([-127.92,-181.44],[-118.64,-121.51])
  for(let [j,id] of [[0,2],[1,0],[3,3],[5,4],[6,1],[7,0]]){
   const {x,z}=row.p(j*6.7+6.27,1.93+.143*sin(j*17.41))
   const a=row.a+PI*(j%3===0?1.5:.5)+.046*sin(3.92*j)
   const m=models[id],o={x,z,s:sin(a),c:cos(a),l:m.L*.5+.095,w:m.W*.5+.105}
   if(!fits(o,apron))continue
   const v=add(id,null,0,[x,z,a])
   if(v){v.elevation=.18;wall(x,z,a).block(0,0,m.W,m.L)}
  }
  seed1=save
 }
 // Two-stage following and yielding, then an oriented hard limit for conflict zones.
 // Sample lane conflicts once. A reservation begins before the front corners enter
 // the overlapping swept volumes and lasts until the rear axle has cleared.
 const gates=[]
 for(let r of routes)r.gates=[]
 for(let a of routes.slice(2))for(let b of routes.slice(a.id+1)){
   let group=null,pts=[]
   for(let j=0;j<b.L;j+=1){let [x,z]=b.sample(j);if(x*x+z*z<141*141)pts.push([x,z,j])}
   for(let i=0;i<a.L;i+=1){
    let [x,z]=a.sample(i)
    if(x*x+z*z>141*141)continue
    for(let [u,v,j] of pts){
     if((x-u)**2+(z-v)**2>(a.id===4&&b.id===7?3.12:3.54)**2)continue
     if(!group||group[0].end+6<i){
      group=[{start:i,end:i,path:a},{start:j,end:j,path:b}]
      gates.push(group);a.gates.push(group[0]);b.gates.push(group[1])
     }
     group[0].end=i
     group[1].start=min(group[1].start,j);group[1].end=max(group[1].end,j)
    }
   }
 }
 function arbitrate(){
   for(let gate of gates){
    let chosen,score=1e5
    for(let g of gate){
     g.red=false
     for(let v of g.path.users){
      let front=g.start-v.at-v.bound.l,back=v.at-v.bound.l-g.end
      if(back>1.15||front>38)continue
      const alreadyIn=front<0
      let arrival=alreadyIn?-100+front*.01:front/max(2.4,v.speed)+.0001*v.serial
      if(gate.holder===v&&front<14)arrival-=alreadyIn?2:4
      if(arrival<score){chosen=g;score=arrival;gate.next=v}
     }
    }
    gate.holder=chosen?gate.next:null; if(chosen)for(let g of gate)g.red=chosen!==g
   }
 }
 for(let r of routes){
   r.users=moving.filter(v=>v.path===r)
   // Find the far curb of each zebra in lane coordinates, including the diagonal approaches.
   for(let light of r.lights){
     let limit=0
     for(let d=0;d<23;d+=.25){
       let {x,z}=r.pose(light[0]+d)
       for(let [A,B,lo,hi,g] of footways){
         if(!!g!==!!light[1])continue
         let dx=B[0]-A[0],dz=B[1]-A[1],l=hypot(dx,dz)
         let u=((x-A[0])*dx+(z-A[1])*dz)/l,v=((x-A[0])*dz-(z-A[1])*dx)/l
         if(abs(v)<2.79&&u>lo-1&&u<hi+1)limit=d
       }
     }
     light[2]=limit+1.93
   }
 }
 function tick(dt,t,walker){
  arbitrate()
  let phase=o=>lightPhase(t,o)
  for(let v of moving){
   let r=v.path,a=v.bound,s=v.speed,rad=hypot(a.x-.6,a.z+1.1),cap=rad<83?min(v.limit,v.bus?7.45:r.closed?10:8.9):v.limit
   let target=cap,free=200,hard=200
   const slow=(d,s2=0,buffer=1.4)=>{
    free=min(free,d-buffer)
    hard=min(hard,d-.08)
    let ds=max(0,d-buffer)
    target=min(target,sqrt(s2*s2+5.22*ds),s2+ds*.78)
   }
   for(let [stop,off,clearance] of r.lights){
    let d=stop-v.at-a.l,h=phase(off)
    if(d>-.08&&d<52){
      let blocked=false
      for(let lead of r.users){
        if(lead===v||lead.at<=v.at)continue
        if(lead.at-lead.bound.l+lead.speed*lead.speed/10.8<stop+clearance+2*a.l){blocked=true;break}
      }
      for(let g of r.gates)if(g.start>=stop&&g.start<stop+clearance+2*a.l+2&&g.red)blocked=true
      if(blocked||h>=30&&!(h<32&&d<s*.61+s*s/8))slow(d,0,.85)
    }
   }
   if(walker&&hypot(a.x-walker.x,a.z-walker.z)<24){
    let dx=walker.x-a.x,dz=walker.z-a.z,d=dx*a.s+dz*a.c
    if(d>0&&abs(dx*a.c-dz*a.s)<a.w+.55)slow(d-a.l,0,1.23)
   }
   for(let gate of r.gates)if(gate.red){
    let d=gate.start-v.at-a.l
    if(d>=0&&d<45)slow(d,0,1.81)
   }
   for(let u of r.users){
    if(u===v)continue
    let d=u.at-v.at
    if(d<0)d+=r.L
    if(d>0&&d<61){
     const gap=d-a.l-u.bound.l
     const relative=max(0,s-u.speed)
     // Account for a slowing leader while the following car builds brake pressure.
     slow(gap,u.speed,1.71+s*.51+relative*.41)
     hard=min(hard,gap-.69)
    }
   }
   let wanted=clamp((target-s)*2.1,-4.33,v.bus?1.66:2.35)
   v.acc+=clamp(wanted-v.acc,-dt*9.1,dt*5.1)
   v.braking=v.acc<-.46||s<.21
   v.vel=max(0,min(s+dt*v.acc,dt&&hard<10?max(0,hard/dt):100))
   v.turn=!r.closed&&rad>57&&rad<94&&a.x*a.s+a.z*a.c>0
  }
  for(let v of moving){
   let shift=dt*v.vel,q=v.at+shift
   if(q>=v.path.L)q-=v.path.L
   let b=pose(v,q)
   if(cars.some(u=>u!==v&&abs(b.x-u.bound.x)<15&&abs(b.z-u.bound.z)<15&&overlap(b,u.bound,.08))||
       walker&&overlap(b,{x:walker.x,z:walker.z,s:0,c:1,l:.27,w:.27},.04)){
    v.vel=0;v.braking=true;v.acc=0
   }else{v.at=q;v.bound=b;v.dist+=shift}
   v.speed=v.vel
  }
 }
 return {cars,moving,routes,tick,overlap,gates}
}







