{
 // Local expression control and corrected face landmarks share both skinned materials.
 sub(" const avatars=new Map(),citizens=[]",read("landmarks11.js")+"\n const avatars=new Map(),citizens=[]")
 sub(" const step=T.MathUtils.smoothstep\n function profile(x,y,w)", " const step=T.MathUtils.smoothstep\n const [irisL11,irisR11,blinkY11,bridge11,jowls11,lip11]=landmarks11[identity]\n function profile(x,y,w)")
 swap(" zz+=max(0,f)**5*(9*exp("," if(region==='body'&&bone===1){",read("relief11.js"))
 sub(" if(r>43&&r<73&&abs(zz)<12)profileX=ear-zz*4.05",` if(r>31&&r<82){
     // The front and back halves have separate UVs at the vertical seam.
     // Sample the skin on either side of the ear, never the ear itself.
     let amount=step(r,31,41)*(1-step(r,71,82))
     let cheek=back?max(profileX,ear+28):min(profileX,ear-29)
     profileX+=(cheek-profileX)*amount
    }`)
 sub("profile(nape-29-31*f,chin-15+reach*31,.95)", "profile(nape-29-31*f,chin-12+reach*29,.781)")
 sub("let sy=crown+20+(orbit-crown-35)*ys2+.63*dx", "let sy=min(helix-8,crown+20+(orbit-crown-35)*ys2+.38*dx)")
 sub(" }else photoUV.push(tx/1254,1-y/1254,max(.001,blend),1-e/1254)",` }else {
    // Store frontal features in the same pixel space as the 1,254 px atlas.
    // The garment UV channel on the front face is free.
    let q=(tx-mid)*76/(irisR11-irisL11)+(mid-(irisL11+irisR11)*.5)*76/(irisR11-irisL11)
    uv[uv.length-2]=q
    uv[uv.length-1]=y-blinkY11
    photoUV.push(tx/1254,1-y/1254,max(.001,blend),lip11-blinkY11)
   }`)
 sub(" if(region==='face'&&ox<=27)shadow*=",` if(region==='face'&&!back&&ox<=27){
    let t=(py-top)/s,n=abs(xx)
    shadow*=1-.073*exp(-((n-12)**2)/54-((t-46)**2)/7)-.14*exp(-((t-64)**2)/5-n*n/52)-.07*exp(-((t-79)**2)/11-n*n/74)
    shadow*=1-.18*step(t,87,96)
    if(i===5)shadow*=.88+.12*step(t,39,52)
   }
 if(region==='face'&&ox<=27)shadow*=`)
 sub(" if(region==='arm'||region==='hood8'||(region==='body'&&bone===1))simpler8", " if(region==='face')simpler8(range8,start,steps,rows.length)\n if(region==='arm'||region==='hood8'||(region==='body'&&bone===1))simpler8")
 sub(" surface(skull.map(([y,a,b,x,z])=>[top+y*s,a,b,x,z]),2,'face',1,26)", read("skull11.js"))
 swap(" surface([[70,1.1,1.6,29,1,.73]"," surface([[663,21,24,40]",read("ear11.js"))
 sub(" const start=Vtx.length/3,range8=index.length\n for(let row=0;row<rows.length;row++){"," const start=Vtx.length/3,range8=index.length\n if(back&&region==='face')steps=14\n for(let row=0;row<rows.length;row++){")
 sub(" function patchHair(n,m,fn,shade=1){\n   let start=Vtx.length/3", " function patchHair(n,m,fn,shade=1,skip=false){\n   let start=Vtx.length/3,from11=index.length")
 sub("   }\n }\n let fringe=[15,14", "   }\n   simpler8(from11,start,n,m+1,skip)\n }\n let fringe=[15,14")
 sub("let coat=(long?3:1.4)+.77*strand", "let coat=(long?2.71:1.29)+.46*strand-(long?.698:1.143)*step(v,.86,1)")
 sub("let lift=cap?1:receding?.1:look===0?7:long?4:i===1?1.4:2.3", "let lift=cap?1:receding?.1:look===0?5:long?3.5:i===1?1:identity===12?.16:1.55")
 sub("if(!receding)patchHair(56,15,tuft)", `const buzz11=identity===8||identity===12
 if(buzz11){
  // Very close cuts follow the authentic hairline in the portrait below.
  patchHair(54,12,(u,v)=>{
   let a=TAU*u,f=cos(a),d=sin(a)
   let crest=min(1,v*1.08)
   let y=(13.9+14.61*d*d+19.51*(1-f)+9*max(0,-f)+sin(11*a+look)*.58)*v
   let r=max(1,skull.findIndex(p=>p[0]<=y)),p=skull[r-1],q=skull[r],b=(p[0]-y)/(p[0]-q[0])
   let thin=.73-.85*step(v,.67,1),x=(p[1]+(q[1]-p[1])*b+thin)*d
   let z=(p[4]||0)*(1-b)+(q[4]||0)*b+(p[2]+(q[2]-p[2])*b+thin)*f+(f<0?max(0,y-59)*.4:0)
   return [x,y-.51*(1-crest),z,1.14+.25*crest+.116*cos(61*a+.7*v),u,v]
  })
 }else if(!receding)patchHair(68,14,tuft)`)
 swap(" if(long){\n   let length=({3:137"," for(let side of [-1,1]){\n let n=side<0?3:9",read("locks11.js"))
 sub(" cloth.customProgramCacheKey=()=>'tailored8'", " cloth.customProgramCacheKey=()=>'woven11'")
 sub("     uv.push(0,0);let rest=long?",`     if(buzz11){
      let [mx,my,ey,,,width]=faceCoordinates[identity]
      let iy=my+8+(ey-my-8)*clamp(dy,0,47)/47
      uv.push((mx+clamp(dx*width*3.07,-83,83))/1254,1-iy/1254)
     }else uv.push(0,0)
     let rest=long?`)
 swap(" s.vertexShader='attribute vec3 profileUV; varying vec3 portraitSide;", " if(abs(photo.z)<.00001){",read("vertex11.js"))
 swap(" if(photo.z>0.00001){\n vec2 pt=photo.xy;", " if(portraitSide.z>.00001){",read("gaze11.glsl.js"))
 sub(" if(portraitSide.z<-.1)roughnessFactor=-portraitSide.z;",` if(portraitSide.z<-.1)roughnessFactor=-portraitSide.z;
 if(photo.z>0.)roughnessFactor=.651-.189*eyeGloss11;
 if(photo.z < -2.5 && photo.z > -3.5)roughnessFactor=.567;`)
 sub("   }else diffuseColor.rgb=mix(diffuseColor.rgb,other,portraitSide.z);",`   }else diffuseColor.rgb=mix(diffuseColor.rgb,other,portraitSide.z);
 }
 if(photo.z < -2.5 && photo.z > -3.5 && (abs(photo.w-8.)<.1||abs(photo.w-12.)<.1)){
   // Fade to the photographed hairline over the temples. Reproject the
   // short growth over the front and keep sparse stipple on the crown.
   float turn11=cos(6.28318*photo.x);
   float front11=smoothstep(.32,.907,turn11);
   vec3 crop11=texture2D(features,vMapUv).rgb/max(vColor.rgb,vec3(.0024));
   float rim11=smoothstep(.43,.942,photo.y);
   diffuseColor.rgb=mix(diffuseColor.rgb,crop11,front11*(.45+.529*rim11));
   vec2 pixel11=vec2(photo.x*442.,photo.y*75.);
   float speck11=fract(52.982*fract(dot(floor(pixel11),vec2(.06711056,.00583715))));
   float fade11=1.-smoothstep(.74,4.15,length(fwidth(pixel11)));
   diffuseColor.rgb*=1.+(speck11-.5)*.639*fade11;
   diffuseColor.rgb*=1.+.066*sin(249.*photo.x+sin(23.*photo.y+photo.w));`)
 sub(" o.add(b[0]);o.bind(new T.Skeleton(b));"," const track11=new T.Bone();o.userData.faceDriver=track11\n o.add(b[0]);o.bind(new T.Skeleton([...b,track11]));")
 sub(" function animate(c,t){",read("mood11.js")+"\n function animate(c,t){")
 sub(" b[2].rotation.set(-.116+.077*nod", " expression11(c,t,distance)\n b[2].rotation.set(-.116+.077*nod")
 sub(" b[2].rotation.set(-attitude*.82", " expression11(c,t,distance,reply,readPhone,sideLook,corner)\n b[2].rotation.set(-attitude*.82")
}
