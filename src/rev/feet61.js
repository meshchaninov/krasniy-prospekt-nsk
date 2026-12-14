 // A small receiver atlas in world coordinates. All poses and masks share
 // the same 1:1 scale. Avoid reading back or copying the frame depth.
 function raise61(x,z,base){
   let amount=0
   for(const pad of pads61){
     const dx=x-pad.x,dz=z-pad.z
     if(abs(dx)>2||abs(dz)>2)continue
     const gap=max(abs(dx*pad.c-dz*pad.s)-.147,abs(dx*pad.s+dz*pad.c)-pad.w)
     amount=max(amount,(.201-base)*(1-T.MathUtils.smoothstep(gap,-.019,.066)))
   }
   const bank=kerbs12.get(floor(x/4)+512*floor(z/4))
   if(bank)for(const edge of bank){
     const dx=x-edge.x,dz=z-edge.z
     const gap=max(abs(dx*edge.c-dz*edge.s)-edge.half,abs(dx*edge.s+dz*edge.c)-.105)
     amount=max(amount,(edge.y-base)*(1-T.MathUtils.smoothstep(gap,-.02,.048)))
   }
   return amount
 }
 const solesGeo=pl.clone()
 const limit61=1024
 const marks61=name=>{
   const a=new T.InstancedBufferAttribute(new Float32Array(4*limit61),4)
   a.setUsage(T.DynamicDrawUsage)
   solesGeo.setAttribute(name,a)
   return a
 }
 const ambient12=marks61('penumbra'),block12=marks61('curbClip'),sizes61=marks61('dimensions61')
 const print=new T.ShaderMaterial({
  transparent:true,depthWrite:false,depthTest:true,polygonOffset:true,polygonOffsetFactor:-.25,polygonOffsetUnits:-1,
  vertexShader:`
   attribute vec4 penumbra,curbClip,dimensions61;
   varying vec4 contactInfo,limit12;
   varying vec2 point;
   void main(){
    contactInfo=penumbra;
    point=uv-.5;
    vec2 l=vec2(cos(curbClip.z),sin(curbClip.z));
    vec2 delta=point*dimensions61.xy;
    limit12=vec4(curbClip.xy+vec2(dot(delta,l),dot(delta,vec2(l.y,-l.x))),curbClip.w,dimensions61.z);
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
   }
  `,
  fragmentShader:`
   varying vec4 contactInfo,limit12;
   varying vec2 point;
   void main(){
    if(limit12.z>0.&&(abs(limit12.x)>limit12.z||abs(limit12.y)>limit12.w))discard;
    if(limit12.z<0.&&limit12.y*limit12.w<0.)discard;
    vec2 p=point;
    float weight;
    if(contactInfo.z<0.){
     // Combined occlusion from both legs and the lower body. Let the
     // narrow central lobe follow the transfer of weight.
     vec2 q=p*2.;
     vec2 plume=(q-vec2(contactInfo.x,contactInfo.y))*vec2(1.31,1.16);
     float shade=.292*exp(-5.7*dot(plume,plume))+.211*exp(-2.87*dot(q,q));
     weight=shade*(1.-smoothstep(.59,1.,dot(q,q)));
    }else{
     vec2 local=p*vec2(.574,.771);
     float k=contactInfo.z;
     // A tipped foot foreshortens on the ground. The two end heights
     // come from the current pose, including heel roll and ankle yaw.
     float rise=(contactInfo.x-contactInfo.y)/(76.*k);
     float span=sqrt(max(.46,1.-rise*rise));
     float along=-local.y/(k*span);
     float t=clamp(along/76.+.5,0.,1.);
     float lift=max(0.,mix(contactInfo.x,contactInfo.y,t));
     float arch=exp(-.012*(along+6.)*(along+6.));
     lift+=k*(1.96*arch+2.68*smoothstep(22.,43.,along)+.63*(1.-smoothstep(-39.,-29.,along)));
     // Heel cup, tucked waist and flared forefoot. Radius is in metres.
     float width=k*(17.8+3.8*smoothstep(-2.,19.,along)-2.35*arch);
     float tip=max(0.,max(-along-23.6,along-21.7))*k;
     float edge=length(vec2(local.x,tip))-width;
     float blur=.012+lift*.82;
     float core=(1.-smoothstep(-.48*blur,1.61*blur,edge))/(1.+31.*lift);
     float halo=exp(-max(0.,edge)*10.6/(1.+lift*4.9)-lift*6.8);
     weight=min(.956,.68*core+.35*halo);
     weight*=1.-smoothstep(.365,.499,max(abs(p.x),abs(p.y)));
    }
    gl_FragColor=vec4(.0023,.0021,.0025,weight*contactInfo.w);
   }`
 })
 const shoeMarks=new T.InstancedMesh(solesGeo,print,limit61),shoePose=new T.Object3D()
 shoeMarks.instanceMatrix.setUsage(T.DynamicDrawUsage)
 shoeMarks.frustumCulled=false
 scene.add(shoeMarks)
 const heel12=V(),toe12=V()
 function footprint12(x,y,z,angle,w,h,base,end,k,strength,u=0,v=0,axis=0,hw=0,hd=0){
   if(shoeMarks.count===limit61)return
   const i=shoeMarks.count++
   shoePose.position.set(x,y+.0019,z)
   shoePose.rotation.set(-PI/2,angle,0,'YXZ')
   shoePose.scale.set(w,h,1);shoePose.updateMatrix()
   shoeMarks.setMatrixAt(i,shoePose.matrix)
   if(k>0){base-=y;end-=y}
   ambient12.setXYZW(i,base,end,k,strength)
   block12.setXYZW(i,u,v,axis-angle,hw)
   sizes61.setXYZW(i,w,h,hd,0)
 }
 function project61(x,z,ground,heading,base,end,k,fade){
   const foot=k>0,w=foot?.574:1.79,h=foot?.771:1.53,radius=foot?.331:.811
   const bank=kerbs12.get(floor(x/4)+512*floor(z/4))
   let nearest=null,best=radius
   // Clip at the top of the real bevel, not to the whole shadow quad.
   if(bank&&ground<=.171)for(const edge of bank){
     const dx=x-edge.x,dz=z-edge.z
     const u=dx*edge.c-dz*edge.s,v=dx*edge.s+dz*edge.c
     if(abs(u)>edge.half+radius||abs(v)>radius+.11)continue
     const gap=hypot(max(0,abs(u)-edge.half),v)
     if(gap<best){nearest=edge;best=gap}
     footprint12(x,edge.y,z,heading,w,h,base,end,k,fade,u,v,atan2(edge.s,edge.c),edge.half,.104)
   }
   if(nearest){
     // The first sidewalk polygon has opposite winding. Keep the upper
     // projection on its inside half-plane and let depth reject the lower.
     const e=nearest,d=(x-e.x)*e.s+(z-e.z)*e.c
     footprint12(x,.17,z,heading,w,h,base,end,k,fade,0,d,atan2(e.s,e.c),-1,e.side61)
     footprint12(x,0,z,heading,w,h,base,end,k,fade*(ground>.09?.62:1))
   }else footprint12(x,ground,z,heading,w,h,base,end,k,fade)
   if(ground>.171)return
   for(const pad of pads61){
     const dx=x-pad.x,dz=z-pad.z
     if(abs(dx)>2.82||abs(dz)>2.82)continue
     const u=dx*pad.c-dz*pad.s,v=dx*pad.s+dz*pad.c
     if(abs(u)>.147+radius||abs(v)>pad.w+radius)continue
     footprint12(x,.201,z,heading,w,h,base,end,k,fade,u,v,atan2(pad.s,pad.c),.147,pad.w)
   }
 }
 function contacts12(){
   const cut=[40,66,95][opts.quality],smooth=T.MathUtils.smoothstep
   for(const c of citizens){
     if(!c.e.visible)continue
     const p=c.e.position,dist=p.distanceTo(cam.position)
     if(dist>=cut)continue
     const fade=1-smooth(dist,cut*.76,cut)
     const a=c.e.rotation.y,cs=cos(a),sn=sin(a),{b,k}=c
     const ground=c.motion.curb?level(p.x,p.z):p.y-.004
     const seated=c.activity===3,offset=seated?.201:.039
     project61(p.x+sn*offset,p.z+cs*offset,ground,a,seated?0:b[0].position.x*.91,-.035,-1,fade)
     const strength=fade*(1-smooth(dist,38,54))
     if(!strength)continue
     for(let j=0;j<2;j++){
       const heel=heel12.set(0,-33.7*k,-23*k),toe=toe12.set(0,-33.7*k,53*k)
       for(let t=0;t<4;t++){
         const q=b[t===3?0:5+j*6-t]
         heel.applyQuaternion(q.quaternion).add(q.position)
         toe.applyQuaternion(q.quaternion).add(q.position)
       }
       const dx=.5*(toe.x+heel.x),dz=.5*(toe.z+heel.z)
       const X=p.x+cs*dx+sn*dz,Z=p.z-sn*dx+cs*dz
       const floorY=c.motion.curb?level(X,Z):ground
       const heading=a+atan2(toe.x-heel.x,toe.z-heel.z)
       project61(X,Z,floorY,heading,p.y+heel.y,p.y+toe.y,k,strength)
     }
   }
   const count=shoeMarks.count
   for(const attr of [ambient12,block12,sizes61,shoeMarks.instanceMatrix]){
     attr.clearUpdateRanges()
     if(!count)continue
     attr.addUpdateRange(0,count*attr.itemSize)
     attr.needsUpdate=true
   }
 }
