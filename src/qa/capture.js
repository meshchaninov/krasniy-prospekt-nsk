const qp=new URLSearchParams(location.search),pass=qp.get('pass')||'trial',W=Number(qp.get('w'))||1920,H=W*9/16
const checks41=new URLSearchParams('ids=48,49,50,51,52,53,54,55,31,32,33,34,35,17,40,37,29,11,13,14,15,19,20,21,22,30,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72&settle=4&pos=%5B%5B92.24%2C-41.41%2C-3.07%2C-0.0214%2C1.78%2C40%5D%2C%5B-35.4%2C14%2C1.46%2C0.095%2C1.57%2C42%5D%2C%5B-107.6%2C38.8%2C0.764%2C0.042%2C1.67%2C49%5D%2C%5B-5%2C-34%2C-0.541%2C0.203%2C1.62%2C41%5D%2C%5B-35.4%2C14%2C1.898%2C0.066%2C1.57%2C14%5D%2C%5B-35.4%2C14%2C1.138%2C0.079%2C1.57%2C14%5D%2C%5B-35.4%2C14%2C0.919%2C0.125%2C1.6%2C21%5D%2C%5B45%2C25%2C2.194%2C0.48%2C1.68%2C53%5D%2C%5B113.12%2C-52.82%2C2.11885%2C-0.265%2C1.7%2C50%5D%2C%5B112.2%2C-49.06%2C0.55%2C-0.244%2C1.68%2C50%5D%2C%5B34.36%2C96.17%2C-1.4%2C-0.066%2C1.725%2C48%5D%2C%5B37.24%2C96.93%2C1.244%2C-0.055%2C1.75%2C41%5D%2C%5B35.6%2C98.05%2C-0.061%2C-0.14%2C1.78%2C41%5D%2C%5B38.37%2C101.55%2C-2.944%2C-0.132%2C1.75%2C42%5D%2C%5B38.54%2C105.29%2C-0.128%2C-0.14%2C1.75%2C39%5D%2C%5B92.24%2C-41.41%2C-3.07%2C-0.0214%2C1.78%2C40%5D%2C%5B92.24%2C-41.41%2C-3.07%2C-0.0214%2C1.78%2C40%5D%2C%5B92.24%2C-41.41%2C-3.07%2C-0.0214%2C1.78%2C40%5D%2C%5B92.24%2C-41.41%2C-3.07%2C-0.0214%2C1.78%2C40%5D%2C%5B54.55%2C72.75%2C-2.457%2C0.105%5D%2C%5B48.05%2C84.97%2C0.041%2C0.066%5D%2C%5B16.1%2C-89.2%2C-0.957%2C0.442%5D%2C%5B-24.2%2C38.1%2C-0.583%2C0.294%5D%2C%5B41.85%2C107.47%2C0.314%2C0.029%5D%2C%5B115.6%2C-51.28%2C1.959%2C0.061%5D%5D&light32=day&trace32=1&meter19=1&cycle32=1111111111111111111111111100000001100111111&paired33=1&end34=1')
if(qp.has('field41'))for(let [k,v] of checks41)qp.set(k,v)
const basePos=[[49.8,81.45,.686,.046],[-46,-71,-1.125,.153],[-41,16,-1.21,.264],[-4.2,100,-.065,.092],[95,-42,1.568,.06]]
const qviews=[...basePos,[.7,9,0,.32],[49,81,-2.24,.09],[92,-30,-1.55,.03],[-34,75,1.8,.28],[67,-5,-1,-1.16,1.15],[52,78,1,-1.17,1.15],[65,56,-2.2,.38],[33,-82,-.48,.34],[31,58,1.39,.055],[-36,38,-1.76,.06],[25,168,3.03,0],[-6,-158,.135,.07],[-111,46,-2.05,.052],[124,85,1.17,.17],[-139,-92,-2.93,.06],[172,-111,-2.04,.03],[-176,113,1.09,.015],[50,61,.27,-.04],[19,-17,-.51,.36],[9,1,1.256,1.03],[80,18,-1.55,.04],[0,115,3,.15],[43,-74,-.21,.214],[-44,-73,1.05,.29],[34,111,-1.28,.1],...views.map(v=>v.slice(1)),...basePos.map(([x,z,a])=>[x,z,a+Math.PI,.05]),...basePos.map(([x,z,a])=>[x,z,a,-1.3])]
const send=async(n,data)=>{const r=await fetch('/save/'+pass+'/'+n,{method:'POST',body:data});if(!r.ok)throw Error('write failed')}
// Preserve the numbered viewpoints from the original five-spawn tour.
const stop65=qviews.splice(35,1)[0]
if(qp.has('tram'))qp.set('pos',JSON.stringify([stop65,[12,51,.728,.034,1.62,53],[3,51,0,.065,1.65,70],[15,37,1.945,.058,1.74,47],[48.05,84.97,.041,.066]]))
if(qp.has("fullList")&&typeof viewTrim10!=="undefined")viewTrim10.keep=true
if(qp.has('noSpin')&&typeof strideHistory14!=='undefined')strideHistory14.roll=false
if(qp.has('noHull')&&typeof strideHistory14!=='undefined')strideHistory14.traffic=false
if(qp.has('oldMotion')&&typeof strideHistory14!=='undefined')strideHistory14.enabled=false
opts.quality=Number(qp.get('q')||1)
if(qp.has('fixed'))opts.autoScale=false
if(qp.has('walking'))testingViewport64=[W,H]
if(qp.has('single'))opts.temporal=false; if(qp.has('clean'))Object.assign(opts,{grain:0,lens:0,sharp:0,motion:0,air:false,blur:false,cinema:false})
window.onresize=null;opts.res=100;size();w=W;h=H;renderer.setSize(w,h,false);frame.setSize(w,h);U.texel.value.set(1/w,1/h);let m=roadScale64();reflect.setSize(Math.ceil(w*m),Math.ceil(h*m))
cam.aspect=W/H;cam.fov=63;cam.updateProjectionMatrix()
state='photo';now=Number(qp.get("time")||0);drive(0)
const elapsed=Number(qp.get('advance')||0); if(elapsed>0)for(let n=0;n<Math.round(elapsed*60);n++){now+=1/60;drive(1/60)}; const veh=vehicles.map(v=>[v.type,+v.body.position.x.toFixed(2),+v.body.position.z.toFixed(2),+v.body.rotation.y.toFixed(3),!!v.path,!!v.bus])
function viewOf(v){if(!v)return [3,3,0,0];let [,X,Z,a]=v,r=v[5]?10:5,k=v[5]?6:3.6;return [X+r*sin(a)+k*cos(a),Z+r*cos(a)-k*sin(a),a+Math.atan2(k,r),v[5]?0:-.15,1.45]}
qviews.push(viewOf(veh.find(v=>!v[4]&&!v[5])),viewOf(veh.find(v=>v[5])))
function cabinView41(id,side,dist,up,lens,look=0){
 const v=vehicles[id],a=v.bound,m=v.m
 const eye=m.bus?1.614:Math.min(m.H-.257-(v.type===1?.02:0),m.U+([2,5].includes(v.type)?.331:v.type>=2?.309:.279))
 const u=m.bus?.655:v.type===3?-.394:.395, d=(m.bus?4.592:.105)+.163
 return [a.x+a.c*(u+side)+a.s*(d+dist),a.z-a.s*(u+side)+a.c*(d+dist),Math.atan2(a.s,a.c)+Math.atan2(side,dist),-Math.atan2(up+.117+look,Math.hypot(dist,side)),eye+up,lens]
}
const cab41=qp.has('cab41')?[[4,.39,2.8,.45,17],[5,.96,.32,.24,39],[6,1.05,.05,.24,37],[8,.18,3.1,.42,15],[10,.9,.28,.19,42],[12,-1.13,.02,.24,38],[15,.96,.51,.31,30],[16,.29,2.58,.17,19],[19,1.02,.02,.17,37],[21,1.31,-.22,.189,34],[1,.76,3.38,.24,18],[2,1.43,.29,.28,33],[4,.9,.39,.04,30,.105],[12,-.94,.24,.13,24,.083],[2,1.09,.54,.075,28,.115]].map(t=>cabinView41(...t)):null

