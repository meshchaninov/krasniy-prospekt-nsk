 // Repeated outfits draw from compatible sets of facial landmarks. Constrain
 // the replacement to the interior of the face, preserving the registered
 // ears, side view, hairline and any jaw beard or glasses from the base.
 const cast17=[[5,13,4],[9,15,7],[4,10,0],[7,15,9],[2,10,0],[13,0,4],[14,11],
   [15,3,9],[],[1,3,7],[2,4],[15,1,14],[13,5,2],[0,5,4],[6,11],[11,1,3]]
 const count17=new Uint16Array(16)
 function identity17(source,o,marker,actor,look,k){
  const sequence=count17[look]++,pool=cast17[look],slot=sequence%(1+pool.length)
  const alternate=slot?pool[slot-1]:look
  const marks=landmarks11[alternate],original=landmarks11[look]
  const control=marker.matrixWorld.elements
  control[8]=(marks[0]+marks[1])*.5
  control[9]=marks[2]
  control[10]=(marks[1]-marks[0])/76
  control[11]=(marks[5]-marks[2])/(original[5]-original[2])
  control[12]=slot?(look===10||look===12?-.963:.978):0
  // All changes are in bind space. The skeleton, shadow, velocity pass and
  // both levels of detail consume the very same fitted positions.
  let shape=o.geometry
  if(shape===source){
   shape=new T.BufferGeometry()
   for(let [name,attr] of Object.entries(source.attributes))shape.setAttribute(name,name==='position'?attr.clone():attr)
   shape.setIndex(source.index)
   o.geometry=shape
  }
  const {position:p,skinIndex:b,featuresUV:face}=shape.attributes
  const seed=(actor+1)*.693+look*3.178
  const sample=n=>sin(seed*(1+.323*n)+2.731*n)
  const brow=.054*sample(1),jaw=.082*sample(2),width=.049*sample(3),chin=1.649*sample(4)
  const eyeGap=.041*sample(5),cheek=1.251*sample(6),nose=.79*sample(7)+4.39*(marks[3]-original[3])
  const lift=1.548*sample(8),turn=sample(9),length=sample(10)
  const hairTone=sample(11),cap=look===5||look===13
  const top=dimensions[look%8][1],vertical=look%8===6?.88:1,step=T.MathUtils.smoothstep
  control[13]=hairTone
  control[14]=.81*sample(12)
  for(let n=0;n<p.count;n++){
   if(b.getX(n)!==2)continue
   let x=p.getX(n)/k,y=(691-p.getY(n)/k-top)/vertical,z=p.getZ(n)/k
   let v=face.getZ(n),hair=v< -2.5,side=abs(x)
   let low=step(y,59,89),center=1-step(side,7,29)
   let front=step(z,3,33),lower=low*step(z,-13,26)
   let eye=front*(1-step(abs(y-47),0,13))
   let base=1-step(y,84,101)
   x*=1+width*base+brow*base*(1-step(y,27,57))+.92*jaw*lower+eyeGap*eye*center
   y+=chin*lower
   z+=.672*chin*lower+cheek*front*(1-center)*(1-step(abs(y-57),2,14))
   z+=nose*front*(1-step(side,1,9))*(1-step(abs(y-60),1,14))
   let peak=1-step(y,-1,31)
   x+=turn*1.97*peak
   y-=lift*peak
   if(hair){
    if(cap)y+=turn*step(z,37,59)*2.48
    else if(look===1||look===9){
     let tie=step(-z,31,49)
     x+=tie*turn*3.25;y+=tie*length*7.83
    }else{
     let tip=step(y,65,126)
     y+=7.28*length*tip
     x+=3.14*turn*tip
     z+=1.76*length*tip
    }
   }
   p.setXYZ(n,x*k,(691-top-y*vertical)*k,z*k)
  }
 }
