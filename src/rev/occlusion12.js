 // Project ankle contacts onto the pavement using the current skeletal pose.
 // The alpha varies continuously along the sole. A high foot casts a soft,
 // broad patch with little contrast and a planted heel stays dark and tight.
 const solesGeo=pl.clone()
 const ambient12=new T.InstancedBufferAttribute(new Float32Array(4*768),4)
 solesGeo.setAttribute('penumbra',ambient12)
 const block12=new T.InstancedBufferAttribute(new Float32Array(4*768),4)
 solesGeo.setAttribute('curbClip',block12)
 const print=new T.ShaderMaterial({
  transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
  vertexShader:`
   attribute vec4 penumbra;attribute vec4 curbClip;
   varying vec4 contactInfo; varying vec3 limit12;
   varying vec2 point;
   void main(){
    contactInfo=penumbra;point=uv-.5;
    vec2 l=vec2(cos(curbClip.z),sin(curbClip.z));
    vec2 delta=point*vec2(.574,.771);
    limit12=vec3(curbClip.xy+vec2(dot(delta,l),dot(delta,vec2(l.y,-l.x))),curbClip.w);
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
   }
  `,
  fragmentShader:`
   varying vec4 contactInfo; varying vec3 limit12;
   varying vec2 point;
   void main(){
    if(limit12.z>0.&&(abs(limit12.x)>limit12.z||abs(limit12.y)>.104))discard;
    vec2 p=point;
    float weight;
    if(contactInfo.z<0.){
     vec2 q=p*2.;
     vec2 plume=(q-vec2(-.054,.098))*vec2(1.43,1.14);
     float shade=.32*exp(-7.*dot(q,q))+.158*exp(-2.97*dot(plume,plume));
     weight=shade*(1.-smoothstep(.61,1.,dot(q,q)));
    }else{
     vec2 local=p*vec2(.574,.771);
     float k=contactInfo.z;
     float z=local.y/k;
     float lift=mix(contactInfo.x,contactInfo.y,clamp(z/76.+.5,0.,1.));
     float width=k*(17.2+3.6*smoothstep(-9.,24.,z));
     vec2 rounded=vec2(local.x,max(0.,abs(local.y)-k*22.4));
     float distance=length(rounded)-width*.81;
     float soft=.027+.72*lift;
     float core=1.-smoothstep(-soft*.47,soft*2.,distance);
     float halo=exp(-max(0.,distance)*9.4-lift*3.1);
     weight=.69*core/(1.+29.*lift)+.275*halo;
     weight*=1.-smoothstep(.38,.49,max(abs(p.x),abs(p.y)));
    }
    gl_FragColor=vec4(.0052,.0038,.0041,weight*contactInfo.w);
   }`
 })
 const shoeMarks=new T.InstancedMesh(solesGeo,print,768),shoePose=new T.Object3D()
 shoeMarks.frustumCulled=false
 scene.add(shoeMarks)
 const heel12=V(),toe12=V()
 function footprint12(x,y,z,angle,w,h,base,end,k,strength){
   if(shoeMarks.count===768)return -1
   let i=shoeMarks.count++
   shoePose.position.set(x,y,z)
   shoePose.rotation.set(-PI/2,angle,0,'YXZ')
   shoePose.scale.set(w,h,1);shoePose.updateMatrix()
   shoeMarks.setMatrixAt(i,shoePose.matrix)
   ambient12.setXYZW(i,base,end,k,strength)
   block12.setXYZW(i,0,0,0,0);return i
 }
 function contacts12(){
  const cut=[36,57,76][opts.quality],smooth=T.MathUtils.smoothstep
  for(const c of citizens){
   if(!c.e.visible)continue
   let p=c.e.position,dist=p.distanceTo(cam.position)
   if(dist>=cut)continue
   let fade=1-smooth(dist,cut*.76,cut),curb=c.motion.curb
   let a=c.e.rotation.y,cs=cos(a),sn=sin(a),{b,k}=c
   let v=c.activity===3?.201:.039
   let y=p.y+(curb?.001:.004)
   footprint12(p.x+sn*v,y,p.z+cs*v,a,1.79,1.53,0,0,-1,fade*(curb?.49:.914))
   if(dist>43)continue
   fade*=1-smooth(dist,33,43)
   for(let j=0;j<2;j++){
    let heel=heel12.set(0,-33.7*k,-23*k),toe=toe12.set(0,-33.7*k,53*k)
    // Work in root space before applying the actor's orientation.
    for(let t=0;t<4;t++){
     const q=b[t===3?0:5+j*6-t]
     heel.applyQuaternion(q.quaternion).add(q.position)
     toe.applyQuaternion(q.quaternion).add(q.position)
    }
    let dx=.5*(toe.x+heel.x),dz=.5*(toe.z+heel.z)
    const X=p.x+cs*dx+sn*dz,Z=p.z-sn*dx+cs*dz
    let ground=curb?level(X,Z)+.004:p.y
    let base=max(0.,p.y+heel.y-ground),end=max(0.,p.y+toe.y-ground)
    const heading=a+atan2(toe.x-heel.x,toe.z-heel.z)
    footprint12(X,ground+.0027,Z,heading,.574,.771,base,end,k,fade)
    if(ground<.115||dist>30)continue
    const bank=kerbs12.get(floor(X/4)+512*floor(Z/4))
    if(!bank)continue
    for(const edge of bank){
      const u=(X-edge.x)*edge.c-(Z-edge.z)*edge.s
      if(abs(u)>edge.half+.311)continue
      const v=(X-edge.x)*edge.s+(Z-edge.z)*edge.c
      if(abs(v)>.398||edge.y<ground+.003)continue
      const id=footprint12(X,edge.y+.0007,Z,heading,.574,.771,base,end,k,fade)
      if(id>=0)block12.setXYZW(id,u,v,atan2(edge.s,edge.c)-heading,edge.half)
    }
   }
  }
  ambient12.needsUpdate=block12.needsUpdate=true
  shoeMarks.instanceMatrix.needsUpdate=true
 }