qviews.push(...(cab41|| (qp.has('pos')?JSON.parse(qp.get('pos')):[[-34.4,81.65,1.28,0.23],[-27,78,1.92,0.32],[-34.54,81.63,1.28,-0.9,1.23],[54.55,72.75,-2.457,0.105],[51.15,75.51,-2.03,0.065],[86,9,-1.66,0.021],[56.1,75.2,-2.455,0.109],[70.6,15.7,2.11,-0.025,1.64],[76.4,8.14,-2.55,-0.01,1.65],[-71.7,-2.57,1.23,-0.102,1.48],[34,-67,0.14,-0.129,1.53],[49.32,81.8,-0.824,-0.52],[39.3,98.6,1.468,-0.35],[113.4,-52.1,1.679,-0.153],[45.8,88,-1.47,-0.122],[93,-17,-1.56,0.061],[86.4,5.8,-1.957,-0.061]])))
if(qp.has("study"))qviews.push(...[[33,-1.1,1.571,-0.8],[86.3,17.8,1.516,-0.11],[-14,11.5,-0.86,0.68],[-17.5,15.25,-0.86,0.35],[10.69,10.66,0.71,0.66],[0.65,5.5,0,0.03,1.17],[0.2,36,0.11,-0.17],[-17.4,9,-1.06,-0.21],[17,52,0.314,0.16],[-9,18,-0.466,0.765],[5.3,4.75,0.667,-0.17,1.2],[26.1,-1.1,1.57,0.28]]);if(qp.has('people')){
 cityLife(now)
 const groups=scene.children.filter(o=>o.isGroup&&o.children[0]?.isSkinnedMesh)
 for(let [i,o] of groups.entries()){
 let a=o.rotation.y+Number(qp.get('yaw')||0),p=o.position,d=Number(qp.get('step')||2.16)
 qviews.push([p.x+d*sin(a),p.z+d*cos(a),a,qp.has('shoe')?-.336:qp.has('portrait')?-.084:-.232,qp.has('shoe')?.403:qp.has('portrait')?1.562:1.47,qp.has('shoe')?37:63])
 }
}
if(qp.has('shelves'))qviews.push(...volumes11);if(qp.has('dining'))qviews.push(...diningViews);if(qp.has("doors")){for(let d of swingingDoors){let v=d.p(d.centre,4.9);qviews.push([v.x,v.z,d.a,.03])}};const seq=qp.has('shelves')?volumes11.map((v,j)=>qviews.length-volumes11.length+j+1):qp.has('dining')?diningViews.map((v,j)=>qviews.length-diningViews.length+j+1):qp.has('ids')?qp.get('ids').split(',').map(Number):qviews.map((v,i)=>i+1),tick=()=>new Promise(r=>requestAnimationFrame(r)),info={time:now,query:location.search,W,H,w,h,pass,veh,qviews,metrics:[],load:performance.now(),doors:(typeof swingingDoors==='undefined'?[]:swingingDoors).map(d=>[d.code,d.pivot.position.x,d.pivot.position.z]),views:[],gpu:renderer.getContext().getParameter(renderer.getContext().RENDERER)}
// Optional in-app diagnostic. Query results become available asynchronously on later frames.
const meter=(()=>{
 const gl=renderer.getContext(),active=qp.has('gpu'),ext=active&&gl.getExtension('EXT_disjoint_timer_query_webgl2')
 let pending=[],fences=[],q=null,measuring=false,base=0
 if(!active)return {begin(){},end(){},finish(){}}
 const output=info.diagnostics={timer:!!ext,gpuMs:[],latency:[],samples:[],disjoint:0}
 function poll(){
  if(ext&&gl.getParameter(ext.GPU_DISJOINT_EXT)){output.disjoint++;for(let [,a] of pending)gl.deleteQuery(a);pending.length=0}
  while(pending.length&&gl.getQueryParameter(pending[0][1],gl.QUERY_RESULT_AVAILABLE)){
    let [view,timer]=pending.shift()
    output.gpuMs.push([view,gl.getQueryParameter(timer,gl.QUERY_RESULT)*1e-6])
    gl.deleteQuery(timer)
  }
  while(fences.length){
    let [view,fence,stamp]=fences[0]
    const status=gl.clientWaitSync(fence,0,0)
    if(status===gl.TIMEOUT_EXPIRED)break
    output.latency.push([view,status===gl.WAIT_FAILED?null:performance.now()-stamp])
    gl.deleteSync(fence);fences.shift()
  }
 }
 return {
  begin(id,k){
    poll()
    if(k===40)base=performance.now()
    measuring=k>=40&&(k-40)%19===0
    if(measuring&&ext){q=gl.createQuery();gl.beginQuery(ext.TIME_ELAPSED_EXT,q)}
  },
  end(id,k){
    if(q){gl.endQuery(ext.TIME_ELAPSED_EXT);pending.push([id,q]);q=null}
    if(measuring){
      fences.push([id,gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0),performance.now()])
      if(k%100===40)output.samples.push([id,k,performance.memory?.usedJSHeapSize])
    }
  },
  finish(){
   poll()
   let bytes=0,all=new Set(),meshCount=0
   scene.traverse(o=>{
    if(!o.isMesh)return
    meshCount++
    for(let a of [...Object.values(o.geometry.attributes),o.geometry.index,o.instanceMatrix,o.instanceColor]){
     if(a?.array&&!all.has(a.array.buffer)){all.add(a.array.buffer);bytes+=a.array.buffer.byteLength}
    }
   })
   Object.assign(output,{meshCount,geometryBytes:bytes,outstanding:fences.length})
   for(let [,t] of pending)gl.deleteQuery(t)
   for(let [,f] of fences)gl.deleteSync(f)
  }
 }
})()

if(qp.has('trace21')){
 const raw=renderer.renderBufferDirect
 const rows=info.trace21=[],parts=new Map(),mats=new Map()
 function kind(m){
   if(!mats.has(m)){
    const a=m.geometry.attributes
    const key=a.vehicleRGB?'traffic':a.turnover?'leaves':m.isSkinnedMesh?'people':m.userData.trim10?'otherDynamic':m.isInstancedMesh?'staticInstances':'other'
    mats.set(m,key)
   }
   return mats.get(m)
 }
 renderer.renderBufferDirect=function(camera,sc,g,m,obj,group){
   const result=raw.call(renderer,camera,sc,g,m,obj,group)
   if(sc===scene||sc===null){
    const id=camera===cam?'main':camera===mirror?'road':camera===closeSun.shadow.camera?'near':camera===sunlight.shadow.camera?'far':camera.isCubeCamera?'cube':'extra'
    let count=Math.min(group?.count??Infinity,g.drawRange.count,g.index?.count??g.attributes.position.count)/3
    const n=obj.isInstancedMesh?obj.count:1
    if(!n)return result
    const k=[id,kind(obj),obj.id].join(' ')
    let r=parts.get(k)
    if(!r){r={id,obj:obj.id,kind:kind(obj),tris:0,calls:0,instances:0,g:g.type,v:g.attributes.position.count,capacity:obj.instanceMatrix?.count??1};parts.set(k,r)}
    r.tris+=n*count;r.instances+=n;r.calls++
   }
   return result
 }
 info.finishView21=id=>{
  rows.push({id,parts:[...parts.values()]});parts.clear()
 }
}


if(qp.has('hands21')){
 info.poseTimes21=[]
 const speakers=walkerBounds10.filter(c=>c.o.userData.art21)
 info.art21=speakers.map(c=>[c.index,c.e.position.toArray(),c.o.userData.art21.first,c.o.userData.art21.delta.length])
}
if(qp.has('stress21')){
 relief=3;size();info.scaled21=[w,h,relief]
}
renderer.info.autoReset=false
$('intro').hidden=$('shade').hidden=$('load').hidden=true
// Optional human approach study for /rev only. Independent runs to
// sample traffic phases, using the real key movement and crowd solvers.
if(qp.has('passing26')){
  let style=qp.get('passing26'),probe=style==='probe'
  let hz=Number(qp.get('hz26')||30),dt=1/hz
  let cases=qp.has('cases26')?JSON.parse(qp.get('cases26')):Array.from({length:30},(_,i)=>[i%5,Math.floor(i/5)*8.265,0,0,4.5])
  opts.sound=false
  let samples=info.passing26=[],take=0
  const near=()=>{
   let closest=99,lead=null,buffer=[]
   for(const c of walkerBounds10){
    if(c.motion.hidden)continue
    const m=c.motion,d=hypot(cam.position.x-m.x,cam.position.z-m.z)
    if(d>6.51)continue
    const ahead=(cam.position.x-m.x)*sin(yaw)+(cam.position.z-m.z)*cos(yaw)
    buffer.push([c.index,+(d.toFixed(4)),+m.x.toFixed(4),+m.z.toFixed(4),+ahead.toFixed(4),c.mode,!!m.free])
    if(d<closest){closest=d;lead=c}
   }
   return buffer.sort((a,b)=>a[1]-b[1])
  }
  const designated=new Set((qp.get('snap26')||'0,9,18,27,36,45,54,63,72,81,90').split(',').map(Number))
  for(let [i,T,steer,sprint,duration,stop=100,pose=null,wait=1.6] of cases){
   now=T;reset(i);state=qp.has('still26')?'walk':'menu'
   lean=0
   if(pose){[x,z,yaw,pitch]=pose;eye=level(x,z)}
   yaw+=steer
   let baseX=x,baseZ=z
   now=T;move(0);cityLife(now)
   for(let k=1;k<=Math.round(wait*hz);k++){now=T+k*dt;move(dt);cityLife(now)}
   T=now; $('intro').hidden=$('shade').hidden=true
   let frames=[],row={i,T,wait,steer,sprint,duration,base:[x,z,yaw,pitch],frames}
   samples.push(row)
   state='walk';keys.ShiftLeft=sprint===1
   for(let j=0;j<=Math.round(duration*hz);j++){
    if(j){
     keys.KeyW=j*dt<=stop
     now=T+j*dt;move(dt)
     if(!probe)drive(dt)
    }
    const pose=!probe&&designated.has(j)
    if(pose){
     if(!j){frameNo=0;adapt=1;renderer.info.reset()}
     await tick();draw(j?dt:3)
     for(let k=1;k<(j?2:6);k++){await tick();draw(dt)}
    }else cityLife(now)
    let hit=near()
    frames.push([j,+x.toFixed(5),+z.toFixed(5),+vx.toFixed(4),+vz.toFixed(4),hit])
    if(pose){
     let id=++take
     info.views.push([id,clear(x,z),cam.position.y,renderer.info.render.calls,renderer.info.render.triangles])
     ;(info.eyes26??=[]).push([i,T,j,...cam.position.toArray(),...cam.rotation.toArray().slice(0,3)])
     await send(String(id).padStart(2,'0')+'.jpg',await new Promise(r=>canvas.toBlob(r,'image/jpeg',.978)))
    }
   }
   keys.KeyW=keys.ShiftLeft=false
   row.progress=(baseX-x)*sin(yaw)+(baseZ-z)*cos(yaw)
   row.side=(baseX-x)*cos(yaw)-(baseZ-z)*sin(yaw)
   if(probe)await tick()
  }
  seq.length=0
}

