{
 // Hidden photo location. Preserve world time, lens settings and the exact
 // previous viewpoint, including free altitude in photo mode.
 sub("function size(){","let return53=null\nfunction size(){")
 sub("Math.tan(opts.fov*PI/360)", "Math.tan((return53?37:opts.fov)*PI/360)")
 sub("function reset(i){",`
 function cut53(){
  temporal.reset32();streetMirror.reset32();camera19.reset32();dirty21=true
  vx=vz=lookX=lookY=lean=sway=dy=0
  height=1.7;eye=level(x,z)
  cam.position.set(x,eye+height+fly,z);cam.rotation.set(pitch,yaw,0,'YXZ')
  $('visit53').hidden=!return53
  $('hint53').hidden=!!return53
  size()
 }
 function visit53(){
  if(return53){leave53();return}
  return53={state,x,z,yaw,pitch,fly}
  const p=data.buildings[7].p.slice().reverse(),e=edge(p[5],p[6])
  const off=.477,r=2.515
  const at=e.p(.586*e.len+off,r+1.01)
  x=at.x;z=at.z;fly=23.184-level(x,z)-1.7
  yaw=e.a+Math.atan2(off+.092,r-.076)
  pitch=.044
  menu('photo');cut53()
 }
 function leave53(){
  const prev=return53
  return53=null
  ;({x,z,yaw,pitch,fly}=prev)
  menu(prev.state);cut53()
 }
 $('visit53').onclick=leave53
 function reset(i){
  if(return53){return53=null;$('visit53').hidden=true;$('hint53').hidden=false;size()}`)
 sub("if(c==='KeyP'){menu",`if((c==='KeyB'||return53&&c==='KeyP')&&!e.altKey&&!e.metaKey&&!e.ctrlKey){
    e.preventDefault();visit53();return
  }
  if(c==='KeyP'){menu`)
 sub("if(frameNo===2){$('load').hidden=true;$('intro').hidden=false}",`if(frameNo===2){
  $('load').hidden=true;$('intro').hidden=state!=='menu'
  if(location.hash==='#159'&&state==='menu')visit53()
 }`)
 html=html.replace('P · Выход','<span id="hint53">P · Выход</span><button hidden id="visit53">Назад</button>')
 if(!html.includes('id="visit53"'))throw Error('Missing photo controls')
}
