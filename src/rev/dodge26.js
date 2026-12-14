// Predict closest approach from the guide velocity, separate from the
// previous evasive step. Keep the selected side through the encounter.
function yield26(c,dt,reset){
 const m=c.motion,dx=m.x-player.x,dz=m.z-player.z
 if(reset||abs(dx)>5.9||abs(dz)>5.9||m.lock>.64){
   m.pass26=0
   return
 }
 const ux=m.guidex26-player.vx,uz=m.guidez26-player.vz
 const v2=ux*ux+uz*uz
 const t=clamp(-(dx*ux+dz*uz)/max(.001,v2),0,1.62)
 const a=dx+t*ux,b=dz+t*uz,miss=hypot(a,b)
 if(t===0||miss>1.58||v2<.009){
   if(hypot(dx,dz)>1.69)m.pass26=0
   return
 }
 const speed=sqrt(v2)
 let px=uz/speed,pz=-ux/speed
 let side=a*px+b*pz
 // For a close crossing, brake and let the observer through on
 // the near side instead of backing up in front of the observer.
 const run=hypot(player.vx,player.vz)
 if(run>.43&&t<1.1&&dx*player.vx+dz*player.vz>0){
   const across=(dx*player.vz-dz*player.vx)/run
   if(abs(across)>.11&&abs(across)<1.31){
     px=player.vz/run;pz=-player.vx/run
     if(abs(across)>.29)m.pass26=across<0?-1:1
     side=across
   }
 }
 if(!m.pass26){
   let dir=side<0?-1:1
   function room(d){
     const x=m.x+d*px*.88,z=m.z+d*pz*.88
     let gap=.9
     for(const o of c.edges)gap=min(gap,fieldGap(o,x,z))
     return gap
   }
   if(abs(side)<.39&&room(dir)<.38&&room(-dir)>.5)dir=-dir
   m.pass26=dir
 }
 // When their directions change, do not send them back across the path.
 if(m.pass26*side<-.34)m.pass26=-m.pass26
 const factor=1-T.MathUtils.smoothstep(t,.92,1.62)
 const distance=m.pass26*min(.93,max(0,1.39-m.pass26*side)*3.8)*factor*(1-m.lock)*dt
 m.x+=distance*px;m.z+=distance*pz
 if(run>.43&&t<.89&&side*m.pass26>.08){
   const inward=((m.x-m.prevX)*px+(m.z-m.prevZ)*pz)*m.pass26
   const brake=min(0,inward-.54*dt)*factor*(1-T.MathUtils.smoothstep(abs(side),.74,1.3))
   m.x-=m.pass26*brake*px;m.z-=m.pass26*brake*pz
 }
}
