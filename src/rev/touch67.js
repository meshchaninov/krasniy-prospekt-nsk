const pad67=(()=>{
 const root=$('mobile'),stick=$('stick'),knob=$('knob67'),guide=$('guide67')
 let axis=null,view=null,vertical=null,first=true
 const pad={run:false,crouch:false,lift:0,reset,show,flash}
 const playing=()=>state==='walk'||state==='photo'
 const pressed=(id,on)=>$(id).setAttribute('aria-pressed',String(on))
 function flash(){opts.flash=!opts.flash;pressed('light67',opts.flash);dirty21=true}
 function center(){
   axis=null;stickX=stickZ=0;pad.run=false
   knob.style.transform=''
   stick.classList.remove('running','held')
 }
 function reset(){
   center();vertical=view=drag=null;pad.lift=0
   taps.clear()
   if(touch)lookX=lookY=0
 }
 function show(mode){
   document.documentElement.classList.toggle('touch67',touch)
   root.hidden=!touch||!(mode==='walk'||mode==='photo')
   if(mode==='menu'){pad.crouch=false;pressed('low67',false)}
   if(!touch)return
   $('photo').hidden=true
   root.classList.toggle('shooting',mode==='photo')
   guide.hidden=true
   if(first&&mode==='walk'){
     first=false;guide.hidden=false
     setTimeout(()=>{guide.hidden=true},5200)
   }
 }
 // A convertible may advertise its mouse as the primary input.
 document.addEventListener('pointerdown',e=>{
   if(!touch&&e.pointerType==='touch'){touch=true;show(state)}
 },true)
 function bind(node,start,move,stop){
   node.onpointerdown=e=>{
     if(!playing()||e.button!==0||!start(e))return
     node.setPointerCapture(e.pointerId)
   }
   node.onpointermove=move
   node.onlostpointercapture=node.onpointerup=node.onpointercancel=stop
 }
 function steer(e){
   if(!axis||e.pointerId!==axis.id)return
   const dx=e.clientX-axis.x,dz=axis.y-e.clientY,len=hypot(dx,dz)
   const amount=min(1,len/axis.radius),gain=clamp((amount-.12)/.70,0,1)/max(.001,len)
   stickX=dx*gain;stickZ=dz*gain
   pad.run=amount>(pad.run ? .79 : .94)
   stick.classList.toggle('running',pad.run&&!pad.crouch&&state==='walk')
   const k=amount*axis.radius/max(.001,len)
   knob.style.transform='translate3d('+dx*k+'px,'+(-dz*k)+'px,0)'
 }
 bind(stick,e=>{
   if(axis)return false
   const r=stick.getBoundingClientRect()
   axis={id:e.pointerId,x:r.left+r.width/2,y:r.top+r.height/2,radius:r.width*.33}
   stick.classList.add('held');steer(e);return true
 },steer,e=>{if(e.pointerId===axis?.id)center()})
 for(const [id,delta] of [['rise67',1],['fall67',-1]]){
   bind($(id),e=>{
     if(vertical!==null||state!=='photo')return false
     vertical=e.pointerId;pad.lift=delta;return true
   },null,e=>{if(e.pointerId===vertical){vertical=null;pad.lift=0}})
 }
 // Absolute CSS pixels avoid missing movementX/Y on mobile Safari.
 bind(canvas,e=>{
   if(view||document.pointerLockElement)return false
   drag=e.pointerId
   view={x:e.clientX,y:e.clientY,factor:clamp(2.12/min(innerWidth,innerHeight),.003,.007)}
   return true
 },null,e=>{if(e.pointerId===drag){view=null;drag=null}})
 document.onpointermove=e=>{
   if(!playing())return
   const locked=document.pointerLockElement===canvas
   if(locked ? e.pointerType!=='mouse' : !view||drag!==e.pointerId)return
   let dx=e.movementX,dy=e.movementY,factor=.0022
   if(!locked){
     dx=e.clientX-view.x;dy=e.clientY-view.y;view.x=e.clientX;view.y=e.clientY
     if(touch||e.pointerType==='touch')factor=view.factor
   }
   if(suppressWarp){suppressWarp=false;if(hypot(dx,dy)>80)return}
   lookX-=dx*factor*opts.fov/60;lookY-=dy*factor*opts.fov/60
 }
 $('light67').onclick=flash
 $('low67').onclick=()=>{
   pad.crouch=!pad.crouch;pressed('low67',pad.crouch)
   stick.classList.toggle('running',pad.run&&!pad.crouch)
 }
 $('camera67').onclick=()=>menu('photo')
 $('exit67').onclick=()=>return53?leave53():menu('walk')
 $('shutter67').onclick=()=>{reset();capture=true}
 // Some browsers omit click for a second finger while the stick is held.
 // Dispatch the action on release and discard the corresponding native click.
 const taps=new Map()
 for(const id of ['light67','low67','camera67','exit67','shutter67','mobile43','pause']){
   const button=$(id)
   let lastTap=-Infinity
   button.onpointerdown=e=>{
     if(e.pointerType!=='touch')return
     taps.set(e.pointerId,button)
     button.setPointerCapture(e.pointerId)
   }
   button.onpointercancel=button.onlostpointercapture=e=>taps.delete(e.pointerId)
   button.onpointerup=e=>{
     if(taps.get(e.pointerId)!==button)return
     taps.delete(e.pointerId)
     lastTap=performance.now()
     const r=button.getBoundingClientRect()
     if(e.clientX>=r.left-5&&e.clientX<=r.right+5&&e.clientY>=r.top-5&&e.clientY<=r.bottom+5)button.click()
   }
   button.addEventListener('click',e=>{
     if(e.detail>0&&performance.now()-lastTap<650)e.stopImmediatePropagation()
   },true)
 }
 for(const node of [canvas,root])node.addEventListener('contextmenu',e=>{if(touch&&playing())e.preventDefault()})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()})
 window.addEventListener('pagehide',reset)
 window.addEventListener('resize',()=>{if(touch)reset()})
 return pad
})()
