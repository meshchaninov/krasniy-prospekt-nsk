
// Transport. Separate strong references for the spatial audio and walking systems.
const mt=new T.Matrix4()
const {drive,vehicles}=await (async()=>{
 const {models,sections}=__TRANSPORT_INDEX__
 const file=await fetch('transport.bin')
 if(!file.ok)throw Error('Модели транспорта')
 const bytes=await new Response(file.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),fields=new DataView(bytes)
 const {cars,moving,tick}=trafficSystem(models)
 const atlas=textureCanvas(2048,2048,(g,w,h)=>{
  const abc='АВЕКМНОРСТУХ'
  for(let k=0;k<cars.length;k++){
   let x=(k%10)*204.8,y=floor(k/10)*48
   g.save();g.translate(x,y);g.scale(.8,.8);g.fillStyle='#dadcd6';g.fillRect(0,0,256,60);g.strokeStyle='#15191b';g.lineWidth=3
   g.strokeRect(3,3,250,54);g.fillStyle='#101213';g.fillRect(184,2,2.5,56)
   const letter=i=>abc[(k*19+floor(k*i/5)+i)%12]
   g.textAlign='center';g.font='bold 39px Arial'
   g.fillText(letter(2),24,47);g.fillText(letter(7)+letter(11),153,47,52)
   g.font='bold 50px Arial';g.fillText(String(100+(k*113+141)%900),81,48,84)
   g.font='bold 31px Arial';g.fillText(k%3?'154':'54',219,34,51)
   g.font='bold 14px Arial';g.fillText('RUS',206,50)
   for(let j=0;j<3;j++){g.fillStyle=['white','#224a9d','#ab302d'][j];g.fillRect(223,38+j*4,18,4)}
   g.fillStyle='#545454'
   for(let x of [9,246]){g.beginPath();g.arc(x,30,3,0,TAU);g.fill()}
   g.restore()
  }
  // Matched eye positions and jaw extents from the pedestrian portrait atlas.
  const faces=[[160,156,291],[162,454,590],[161,1075,1219],[787,764,905],[1106,457,590],[164,768,915],[786,150,286],[475,782,907]]
  faces.forEach(([x,eye,chin],i)=>{
   let h=(chin-eye)*1.103
   if(tex.portraits)g.drawImage(tex.portraits.image,x-104,eye-h,208,h*2,1024+128*i,1536,128,181)
   else if(tex.commuters0)g.drawImage(tex.commuters0.image,108+271*i,28,62,88,1024+128*i,1536,128,181)
  })
  g.save()
  g.translate(1450,1734)
  g.fillStyle='#e9e8e4';g.fillRect(0,0,566,132)
  g.textAlign='center';g.fillStyle='#a1241a';g.font='bold 43px Arial'
  g.fillText('АВАРИЙНЫЙ ВЫХОД',283,55,540)
  g.fillRect(12,67,542,3);g.font='bold 32px Arial'
  g.fillText('РАЗБИТЬ СТЕКЛО МОЛОТКОМ',283,110,539)
  g.fillStyle='#252829';g.fillRect(0,141,560,61);g.fillStyle='#dfdfd4';g.font='bold 36px Arial'
  g.fillText('НЕ ПРИСЛОНЯТЬСЯ',280,186,507)
  g.fillStyle='#777';g.fillRect(0,211,566,97)
  g.fillStyle='#b8b8b8';g.font='bold 66px Arial'
  g.fillText('RADIAL   •   TUBELESS',283,262,531)
  g.font='bold 30px Arial';g.fillText('STEEL  BELTED     •     M+S',283,300,378)
  g.restore()
  g.save()
  g.translate(1030,1740);g.fillStyle='#145089';g.fillRect(0,0,120,120);g.lineWidth=6;g.strokeStyle='#fafbfc';g.fillStyle='#fafbfc'
  g.beginPath();g.arc(45,19,11,0,TAU);g.fill()
  g.beginPath();g.arc(45,77,27,.21,4.63);g.stroke()
  g.beginPath();g.moveTo(45,28);g.lineTo(51,62);g.lineTo(81,62);g.lineTo(94,89);g.lineTo(104,84);g.stroke()
  g.fillRect(48,39,27,6);g.restore()
  g.fillStyle='#fff';g.fillRect(1180,1730,260,310)
  for(let i=0;i<4;i++){
   g.font='bold 54px Arial';g.fillStyle='#1b2230'
   g.fillText(['32212','95','3541','3546'][i],1190,1793+74*i,205)
  }
  let labels=[['5','ДЮКАНОВА'],['95','ПАРК ЗАЕЛЬЦОВСКИЙ'],['24','СЕВЕРНАЯ КОРОНА'],['24','СТАНИСЛАВСКИЙ Ж/М']]
  labels.forEach(([num,word],i)=>{
   g.save();g.translate(0,1536+i*128)
   g.fillStyle='#0b0e0e';g.fillRect(0,0,1024,128);g.fillStyle='#ffb94c'
   g.font='bold 118px Arial';g.fillText(num,21,106,147)
   g.font='bold 84px Arial';g.fillText(word,184,96,815)
   g.fillStyle='#05050886'
   for(let j=0;j<128;j+=5)g.fillRect(0,j,1024,1.6)
   for(let j=0;j<1024;j+=5)g.fillRect(j,0,1.6,128)
   g.restore()
  })
 })
 const paint=new T.MeshPhysicalMaterial({vertexColors:true,roughness:1,metalness:1,clearcoat:.8,clearcoatRoughness:.113,side:T.DoubleSide,envMapIntensity:1.62})
 const rubber=standard(0xffffff,1,1,{vertexColors:true,side:T.DoubleSide,envMapIntensity:1.05})
 const windows=standard(0x293e46,.118,.27,{envMapIntensity:1.64,transparent:true,opacity:.53,side:T.DoubleSide,depthWrite:false})
 windows.forceSinglePass=true
 windows.onBeforeCompile=s=>{
  s.uniforms.sealRain={value:noise}
  const pre='varying vec2 sealUV; varying vec3 paneLocal;\n'
  s.vertexShader=pre+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n sealUV=uv;paneLocal=position;')
  s.fragmentShader=pre+'uniform sampler2D sealRain;\n'+s.fragmentShader
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   float fresnel=pow(1.-saturate(dot(normal,normalize(vViewPosition))),4.);
   diffuseColor.a=clamp(.648+.285*fresnel,.47,.968);
   outgoingLight+=reflectedLight.indirectSpecular*(1.21+fresnel);
   // Compress glare peaks on sun-facing glazing. Preserve faint reflected sky shadows.
   outgoingLight*=vec3(.757,.824,.852);
   outgoingLight/=1.+.233*outgoingLight;
   if(length(vViewPosition)<18.){
    vec2 border=min(sealUV,1.-sealUV);
    float nearEdge=min(border.x*2.38,border.y);
    float frit=1.-smoothstep(.016,.044,nearEdge);
    // Baked ceramic border and narrow lightly streaked area beside the seals.
    vec2 panel=vec2(paneLocal.x+paneLocal.z,paneLocal.y);
    vec2 drop=texture2D(sealRain,panel*vec2(2.1,1.23)).rg;
    float rain=smoothstep(.63,.752,drop.g)*(.12+.69*frit);
    outgoingLight*=1.-.796*frit+.024*(drop.r-.5);
    outgoingLight+=vec3(.043,.051,.064)*rain;
    diffuseColor.a=mix(diffuseColor.a,.933,.881*frit);
   }
   #include <opaque_fragment>`)
 }
 const describe=`varying vec3 vBodyCoord;
 varying vec3 vSurface;
 varying vec2 vDecal;
 varying vec3 vPaint;
 varying vec4 vHead;
 `
 function shade(s){
  s.uniforms.decalSheet={value:atlas};s.uniforms.autoNoise={value:noise}
  s.vertexShader=describe+`
   attribute vec3 finishData;attribute vec3 vehicleRGB;attribute vec4 vehicleData;
   `+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vBodyCoord=position;
    vSurface=finishData;
    vDecal=uv;
    vPaint=vehicleRGB;
    vHead=vehicleData;
   `)
  s.fragmentShader=describe+'uniform sampler2D decalSheet,autoNoise;\n'+s.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    int role=int(vSurface.z+.5);
    float serial=floor(vHead.x+.5);
    vec3 signalLight=vec3(0.);
    float grit=0.;
    if(role>=10&&role<40){
     if(role<20&&vHead.y<.5)discard;
     float portrait=role>=20?4.+floor((float(role)-20.)/4.):mod(serial*3.,4.);
     int part=(role>=20?role-20:role-10)%4;
     if(part==0){
      vec2 fp=vec2(1024.+portrait*128.+2.+124.*vDecal.x,1536.+179.-177.*vDecal.y);
      vec3 cut=texture2D(decalSheet,vec2(fp.x,2048.-fp.y)/2048.).rgb;
      float temple=smoothstep(.337,.408,abs(vDecal.x-.5));
      diffuseColor.rgb=mix(cut*.657,vec3(.437,.234,.152),temple);
     }else if(part==2){
      float weave=texture2D(autoNoise,(vBodyCoord.xy+vBodyCoord.zy)*2.411).r;
      diffuseColor.rgb*=(.73+.182*fract(serial*.28)+.14*weave);
     }else if(part==3&&role<20&&portrait==1.){
      diffuseColor.rgb=vec3(.098,.054,.032);
     }
    }else if(role==41){
      vec2 st=(vBodyCoord.xy+vec2(.8,.59)*vBodyCoord.zy)*vec2(4.7,7.);
      float nap=texture2D(autoNoise,st*.159).b;
      vec2 stitch=(st+vec2(.31*st.y,0.))*vec2(2.3,2.5);
      float broken=sin(6.283*stitch.x+sin(6.283*stitch.y));
      float trace=1.-smoothstep(.012,.029,abs(fract(stitch.x+.27*stitch.y)-.5));
      float wear=1.-smoothstep(.28,.66,length(vDecal-.5));
      diffuseColor.rgb*=.57+.55*nap+.26*wear;
      diffuseColor.rgb+=vec3(.059,.073,.092)*trace*step(.3,broken);
    }else if(role==42||role==43){
      vec2 fp=role==42?vec2(1452.+562.*vDecal.x,1864.-128.*vDecal.y):vec2(1452.+556.*vDecal.x,1933.-56.*vDecal.y);
      diffuseColor.rgb=texture2D(decalSheet,vec2(fp.x,2048.-fp.y)/2048.).rgb;
    }else if(role==44){
      float grit0=texture2D(autoNoise,vBodyCoord.xz*3.01).r;
      diffuseColor.rgb*=.71+.78*grit0;
    }else if(role==40){
      vec2 fp=vec2(1189.+vDecal.x*211.,1799.-vDecal.y*59.+74.*serial);
      vec3 ink=texture2D(decalSheet,vec2(fp.x,2048.-fp.y)/2048.).rgb;
      if(ink.r>.31)discard;
      diffuseColor.rgb=ink;
    }else if(role==8){
      vec2 fp=vec2(1031.+118.*vDecal.x,1742.+116.*(1.-vDecal.y));
      diffuseColor.rgb=texture2D(decalSheet,vec2(fp.x,2048.-fp.y)/2048.).rgb;
    }else if(role==1){
     vec2 st=vec2(vBodyCoord.x+vBodyCoord.z,vBodyCoord.y);
     float speck=texture2D(autoNoise,st*.61).b;
     float dirt=texture2D(autoNoise,st*vec2(.315,1.6)).a;
     float film=texture2D(autoNoise,st*vec2(4.23,7.31)).r;
     grit=(1.-smoothstep(.17,.807,vBodyCoord.y))*(.078+.264*smoothstep(.37,.68,dirt)+.069*film)+.026*smoothstep(.52,.74,speck);
     diffuseColor.rgb=mix(vPaint,vec3(.102,.077,.059),grit)*(1.+.071*(speck-.5));
     diffuseColor.rgb*=.493+.507*smoothstep(.132,.577,vBodyCoord.y);
     if(length(vViewPosition)<15.){
      float wash=(1.-smoothstep(.242,.61,vBodyCoord.y))*smoothstep(.281,.671,dirt);
      vec2 sheet=st*vec2(3.477,.509)+serial*.127;
      float runs=texture2D(autoNoise,sheet).g;
      float splash=smoothstep(.497,.714,film+.19*(runs-.5));
      grit+=.14*wash*(.35+.65*splash);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.161,.128,.09),wash*(.104+.213*splash));
      diffuseColor.rgb*=1.-.083*wash*(1.-runs);
     }
    }else if(role==2){
     float rib=abs(sin(vDecal.x*95.));
     diffuseColor.rgb*=.68+.32*rib;
     if(vHead.y>.5)signalLight=vec3(3.61,3.32,2.8)*(.78+.35*rib);
    }else if(role==3||role==7){
     float chip=.42+.58*pow(abs(cos(vDecal.x*37.7)*cos(vDecal.y*9.425)),.6);
     diffuseColor.rgb*=chip*1.22;
     signalLight=vec3(1.15,.021,.004)*chip*(role==3?vHead.z:.28*vHead.y);
    }else if(role==4){
     diffuseColor.rgb*=.73+.45*abs(sin(vDecal.x*67.));
     if(vBodyCoord.x<0.)signalLight=vec3(3.6,1.1,.03)*vHead.w;
    }else if(role==5){
     vec2 p=vec2(mod(serial,10.)*204.8,floor(serial/10.)*48.)+vec2(1.)+vec2(202.8,46.)*vec2(vDecal.x,1.-vDecal.y);
     diffuseColor.rgb=texture2D(decalSheet,vec2(p.x,2048.-p.y)/2048.).rgb;
    }else if(role==6){
     vec2 p=vec2(2.,1538.+128.*serial)+vec2(1020.,124.)*vec2(vDecal.x,1.-vDecal.y);
     vec3 led=texture2D(decalSheet,vec2(p.x,2048.-p.y)/2048.).rgb;
     diffuseColor.rgb=led*.37;signalLight=led*2.55;
    }
   `)
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=vSurface.x+grit;')
   .replace('#include <metalnessmap_fragment>','float metalnessFactor=vSurface.y*(1.-grit);')
   .replace('#include <lights_physical_fragment>',`
    #include <lights_physical_fragment>
    #ifdef USE_CLEARCOAT
     material.clearcoat=role==1?.928-grit*.87:role==3||role==7?.684:0.;
     material.clearcoatRoughness+=.385*grit;
    #endif
    totalEmissiveRadiance+=signalLight;
   `)
 }
 paint.onBeforeCompile=shade
 rubber.onBeforeCompile=s=>{
  s.uniforms.decalSheet={value:atlas};s.uniforms.autoNoise={value:noise}
  const wheelVarying='varying vec2 vTire; varying vec3 vAxle; varying float rimHeight;\n'
  s.vertexShader=wheelVarying+'attribute vec3 finishData;\n'+s.vertexShader
   .replace('#include <beginnormal_vertex>',`
    #include <beginnormal_vertex>
    // The Y row of each wheel transform gives its roll irrespective of steering.
    vec2 upWheel=normalize(vec2(instanceMatrix[1].y,instanceMatrix[2].y));
    mat2 brakeFrame=mat2(upWheel,vec2(-upWheel.y,upWheel.x));
    if(finishData.z>44.5)objectNormal.yz=brakeFrame*objectNormal.yz;
   `)
   .replace('#include <begin_vertex>',`
    #include <begin_vertex>
    if(finishData.z>44.5)transformed.yz=brakeFrame*transformed.yz;
    vTire=finishData.xy;vAxle=position;
    rimHeight=dot(upWheel,transformed.yz);
    float loadAtGround=1.-smoothstep(-.984,-.788,rimHeight);
    transformed.x+=.014*sign(transformed.x)*loadAtGround;
    transformed.yz+=upWheel*max(0.,-.979-rimHeight);
   `)
  s.fragmentShader=wheelVarying+'uniform sampler2D decalSheet,autoNoise;\n'+s.fragmentShader
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=vTire.x;')
   .replace('#include <metalnessmap_fragment>','float metalnessFactor=vTire.y;')
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    float rimR=length(vAxle.yz);
    float well=smoothstep(.361,.998,rimHeight);
    float tireContact=smoothstep(.773,.987,-rimHeight);
    float recess=1.-smoothstep(.139,.311,vAxle.x);
    diffuseColor.rgb*=1.-.528*well-.693*tireContact-.263*recess;
    if(vTire.y>.42&&rimR<.523&&vAxle.x>.136&&vAxle.x<.154){
     float turnLines=sin(rimR*382.)*.056+sin(rimR*115.)*.078;
     diffuseColor.rgb*=.83+turnLines;
    }
    if(vTire.y<.01){
     float r=length(vAxle.yz);
     float dust=texture2D(autoNoise,vAxle.yz*.71+vAxle.x).b;
     diffuseColor.rgb*=.87+.56*dust;
     if(r>.703&&vAxle.x>.218){
      float relief=abs(sin(r*126.));
      diffuseColor.rgb*=mix(.952,1.126,relief);
      if(r>.911){
       float knurl=sin(atan(vAxle.z,vAxle.y)*88.+39.*r);
       diffuseColor.rgb*=.894+.177*smoothstep(-.3,.25,knurl);
      }
     }
     if(r>.757&&r<.888&&vAxle.x>.23){
      float phase=atan(vAxle.z,vAxle.y);
      float t=fract(.5+phase/3.141593);
      vec2 coord=vec2((t-.5)*3.14+.5,(r-.757)/.131);
      if(coord.x>.0&&coord.x<1.){
       vec2 pixel=vec2(1453.+558.*coord.x,2040.-92.*coord.y);
       float ink=texture2D(decalSheet,vec2(pixel.x,2048.-pixel.y)/2048.).r;
       diffuseColor.rgb*=.647+ink*2.31;
      }
     }
    }
   `)
   .replace('#include <opaque_fragment>',`
    outgoingLight*=1.-.363*well-.542*tireContact-.161*recess;
    #include <opaque_fragment>
   `)
 }
 let offset=0
 const batches={},lists=[],rgb=C(0)
 for(let [id,lod,glass,count,n] of sections){
  const cap=id===9?2:id>=14?cars.filter(v=>v.m.bus).length*2:cars.filter(v=>id>=10?v.m.rim===id-10:v.type===id).length*(id>=10?4:1)
  if(!cap){offset+=20*count+2*n;continue}
  let g=new T.BufferGeometry(),p=new Float32Array(count*3),a=new Float32Array(count*3),b=new Float32Array(count*3),c=new Float32Array(count*3),uv=new Float32Array(count*2)
  for(let j=0;j<count;j++,offset+=20){
   for(let k=0;k<3;k++){
    p[j*3+k]=fields.getInt16(offset+2*k,true)*.00025
    a[j*3+k]=fields.getInt8(offset+6+k)/127
    b[j*3+k]=fields.getUint8(offset+12+k)/(k===2?1:255)
   }
   rgb.setRGB(fields.getUint8(offset+9)/255,fields.getUint8(offset+10)/255,fields.getUint8(offset+11)/255,T.SRGBColorSpace).toArray(c,j*3)
   uv[j*2]=fields.getUint16(offset+16,true)/65535;uv[j*2+1]=fields.getUint16(offset+18,true)/65535
  }
  g.setIndex(new T.BufferAttribute(new Uint16Array(bytes,offset,n),1));offset+=2*n
  for(let [key,q] of Object.entries({position:p,normal:a,finishData:b,color:c,uv}))g.setAttribute(key,new T.BufferAttribute(q,key==='uv'?2:3))
  if(!glass&&id<10){
   for(let key of ['vehicleRGB','vehicleData']){let n=key==='vehicleRGB'?3:4;g.setAttribute(key,new T.InstancedBufferAttribute(new Float32Array(cap*n),n).setUsage(T.DynamicDrawUsage))}
  }
  let obj=new T.InstancedMesh(g,glass?windows:id>=10?rubber:paint,cap)
  obj.frustumCulled=false;obj.receiveShadow=true;obj.castShadow=!glass&&id<10
  obj.instanceMatrix.setUsage(T.DynamicDrawUsage)
  obj.count=0
  batches[id*10+lod*2+glass]=obj;lists.push(obj);scene.add(obj)
 }
 const shadowTex=textureCanvas(256,512,(g,w,h)=>{
  let img=g.createImageData(w,h)
  for(let i=0;i<w*h;i++){
   let x=abs(i%w/128-1),z=abs(floor(i/w)/256-1)
   let d=(x**4+z**4)**.25
   img.data[4*i+3]=239*clamp((1.004-d)/.521,0,1)**1.32
  }
  g.putImageData(img,0,0)
 })
 const dust=textureCanvas(192,96,(g,w,h)=>{
  const img=g.createImageData(w,h)
  for(let i=0;i<w*h;i++){
   let x=(i%w)/w,y=1-floor(i/w)/h,n=4*i
   img.data[n]=img.data[n+1]=img.data[n+2]=255
   img.data[n+3]=255*(1-x)*max(0,1-y/(x+.1))*Math.random()
  }
  g.putImageData(img,0,0)
 })
 function effect(tx,n,alpha,color=0xffffff){
  let o=new T.InstancedMesh(pl,flat(color,{map:tx,transparent:true,opacity:alpha,depthWrite:false,side:T.DoubleSide}),n)
  o.material.forceSinglePass=true;o.frustumCulled=false;lists.push(o);return o
 }
 const shadows=effect(shadowTex,cars.length*5,1),mist=effect(dust,moving.length*2,.27,0xaab6c3)
 grounds.add(shadows);scene.add(mist)
 const root=new T.Object3D(),child=new T.Object3D(),mat=new T.Matrix4(),axis=V()
 function local(o,x,y,z,rx,ry,rz,w,h,d){
  child.position.set(x,y,z);child.rotation.set(rx,ry,rz,'YXZ');child.scale.set(w,h,d);child.updateMatrix()
  o.setMatrixAt(o.count++,mat.multiplyMatrices(root.matrix,child.matrix))
 }
 function drive(dt){
  for(let s of signals){
   const h=lightPhase(now,s.offset),on=h<30?2:h<32?1:0
   s.bulbs.forEach((o,j)=>o.material.color.setHex(j===on?[0xff2914,0xffb925,0x18ed7c][j]:0x302d2c).multiplyScalar(j===on?3.5:1))
  }
  for(let i=0;i<Math.ceil(dt*24);i++)tick(dt/Math.ceil(dt*24),now,state==='walk'||state==='menu'?cam.position:null)
  for(let b of lists)b.count=0
  const cameraDir=cam.getWorldDirection(axis)
  for(let v of cars){
   const {bound:a,m,body}=v,d=hypot(cam.position.x-a.x,cam.position.z-a.z,cam.position.y)
   v.distance=d
   let yaw=atan2(a.s,a.c)
   body.position.set(a.x,0,a.z);body.rotation.set(0,yaw,0,'YXZ')
   if(d>[247,351,449][opts.quality])continue
   if(d>21&&(a.x-cam.position.x)*cameraDir.x+(a.z-cam.position.z)*cameraDir.z-cam.position.y*cameraDir.y< -13)continue
   let near=[13,19,29][opts.quality],med=[33,53,84][opts.quality],lod=d<near?0:d<med?1:2
   if(m.bus&&d<near*1.35)lod=0
   let phase=v.dist*.69+v.serial,travel=min(v.speed*.23,1)
   let bend=0
   if(v.path){
    let b=v.path.pose(v.at+2,m.f-m.r)
    bend=clamp(atan2(a.c*b.s-a.s*b.c,a.c*b.c+a.s*b.s)*.5,-.143,.143)
   }
   let pitch=clamp(-v.acc*.0031,-.012,.012)+.0015*sin(phase)*travel
   let roll=clamp(bend*v.speed*v.speed*.006,-.021,.021)
   root.position.set(a.x,v.elevation||0,a.z);root.rotation.set(0,yaw,0);root.updateMatrix()
   body.position.y=(v.elevation||0)+(m.bus?.011:.006)*travel*sin(phase*1.74)
   body.rotation.set(pitch,yaw,roll,'YXZ');body.updateMatrix()
   let key=v.type*10+lod*2,o=batches[key],g=o.geometry
   g.attributes.vehicleRGB.setXYZ(o.count,v.paint.r,v.paint.g,v.paint.b)
   g.attributes.vehicleData.setXYZW(o.count,v.serial,+!!v.path,v.braking?3.47:v.path?.56:.003,+(!!v.turn&&(now+v.serial*.133)%.94<.44))
   o.setMatrixAt(o.count++,body.matrix)
   if(lod<2){let w=batches[key+1];w.setMatrixAt(w.count++,body.matrix)}
   if(v.type===8){
    // Paired in-swing leaves mounted at the accessible middle platform.
    // Time offset leaves the aperture open when arriving at the stop.
    let t=(now+5)%30,p=clamp(min((t-1)/1.56,(19-t)/1.56),0,1)
    let a=1.489*p*p*(3-2*p)
    for(let k of [-1,1]){
     let o=batches[90+lod*2],g=o.geometry
     g.attributes.vehicleRGB.setXYZ(o.count,v.paint.r,v.paint.g,v.paint.b)
     g.attributes.vehicleData.setXYZW(o.count,0,0,0,0)
     // The four-bar pivots pull away from the jamb as the leaves rotate into the saloon.
     let z=-.2425+(.621-.043*sin(a))*k,angle=k>0?-a:PI+a
     local(o,-1.231,.009,z,0,angle,0,1,.992,.976)
     if(lod!==2)local(batches[91+lod*2],-1.231,.009,z,0,angle,0,1,.992,.976)
    }
   }
   local(shadows,0,.026,0,-PI/2,0,0,m.W*1.79,m.L*1.41,1)
   for(let side of [-1,1])for(let z of [m.f,m.r]){
    let r=m.R,steer=z===m.f?Math.atan((m.f-m.r)*bend/(1-side*m.axle*bend)):0
    // Positive X rotation matches translation along local +Z. Flip the opposite wheel on Y.
    let restingAngle=(v.serial*.837+side*.387+z*.714)%TAU
    local(batches[(m.bus&&z===m.r?15:10+m.rim)*10+lod*2],side*m.axle,r*.979,z,side*v.dist/r+restingAngle,steer+(side<0?PI:0),0,r,r,r)
    if(lod<2)local(shadows,side*m.axle,.029,z,-PI/2,steer,0,r*1.82,r*2.43,1)
    if(lod<2&&z===m.r&&v.speed>3)local(mist,side*m.axle,.14,z-.67,0,PI/2,0,v.speed*.15,v.speed*.037,1)
   }
  }
  for(let b of lists){
   b.visible=b.count>0
   if(!b.visible)continue
   b.instanceMatrix.needsUpdate=true
   let a=b.geometry.attributes
   if(a.vehicleRGB){a.vehicleRGB.needsUpdate=true;a.vehicleData.needsUpdate=true}
  }
 }
 return {drive,vehicles:cars}
})()