// Optional human approach study for /rev only. Independent runs to
// sample traffic phases, using the real key movement and crowd solvers.
if(qp.has('suite26'))for(const test26 of [0,1,2]){
  let probe=true,hz=[30,10,60][test26],dt=1/hz
  let cases=Array.from({length:test26===2?15:45},(_,i)=>[i%5,Math.floor(i/5)*6.6,0,test26===1?1:0,test26===1?3:6,9,null,2])
  opts.sound=false
  let samples=(info.suite26??={})[hz]=[],take=0
  const near=()=>{
   let closest=99,lead=null,buffer=[]
   for(const c of walkerBounds10){
    if(c.motion.hidden)continue
    const m=c.motion,d=hypot(cam.position.x-m.x,cam.position.z-m.z)
    if(d>6.51)continue
    const ahead=(cam.position.x-m.x)*sin(yaw)+(cam.position.z-m.z)*cos(yaw)
    buffer.push([c.index,+(d.toFixed(4)),+m.x.toFixed(4),+m.z.toFixed(4),+ahead.toFixed(4),c.mode,!!m.free])
    if(d<closest){closest=d;lead=c}
   }
   return buffer.sort((a,b)=>a[1]-b[1])
  }
  const designated=new Set((qp.get('snap26')||'0,9,18,27,36,45,54,63,72,81,90').split(',').map(Number))
  for(let [i,T,steer,sprint,duration,stop=100,pose=null,wait=1.6] of cases){
   now=T;reset(i);state=qp.has('still26')?'walk':'menu'
   lean=0
   if(pose){[x,z,yaw,pitch]=pose;eye=level(x,z)}
   yaw+=steer
   let baseX=x,baseZ=z
   now=T;move(0);cityLife(now)
   for(let k=1;k<=Math.round(wait*hz);k++){now=T+k*dt;move(dt);cityLife(now)}
   T=now; $('intro').hidden=$('shade').hidden=true
   let frames=[],row={i,T,wait,steer,sprint,duration,base:[x,z,yaw,pitch],frames}
   samples.push(row)
   state='walk';keys.ShiftLeft=sprint===1
   for(let j=0;j<=Math.round(duration*hz);j++){
    if(j){
     keys.KeyW=j*dt<=stop
     now=T+j*dt;move(dt)
     if(!probe)drive(dt)
    }
    const pose=!probe&&designated.has(j)
    if(pose){
     if(!j){frameNo=0;adapt=1;renderer.info.reset()}
     await tick();draw(j?dt:3)
     for(let k=1;k<(j?2:6);k++){await tick();draw(dt)}
    }else cityLife(now)
    let hit=near()
    frames.push([j,+x.toFixed(5),+z.toFixed(5),+vx.toFixed(4),+vz.toFixed(4),hit])
    if(pose){
     let id=++take
     info.views.push([id,clear(x,z),cam.position.y,renderer.info.render.calls,renderer.info.render.triangles])
     ;(info.eyes26??=[]).push([i,T,j,...cam.position.toArray(),...cam.rotation.toArray().slice(0,3)])
     await send(String(id).padStart(2,'0')+'.jpg',await new Promise(r=>canvas.toBlob(r,'image/jpeg',.978)))
    }
   }
   keys.KeyW=keys.ShiftLeft=false
   row.progress=(baseX-x)*sin(yaw)+(baseZ-z)*cos(yaw)
   row.side=(baseX-x)*cos(yaw)-(baseZ-z)*sin(yaw)
   if(probe)await tick()
  }
  state='photo';now=0;move(0);cityLife(now)
}

// Render the actual production loop on a controlled clock, withholding its
// self-scheduling in server.cjs. The test uses the native photo dialog,
 // records raw JPEG blobs and never draws an image over the scene.
if(qp.has('held28')){
 seq.length=0
 opts.sound=false
 const snaps=info.held28=[],draws=info.post28=[]
 let shot=0
 const advance=async(label,n)=>{
   const start=frameNo
   for(let i=0;i<n;i++){await tick();loop(old+200)}
   draws.push([label,n,frameNo-start,w,h,relief,cam.position.toArray(),cam.rotation.toArray().slice(0,3),state])
 }
 async function result(mode){
   const dialog=$('preview')
   const opened=new Promise(r=>{
     const watch=new MutationObserver(()=>{if(dialog.open){watch.disconnect();r()}})
     watch.observe(dialog,{attributes:true,attributeFilter:['open']})
   })
   $(mode).click()
   await advance(mode,1)
   await opened
   const jpeg=await (await fetch($('jpg').href)).blob()
   await $('still').decode()
   const id=++shot
   snaps.push([id,$('still').naturalWidth,$('still').naturalHeight,mode,...cam.position.toArray(),...cam.rotation.toArray().slice(0,3)])
   info.views.push([id,clear(x,z),cam.position.y,renderer.info.render.calls,renderer.info.render.triangles])
   await send(String(id).padStart(2,'0')+'.jpg',jpeg)
   dialog.close()
 }
 // Fixed camera. Force exactly the same adaptive pressure for both builds.
 reset(4);menu('photo');relief=3;size();frameNo=7
 await advance('settle',4)
 await advance('photoIdle',6)
 await result('snap')
 await advance('still',4)
 keys.ArrowLeft=true;await advance('turn',1);keys.ArrowLeft=false
 await advance('release',1)
 menu('panel')
 await advance('panel',4)
 await advance('panelIdle',6)
 opts.flash=!opts.flash
 await advance('settings',1)
 await result('save')
 state='walk';keys.KeyW=true;await advance('walk',2);keys.KeyW=false
}

