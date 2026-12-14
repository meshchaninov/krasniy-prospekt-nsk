 // The front receives less light than the short return in field2. Use
 // stained, rain-marked softwood, with darker earlywood and scattered knots.
 const boards=textureCanvas(768,1536,(g,W,H)=>{
   g.fillStyle='#eae4dd';g.fillRect(0,0,W,H)
   for(let i=0;i<2290;i++){
     let u=grain()*W,h=grain()*1000+38,v=grain()*(h+H)-h
     const wash=g.createLinearGradient(0,v,0,v+h)
     wash.addColorStop(0,'#61351c00')
     wash.addColorStop(.37,grain()<.51?'#fff9ed86':'#53291436')
     wash.addColorStop(1,'#61351c00')
     g.fillStyle=wash;g.fillRect(u,v,.39+4*grain()**3,h)
   }
   for(let k=0;k<94;k++){
     const x=W*grain(),y=H*grain(),r=.96+4.9*grain()**2
     g.save();g.translate(x,y);g.rotate(grain()*.41-.205)
     g.beginPath();g.ellipse(0,0,r,r*1.5,0,0,TAU)
     g.fillStyle=grain()<.5?'#532e21cf':'#99634bb6';g.fill()
     for(let side of [-1,1])for(let i=1;i<=7;i++){
       const w=side*r*i*.42,d=w+side*r*1.62
       g.beginPath();g.moveTo(w,-r*11);g.bezierCurveTo(w,-r,d,-r*2.6,d,0)
       g.bezierCurveTo(d,r*2.1,w,r*1.62,w,r*13)
       g.lineWidth=.32+1.13*grain();g.strokeStyle=i%2?'#743c2270':'#fff2d6bc';g.stroke()
     }
     g.restore()
   }
   for(let i=0;i<6200;i++){
     const x=grain()*W,y=grain()*H,h=grain()*251+6
     g.strokeStyle=grain()>.5?'#421e113e':'#fff6e4a4'
     g.lineWidth=.27+grain()*1.37;g.beginPath();g.moveTo(x,y)
     g.bezierCurveTo(x+sin(y*.054)*2.43,y-h*.46,x+sin(y*.019)*1.81,y-h*.72,x+grain()-.5,y-h);g.stroke()
   }
 })
 const wood=standard(0xf9f7f2,.699,.021,{map:boards,vertexColors:true})
 function timber(s,L,R,Y,T,d,D,N,broad=false){
   const pitch=(R-L)/N,inside=s===e,low=Y<.18
   for(let k=0;k<N;k++){
     const x=L+(k+.5)*pitch,l=x-(broad?.015:pitch*(.301+grain()*.035)),r=2*x-l
     const t=T-grain()*.009,z=d+(grain()-.5)*.011,q=d-D,off=.754*grain(),v=.113*grain()
     const tint=C([0xe2b494,0xd3a17e,0xefc8a7,0xc6987a,0xe8bf97,0xe5c3a8][floor(grain()*6)])
        .multiplyScalar((inside?broad?.96:.781:1.12)*(.774+.407*grain())*(.936+.064*sin(x*4.81)))
     const fy=low?.181:broad?.578:Y+.061,hy=t-.082
     const row=[Y,fy,hy,t],shade=low?[.16,.48,.92,.61]:broad?[.23,.69,.83,.39]:[.59,.86,.944,.61]
     const uv=(y)=>v+(y-Y)*.263,gap=broad?.0027:.0032
     for(let j=0;j<3;j++){
       const y=row[j],h=row[j+1],a=shade[j],b=shade[j+1]
       s.face(wood,[[l+gap,y,z],[r-gap,y,z],[r-gap,h,z],[l+gap,h,z]],tint,[off,uv(y),off+.048,uv(h)],[a,.92*a,.92*b,b])
     }
     // The thin bevels catch the sky on the worn front edge. Recesses
     // between the narrow sticks are markedly darker than the broad fins.
     const uvLong=[off,v,off+.025,uv(t)]
     s.face(wood,[[l,Y,z-gap],[l+gap,Y,z],[l+gap,t,z],[l,t,z-gap]],tint,uvLong,[.41,.66,1.25,.9])
     s.face(wood,[[r-gap,Y,z],[r,Y,z-gap],[r,t,z-gap],[r-gap,t,z]],tint,uvLong,[.48,.34,.69,.88])
     const cheek=broad?tint.clone().multiply(C(0xe4b990)):tint
     s.face(wood,[[l,Y,q],[l,Y,z-gap],[l,t,z-gap],[l,t,q]],cheek,[off,v,off+.215,uv(t)],broad?[.129,.51,.54,.166]:[.047,.32,.51,.072])
     s.face(wood,[[r,Y,z-gap],[r,Y,q],[r,t,q],[r,t,z-gap]],cheek,[off,v,off+.215,uv(t)],broad?[.474,.117,.135,.57]:[.31,.052,.064,.434])
     if(broad){
       for(let y of [.557,2.192,3.094]){
         const a=l-.002
         s.face(wood,[[a,y-.034,z-.147],[a,y-.034,z-.047],[a,y+.034,z-.047],[a,y+.034,z-.147]],0x998466)
       }
     }else for(let y of low?[.311,1.82,3.086]:[Y+.121,t-.101]){
       const u=x+.008*(grain()-.5),h=y+.014*(grain()-.5)
       s.face(wood,[[u-.004,h-.004,z+.001],[u+.004,h-.004,z+.001],[u+.004,h+.004,z+.001],[u-.004,h+.004,z+.001]],0x584a42)
     }
   }
   if(broad)b((L+R)*.5,2.188,.309,R-L,.038,.042,0x906641,patinated,1)
 }
