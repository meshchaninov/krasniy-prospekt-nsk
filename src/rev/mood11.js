 // The rig's last bone is unweighted, unparented and dedicated to local expression
 // values. No extra draw, material clone or per-frame texture is needed.
 function expression11(c,t,distance,reply=0,read=0,sight=0,corner=0){
   let m=c.o.userData.faceDriver.matrixWorld.elements,id=c.index
   const step=T.MathUtils.smoothstep
   if(!c.o.userData.tone11){
    m[4]=0;m[5]=sin(6.084*id+.221)*.77;m[6]=sin(2.572*id+1)*.83
    c.o.userData.tone11=true
   }
   if(distance>12){m[0]=m[1]=m[2]=m[3]=m[4]=0;return}
   const random=sin(id*23.43+1.2),shift=t+.384*id+.717*sin(id*1.6)
   let period=4.3+.941*random+.271*cos(id*9.21)
   let eyeT=shift+.269*sin(shift*1.13)+.162*cos(shift*.97)
   let blink=eyeT-period*floor(eyeT/period)
   let lid=q=>step(q,.24,.324)*(1-step(q,.361,.47))
   let double=sin(id*.723+2.11*floor(eyeT/period))>.62
   m[0]=max(lid(blink),double?lid(blink-.284):0)
   // Small, discrete shifts of attention, with separate movement for reading.
   let focus=shift*(.894+.11*random),j=floor(focus),u=step(focus-j,.037,.155)
   let drift=sin(11.173*j+id)*(1-u)+sin(11.173*(j+1)+id)*u
   m[1]=clamp((1.-read)*(1.741*drift+3.32*sight+1.82*corner)+read*(.98*drift-.81),-3.59,3.59)
   m[2]=clamp(.48*sin(focus*1.47)+read*3.05+.39*drift,-1.38,3.24)
   let syllable=max(0,.47+.37*sin(shift*13.81)+.309*sin(shift*19.14+.671)+.227*cos(shift*7.67))
   m[3]=min(1,syllable)*reply
   m[4]=.118*sin(shift*.943)+reply*(.41+.48*sin(2.021*shift))+.164*random
 }