if(qp.has('gaze48')){
 const p48=[[113.12,-52.82,2.11885,-.265,1.7,50],[112.2,-49.06,.55,-.244,1.68,50],[34.36,96.17,-1.4,-.066,1.725,48],[37.24,96.93,1.244,-.055,1.75,41],[35.6,98.05,-.061,-.14,1.78,41],[38.37,101.55,-2.944,-.132,1.75,42],[38.54,105.29,-.128,-.14,1.75,39]]
 const visits=[]
 for(const t of [0,.15,.4,.7,1,1.25,1.6,2.1])for(const k of [0,1])visits.push([t,k])
 for(const t of [0,1,3])for(const k of [5,6])visits.push([t,k])
 for(const t of [32.5,33.4,33.75,34,34.4,34.85,35.1,35.4,35.67,36,36.6,37.2])for(const k of [2,3,4])visits.push([t,k])
 visits.sort((a,b)=>a[0]-b[0])
 seq.length=0
 info.gaze48=visits
 visits.forEach(([t,k],j)=>{seq.push(48+j);qviews[47+j]=p48[k]})
 info.qviews=qviews
}
if(qp.has('phase49')){
 const script49=[0,1.2,14,26.8,27.32,27.76,28.32,28.77,29.36,29.8,30,31.98,32.1,33,34,35,50,66.44,67.8,68,71]
 seq.length=0
 info.phase49=script49
 for(const [j,t] of script49.entries()){
  seq.push(48+j);qviews[47+j]=[33.62,93.12,.145,.451,1.67,29]
 }
}
if(qp.has('batch50')){
 const cast=[[51.1,75.4,-2.04,0,1.58,43],[51.4,78.7,-1.24,-.05,1.58,45],[48.5,84,-.82,-.06,1.58,43],[49.4,84,-2.0,-.08,1.58,47],[48.05,84.97,-.54,.01,1.7,61],[49.2,83.54,-.54,.01,1.7,46]]
 const square=[[50,76,1.03,.19,1.7,62],[16.1,-89.2,-.957,.442,1.7,41],[-35.4,14,1.46,.155,1.57,42],[41.85,107.47,.314,.029,1.7,57]]
 seq.length=0
 const visits=info.batch50=[]
 const add=(v,t,m)=>{
  seq.push(48+visits.length);qviews[47+visits.length]=v;visits.push([t,m])
 }
 if(qp.get('batch50')!=='street')for(const v of square)for(const m of [1196,1240,1290,1390,0,155,255,337,375,391,393,545])add(v,0,m)
 if(qp.get('batch50')!=='sky')for(const t of [0,10.5,13])for(const m of [1390,976])for(const v of cast)add(v,t,m)
 info.qviews=qviews
}
if(qp.has('film51')){
 const poses=[
 [31,393],[32,976],[33,1196],[34,1250],[35,1390],
 [[50,76,1.03,.19,1.7,62],1196],[[50,76,1.03,.19,1.7,62],1390],
 [[92.24,-41.41,-3.07,-.0214,1.78,40],976],[[92.24,-41.41,-3.07,-.0214,1.78,40],1390],
 [[37.24,96.93,1.244,-.055,1.75,41],1196],[[34.36,96.17,-1.4,-.066,1.725,48],545],
 [[54.55,72.75,-2.457,.105],1390],[[113.12,-52.82,2.11885,-.265,1.7,50],976],
 [[35.6,98.05,-.061,-.14,1.78,41],1250],[[16.1,-89.2,-.957,.442,1.7,41],1390]]
 seq.length=0
 const visits=info.film51=[]
 for(const [i,[pose,m]] of poses.entries()){
  for(const profile of qp.get('film51').split(',').map(Number)){
   seq.push(48+visits.length);qviews[47+visits.length]=typeof pose==='number'?qviews[pose-1]:pose
   visits.push([i,m,profile])
  }
 }
 info.qviews=qviews
}
if(qp.has('district52')){
 const cases=[[85.201,-1.522,1.249,-.896],[44.183,80.328,.294,-.896],[116.051,-60.941,.224,-.896],[-116.692,-44.614,-.665,-.896],[5.074,128.589,-1.785,-.896],[67,-5,-1,-1.16,1.15],[52,78,1,-1.17,1.15],
 [49,81,-2.24,.09],[54.55,72.75,-2.457,.105],[50,76,1.03,.19,1.7,62],[16.1,-89.2,-.957,.442,1.7,41],[35.6,98.05,-.061,-.14,1.78,41],
 [45,25,2.194,.48,1.68,53],[0,115,3,.15],[-35.4,14,1.46,.155,1.57,42],[92.24,-41.41,-3.07,-.0214,1.78,40],...qviews.slice(30,35)]
 seq.length=0
 const visits=info.district52=[]
 for(const [i,v] of cases.entries())for(const m of (i<7?[976,1196]:[976,1196,1390])){
   seq.push(48+visits.length);qviews[47+visits.length]=v;visits.push([i,m])
 }
 info.qviews=qviews
}
if(qp.has('layers52')){
 const checks=info.layers52=[]
 seq.length=0
 for(let [pose,t] of [[[50,76,1.03,.19,1.7,62],1390],[[50,76,1.03,.19,1.7,62],976],[[35.6,98.05,-.061,-.14,1.78,41],1250],[[92.24,-41.41,-3.07,-.0214,1.78,40],976],[[85.201,-1.522,1.249,-.896],976],[[41.85,107.47,.314,.029],1196]]){
  for(let [ray,bounce] of [[false,false],[true,false],[false,true],[true,true]]){
   seq.push(48+checks.length);qviews[47+checks.length]=pose;checks.push([ray,bounce,t])
  }
 }
 info.qviews=qviews
}
if(qp.has('court53')){
 const visits=info.court53=[]
 seq.length=0
 function record(view,m,meta){
  seq.push(48+visits.length);qviews[47+visits.length]=view;visits.push([m,...meta])
 }
 for(const k of [19,20,22,29,30])record(qviews[k-1],976,['field',k])
 for(const [i,span] of [[5,2],[5,3],[5,4],[5,5],[7,4],[7,3],[7,2],[4,10],[37,4]]){
  let p=data.buildings[i].p.slice()
  if(p.reduce((area,[x,z],j)=>area+(j?z*p[j-1][0]-x*p[j-1][1]:0),0)>0)p.reverse()
  let e=edge(p[span-1],p[span]),w=e.len/Math.round(e.len/4.86)
  const variants=[
    [.5,1.48,2.56,0,1.63,43],[1.5,1.42,3.56,.24,1.61,45],[2.5,1.45,1.89,-.74,1.62,47],
    [1.73,6.36,6.5,1.36,1.71,42],[1.73,6.36,3.1,-.82,5.98,38],[1.51,1.49,4.35,1.78,1.66,49,1390],
    [2.44,6.58,4.5,-.43,6.24,44,1390]]
  for(const [j,y,r,d,H,f,m=976] of variants){
    const at=min(e.len-.86,w*j)
    for(const shift of [0,.57,-.57,1.27,-1.27,2.4,-2.4]){
      const cam=e.p(at+d+shift,r)
      if(!clear(cam.x,cam.z))continue
      const delta=d+shift
      record([cam.x,cam.z,e.a+Math.atan2(delta,r),Math.atan2(y-H-level(cam.x,cam.z),Math.hypot(delta,r)),H,f],m,[i,span,j,y,H])
      break
    }
  }
 }
 info.qviews=qviews
}
if(qp.has('front53')){
 const visits=info.front53=[],p=data.buildings[7].p.slice().reverse(),e=edge(p[5],p[6])
 seq.length=0
 function snap(at,y,r,d,H,f,m=976,depth=0){
  let c=e.p(e.len*at+d,r+depth)
  seq.push(48+visits.length)
  qviews[47+visits.length]=[c.x,c.z,e.a+Math.atan2(d,r),Math.atan2(y-H-level(c.x,c.z),Math.hypot(d,r)),H,f]
  visits.push([m,at,r,d])
 }
 snap(.5,12.6,49,-4,1.68,34)
 snap(.5,12,61,-17,1.64,32)
 snap(.5,12,47,9,1.72,36,1190)
 snap(.5,12.2,44,0,1.68,39,1370)
 for(const m of [976,1160,1370,502,765]){
  snap(.586,22.96,31,-4,1.65,9,m,1)
  snap(.586,22.96,9,-2.7,21,24,m,1)
  snap(.586,22.99,3.1,.55,23.1,36,m,1)
  snap(.586,23.16,1.84,-.56,22.8,32,m,1)
 }
 snap(.586,20,21,6,1.67,32)
 snap(.414,17,10,6,15,48)
 snap(.5,7,13,-4,1.68,48)
 snap(.5,6,70,33,1.72,33)
 snap(.586,23.05,4,-4,23,25)
 snap(.586,23.05,4,4,23,25)
 info.qviews=qviews
}
if(qp.has('trade54')){
 const visits=info.trade54=[],p=data.buildings[7].p.slice().reverse(),e=edge(p[5],p[6])
 seq.length=0
 function snap(at,r,d,y=1.94,f=52,m=976,H=1.69){
  const c=e.p(at+d,r)
  seq.push(48+visits.length)
  qviews[47+visits.length]=[c.x,c.z,e.a+Math.atan2(d,r),Math.atan2(y-H-level(c.x,c.z),Math.hypot(d,r)),H,f]
  visits.push([m,at,r,d])
 }
 for(let m of [976,1320]){
   snap(31,49,-5,11.5,45,m);snap(18,21,-3,3.1,30,m)
   snap(26,24,14,3.38,27,m);snap(29,10,0,2.64,42,m)
   for(let x of [4,7.8,11.92,15.3,18.74,22.27,25.85,29.41,32.97,36.56,40.42,44,47.49,51.14,54.59,58.35]){
     snap(x,x>=39&&x<=52?3.41:4.74,x>37?-1:.713,2.37,56,m)
     snap(x,1.517,x%4>2?-.378:.6,1.52,54,m)
   }
   snap(16,4,-10,2.32,49,m);snap(26,3.52,11,1.83,54,m)
   snap(43,2.48,14,1.725,53,m);snap(50,2.94,-8,1.7,56,m)
 }
 for(const m of [490,976,1216]){
   snap(18.54,2.24,-.68,2.63,61,m)
   snap(21.93,1.26,.44,1.48,46,m)
   snap(25.84,3.86,-1.78,2.91,57,m)
   snap(11.77,3.64,2.31,2.91,51,m)
   snap(14.01,10.41,-3.73,3.1,39,m)
   snap(44,3.3,1.25,2.1,57,m)
   snap(36.57,2.96,-1.145,1.91,54,m)
   snap(23.75,10,5.66,2.5,41,m)
 }
 info.qviews=qviews
}
if(qp.has('cafe55')){
 const visits=info.cafe55=[],p=data.buildings[7].p.slice().reverse(),e=edge(p[5],p[6])
 seq.length=0
 function snap(cx,cz,tx,tz,y,H,f,m){
  const c=e.p(cx,cz)
  seq.push(48+visits.length)
  qviews[47+visits.length]=[c.x,c.z,e.a+Math.atan2(cx-tx,cz-tz),Math.atan2(y-H,Math.hypot(cx-tx,cz-tz)),H-level(c.x,c.z),f]
  visits.push([m,cx,cz])
 }
 for(let m of [1196,976,1370]){
   snap(35.62,.71,36.83,-.309,1.714,1.763,38,m)
   snap(35.87,.61,36.816,-.328,1.758,1.77,42,m)
   snap(35.538,.39,36.786,-.361,1.748,1.769,36,m)
   snap(35.803,.29,37.167,.04,1.789,1.779,32,m)
   snap(35.47,.58,36.891,-.03,1.655,1.735,42,m)
   snap(35.56,.76,36.85,-.31,1.735,1.76,33,m)
   snap(36.72,1.11,36.72,-1,1.681,1.712,36,m)
   snap(36.24,3.49,36.89,0,1.733,1.871,56,m)
   snap(38.81,2.73,36.89,0,1.384,1.631,43,m)
 }
 info.qviews=qviews
}
if(qp.has('press56')){
 const visits=info.press56=[],e=wall(-88,-16,1.57)
 seq.length=0
 function snap(cx,cz,tx,y,H,f,m){
   const c=e.p(cx,cz)
   seq.push(48+visits.length)
   qviews[47+visits.length]=[c.x,c.z,1.57+Math.atan2(cx-tx,cz-1.047),Math.atan2(y-H,Math.hypot(cx-tx,cz-1.047)),H-level(c.x,c.z),f]
   visits.push([m,cx,cz])
 }
 for(let m of [1196,976,1370]){
   snap(.688,1.717,.75,1.757,1.789,36,m)
   snap(.75,1.62,.75,1.757,1.798,36,m)
   snap(-.38,2.74,.492,1.67,1.84,42,m)
   snap(-1.64,4.98,0,1.69,1.87,46,m)
   snap(1.964,2.81,.75,1.71,1.87,46,m)
 }
 info.qviews=qviews
}
if(qp.has('resident57')){
 const views=info.resident57=[]
 if(qp.has('cycle57')){
   const c=resident57,frames=info.cycle57=[],m=c.motion
   const a=c.o.userData.levels8
   info.geometry57=a.map(g=>[g.index.count,g.attributes.position.count,g.index.array.every(k=>k<g.attributes.position.count)])
   for(let j=0;j<=1800;j++){
     cityLife(j/30)
     if(!(j%3)){
       const r=walkerBounds10.filter(a=>a!==c&&!a.motion.hidden).map(a=>Math.hypot(m.x-a.motion.x,m.z-a.motion.z))
       frames.push([m.x,m.z,m.y,m.walk,m.angle,m.dist,Math.min(...r)])
       if(qp.has('observe58'))(info.observer58??=[]).push(observer58(m))
     }
     if(!(j%240))await tick()
   }
 }
 seq.length=0
 function add(t,m,r,delta,Y,H,f){
   seq.push(48+views.length)
   views.push([t,m,r,delta,Y,H,f])
 }
 for(const t of [0,6.81,24.4]){
   const m=t===0?1196:t===6.81?960:1335
   add(t,m,1.96,-.12,1.383,1.639,32)
   add(t,m,1.16,.04,1.601,1.636,30)
   add(t,m,1.23,-1.23,1.585,1.706,31)
   add(t,m,3.88,.28,.95,1.638,36)
   add(t,m,3.38,2.68,.97,1.665,40)
   // At night the former lateral camera was inside a shop entrance.
   if(t===24.4)add(t,m,1.65,-1.26,1.43,1.59,47)
   else add(t,m,4.2,-1.56,1.02,1.556,36)
 }
 if(qp.has('cycle57')){
   for(let j=0;j<9;j++)add(3+j*.125,976,3.55,-.86,.956,1.45,36)
   if(info.observer58){
     for(const j of [0,60,111,161,178,200,236,298,342,388,425,496,536,576,599]){
       const [a,r]=info.observer58[j]
       add(j*.1,990,r,a-info.cycle57[j][4],1.639-.131*r,1.639,32)
     }
   }
   if(qp.has('hand59')){
     for(const t of [0,3,6.81,15.2,26.3,33.33,37,40.99,48]){
       for(const [y,a] of [[1.301,.26],[1.282,-.5],[1.723,-.13]])add(t,990,1.09,a,y,y+.131,25)
     }
   }
 }
}
if(qp.has('corner58')){
 seq.length=0
 const p=data.buildings[7].p.slice().reverse()
 info.trade54=[]
 for(const [i,d] of [[4,-2.46],[5,2.87]]){
   const e=edge(p[i],p[i+1])
   for(const m of [960,1300])for(const dx of [-2,0,2]){
     const q=e.p((i===4?e.len:0)+d+dx,2.628)
     const k=48+info.trade54.length
     qviews[k-1]=[q.x,q.z,e.a+Math.atan2(dx,2.628),-.035,1.64,54]
     seq.push(k)
     info.trade54.push([m,i,d,dx])
   }
 }
}
if(qp.has('stride61')){
 seq.length=0
 for(let i=0;i<=48;i++){
   seq.push(i+48)
   qviews[i+47]=[33.31,99.14,-.216,-.143,.77,39]
 }
 info.stride61=[]
}
if(qp.has('street61')){
 const inspection=[
 [92.24,-41.41,-3.07,-.0214,1.78,40],
 [92.24,-41.41,-3.07,-.52,1.78,36],
 [92.24,-41.41,-3.07,-1.23,1.32,40],
 [91.17,-24.52,2.98,-.59,1.44,50],
 [88.7,-22,2.8,-1.39,.68,48],
 [87.8,-17.48,-.26,-.48,1.58,44],
 [94.65,-38.7,2.09,-.61,1.64,45],
 [115.6,-51.28,1.959,-.476,1.64,52],
 [115.6,-51.28,1.959,-1.19,1.51,50],
 [113.12,-52.82,2.11885,-.265,1.7,50],
 [112.2,-49.06,.55,-.244,1.68,50],
 [113.12,-52.82,2.11885,-.276,.68,41],
 [48.05,84.97,.041,-.432,1.7,55],
 [48.05,84.97,.041,-1.25,1.55,49],
 [41.85,107.47,.314,-.326,1.72,49],
 [41.85,107.47,.314,-1.184,1.72,49],
 [16.1,-89.2,-.957,-.38,1.68,55],
 [25.1826,-109.0921,-.4363,-.46,1.51,53],[37.3909,-108.5741,.4144,-.19,1.63,53],[49.5628,-108.6882,-.4638,-.14,1.63,50],[57.2843,-100.756,-.3135,-.32,1.49,57],[64.1203,-91.4017,-.249,-.36,1.17,56],
 [32.68,96.17,-1.4,-.326,.94,42],[35.6,98.05,-.061,-.14,1.78,41],
 [-65.34,-66.37,.703,-.276,1.56,46],[-69.23,-67.62,-1.49,-1.25,1.63,58],
 [-109.14,-89.53,1.89,-.251],[-112.046,36.734,1.54,-.94,1.45,56],
 [38.37,101.55,1.244,-.263,.86,45],
 [49.32,81.8,-.824,-.52],
 ]
 seq.length=0
 const minutes=[]
 for(let m of [976,1196,1390]){
   inspection.forEach((v,i)=>{
     if(m!==976&&![1,4,7,9,12,14,17,18,19,20,21,23,24,28].includes(i))return
     const k=48+seq.length
     qviews[k-1]=v;seq.push(k);minutes.push(m)
   })
 }
 qp.set('hours40',minutes.join(','))
}
if(qp.has('land62')){
 const views62=[
 [16.1,-89.2,-.957,.442,1.7,63],
 [46.8,-89.2,-.194,.54,1.7,34],
 [49.05,-100.5,-.193,.86,1.7,36],
 [16.1,-89.2,-1.039,.407,1.7,24],
 [49.32,-108.6882,-.4638,.64,1.63,55],
 [37.3909,-108.5741,.4144,.665,1.63,44],
 [57.2843,-100.756,.589,.486,1.6,46],
 [64.1203,-91.4017,1.11,.366,1.69,45],
 [34.36,-94.15,-.31,.58,1.7,56],
 [-24.2,38.1,-.583,.294],
 [33,-1.1,1.571,-.8],
 [-14,11.5,-.86,.68],
 [-25.6,22.4,-.85,-.48,1.45,53],
 [32.4,18.1,1.015,-.229,1.6,46],
 [-28.56,15.2,-1.078,-.174,1.58,57],
 [48.05,84.97,.041,.066],
 [41.85,107.47,.314,.029],
 [115.6,-51.28,1.959,.061]
 ]
 seq.length=0
 const minutes=[]
 const add62=(v,m)=>{
   let n=48+seq.length
   seq.push(n);minutes.push(m);qviews[n-1]=v
 }
 for(const m of [976,1196,1390,492]){
   views62.forEach((v,i)=>{
     if(m!==976&&![0,1,2,3,6,9,11,12,14].includes(i))return
     add62(v,m)
   })
 }
 for(let j=0;j<8;j++){
   const X=32.7+j*1.4,Z=-93
   add62([X,Z,Math.atan2(X-57.6,Z+106.36),.37,1.65,21],976)
 }
 qp.set('hours40',minutes.join(','))
}
if(qp.has('trade60')){
 const p=data.buildings[7].p.slice().reverse(),edge60=edge(p[5],p[6])
 seq.length=0
 const visits=info.trade54=[],probe=info.circuits60=[]
 function shopAt60(u,d,a,Y,H,f,m){
   const c=edge60.p(u+a,d),k=48+visits.length
   seq.push(k)
   qviews[k-1]=[c.x,c.z,edge60.a+Math.atan2(a,d+.43),Math.atan2(Y-H-level(c.x,c.z),Math.hypot(d+.43,a)),H,f]
   visits.push([m,u,d,a,Y,H,f])
 }
 for(const m of [976,1199,1219,1254,1270,1320,1395,25,490,589,605]){
   for(const u of [18.3,30.4,44]){
     if(u===44)shopAt60(u,3.41,-1,2.09,1.69,56,m)
     else shopAt60(u,12.4,-1.21,2.32,1.66,42,m)
   }
 }
 for(const m of [976,1341]){
   for(let u of [2.87,14.28,16.04,11.07,12.47,18.55,21.87,25.36,26.48,35.87,43.84,55.2]){
     const h=u===14.28||u===16.04?1.194:1.51
     shopAt60(u,1.01,u>16?-.299:.304,h,h+.021,55,m)
   }
 }
 for(const m of [976,1341]){
   for(const x of [21.45,31.36])shopAt60(x,7.33,.195,1.17,1.675,54,m)
 }
 for(const m of [1355,992,1400,620]){
   // The second and fourth samples reverse time inside the counter.
   shopAt60(21.45,4.31,0,1.25,1.66,55,m)
   if(m<1200)shopAt60(21.45,7.33,.195,1.17,1.675,54,m)
 }
}
for(let id of seq){
 if(info.resident57){
   const [t,m,r,delta,Y,H,f]=info.resident57[id-48]
   now=t;setMinute40(m);temporal.reset32();camera19.reset32();streetMirror.reset32();dirty21=true
   cityLife(now)
   const s=resident57.motion,a=s.angle+delta,X=s.x+r*sin(a),Z=s.z+r*cos(a)
   qviews[id-1]=[X,Z,a,Math.atan2(Y-H,r),H+s.y-level(X,Z),f]
   ;(info.walk57??=[]).push([id,s.x,s.z,s.angle,s.y,resident57.index,resident57.o.userData.suit23])
 }
 if(info.press56){setMinute40(info.press56[id-48][0]);temporal.reset32();camera19.reset32();streetMirror.reset32();dirty21=true}
 if(info.cafe55){setMinute40(info.cafe55[id-48][0]);temporal.reset32();camera19.reset32();streetMirror.reset32();dirty21=true}
 if(info.trade54){setMinute40(info.trade54[id-48][0]);temporal.reset32();camera19.reset32();streetMirror.reset32();dirty21=true}
 if(info.front53){setMinute40(info.front53[id-48][0]);temporal.reset32();camera19.reset32();streetMirror.reset32();dirty21=true}
 if(info.court53){
   setMinute40(info.court53[id-48][0]);temporal.reset32();camera19.reset32();streetMirror.reset32();dirty21=true
 }
 if(info.layers52){
   let [ray,bounce,m]=info.layers52[id-48]
   opts.rays52=ray;opts.bounce52=bounce
   setMinute40(m);temporal.reset32();camera19.reset32();streetMirror.reset32();dirty21=true
 }
 if(info.district52){
   const [i,m]=info.district52[id-48]
   opts.rays52=!qp.has('noRT')
   opts.bounce52=!qp.has('noGI')
   setMinute40(m);temporal.reset32();camera19.reset32();streetMirror.reset32();dirty21=true
 }
 if(info.film51){
  let [i,m,p]=info.film51[id-48]
  if(p>=0)opts.profile51=p
  if(qp.has('focus51')){
   opts.profile51=1
   opts.aperture51=p?100:0
   opts.distance51=[0,0,18,30,100][p]
  }
  if(p===-2)opts.cinema=false
  if(qp.has('amount51'))opts.amount51=Number(qp.get('amount51'))
  setMinute40(m);temporal.reset32();camera19.reset32();streetMirror.reset32();dirty21=true
 }
 if(info.batch50){
  const [t,m]=info.batch50[id-48]
  for(let j=Math.round(now*60);j<t*60;j++){now=(j+1)/60;drive(1/60);if(!(j%180))await tick()}
  cityLife(now)
  setMinute40(m)
  temporal.reset32();camera19.reset32();streetMirror.reset32();dirty21=true
 }
 if(qp.has('phase49')){
  const t=info.phase49[id-48]
  while(now<t-1e-7){const dt=Math.min(1/30,t-now);now+=dt;drive(dt)}
  now=t
  temporal.reset32();camera19.reset32();streetMirror.reset32();dirty21=true
  ;(info.signals49??=[]).push([t,state49(t,0),state49(t,1)])
 }

 if(qp.has('gaze48')){
  const target=Math.round(info.gaze48[id-48][0]*60)
  for(let j=Math.round(now*60);j<target;j++){now=(j+1)/60;drive(1/60);if(!(j%180))await tick()}
  cityLife(now)
  temporal.reset32();camera19.reset32();streetMirror.reset32();dirty21=true
 }

 if(qp.has('end34')&&id>=67){
  if(id>=68){
   Object.assign(opts,{grain:0,lens:0,sharp:0,motion:0,air:false,blur:false,cinema:false,temporal:false})
   if(id===68)size()
  }
  const {grain,lens,sharp,motion,air,blur,cinema,temporal}=opts
  ;(info.optics29??=[]).push({id:id===67?51:id-37,grain,lens,sharp,motion,air,blur,cinema,temporal,w,h})
 }
if(typeof daylight32!=='undefined'){
 if(qp.has('hours40'))setMinute40(+qp.get('hours40').split(',')[(info.cycle32??=[]).length])
 if(qp.has('cycle32')){
  const mode=qp.get('cycle32')[(info.cycle32??=[]).length]
  if(mode==='1'||mode==='0'){
   $('day32').value=mode
   $('day32').dispatchEvent(new Event('change'))
  }
 }
 if(qp.has('noTrim32'))flush.trim32.enabled=false
 if(qp.has('paired33'))flush.trim32.enabled=![64,66].includes(id)
}
 // The first station frame retains the ordinary camera. Record every
 // effect setting for the remaining optics-off survey in this same context.
 if(qp.has('optics29')){
  if(id!==51){
   Object.assign(opts,{grain:0,lens:0,sharp:0,motion:0,air:false,blur:false,cinema:false,temporal:false})
   if(!info.optics29?.some(r=>!r.cinema))size()
  }
  const {grain,lens,sharp,motion,air,blur,cinema,temporal}=opts
  ;(info.optics29??=[]).push({id,grain,lens,sharp,motion,air,blur,cinema,temporal,w,h})
 }
 if(!qviews[id-1])throw new RangeError('Capture '+id+' unavailable. This camera list contains '+qviews.length+' positions.')
 if(qp.has('hands21')){
  const target=id>=58?210:id>=56?120:0
  for(let i=Math.round(now*60);i<target;i++){now+=1/60;drive(1/60)}
  info.poseTimes21.push([id,now])
 }
 if(info.stride61){
   const t=34.8+(id-48)*.1
   if(id===48){now=t-.5;cityLife(now)}
   for(let j=Math.round(now*60);j<Math.round(t*60);j++){
     now=(j+1)/60
     drive(1/60)
   }
   cityLife(now)
   const trace=info.stride61
   for(const c of walkerBounds10){
     if(c.mode!=='cross'||!c.e.visible||c.crossing.id!==0)continue
     const p=c.e.position,a=c.e.rotation.y,co=cos(a),si=sin(a)
     for(let j=0;j<2;j++){
       const land=(offset,y)=>{
         const v=V(0,-y*c.k,offset*c.k)
         for(let l=0;l<4;l++){
           const b=c.b[l===3?0:5+j*6-l]
           v.applyQuaternion(b.quaternion).add(b.position)
         }
         const X=p.x+co*v.x+si*v.z,Z=p.z-si*v.x+co*v.z
         let base=level(X,Z)
         for(const pad of pads61){
           const dx=X-pad.x,dz=Z-pad.z
           if(abs(dx*pad.c-dz*pad.s)<.147&&abs(dx*pad.s+dz*pad.c)<pad.w)base=tip61
         }
         return [X,Z,p.y+v.y,base,Math.round(1000*(p.y+v.y-base))]
       }
       trace.push([id,now,c.index,j,c.feet[j].lift,land(-21,33.87),land(38.7,34.08)])
     }
   }
 }
 ;[x,z,yaw,pitch,height=1.7]=qviews[id-1]
 // The restaurant route stores a string shop identifier in the sixth slot.
 const lens=qviews[id-1][5]
 const fieldAngle=Number.isFinite(lens)?lens:63
 if(!(fieldAngle>1&&fieldAngle<160))throw Error('Invalid lens '+fieldAngle)
 if(cam.fov!==fieldAngle){cam.fov=fieldAngle;cam.updateProjectionMatrix()}
 cam.position.set(x,level(x,z)+height,z);cam.rotation.set(pitch,yaw,0,'YXZ')
 drive(0);if(qp.has("noSpill")&&typeof roadLamps17!=="undefined")roadLamps17.fill([],{});await tick();renderer.info.reset();frameNo=0;adapt=1;draw(3)
 info.views.push([id,clear(x,z),cam.position.y,renderer.info.render.calls,renderer.info.render.triangles])
 if(qp.has("cast23")){
   const cast=walkerBounds10.filter(c=>c.e.visible).map(c=>{
     let pt=c.e.position.clone().add(V(0,1.15,0)).project(cam)
     return [c.index,c.o.userData.suit23,Math.round(pt.x*W/2+W/2),Math.round(H/2-pt.y*H/2),Math.round(c.e.position.distanceTo(cam.position)*100)/100,c.e.position.x,c.e.position.z,c.e.rotation.y]
   }).filter(a=>a[2]>0&&a[2]<W&&a[3]>0&&a[3]<H&&a[4]<28).sort((a,b)=>a[4]-b[4])
   ;(info.cast23??={})[id]=cast
 }
 if(!info.first){
   info.first=performance.now()
   info.startup=performance.getEntriesByType('mark').map(m=>[m.name,Math.round(m.startTime)])
   info.bytes=performance.getEntriesByType('resource').reduce((n,e)=>n+e.transferSize,0)
 }
  if(qp.has('resize31')){
    const records=info.resize31=[]
    for(const [q,res,glass] of [[2,100,true],[2,71,true],[1,100,true],[2,100,true],[0,100,true],[2,100,true],[2,100,false],[2,100,true]]){
     Object.assign(opts,{quality:q,res,localGlass:glass})
     relief=0;size()
     for(let j=0;j<3;j++){await tick();drive(0);draw(.016)}
     records.push({q,res,glass,w,h,buffers:streetMirror.samples31(),state:streetMirror.inspect(),error:renderer.getContext().getError(),live:storage22().live})
     await send(String(records.length).padStart(2,'0')+'.jpg',await new Promise(r=>canvas.toBlob(r,'image/jpeg',.978)))
    }
  }else if(qp.has('pool22')){
  const rows=info.mipTest22=[]
  for(const code of [0,1,2,3]){
    opts.quality=1;relief=0;size()
    if(code===1){drop21=true;textureBudget22.select();textureBudget22.drain();drop21=false}
    if(code===2){opts.quality=0;size()}
    if(code===3){opts.quality=2;size()}
    await tick();drive(0);frameNo=0;draw(.016)
    await tick();draw(.016)
    rows.push({id,code,w,h,tier:textureBudget22.status(),store:storage22()})
    await send(String(code+1).padStart(2,'0')+'.jpg',await new Promise(r=>canvas.toBlob(r,'image/jpeg',.978)))
  }
 }else if(qp.has('series41')){
  const dt=1/30,focus=walkerBounds10.find(a=>a.index===31)
  info.frames41=[]
  for(let j=0;j<96;j++){
    now+=dt
    drive(dt)
    const k=j%48
    if(!k){temporal.reset32();camera19.reset32();streetMirror.reset32();dirty21=true}
    if(j<48){
     cityLife(now)
     const a=focus.e.position
     cam.position.set(a.x+2.17,1.245,a.z+2.32)
     cam.rotation.set(-.073,.755,0,'YXZ')
     cam.fov=42
    }else{
     const [u,v,a,b,p,lens]=cabinView41(1,.66,2.83,.21,17)
     cam.position.set(u,p,v);cam.rotation.set(b,a,0,'YXZ')
     cam.fov=lens
    }
    cam.updateProjectionMatrix()
    await tick();draw(dt)
    const q=vehicles[1]
    info.frames41.push([j,now,...cam.position.toArray(),q.bound.bend,q.speed,focus.motion.walk])
    if(!(k%2))await send(String(100+j)+'.jpg',await new Promise(r=>canvas.toBlob(r,'image/jpeg',.972)))
  }

 }else if(qp.has('sequence')){
  const span=Number(qp.get('sequence'))
  const dt=Number(qp.get('dt')||1/30)
  for(let k=0;k<span;k++){
   now+=dt;cam.rotation.y=yaw+Number(qp.get('pan')||0)*Math.sin(k*dt*2)
   if(qp.has('road39'))state='walk';drive(dt);if(qp.has('road39'))state='photo';await tick();draw(dt)
        if(qp.has('axle37')){
      const id=Number(qp.get('axle37')),v=vehicles[id],a=v.bound
      ;(info.track37??=[]).push([k,now,id,v.type,a.x,a.z,a.s,a.c,v.speed,v.acc,a.bend||0,!!v.turn,v.braking,v.ride37?.roll||0])
     }
if(qp.has('motion21'))(info.fingers21??=[]).push([k,now,strideHistory14.active.value,...walkerBounds10.filter(c=>c.o.userData.art21).map(c=>[c.index,c.e.position.distanceTo(cam.position),c.o.userData.art21.weight])])
   if(qp.has('meter19')&&typeof camera19!=='undefined'&&opts.cinema&&hdr){
    const p=new Float32Array(4)
    renderer.readRenderTargetPixels(camera19.read(),0,0,1,1,p)
    ;(info.turn19??=[]).push([k,cam.rotation.y,p[0]*2,p[1],p[2]*7-6,p[3],U.sunUV.value.z])
   }
   if(qp.has('freezePose')&&k%Number(qp.get('interval')||2)===0){
    // Eight more projections at identical pose and time. End at the
    // same sample within the eight-frame cycle as the moving pass.
    for(let frozen=0;frozen<8;frozen++){await tick();draw(0)}
   }
   if(k%Number(qp.get('interval')||2)===0)
    await send(String(k+1).padStart(2,'0')+'.jpg',await new Promise(r=>canvas.toBlob(r,'image/jpeg',.978)))
  }
 }else if(qp.has('window20')){
 // Time-bounded diagnostic for variable load. Raw RAF samples, not a smoothed counter.
 const warm=[],ms=[],submission=[],budget=Number(qp.get('window20'))||3600
 let last=await tick(),start=last,ready=false
 for(let k=0;k<220;k++){
   let stamp=await tick(),dt=stamp-last;last=stamp
   if(!ready&&(k===40||k>=6&&stamp-start>=1400)){ready=true;start=stamp}
   const index=ready?40+ms.length:k
   if(ready)ms.push(dt);else warm.push(dt)
   const before=performance.now()
   if(qp.has('walking')){state='walk';tuneFrame(dt*.001)}
   now+=min(.1,dt*.001);cam.rotation.y=yaw+.36*sin(now*.55);drive(min(.12,dt*.001));renderer.info.reset();meter.begin(id,index);draw(dt*.001);meter.end(id,index)
   if(ready)submission.push(performance.now()-before)
   if(ms.length===180||ms.length>=12&&stamp-start>=budget)break
 }
 info.metrics.push({id,ms,warm,submission,internal:[w,h],heap:performance.memory?.usedJSHeapSize,resources:{...renderer.info.memory},calls:renderer.info.render.calls,triangles:renderer.info.render.triangles})
 }else if(qp.has('perf')){
 const frames=Number(qp.get('perf'));let last=0,ms=[]
 for(let k=0;k<frames+40;k++){
 let stamp=await tick(),dt=last?stamp-last:16;last=stamp;if(k>=40)ms.push(dt)
 now+=dt*.001;cam.rotation.y=yaw+.36*sin(now*.55);if(qp.has('road39'))state='walk';drive(dt*.001);if(qp.has('road39'))state='photo';renderer.info.reset();meter.begin(id,k);draw(dt*.001);meter.end(id,k)
 }
 info.metrics.push({id,ms,heap:performance.memory?.usedJSHeapSize,resources:{...renderer.info.memory},calls:renderer.info.render.calls,triangles:renderer.info.render.triangles})
 }else{
 for(let k=1;k<Number(qp.get('settle')||1);k++){await tick();draw(.016)};await tick();draw(.016);await send(String(id).padStart(2,'0')+'.jpg',await new Promise(r=>canvas.toBlob(r,'image/jpeg',.978)))
 if(info.circuits60){
 const [a,b]=[...floors60],val=o=>clear(o[0],o[1])
 info.circuits60.push({id,m:minute40,active:market60.visible,stalls:[val(a),val(b)],open:[...power60.value],vendors:vendors60.map(c=>[c.motion.hidden,c.e.visible]),pos:[x,z],ok:clear(x,z)})
}
 }
 if(qp.has('hands21')){
  const actors=walkerBounds10.filter(c=>c.o.userData.art21)
  ;(info.handWeight21??=[]).push([id,...actors.map(c=>c.o.userData.art21.weight)])
 }
 if(qp.has('trace21')&&typeof flush!=='undefined'&&flush.spatial21){
  const f=flush.spatial21
  ;(info.space21??=[]).push([id,f.groups,f.drawsAdded,f.tightened,f.measure(cam),f.measure(closeSun.shadow.camera)])
 }
 if(typeof daylight32!=='undefined'){
  ;(info.cycle32??=[]).push([id,daylight32.value,...sunDir.toArray(),clockTick.minute32,renderer.info.memory.textures,renderer.info.programs.length])
  if(qp.has('trace32'))info.trim32=flush.trim32.stats
 }
 if(info.finishView21)info.finishView21(id)
 if(typeof streetMirror!=='undefined'&&streetMirror.inspect)(info.glazing??={})[id]=streetMirror.inspect()
 if(qp.has('meter19')&&typeof camera19!=='undefined'&&opts.cinema&&hdr){
  const pixel=new Float32Array(4)
  renderer.readRenderTargetPixels(camera19.read(),0,0,1,1,pixel)
  ;(info.exposure19??={})[id]=[pixel[0]*2,pixel[1],pixel[2]*11-10,pixel[3],U.sunUV.value.z]
 }
 document.title=pass+' '+id
}
meter.finish();const glCheck=renderer.getContext()
if(qp.has('stride')&&typeof cityLife==='function'){
 const samples=Number(qp.get('stride')),rate=Number(qp.get('rate')||15)
 const people=scene.children.filter(o=>o.isGroup&&o.children[0]?.isSkinnedMesh)
 const trace=info.walk={solids,stairs,rate,people:people.length,frames:[],doors:swingingDoors.map(d=>[d.code,d.a,d.pivot.position.x,d.pivot.position.z])}
 for(let j=0;j<=samples;j++){
   const t=j/rate
   cityLife(t)
   trace.frames.push(people.map(o=>o.visible?[Math.round(o.position.x*1000),Math.round(o.position.z*1000),Math.round(o.rotation.y*1000),Math.round(o.position.y*1000)]:null))
   if(!(j%80)){document.title=pass+' '+j+'/'+samples;await tick()}
 }
}
// Multiple directions of approach around a pedestrian with frozen feet.
// Restrict the comparison to tracks with no other obstructions.
if(qp.has('angles26')){
 state='photo';fly=0
 const out=info.angles26=[]
 for(const c of walkerBounds10){
   if(!c.e.visible)continue
   const u=c.e.position.x,v=c.e.position.z, radius=1.32
   if(walkerBounds10.some(b=>c!==b&&b.e.visible&&hypot(b.e.position.x-u,b.e.position.z-v)<2.73))continue
   let space=true
   for(let i=0;i<20;i++) for(const r of [.55,.91,1.37,1.76,2.12])if(!clear(u+r*sin(i*PI/10),v+r*cos(i*PI/10)))space=false
   if(!space)continue
   for(const hz of [10,60])for(let i=0;i<16;i++)for(const off of [-.17,0,.17]){
    let a=i*PI/8;x=u+sin(a)*radius;z=v+cos(a)*radius;yaw=a+off;pitch=0;vx=vz=0
    keys.KeyW=true
    let nearest=99
    for(let k=0;k<hz;k++){move(1/hz);nearest=min(nearest,hypot(x-u,z-v))}
    const side=(x-u)*sin(a)+(z-v)*cos(a),gap=hypot(x-u,z-v)
    keys.KeyW=false;keys.KeyS=true
    for(let k=0;k<hz*.4;k++)move(1/hz)
    keys.KeyS=false
    out.push([c.index,hz,i,off,nearest,side,gap,hypot(x-u,z-v)])
   }
   if(out.length>=480)break
 }
}

