// Individual portrait in the same moving frame as the rest of the crowd.
// Position in the photo, section half depth and longitudinal offset in metres.
const map57=await new T.TextureLoader().loadAsync('PORTRAIT57')
map57.colorSpace=T.SRGBColorSpace;map57.anisotropy=8
function fitResident57(c,lapel){
 const head=c.b[2],spine=c.b[1],skin=0xc88c6c
 // Don't mutate the shared index arrays of other walkers wearing this jacket.
 for(const g of c.o.userData.levels8){
   const bone=g.attributes.skinIndex,src=g.index.array,out=[]
   for(let i=0;i<src.length;i+=3){
     if(src[i]>=lapel[0]&&src[i]<lapel[1])continue
     if(bone.getX(src[i])===2||bone.getX(src[i+1])===2||bone.getX(src[i+2])===2)continue
     out.push(src[i],src[i+1],src[i+2])
   }
   g.setIndex(out)
 }
 // Only this walker has light grey trainers. Keep pooled colour and shoe
 // attributes immutable so adjacent walkers keep their own materials.
 const [close,far]=c.o.userData.levels8
 const {position,skinIndex}=close.attributes
 const shoes=close.attributes.featuresUV.clone(),cloth=close.attributes.color.clone()
 for(let i=0;i<position.count;i++){
   const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
   if((skinIndex.getX(i)===5||skinIndex.getX(i)===11)&&y<.126&&abs(shoes.getZ(i)+2.04)<.005){
     const value=y<.012?.14:y<.024?.58:shoes.getX(i)>.024?.52:.328
     shoes.setXYZW(i,value*.97,value,-2.04,value*.93)
   }
   if(z>.012&&y>.8&&y<1.57&&abs(x)<.126&&abs(shoes.getZ(i))<.0001){
     const ease=T.MathUtils.smoothstep(abs(x),.077,.126)
     const tone=cloth.getX(i)*(.029+.971*ease)
     cloth.setXYZ(i,tone,tone*1.09,tone*1.12)
   }
 }
 for(const g of [close,far]){g.setAttribute('featuresUV',shoes);g.setAttribute('color',cloth)}
 const fabric=standard(0xffffff,.87,0,{vertexColors:true,side:T.DoubleSide})
 let xyz=[],uv=[],idx=[],rgb=[]
 function surface(n,m,fn){
   for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
     const [p,tint,l=1,u,v]=fn(i/n,j/m,i,j)
     const k=xyz.length/3
     xyz.push(p.x,p.y,p.z)
     rgb.push(tint.r*l,tint.g*l,tint.b*l)
     if(u!==undefined)uv.push(u,v)
     if(i&&j)idx.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
   }
 }
 function attach(joint,name,mat=fabric){
   const g=new T.BufferGeometry()
   for(const [key,arr,d] of [['position',xyz,3],['color',rgb,3],['uv',uv,2]])if(arr.length)g.setAttribute(key,new T.Float32BufferAttribute(arr,d))
   g.setIndex(idx);g.computeVertexNormals()
   const o=mesh(g,mat,0,0,0,joint)
   o.name=name;xyz=[];uv=[];idx=[];rgb=[]
   return o
 }
 function oval(x,y,z,a,b,d,tint){
   const tone=C(tint)
   surface(20,14,(u,v)=>[V(x+a*sin(TAU*u)*sin(PI*v),y-b*cos(PI*v),z+d*cos(TAU*u)*sin(PI*v)),tone,.8+.24*v])
 }
 const sections=[
 // y, left, right, depth, centre
 [8,81,103,.017,0],[12,68,116,.035,0],[19,54,130,.052,-.002],[28,38,141,.067,-.003],
 [42,23,151,.081,-.004],[57,16,157,.091,-.005],[78,11,164,.097,-.007],
 [99,8,165,.1,-.006],[117,10,164,.101,-.005],[132,12,161,.098,-.004],
 [143,13,159,.097,-.003],[161,15,158,.099,-.003],[178,20,153,.098,.001],
 [197,26,150,.093,.007],[214,33,143,.081,.016],[229,43,130,.066,.028],
 [242,55,121,.048,.045],[251,68,108,.031,.056],[256,80,97,.019,.062],[258,88,92,.006,.064]]
 const step=T.MathUtils.smoothstep
 function skull(y,a){
   let i=1
   while(i<sections.length-1&&sections[i][0]<y)i++
   const p=sections[i-1],q=sections[i],v=clamp((y-p[0])/(q[0]-p[0]),0,1)
   // Continuous tangent across jaw, crown and temples even at grazing angles.
   const prev=sections[max(0,i-2)],next=sections[min(i+1,sections.length-1)]
   const mix=j=>{
     const left=(q[j]-prev[j])/(q[0]-prev[0]),right=(next[j]-p[j])/(next[0]-p[0])
     return p[j]+(q[j]-p[j])*v*v*(3-2*v)+(q[0]-p[0])*v*(1-v)*(left*(1-v)-right*v)
   }
   const u=mix(1)+(mix(2)-mix(1))*(.5+.5*sin(a)),front=max(0,cos(a))
   const bump=(x,y0,w,h)=>exp(-(((u-x)/w)**2+((y-y0)/h)**2))
   const form=.010*bump(84,169,13,32)+.007*bump(84,190,16,13)+.005*bump(84,192,23,8)
     +.007*bump(84,216,30,13)+.010*bump(84,240,24,13)+.004*bump(84,125,49,13)
     -.0065*(bump(54,144,18,11)+bump(117,144,18,11))+.004*(bump(39,168,19,13)+bump(131,168,19,13))
   // Keep a continuous mass behind the jaw on both sides of the ear.
   const jaw=step(y,156,223)*(1-step(y,223,258))
   // Blend the occipital curve into the neck above the scarf, keeping
   // the front of the jaw independent of the rear skull section.
   const back=max(0,-cos(a))
   const nape=step(y,127,215)*(1-step(y,216,257))
   const z=mix(4)+mix(3)*cos(a)+(form+.0026*bump(84,189,9,7)
     +.0022*bump(85,213,20,4)+.0027*bump(85,221,21,4)
     -.0018*bump(84,217,30,2.6)-.0025*bump(85,228,17,5))*front
     -.016*jaw*(1-front)+.039*back*nape
   const width=.0057*jaw*sin(a)+.0016*sin(a)*step(y,110,148)
   const crown=step(y,8,44)
   const height= .0026*(1-crown)-.0013*sin(a*3+.3)*crown*(1-step(y,48,78))
   return [V((u-87)*.00104+width,.266-y*.00099+height,z+.001),u]
 }
 const occlusion61=[]
 const hair=C(0x473325),tone=C(skin)
 const hairline=a=>{
   const back=-cos(a),ear=exp(-(((back-.028)/.195)**2))
   return 137+63*back-14*ear+8*exp(-(((back+.218)/.08)**2))+2.6*sin(5*a+.4)+1.3*sin(39*a)
 }
 const wrap60=[]
 surface(184,108,(u,v)=>{
   const a=TAU*(u-.5),y=258-v*250,[p,x]=skull(y,a)
   const side=step(abs(a),.74,1.57)
   // Wrap clean skin across the jaw hinge instead of projecting scenery.
   const tx=x-Math.sign(a)*side*(4+10*step(y,150,180))
   const temple=side*step(y,77,132)
   // Single continuous surface around the ear, jaw hinge and nape.
   const fade=step(abs(a),.76,1.46)
   wrap60.push(fade)
   const cut=hairline(a)
   const col=tone.clone().lerp(hair,1-step(y,cut-8,cut+19))
   const shade=(.82-.12*step(y,171,239))*(1-.21*step(y,164,206)-.22*exp(-(((y-147)/30)**2))*step(abs(sin(a)),.88,.99))
   const occlusion=.36*step(y,214,258)*(1-cos(a)*.6)+.17*side*exp(-(((y-153)/29)**2))
   occlusion61.push(.99-.071*side-occlusion)
   return [p,col.multiplyScalar(shade),1,(tx+temple*1.8*Math.sign(a))/181,1-y/264]
 })
 // The facial landmarks stay in UV space so a blink follows a turning head.
 const portrait=standard(0xfffaf5,.79,0,{map:map57,vertexColors:true,side:T.DoubleSide,emissiveMap:map57,emissive:0xffdfcb,emissiveIntensity:.13})
 const eyes={value:new T.Vector3()}
 portrait.customProgramCacheKey=()=>'pedestrian57'
 portrait.onBeforeCompile=s=>{
   s.uniforms.expression57=eyes
   s.vertexShader='attribute float wrap60, shade61;varying float seam60, key61;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n seam60=wrap60;key61=shade61;')
   s.fragmentShader='varying float seam60, key61;uniform vec3 expression57;\n'+s.fragmentShader.replace('#include <map_fragment>',`
     vec2 pos57=vMapUv*vec2(181.,264.);
     vec2 eye57=pos57-vec2(pos57.x<85.?54.:117.,120.);
     float mask57=1.-smoothstep(.39,1.,length(eye57/vec2(16.,9.)));
     pos57-=expression57.yz*mask57;
     pos57.y+=expression57.x*mask57*8.4;
     vec2 texel61=1./vec2(181.,264.),uv61=pos57*texel61;
     vec4 skin60=texture2D(map,uv61);
     // Preserve the reference colour and landmarks. Resolve skin grain and
     // eyelid contrast at portrait distance, fade below one pixel per texel.
     vec2 face61=vec2(pos57.x,264.-pos57.y);
     float footprint61=max(length(dFdx(face61)),length(dFdy(face61)));
     float close61=1.-smoothstep(.65,1.95,footprint61);
     vec3 mean61=.25*(texture2D(map,uv61+texel61*vec2(-1.8,0.)).rgb+
       texture2D(map,uv61+texel61*vec2(1.8,0.)).rgb+
       texture2D(map,uv61+texel61*vec2(0.,1.8)).rgb+
       texture2D(map,uv61+texel61*vec2(0.,-1.8)).rgb);
     vec3 edge61=clamp((skin60.rgb-mean61)/(.035+mean61),vec3(-.21),vec3(.21));
     vec3 rnd61=fract(floor(face61.xyx*1.42)*vec3(.11369,.13787,.12913));
     rnd61+=dot(rnd61,rnd61.yzx+19.19);
     float grain61=fract((rnd61.x+rnd61.y)*rnd61.z)-.5;
     float stubble61=smoothstep(198.,239.,face61.y+abs(face61.x-85.)*.38);
     skin60.rgb*=1.+close61*(edge61*.78+grain61*(.072+.118*stubble61)*(1.-smoothstep(.32,.84,footprint61)));
     skin60.rgb*=1.+.16*exp(-dot(eye57/vec2(28.,18.),eye57/vec2(28.,18.)));
     vec2 glint61=(eye57-vec2(1.7,1.7))/vec2(.94,1.18);
     skin60.rgb+=vec3(.24,.24,.23)*close61*exp(-dot(glint61,glint61))*(1.-expression57.x);
     skin60.rgb=mix(skin60.rgb*key61,vColor.rgb,seam60);
     diffuseColor*=skin60;
   `).replace('#include <color_fragment>','').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance*=1.-seam60;')
 }
 attach(head,'Лицо',portrait).geometry.setAttribute('shade61',new T.Float32BufferAttribute(occlusion61,1)).setAttribute('wrap60',new T.Float32BufferAttribute(wrap60,1))
 oval(.003,.256,.001,.021,.006,.022,0x4e3829)
 for(let i=0;i<228;i++){
   const az=TAU*i/228,reach=17+14*(.5+.5*cos(i*21.71))+7*(1-cos(az))
   const lock=C([0x604636,0x563d2a,0x614634,0x473323][i%4])
   surface(3,14,(u,v)=>{
     const a=az+.81*(1-v)**2+.069*(u-.5)*(1-v*.94)
     const p=skull(8+v*reach,a)[0],r=(.0024+.0014*sin(i*1.31)+.0012*sin(PI*u))*sin(PI*v)
     p.x+=r*sin(a);p.y+=r;p.z+=r*cos(a)
     return [p,lock,.68+.18*sin(PI*u)]
   })
 }
 for(const s of [-1,1]){
   // Rolled helix, tragus and concha. The anterior rim sinks into the temple.
   const pinna=(t,r,lift)=>{
     const a=cos(t),b=sin(t)
     const z=.0145*(1+.22*b)*a*r-.0055*b*r+.002
     const y=.028*b*r+.114+.002*a*r
     const x=.076+.0076*r-.29*z+.003*b*r+lift
     return V(s*x,y,z)
   }
   surface(44,18,(u,v)=>{
     const d=.0036*exp(-(((v-.54)*6)**2))-.002*step(v,.93,1)
     const col=C(0xa66650).lerp(C(0xcd8968),step(v,.1,.82))
     return [pinna(u*TAU,v,d),col,.53+.44*step(v,.16,.74)]
   })
   surface(44,12,(u,v)=>{
     const r=1-v
     return [pinna(u*TAU,1-.57*v,-.002-.011*v),tone,.56+.22*r]
   })
   function ridge(start,arc,radius,rim){
     surface(10,38,(u,v)=>{
       const a=start+arc*v,w=sin(v*PI)**.44
       const r=radius+.13*w*cos(TAU*u)-.047*sin(2*a)
       const p=pinna(a,r,rim+.0025*w*sin(TAU*u))
       return [p,C(0xc6876b),.68+.23*sin(TAU*u)+.071*cos(a)]
     })
   }
   ridge(-.82,5.19,.885,.0004)
   ridge(.32,3.68,.56,.004)
   oval(.082*s,.097,.006,.0049,.008,.0065,0xbf7d5e)
   oval(.082*s,.113,.012,.0041,.0065,.004,0xbe7a5f)
 }
 // Close cut over each ear and swept layers along the part.
 const coarseCount=idx.length
 for(let i=0;i<244;i++){
   const a=1.183+3.917*i/243
   const tip=hairline(a)+4.1*sin(27*i)+2.6*cos(13.9*i)
   const start=10+16*(.5+.5*sin(i*6.181))
   const lock=C([0x59412d,0x634831,0x70533c,0x5e432e,0x654932][i%5])
   surface(4,9,(u,v)=>{
     const angle=a+.039*(u-.5)*(1-.92*v)+.245*(1-v)+.048*sin(i*3.4+v*.7)*(1-v)+.008*sin(i*136+v*8.4)
     const p=skull(start+(tip-start)*v,angle)[0]
     const r=(.00056+.0013*sin(PI*u)*sin(PI*v)+.00043*sin(i*4.13))*step(v,0,.18)*(1-.92*step(v,.82,1))
     p.x+=sin(angle)*r;p.z+=cos(angle)*r
     return [p,lock,.55+.136*sin(PI*u)-.068*sin(PI*v)+.12*step(v,.72,1)]
   })
 }
 // Blend the part into the temple with downy, tapered hair.
 for(const side of [-1,1])for(let i=0;i<122;i++){
   const a=1.099+i*.0068+.016*cos(23*i)
   const origin=36+25*cos(1.818*i)
   const end=hairline(a)+7.4*sin(i*48.21)
   const col=C([0x644734,0x382418,0x584437,0x54382c][i%4])
   surface(3,10,(u,v)=>{
     const q=side*(a+.088*(1-v)+.016*sin(i*4.19+v*5)+.021*(u-.5)*(1-v*.98))
     const p=skull(origin+(end-origin)*v,q)[0]
     const d=.00038+.00039*sin(41.277*i)+.0012*(1-v)
     p.x+=sin(q)*d;p.z+=cos(q)*d
     return [p,col,.73+.12*sin(PI*u)]
   })
 }
 // Irregular, fine fringe along the actual swept part, with the ends
 // disappearing into the shorter side hair before they reach the ear.
 for(let i=0;i<187;i++){
   const h=.5+.5*sin(i*5.81),k=i/186,tip=.67+.96*k
   const color=C([0x564131,0x70513b,0x483122,0x644a38,0x745842][i%5])
   surface(3,16,(u,v)=>{
     const a=-.97+.25*h+(tip+.97-.25*h)*v+.023*(u-.5)*sin(PI*v)+.011*cos(11*v+i)
     const f=.5+.5*sin(a)
     const y=21+27*k-6*sin(PI*v)+(16+16*h)*f+3*sin(6*v+i*.77)+10*step(a,.85,1.55)
     const p=skull(y,a)[0],d=(.0015+.0031*h+.00055*sin(PI*u))*sin(PI*v)**.58
     p.x+=d*sin(a);p.z+=d*cos(a);p.y+=d*.59
     return [p,color,.73+.18*sin(u*PI)+.14*sin(8*v+i)]
   })
 }
 for(let i=0;i<74;i++){
   const a=i/73,lock=C([0x493121,0x63412c,0x67462e,0x755339,0x59412b][i%5])
   surface(4,14,(u,v)=>{
     const angle=-.825+v*(2.37+.23*cos(i*3.21))+a*.36+.052*(u-.5)*(1-.91*v)
     const y=9+a*28+v*(15+a*24)+6*sin(PI*v*2+a*5)+4.7*sin(i*31)
     const p=skull(y,angle)[0]
     const r=(.0018+.002*sin(u*PI)+.0012*sin(3.69*i))*sin(v*PI)
     p.y+=.68*r;p.z+=cos(angle)*r;p.x+=sin(angle)*r
     return [p,lock,.70+.21*sin(u*PI)+.065*cos(7.3*v+i*4.172)]
   })
 }
 // Keep the scalp surface for the distant view without rendering individual locks.
 const hairShell=attach(head,'Короткая стрижка')
 // A double wrap of ribbed wool, lying on the jacket collar.
 const collar=head.position.y-.013
 oval(0,collar-.007,-.005,.057,.095,.056,0x95583d)
 const yarn=C(0x908877)
 surface(252,58,(u,v,i,j)=>{
   const a=TAU*u,front=max(0,cos(a)),fold=TAU*(2.16*v+.205*sin(a+.1)+.092*sin(4*a-2*v)+.036*cos(8*a+v))
   const rib=cos(84*a+.82*sin(3*a)+v*2.1+.37*sin(fold)+.28*cos(j*2.6))
   const depth=.0056*sin(fold)+.0036*cos(a*5+3*v)+.0006*rib+.00032*sin(i*7.9+j*3.12)
   const r=.078+.007*sin(PI*v)+depth-.018*step(v,.86,1)+.003*sin(5*a-6*v)*sin(PI*v)-.017*(1-step(v,0,.18))
   const y=collar-.086+.152*v-(.046-.016*v)*front+.016*sin(a+.5)*sin(PI*v)+.004*sin(2*a)+.0027*cos(5*a-.9*v)
   const shade=(.584+.113*sin(fold)+.124*rib+.162*sin(i*15.6+j*8.81)+.046*cos(19*a+41*v))*(.73+.25*v-.48*step(v,.8,1))
   return [V(r*sin(a),y,(r+.012)*cos(a)-.004),yarn,shade]
 })
 attach(spine,'Серый вязаный шарф')
 // A pointed turn-down collar with a folded outer seam.
 for(const side of [-1,1]){
   const tweed=C(0x252424)
   surface(26,13,(u,v)=>{
     const a=.47+u*2.77
     const r=.088+.038*v+.009*sin(a)+.003*cos(a*5)+.002*sin(31*v)
     const drop=.046*(1-step(u,0,.24))+.015*cos(a)
     const y=collar-.013-.067*v-drop+.015*sin(PI*v)
     return [V(side*(r*sin(a)+.013*v*cos(a)),y,r*cos(a)+.018*(1-u)),tweed,.75+.35*sin(PI*v)+.61*exp(-(((v-.92)*25)**2))]
   })
 }
 attach(spine,'Отложной воротник')
 c.e.name='Прохожий на Красном проспекте'
 c.update57=distance=>{
   const v=c.o.userData.faceDriver.matrixWorld.elements
   eyes.value.set(v[0],.62*v[1],-.74*v[2])
   hairShell.castShadow=distance<38
   hairShell.geometry.setDrawRange(0,distance>11?coarseCount:Infinity)
 }
}
