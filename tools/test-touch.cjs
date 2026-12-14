// Exercise the actual HUD script without a browser or a GPU.
'use strict'
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const root=path.resolve(__dirname,'../src/rev')
const hud=fs.readFileSync(path.join(root,'touch67.js'),'utf8')
const page=fs.readFileSync(path.join(root,'dist/index.html'),'utf8')
const nodes=new Map()
function target(){
 const active=new Set()
 return {
  style:{},classList:{
   add(name){active.add(name)},
   remove(...names){for(const name of names)active.delete(name)},
   toggle(name,value){if(value)active.add(name);else active.delete(name)}
  },
  addEventListener(key,fn){this['listen'+key]=fn},
  setPointerCapture(id){this.pointer=id},
  setAttribute(key,v){this[key]=v},
  getBoundingClientRect(){return {left:20,top:20,width:120,height:120,right:140,bottom:140}},
  click(detail=0){
   let blocked=false
   this.listenclick?.({detail,stopImmediatePropagation(){blocked=true}})
   if(!blocked)this.onclick()
  }
 }
}
function $(name){
 assert(page.includes('id="'+name+'"'),name)
 if(!nodes.has(name))nodes.set(name,target())
 return nodes.get(name)
}
const canvas=$('world'),stick=$('stick'),document=Object.assign(target(),{documentElement:target()})
const env={
 $,canvas,document,window:target(),min:Math.min,max:Math.max,hypot:Math.hypot,
 clamp:(x,a,b)=>Math.min(b,Math.max(a,x)),performance,setTimeout:()=>{},
 state:'menu',touch:false,opts:{fov:63,flash:false},dirty21:false,innerWidth:390,innerHeight:844,
 stickX:0,stickZ:0,lookX:0,lookY:0,drag:null,suppressWarp:false,capture:false,return53:null,
 menu(mode){env.state=mode;pad.reset();pad.show(mode)}
}
const pad=vm.runInNewContext(hud+'\npad67',env)
const event=(id,x=80,y=80)=>({pointerType:'touch',pointerId:id,clientX:x,clientY:y,button:0})
const tap=id=>{
 const b=$(id)
 b.onpointerdown(event(7));b.onpointerup(event(7));b.click(1)
}
env.menu('walk')
assert.equal($('mobile').hidden,true)
document.listenpointerdown(event(1))
assert.equal($('mobile').hidden,false)
stick.onpointerdown(event(1,81,79))
assert(!env.stickX&&!env.stickZ)
stick.onpointermove(event(1,80,55))
assert(env.stickZ>0&&env.stickZ<1&&!pad.run)
stick.onpointermove(event(1,160,0))
assert(Math.abs(Math.hypot(env.stickX,env.stickZ)-1)<1e-6&&pad.run)
canvas.onpointerdown(event(2,200,400))
canvas.onpointerdown(event(3))
document.onpointermove(event(1))
assert.equal(env.lookX,0)
document.onpointermove(event(2,230,360))
assert(env.lookX<0&&env.lookY>0)
tap('light67');tap('low67')
assert(env.opts.flash&&pad.crouch&&pad.run)
stick.onpointerup(event(3))
assert(pad.run)
stick.onpointercancel(event(1))
assert(!pad.run&&!env.stickX&&!env.stickZ)
const prev=env.lookX
document.onpointermove(event(2,270,360))
assert(env.lookX<prev)
tap('camera67')
assert.equal(env.state,'photo')
assert.equal(env.drag,null)
$('rise67').onpointerdown(event(4))
assert.equal(pad.lift,1)
$('rise67').onlostpointercapture(event(4))
assert.equal(pad.lift,0)
$('fall67').onpointerdown(event(5))
assert.equal(pad.lift,-1)
tap('shutter67')
assert(env.capture&&!pad.lift)
tap('exit67')
assert.equal(env.state,'walk')
for(const interrupt of [env.window.listenresize,env.window.listenpagehide,()=>env.menu('panel')]){
 stick.onpointerdown(event(6,80,10));assert(pad.run)
 interrupt();assert(!env.stickZ&&!pad.run)
}
assert($('mobile').hidden)
env.menu('menu');assert(!pad.crouch)
env.touch=false;env.menu('walk')
document.pointerLockElement=canvas
document.onpointermove({pointerType:'mouse',movementX:10,movementY:-10})
assert(env.lookX<0&&env.lookY>0)
console.log('OK · joystick, multi-touch, look, actions, photo, cancellation, mouse lock')