if(qp.has('space')&&typeof walkerBounds10!=='undefined'){
 const trials=info.space=[]
 for(const c of walkerBounds10){
   if(!c.e.visible||c.activity===3)continue
   const u=c.e.position.x,v=c.e.position.z
   for(const a of [0,PI*.5,PI,-PI*.5]){
     const X=u+sin(a)*.61,Z=v+cos(a)*.61
     if(!clear(X,Z)||!clear(u+.503*sin(a),v+.503*cos(a)))continue
     if(walkerBounds10.some(t=>t!==c&&t.e.visible&&hypot(X-t.e.position.x,Z-t.e.position.z)<.73))continue
     x=X;z=Z;yaw=a;pitch=0;fly=0;vx=vz=0
     keys.KeyW=true
     for(let t=0;t<18;t++)move(1/60)
     const near=hypot(x-u,z-v)
     keys.KeyW=false;keys.KeyS=true
     for(let t=0;t<12;t++)move(1/60)
     keys.KeyS=false
     trials.push([c.index,a,near,hypot(x-u,z-v)])
   }
 }
}

if(qp.has('survey61')){
 const r=info.survey61={legs:0,steps:[],paths:[],limits:[],hits:[],peaks:[],minGap:Infinity,missing:0}
 for(const c of walkerBounds10){
   if(c.mode!=='cross')continue
   const a=c.crossing,k=c.k
   for(const flip of [0,1])for(const end of [0,1]){
     const t0=(a.g?0:34)+68*flip+a.delay+(end?a.trip-2.9:-.32)
     const [u,v]=end===flip?a.p:a.q
     cam.position.set(u,1.72,v+5)
     cityLife(t0-.58)
     const old=[]
     let down=0,up=0,peak=0,where
     for(let f=-15;f<=100;f++){
       const t=t0+f/30
       cityLife(t)
       if(!c.e.visible){r.missing++;continue}
       if(f<0)continue
       const p=c.e.position,a=c.e.rotation.y,co=cos(a),si=sin(a)
       for(let j=0;j<2;j++){
         const land=(offset,y)=>{
           const v=V(0,-y*k,offset*k)
           for(let l=0;l<4;l++){
             const b=c.b[l===3?0:5+j*6-l]
             v.applyQuaternion(b.quaternion).add(b.position)
           }
           const X=p.x+co*v.x+si*v.z,Z=p.z-si*v.x+co*v.z
           let base=level(X,Z)
           for(const pad of pads61){
             const dx=X-pad.x,dz=Z-pad.z
             if(abs(dx*pad.c-dz*pad.s)<.147&&abs(dx*pad.s+dz*pad.c)<pad.w)base=tip61
           }
           for(const q of kerbs12.get(floor(X/4)+512*floor(Z/4))||[]){
              let dx=X-q.x,dz=Z-q.z
              if(abs(dx*q.c-dz*q.s)<q.half&&abs(dx*q.s+dz*q.c)<.101)base=max(base,q.y)
           }
           return [X,Z,p.y+v.y,base,Math.round(1000*(p.y+v.y-base))]
         }
         const heel=land(-21,33.87),toe=land(38.7,34.08),outer=land(51,32.94)
         const h=min(heel[4],toe[4],outer[4])
         const y=.5*(heel[2]+toe[2]),speed=old[j]!==undefined?(y-old[j])*30:0
         old[j]=y
         r.legs++
         r.minGap=min(r.minGap,h)
         if(abs(speed)>peak){peak=abs(speed);where=[c.index,flip,end,t,j,speed]}
         if(h< -3)r.hits.push([c.index,flip,end,t,j,h,...(h===heel[4]?heel:h===toe[4]?toe:outer)])
         if(!Number.isFinite(h))throw Error('Foot pose')
       }
     }
     r.peaks.push(where)
   }
   r.paths.push([c.index,a.id,a.step61,a.trip,a.speed,k])
 }
}
if(qp.has('contact')&&typeof walkerBounds10!=='undefined'){
 const traces=info.contacts=[]
 const heel=V(),toe=V()
 for(let n=0;n<91;n++){
  const t=now+n/30
  cityLife(t)
  for(let c of walkerBounds10){
   if(!c.e.visible||c.activity===3||c.e.position.distanceTo(cam.position)>39)continue
   for(let j=0;j<2;j++){
    const b=c.b
    heel.set(0,-34*c.k,-23*c.k);toe.set(0,-34*c.k,53*c.k)
    for(let l=0;l<4;l++){
      let v=b[l===3?0:5+j*6-l];heel.applyQuaternion(v.quaternion).add(v.position);toe.applyQuaternion(v.quaternion).add(v.position)
    }
    const p=c.e.position,a=c.e.rotation.y,cs=cos(a),sn=sin(a)
    let dx=.5*(heel.x+toe.x),dz=.5*(heel.z+toe.z)
    let base=c.motion.curb?level(p.x+cs*dx+sn*dz,p.z-sn*dx+cs*dz):p.y-.004
    let gap=min(heel.y,toe.y)+p.y-base
    traces.push([n,c.index,j,Math.round(gap*1000),Math.round(c.feet[j].lift*1000),c.motion.curb?1:0])
   }
  }
 }
}

