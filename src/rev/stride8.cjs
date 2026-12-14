sub('new T.InstancedMesh(pl,print,256)','new T.InstancedMesh(pl,print,384)')
sub('[[95,-33],[96,-10],[98,13],[98,27]],[[93,-35],[91,-27],[92,-3],[94,26]]','[[96,-36],[96.66,-25],[97.14,-8.5],[98.43,8],[99.09,22],[99,29]],[[93,-35],[93.91,-20],[94.14,-4],[95.35,9.85],[95.91,16],[96.36,27]]')
sub('[[38,89],[51,78.8],[62,70],[74,60],[85,50]],[[40,91],[52,81],[68,68],[84,55]]','[[38,89],[51,78.8],[59.1,71],[63.33,67.2],[70.52,62.9],[78.36,56.6],[85,50]],[[40,91],[52,81],[61.84,74.36],[68,68],[79,60],[84,55]]')
sub('[[-46,-79],[-58,-69],[-81,-53],[-117,-63]]','[[-45.2,-77],[-50,-74.08],[-58,-69],[-81,-53],[-117,-63]]')
sub('[[87,40],[90,29],[91,18]]','[[90,39],[91,29],[91,18]]')
sub('[[37,91],[40,113],[47,153]]','[[37,91],[39.22,113],[41.11,131],[45,153]]')
sub('[[-87,33],[-88,6],[-87,-25]]','[[-89.7,33],[-90.2,6],[-90.1,-16],[-91,-25]]')
sub(' function animate(c,t){',read('boulevard8.js')+'\n'+read('detours8.js')+'\n'+read('motion8.js')+'\n function animate(c,t){')
swap(' let walk=0,angle=c.angle,x=points',' let distance=e.position.distanceTo(cam.position)',` const motion=c.motion
 if(motion.hidden){e.visible=false;return}
 let {x,z,angle,walk,dist}=motion,v=t*1.4+offset
 e.position.set(x,motion.y,z)
`)
swap(' shoeMarks.count=0;for(const c of citizens)animate(c,t)',' for(let c of citizens){if(!c.e.visible||cam.position.distanceToSquared(c.e.position)>36**2)continue',` updateLocomotion(t)
 shoeMarks.count=0;for(const c of citizens)animate(c,t)
`)
sub('const idle=1-walk,breathe=sin(t*1.9+offset)','walk=max(walk,.31*(motion.pivot||0))\n const idle=1-walk,breathe=sin(t*(1.47+.363*sin(index*8.71))+offset)')
swap(' b[1].rotation.set(attitude,-hipTurn',' for(let j=0;j<2;j++){',read('companions8.js')+'\n')
swap(' const arm=TAU*f+.078','\n }\n if(prop){',read('elbows8.js'))
sub('let t0=6.9*t+index','let t0=pulse-.56')
sub('const targetY=b[0].position.y/k+2-ankle+side*36*b[0].rotation.z',`let offsetY=0
 if(motion.curb){
  const sx=k*side*33,sz=k*(targetZ+15-side*36*hipTurn)
  const contact=level(x+cos(angle)*sx+sin(angle)*sz,z-sin(angle)*sx+cos(angle)*sz)+.004
  offsetY=contact-motion.y
  offsetY+=swing*max(0,.174-contact)*.89
 }
 c.feet[j].elevation=offsetY
 const targetY=b[0].position.y/k+2-ankle+side*36*b[0].rotation.z-offsetY/k`)
sub('p.y+.006,p.z-sin(a)*dx','p.y+.006+(f.elevation||0),p.z-sin(a)*dx')

sub("Object.assign(s.uniforms,{edgeMoisture,dripPosition:rippleDrops})","Object.assign(s.uniforms,{edgeMoisture,dripPosition:rippleDrops,repairAlbedo:{value:tex.road_diff},repairRelief:{value:tex.road_nor}})")
sub("uniform sampler2D edgeMoisture;","uniform sampler2D edgeMoisture,repairAlbedo,repairRelief;")
sub("microTilt+=.097*wash-.108*spalled;","microTilt+=.097*wash-.108*spalled;\n"+read("apron8.js"))
sub('\nflush()\nconst drops','\n'+read('forecourt8.js')+'\nflush()\nconst drops')
sub(' function animate(c,t){',read('stance8.js')+'\n function animate(c,t){')
sub('||index===20||index===24','||index===20||index===24||index===27||index===120')
sub('const relaxed=.087+.023*side+.045*rest','const relaxed=.09+.023*side+.032*rest+.063*sin(index*1.771+side*2.1)*idle')
sub('-.072*idle*twist-gesture*.821','-.091*idle*twist-gesture*.821-(.082+.064*side*sin(index*1.003))*(1-.7*walk)')
sub('if(prop){\n prop.visible=distance<46',`if(!activity&&distance<110){
  const folded=index===21||index===23||index===121||index===125
  if(folded){poseRest(c,0,false,k);poseRest(c,1,false,k)}
  else if(c.restPack)poseRest(c,+(c.restPack>0),true,k)
 }
 if(prop){
 prop.visible=distance<46`)
sub('const key=i+(alt?8:0)+(activity===1?16:activity===2?32:0)',`const restPack=!activity&&index%4===1&&index!==121&&index!==21&&index!==125&&(index%3===1||index===117||index===33||index===25)?(index%3===0?-1:1):0
 const key=i+(alt?8:0)+(activity===1?16:activity===2?32:restPack===1?48:restPack===-1?64:0)`)
sub("carrying=false){","carrying=false,restPack=0){")
sub("makeCitizen(i,alt,activity===1,activity===2)","makeCitizen(i,alt,activity===1,activity===2,restPack)")
sub("carrying&&side===1)","(carrying&&side===1)||restPack===side)")
sub('citizens.push({index,activity','citizens.push({index,restPack,activity')
sub('const target=pack?V(s*55,72,69)','const target=pack?V(s*79,104,63)')
sub('const pole=pack?V(s*.394,-1,.23)','const pole=pack?V(s*.84,-1,.256)')
sub('const handZ=pack?V(s,0,.11)','const handZ=pack?V(0,1,0)')
sub('pack?V(s*.27,-.97,.18).normalize()','pack?V(s,-.189,.153).normalize()')
sub('const points=[[.109,.362,-.166],[.116,.42,-.103],[.13,.453,-.048],[.132,.461,.01],[.129,.439,.073],[.124,.392,.104],[.121,.335,.115],[.122,.282,.119],[.127,.206,.105]','const points=[[.109,.362,-.166],[.116,.42,-.116],[.13,.459,-.055],[.132,.471,.01],[.129,.449,.078],[.124,.399,.113],[.121,.335,.138],[.122,.282,.145],[.127,.206,.113]')
sub('strap.scale.set(s*fit,fit,fit)','strap.scale.set(s*fit,fit,fit*(restPack===s?1:.92))')

sub('const q=V(x,y,z)\n   if(phone)','const q=V(carry?x*side:x,y,z)\n   if(phone)')
sub('let strap=mesh(strap8,pack.material,0,0,0,back,false)','let material8=pack.material.clone();material8.vertexColors=true;let strap=mesh(strap8,material8,0,0,0,back,false)')

sub(' function accessory(index,activity,b){',` const webbingColors=strap8.attributes.color
 for(let p=0;p<webbingColors.count;p++){
  const m=p<135?(p%9===1||p%9===7?.76:1):p<255?6.8:9.2
  webbingColors.setXYZ(p,m*webbingColors.getX(p),m*webbingColors.getY(p),m*webbingColors.getZ(p))
 }
 function accessory(index,activity,b){`)
