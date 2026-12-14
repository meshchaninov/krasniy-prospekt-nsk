 // Hair follows each torso rig via the cranium. Coordinates use the same units as the facial rings.
 const look=i+(alt?8:0),brush=C([0x50382b,0xb88a61,0xa3958a,0x422e26,0x796357,0x24232b,0xd7c7b5,0x483127,0x80553c,0x352728,0x33251e,0x896347,0x32251f,0x2a3043,0x745448,0xc39b74][look])
 const cap=i===5,receding=look===4
 function patchHair(n,m,fn,shade=1){
   let start=Vtx.length/3
   for(let t=0;t<=m;t++)for(let j=0;j<=n;j++){
     const u=j/n,v=t/m
     const [dx,dy,dz,q,a=u,b=v]=fn(u,v)
     Vtx.push(dx*k,(691-top-dy*s)*k,dz*k)
     uv.push(0,0);ids.push(2,0,0,0);weights.push(1,0,0,0)
     photoUV.push(a,b,cap?-4:-3,look)
     let level=q*shade
     colors.push(brush.r*level,brush.g*level,brush.b*level)
     if(j&&t){let k=start+t*(n+1)+j;index.push(k-n-2,k,k-n-1,k-n-2,k-1,k)}
   }
 }
 let fringe=[21,19,22,23,12,36,27,20,18,21,22,23,20,35,29,21][look]
 let long=[3,7,11,14,15].includes(look)
 function tuft(u,v,extra=0){
   let a=TAU*u,d=sin(a),f=cos(a),w=abs(d)
   let hairline=fringe+(i===5?7:13)*w**2+28*(1-f)*.5+(long?7:0)*w**2+
    13*max(0,-f)+1.2*sin(a*9+look)+sin(a*14)
   if(receding)hairline=max(0,57-61*f+11*sin(2*a+.4))
   if(cap)hairline=36+10*(1-f)+1.8*cos(6*a)
   let y=-2+(hairline+2)*v
   const back=T.MathUtils.smoothstep(-f,.12,.98)
   let radius=1+(long?4:1.5)*w+(cap?2.7:0)+extra
   let flow=u*TAU+.28*sin(v*3+look+2*f)
   let taper=T.MathUtils.smoothstep(v,.0,.17)*(1-T.MathUtils.smoothstep(v,.64,1.05))
   let strand=sin(flow*13+look)*.53+sin(flow*22+3*v)*.27+.42*sin(flow*8-1.2*v)
   radius+=taper*strand*(cap?.25:1.25)
   let r=Math.sqrt(max(0,1-((y-34)/36)**2))
   if(y>34)r=1-.0013*(y-34)-.000066*(y-34)**2
   let lift=cap?1:receding?.1:look===0?7:long?4:i===1?1.4:2.3
   let wave=sin(a*3+look)*.23+cos(a*6)*.14
   let height=y-(1-v)*(lift+lift*wave*r)-1
   let x=r*(32+radius)*d
   let z=(r*(39+radius)*f-2.7)+max(0,y-55)*.17*back
   return [x,height,z,(.66+.42*taper+.16*strand*taper)*(.87+.13*f),u,v]
 }
 patchHair(56,15,tuft)
 if(cap){
   // Curved peak and a narrow stitched band around the crown.
   patchHair(28,6,(u,v)=>{
    let a=(u-.5)*2.37
    return [34*sin(a)*(1+.07*v),34+v*3.1+sin(a)**2*6,9+cos(a)*(29+v*29),.77+.22*v]
   })
   patchHair(48,2,(u,v)=>tuft(u,.91+.085*v,.43),.72)
 }
 if(i===1){
   patchHair(24,12,(u,v)=>{
    let a=u*TAU,b=v*PI,r=sin(b)*(1+.071*sin(a*6+b*2))
    return [18*r*sin(a),13-16*cos(b),-35+17*r*cos(a),.83+.12*cos(6*a+v)]
   })
 }
 if(long){
   let length=({3:154,7:102,11:139,14:91,15:144})[look]
   for(let h=0;h<26;h++){
    let angle=1.05+4.19*h/25,dx=sin(angle),dz=cos(angle),wave=sin(h*15.7+look*41.3)
    patchHair(7,11,(u,v)=>{
      let start=tuft(angle/TAU,.49)
      let a=u*TAU,w=v*T.MathUtils.smoothstep(v,0,.89)
      let curl=sin(v*8+wave+look)*v*(look===11?6:3)
      let y=start[1]+(length+6*wave-start[1])*v
      let r=(.27+.73*T.MathUtils.smoothstep(v,0,.31))*(1.-.95*T.MathUtils.smoothstep(v,.73,1))
      let radius=6.87*r,fall=T.MathUtils.smoothstep(v,0,.36)
      let x=(35+4*w)*dx+curl+radius*sin(a),z=37*dz-5-10*w+radius*cos(a)
      return [start[0]+(x-start[0])*fall,y,start[2]+(z-start[2])*fall,.91+.21*wave+.13*cos(a),h+u*.106,v]
    })
   }
 }