if(qp.has('velocityTest')&&typeof strideHistory14!=='undefined'&&strideHistory14.active.value){
 const rt=strideHistory14.target,tmp=new Uint16Array(rt.width*rt.height*4),f=T.DataUtils.fromHalfFloat
 renderer.readRenderTargetPixels(rt,0,0,rt.width,rt.height,tmp)
 let count=0,peak=0,avg=0,err=0,fast=0
 for(let j=0;j<tmp.length;j+=4){
   if(f(tmp[j+2])<.1)continue
   const pixels=hypot(f(tmp[j])*W,f(tmp[j+1])*H)
   if(!Number.isFinite(pixels)||!Number.isFinite(f(tmp[j+3])))err++
   else{count++;avg+=pixels;peak=max(peak,pixels);if(pixels>1)fast++}
 }
 info.velocity={count,fast,peak,average:avg/max(1,count),err}
}
if(typeof roadLamps17!=='undefined'){
 info.fleet17=vehicles.map(v=>[v.serial,v.type,v.body17,v.rim17,v.paint.getHexString(),v.braking,!!v.path])
 info.lit17=roadLamps17.stats()
}
if(qp.has('profile35')){
 const lookup=new Map(Object.entries(tex).map(([n,t])=>[t,n]))
 info.profile35={}
 let seen=new Set()
 function record(t,k){
  if(!t?.isTexture||seen.has(t)||!t.image||t.image.width*t.image.height<100000)return
  seen.add(t)
  const key=[t.image.width,t.image.height,t.format,t.colorSpace].join('x')
  ;(info.profile35[key]??=[]).push(lookup.get(t)||k)
 }
 for(const [t,n] of lookup)record(t,n)
 scene.traverse(o=>{for(let m of [o.material].flat())if(m){
   for(let key of Object.keys(m))if(m[key]?.isTexture)record(m[key],m.name+'/'+key)
   for(let [n,u] of Object.entries(renderer.properties.get(m).uniforms||{}))record(u?.value,n)
 }})
 info.atlas35=globalThis.plaque35
}
info.programCount=renderer.info.programs.length
if(qp.has('tram'))info.tram={...tram65.v,origin:tramModel65.body.position.toArray(),pantograph:tramModel65.frame.scale.y,wire:pickups65.length}
info.failures=renderer.info.programs.filter(p=>!glCheck.getProgramParameter(p.program,glCheck.LINK_STATUS)).map(p=>({name:p.name,error:glCheck.getProgramInfoLog(p.program)}))
if(typeof storage22==='function')info.storage22=storage22()
if(typeof textureBudget22!=='undefined')info.tier22=textureBudget22.status()
info.glError=glCheck.getError()
if(qp.has('emit47')){
 info.emit47=[]
 scene.updateMatrixWorld(true)
 scene.traverse(o=>{
   const a=o.geometry?.attributes
   if(!a?.glazier||!a.opening||!a.position||!a.color)return
   for(let j=0;j<a.position.count;j+=4){
     const p=V().fromBufferAttribute(a.position,j).applyMatrix4(o.matrixWorld)
     const u=V().fromBufferAttribute(a.position,j+1).applyMatrix4(o.matrixWorld)
     const t=V().fromBufferAttribute(a.position,j+2).applyMatrix4(o.matrixWorld)
     let c=p.clone().lerp(t,.5),w=p.distanceTo(u),h=u.distanceTo(t)
     if(w<.01||h<.01||Math.abs(c.x)>340||Math.abs(c.z)>340)continue
     info.emit47.push([c.x,c.y,c.z,(p.z-u.z)/w,(u.x-p.x)/w,w,h,a.glazier.getZ(j),a.opening.getX(j),a.color.getY(j)].map(n=>Math.round(n*1e5)/1e5))
   }
 })
 info.doors47=entries45
 info.roads47=poles40
}


await send('info.json',JSON.stringify(info))
document.title='Complete '+pass
let msg=document.createElement('button');msg.textContent='Complete '+pass;msg.style='position:fixed;left:0;top:0;z-index:10000';document.body.append(msg)


































