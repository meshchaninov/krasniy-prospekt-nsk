sub("const files=[","const files=['commuters2.webp',")
sub(' function makeCitizen(i){',` const lineup=[[119,9,72,492,1.76,1.064,357],[306,20,80,492,1.63,.965,333],[488,10,77,493,1.78,1.11,343],[678,24,86,492,1.68,.98,351],[866,5,72,492,1.87,1.014,334],[1056,11,73,493,1.77,1,352],[1248,29,90,493,1.64,1.08,385],[1436,23,82,493,1.71,.886,364]]
 function makeCitizen(i,alt=false){`)
sub('=dimensions[i],Vtx=', '=alt?[lineup[i][0],dimensions[i][1],...lineup[i].slice(4)]:dimensions[i],Vtx=')
sub(' uv.push((cx+(back?-1:1)*tx)/2172,1-(ty+back*724)/1448)',` if(alt){
 let [mid,yHead,yChin,yFoot]=lineup[i],w=tx*.706
 let y=yChin+(ty-top-88)*(yFoot-yChin)/(691-88-top)
 if(region==='face'){w=tx*.708;y=yHead+(ty-top)*(yChin-yHead)/88}
 if(region==='neck')y=yChin+2
 if(region==='hair')y=yHead+13
 if(region==='arm')w=sign*(py<165?41:py<210?51:56)+off*.295
 if(region==='hand')w=sign*57+off*.23
 if(region==='shoe')w=sign*[39,28,32,31,40,36,28,32][i]+off*.471
 if(region==='leg')w=sign*[32,27,28,29,33,30,26,30][i]+off*.441
 uv.push((mid+(back?-1:1)*w)/1536,1-(y+back*511)/1024)
 }else uv.push((cx+(back?-1:1)*tx)/2172,1-(ty+back*724)/1448)`)
sub(" function add(i,points,start=0,speed=1.3,angle=0,mode='regular'){",read("wardrobe.js")+"\n function add(i,points,start=0,speed=1.3,angle=0,mode='regular'){")
swap(" if(!avatars.has(i))avatars.set(i,makeCitizen(i))", " o.add(b[0])",` const index=citizens.length,alt=((index*7+floor(index/5)*2)%13<6)
 const key=i+(alt?8:0)
 if(!avatars.has(key))avatars.set(key,makeCitizen(i,alt))
 let {g,skeleton,k}=avatars.get(key),b=skeleton(),o=new T.SkinnedMesh(g,alt?second:skin)
 const activity=points.length===1&&((index<18&&index%3===2)||index===20||index===24)?1:((index%5===3||index%13===6)&&i!==5&&index%4!==1?2:0)`)
sub(" if(idx%4===1||idx%11===0){"," if(!activity&&(idx%4===1||idx%11===0)){")
sub(" if(ward>0&&idx%3!==0){"," if(ward>0&&idx%3!==0&&!alt){")
sub('citizens.push({feet:', 'citizens.push({index,activity,phaseBias:(index*.37531)%1,prop:accessory(index,activity,b),feet:')
swap(' let phase=dist/(k*526),pulse=TAU*phase',' return t=>{\n shoeMarks.count=',read("gaits.js"))
sub('dx=(i?44:-44)*c.k+c.b[0].position.x','dx=f.x')
// The old arm and thumb surround the wrist rigidly. Blend the cuff and use individual distal segments.
sub('if(region===\'leg\'&&py>611)',"if(region==='arm'&&py>305){m++;t=clamp((py-328)/45,0,1)}\n if(region==='leg'&&py>611)")
swap(" surface([[403,4,5,81,9]"," }\n let g=new T.BufferGeometry()",` surface([[385,7,11,85,4],[378,11,14,85,5],[369,11,14,86,4],[365,11,12,86,2],[354,10,11,86]],n+5,'hand',side,10)
 surface([[388,2.1,2.5,74,14],[378,4,4,76,15],[368,6,7,79,9]],n+5,'hand',side,6)
 for(let r=0;r<4;r++){
 let a=[401,403,398,395][r],z=r*6-5
 surface([[a,1.82,2.01,79,z+1],[a-6,3,2.8,83,z],[384,3.6,3.2,85,z],[378,4,3.7,86,z]],n+5,'hand',side,6)
 }`)
sub('let phase=', 'let phase=')

sub("const files=[","const files=['portraits.webp',")
sub(' const handset=',read("heads.js")+"\n const handset=")
sub('Vtx=[],uv=[],colors=[],ids=[]','Vtx=[],uv=[],photoUV=[],colors=[],ids=[]')
sub(" Vtx.push(xx*k,",read("faceUV.js")+"\n Vtx.push(xx*k,")
sub(" g.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4));g.setIndex(index);g.computeVertexNormals()"," g.setAttribute('featuresUV',new T.Float32BufferAttribute(photoUV,4));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4));g.setIndex(index);g.computeVertexNormals()")
sub('tx=clamp(xx*.917,-28,28)','tx=clamp(xx*.792,-23,23)')
sub("let v=py-top;zz+=f<0?max(0,v-60)*.42:0","let v=(py-top)/(i===6?.88:1);zz+=f<0?max(0,v-59)*.4:0")
sub('9*exp(-((v-61)**2)/89-off*off/38)+3*exp(-((v-80)**2)/50-off*off/155)-3.3*exp(-((abs(off)-13)**2)/42-((v-47)**2)/36)','9*exp(-((v-61)**2)/42-off*off/39)+4.1*exp(-((v-53)**2)/96-off*off/19)+2.4*exp(-((v-72)**2)/31-off*off/124)+3.5*exp(-((v-85)**2)/45-off*off/155)-3.25*exp(-((abs(off)-12)**2)/76-((v-47)**2)/44)')
sub('[79,24,31,0,2],[72,26,34],[66,28,35],[62,29,35],[57,30,35],[50,30,36],[46,30,36]','[79,24,31,0,1],[75,25,33],[72,26,34],[68,27,34],[66,28,35],[64,28,35],[61,29,35],[57,30,35],[52,30,36],[48,30,36],[46,30,36]')
sub("2,'face',1,20)","2,'face',1,26)")
sub("group.position.set(.022,.001,.076)","group.position.set(.019,-.062,.03)")
sub("group.rotation.set(.71,-.09,.027)","group.rotation.set(.685,.008,-.16)")
sub('let lens=mesh(rod,insetMat,.022,.066,.006,group,false)','let lens=mesh(rod,standard(0x44464a,.23,.38),.022,.066,.006,group,false)')
sub('const handset=new RoundedBoxGeometry(.076,.154,.011,4,.005)','const handset=new RoundedBoxGeometry(.072,.148,.011,4,.005)')
sub('const index=citizens.length,alt=((index*7+floor(index/5)*2)%13<6)','const index=citizens.length,alt=index===18?false:index===19?true:((index*7+floor(index/5)*2)%13<6)')
sub('((index%5===3||index%13===6)&&i!==5&&index%4!==1?2:0)','((index%5===3||index%13===6)&&i!==5&&index%4!==1&&index!==19?2:0)')

sub("let v=p([-2.7,.48,1.86][i],[1.53,1.59,1.42][i])\n add((j+i)%8,[[v.x,v.z]],0,0,a+[.44,-.42,.21][i])",`let seat=i===0&&j!==3&&j!==12
 let v=seat?p(j===9?-1.57:-1.047,.542):p([-2.7,.48,1.86][i]+.119*cos(j),[1.53,1.59,1.42][i]+.156*sin(j*4.1))
 add((j+i)%8,[[v.x,v.z]],0,0,a+(seat?-.063:[.44,-.42,.21][i]+.29*sin(j*3)),seat?'bench':'regular')`)
sub('const activity=points.length===1', 'const activity=mode==="bench"?3:points.length===1')
sub('const stature=k/.00257,cycleLength=', 'const cycleLength=')
sub(' const gait=dist/',` if(activity===3){
 // A seated pose with thigh contact, independent elbow motion and a planted heel.
 e.position.y=.174
 const nod=sin(t*.83+index),weight=sin(t*.58+index*1.3)
 b[0].position.set(.012*weight,.487+42*k,.053)
 b[0].rotation.set(.035,0,.012*weight)
 b[1].rotation.set(.145+.051*nod,.079*weight,.01)
 b[2].rotation.set(-.116+.077*nod,.46*sin(t*.48+index*2.6),-.048*weight)
 for(let j=0;j<2;j++){
 let n=j*6+3,a=j?1:-1
 let shank=(j?-.213:.145)+.026*nod,sole=33.2*k
 let hip=-Math.acos(clamp((b[0].position.y+2*k-sole-151*k*cos(shank))/(158*k),-.6,.7))
 b[n].rotation.set(hip-.035,-a*.12,a*.042,'YZX')
 b[n+1].rotation.x=shank-hip;b[n+2].rotation.x=-shank
 b[n+3].rotation.set(-.19-.061*nod,0,-a*.072)
 b[n+4].rotation.set(-.88-.072*weight,-a*.075,-a*.05)
 b[n+5].rotation.set(-.043,0,.4*a)
 c.feet[j].x=k*21*a+b[0].position.x
 c.feet[j].z=.053+(16-158*sin(hip)-151*sin(shank))*k;c.feet[j].lift=0
 }
 return
 }
 const gait=dist/`)
sub("surface([[147,26,24],[120,22,23],[88,20,19]],2,'neck')","surface([[152,26,21,0,-5,.71],[132,21,20,0,-5,.69],[113,19,18,0,-6,.52],[99,18,16,0,-6,.49],[85,17,16,0,-6,.48]],2,'neck')")
sub("if(region==='neck'){tx*=.69;ty=top+86+(py-98)*.146}","if(region==='neck'){tx*=.59;ty=top+87+(py-98)*.121}")
sub(" if(region==='face'){\n const [mid,a", " if(region==='face'){\n const [mid,a")
sub('let tx=mid+clamp(xx*wide*3.07,-83,83)','let tx=mid+clamp(xx*wide*3.07,-83,83)*(.63+.37*T.MathUtils.smoothstep(r,8,19))')
sub('let blend=ox>27?.87:T.MathUtils.smoothstep(f,-.24,.41)','let blend=ox>27?.87:T.MathUtils.smoothstep(f,-.295,.24)*T.MathUtils.smoothstep(r,5,16)')
sub('if(region===\'arm\'){tx=sign*(py<165?57:py<210?74:83)+off*.42;ty=max(py,i===6?171:152)}',"if(region==='arm'){tx=sign*(py<165?57:py<210?74:83)+off*.395;ty=max(py,i===6?171:152);if(py>306)ty=min(ty,i===6?370:344)}")
sub('if(region===\'arm\')w=sign*(py<165?41:py<210?51:56)+off*.295',"if(region==='arm'){w=sign*(py<165?41:py<210?51:56)+off*.28;y=min(y,i===6?266:i===2?239:250)}")
sub('let group=new T.Group();b[8].add(group)','let group=new T.Group();b[8].add(group)')
sub('group.position.set(.019,-.062,.03)','group.position.set(.03,-.068,.019)')
sub("let lens=mesh(rod,standard(0x44464a,.23,.38),.022,.066,.006,group,false)","let lens=mesh(rod,standard(0x44464a,.23,.38),.023,.07,.006,group,false)")
sub('hold?1.12:load?', 'hold?.81:load?')
sub('group.rotation.set(.685,.008,-.16)','group.rotation.set(.897,.008,-.09)')
sub('let r=0;r<4;r++){\n let a=[401,403,398,395][r]', 'let r=0;r<4;r++){\n let a=[401,403,398,395][r]')
sub(' b[2].rotation.set(-attitude*.69', ' b[2].rotation.set(-attitude*.82')

sub("let shank=(j?-.213:.145)+.026*nod","let shank=(j?-.213:.145)*cos(index*1.131)+.12*sin(index*1.03)+.026*nod")
sub("b[0].rotation.set(.035,0,.012*weight)", "b[0].rotation.set(.035,.034*sin(index),.012*weight)")
sub("b[1].rotation.set(.145+.051*nod,.079*weight,.01)","let slump=[.226,.083,.16,.279][floor(index/3)%4];b[1].rotation.set(slump+.024*nod,.051*weight+.08*sin(index),.01+.023*sin(index*2.127))")
sub("b[n].rotation.set(hip-.035,-a*.12,a*.042,'YZX')",`let spread=[.178,.083,-.012,.079][floor(index/3)%4]+.034*a*sin(index)
 b[n].rotation.set(hip-.035,a*spread,a*.004,'YZX')`)
swap(" b[n+3].rotation.set(-.19-.061*nod"," c.feet[j].z=.053+",` // Rotate each forearm inward to rest the palm above the thigh
 const tuck=.303-spread*1.2+.065*a*weight,braced=index===6&&j===0
 b[n+3].rotation.set(-slump-(braced?-.23:.093)-.017*nod+.07*a*sin(index),0,a*(braced?.09:.028),'ZXY')
 b[n+4].rotation.set(braced?-.41:-1.066-.025*weight,braced?.018:-a*tuck,-.023*a,'YXZ')
 b[n+5].rotation.set(braced?.24:-.064+.105*a*sin(index),braced?0:-a*.29,a*.862,'YXZ')
 c.feet[j].x=k*(40+158*sin(spread))*a+b[0].position.x
`)
sub("tx=sign*(py<165?57:py<210?74:83)+off*.395;ty=max(py,i===6?171:152)","tx=sign*([83,77,91,79,85,84,81,80][i]-26*(1-T.MathUtils.smoothstep(py,143,279)))+off*.48;ty=max(py,i===6?180:162)")
sub("w=sign*(py<165?41:py<210?51:56)+off*.28;y=min(y,i===6?266:i===2?239:250)","w=sign*([62,55,65,58,64,62,59,51][i]-17*(1-T.MathUtils.smoothstep(py,143,279)))+off*.339;y=max(124,min(y,i===6?266:i===2?239:250))")
sub("if(region==='hand')w=sign*57+off*.23","if(region==='hand'){w=sign*[54,55,56,55,56,54,60,56][i]+off*.19;y=[267,258,262,271,264,266,295,280][i]+.279*(py-371)}")
sub("let shadow=shade*(.94+.06*abs(f))", "let shadow=shade*(.94+.06*abs(f));if(region==='arm')shadow*=.97-.28*max(0,-sign*d);if(region==='leg')shadow*=.97-.29*max(0,-sign*d);if(region==='hand')shadow*=.86-.29*T.MathUtils.smoothstep(py,390,403)")

swap(" // Rotate each forearm inward"," c.feet[j].x=k*",` // Solve the wrist against a point on the seated thigh, in pelvis space.
 const upper=b[n+3],lower=b[n+4],hand=b[n+5]
 const shoulder=upper.position.clone().applyQuaternion(b[1].quaternion).add(b[1].position).divideScalar(k)
 const braced=index===6&&j===0
 const wrist=braced?V(-109,-6,46):V(a*(46+109*sin(spread)),47-109*cos(hip),108+7*a*sin(index*2)+6*weight)
 const axis=wrist.clone().sub(shoulder),reach=clamp(axis.length(),25,199.8)
 axis.normalize()
 const bend=V(a*.46,-1,-.62)
 bend.addScaledVector(axis,-axis.dot(bend)).normalize()
 let l1=lower.position.length()/k,l2=hand.position.length()/k
 const run=(l1*l1+reach*reach-l2*l2)/(2*reach)
 const humerus=axis.clone().multiplyScalar(run).addScaledVector(bend,sqrt(max(0,l1*l1-run*run)))
 const forearm=wrist.clone().sub(shoulder).sub(humerus).normalize()
 const qA=new T.Quaternion().setFromUnitVectors(lower.position.clone().normalize(),humerus.normalize())
 const qB=new T.Quaternion().setFromUnitVectors(hand.position.clone().normalize(),forearm)
 upper.quaternion.copy(b[1].quaternion).invert().multiply(qA)
 lower.quaternion.copy(qA).invert().multiply(qB)
 const palm=new T.Quaternion().setFromUnitVectors(V(0,-1,0),braced?V(-.28,-.8,.64).normalize():V(-a*.33,-.21,.86).normalize())
 hand.quaternion.copy(qB).invert().multiply(palm).multiply(new T.Quaternion().setFromAxisAngle(V(0,1,0),a*1.08))
`.replace('bend,sqrt(', 'bend,Math.sqrt('))
sub('if(region===\'neck\')y=yChin+2','if(region===\'neck\')y=yChin+2+(i===6?.91:.24)*(py-84)')
sub("y=max(124,min(y,i===6?266:i===2?239:250))","y=max(130,min(y,i===6?266:i===2?239:250))")
sub("w=sign*[54,55,56,55,56,54,60,56][i]+off*.19;y=[267,258,262,271,264,266,295,280][i]+.279*(py-371)","w=sign*[57,55,56,55,56,54,60,56][i]+off*.085;y=[266,254,260,272,263,267,294,277][i]+.176*(py-371)")
sub("if(region==='hand')shadow*=.86-.29*T.MathUtils.smoothstep(py,390,403)","if(region==='hand')shadow*=.92-.16*T.MathUtils.smoothstep(py,390,403)")

sub("const opts={ev:0","const opts={temporal:true,ev:0")
sub("['cinema','Оптика и зерно']", "['temporal','Временное сглаживание (Ультра)'],['cinema','Оптика и зерно']")
sub("let state='menu'", read('temporal.js')+"\nlet state='menu'")
sub(" cam.updateMatrixWorld()\n const dir=cam.getWorldDirection", " cam.updateMatrixWorld()\n temporal.start(dt)\n const dir=cam.getWorldDirection")
sub("renderer.render(scene,cam);renderer.setRenderTarget(null);renderer.render(screenScene,ortho)", "renderer.render(scene,cam);temporal.finish();renderer.setRenderTarget(null);renderer.render(screenScene,ortho)")
sub("float cut=mix(.47,.258,smoothstep(1.,32.,footprint));","float cut=mix(.446,.127,smoothstep(1.,19.,footprint));")
sub("let len=[.61,.91,1.51][lod]", "let len=[.61,.988,1.82][lod]")
sub("alphaTest:.236,side:T.DoubleSide","alphaTest:.139,side:T.DoubleSide")
sub("}else photoUV.push(0,0,0,0)","}else if(region==='hand')photoUV.push(.38+.11*f,.221+.08*f,-1,.167+.058*f);else photoUV.push(0,0,0,0)")
sub("if(photo.z>0.001){","if(photo.z<-.5)diffuseColor.rgb=vec3(photo.xy,photo.w);if(photo.z>0.001){")
sub("if(region==='neck')y=yChin+2+(i===6?.91:.24)*(py-84)","if(region==='neck'){y=yChin+2+(i===6?.91:.24)*(py-84);if(i===6){y=97+(py-85)*.61;w*=1.53}}")
sub("if(region==='arm'){w=sign*([62,55,65,58,64,62,59,51][i]-17", "if(region==='arm'){w=sign*([62,54,65,58,64,62,59,51][i]-20")
sub("if(region==='arm'){tx=sign*([83,77,91,79,85,84,81,80][i]-26","if(region==='arm'){tx=sign*([83,77,91,79,85,84,81,80][i]-31")
sub(".132/(1.-texture2D(depth,uv).r*.999819)",".132/(1.-texture2D(depth,uv).r*(1.-.132/850.))")

sub(" vec3 loadC(vec2 uv)",` // Five bilinear fetches approximate separable cubic interpolation with negative lobes.
 vec4 readPrior(vec2 uv){
   vec2 pos=uv/texel,cell=floor(pos-.5)+.5,f=pos-cell;
   vec2 a=-.5*f*(1.-f)*(1.-f),b=1.+f*f*(-2.5+1.5*f);
   vec2 c=f*(.5+f*(2.-1.5*f)),d=-.5*f*f*(1.-f);
   vec2 mid=b+c,point=(cell+c/mid)*texel;
   vec2 first=(cell-1.)*texel,last=(cell+2.)*texel;
   vec4 core=texture2D(previousFrame,point);
   vec3 side=texture2D(previousFrame,vec2(first.x,point.y)).rgb*a.x*mid.y
            +texture2D(previousFrame,vec2(last.x,point.y)).rgb*d.x*mid.y
            +texture2D(previousFrame,vec2(point.x,first.y)).rgb*mid.x*a.y
            +texture2D(previousFrame,vec2(point.x,last.y)).rgb*mid.x*d.y;
   float sum=mid.x+mid.y-mid.x*mid.y;
   return vec4(max(vec3(0.),(side+core.rgb*mid.x*mid.y)/sum),core.a);
 }
 vec3 loadC(vec2 uv)`)
sub("vec4 history=texture2D(previousFrame,hit.xy)","vec4 history=readPrior(hit.xy)")
sub("stamp===0?0:Math.min(.79","stamp===0?0:Math.min(.698")
sub("c+=clamp(c-avg,-.13,.13)*sharp*.86", "c+=clamp(c-avg,-.102,.102)*sharp*1.148")

sub(" // Contact falloff at trunk bases", read("yards.js")+"\n // Contact falloff at trunk bases")
sub("if(!shrub&&abs(x)<205&&abs(z)<205)", "if(!shrub&&abs(x)<242&&abs(z)<241)")
sub("const urbanLight=textureCanvas(1536,1536", "const urbanLight=textureCanvas(2048,2048")
sub("g.scale(n/480,n/480)", "g.scale(n/760,n/760)")
sub("geomW.xz/480.","geomW.xz/760.")
sub("for(let [w,alpha] of [[8*h,.11],[3.8*h,.136],[h*1.25,.18],[1.4,.245],[.49,.26]]){",`for(let i=18;i>0;i--){
 let w=(.048+i*i*.021)*h,alpha=(.012+.051*(1-i/18)**2)
 if(i===1)alpha=.154`)
sub("B.d<217||[30,35,37,54].includes(i))&&mid.length()<249,near=B.d<232", "B.d<244||[30,35,37,54,61,65].includes(i))&&mid.length()<297,near=B.d<288")
sub("if(!officeB&&levels>1&&mid.length()<225", "if(!officeB&&levels>1&&mid.length()<265")
sub("if(check){\n     let rr=shrub?", "if(check){\n     if([6,7].some(i=>inside(x,z,data.parking[i])))return\n     let rr=shrub?")
sub("vec4 bank=texture2D(roadsMask,st/390.+.5);", "vec4 bank=texture2D(roadsMask,st/390.+.5)*(1.-smoothstep(188.,195.,max(abs(st.x),abs(st.y))));")

sub("const parked=[]",`for(let id of [6,7])poly(data.parking[id],.181,asphalt,grounds)
const parked=[]`)
sub("})\nurbanLight.flipY",` // Convolve the broad light falloff while retaining wall contact.
 g.resetTransform()
 const source=document.createElement('canvas')
 source.width=source.height=n
 const soft=source.getContext('2d');soft.filter='blur(3.2px)';soft.drawImage(g.canvas,0,0)
 g.globalCompositeOperation='destination-in';g.fillStyle='rgba(255,255,255,.25)';g.fillRect(0,0,n,n)
 g.globalCompositeOperation='lighter';g.globalAlpha=.75;g.drawImage(source,0,0)
})
urbanLight.flipY`)
sub("if(diffuseColor.a<cut)discard;","if(diffuseColor.a<cut)discard;\n    diffuseColor.rgb*=1.+.35*(1.-smoothstep(.1,.66,diffuseColor.a));")
sub("if(!shrub&&abs(x)<242&&abs(z)<241)","if(!shrub&&abs(x)<242&&abs(z)<241)")

sub("function boutique(e,x,w,T,z,shade,trim,drop){",read('displays.js')+"\nfunction boutique(e,x,w,T,z,shade,trim,drop){")
sub("}else if(['bank','grocer','books','pharmacy','jewels','phones','optics'].includes(mode)){",`}else if(mode==='bottles'){
  const bright=j%2===0
  for(let side of [-1,1]){
   const c=x+side*w*.237
   b(c,.882,rear-.25,w*.424,.451,.38,0x654636,mat,1)
   b(c,1.113,rear-.24,w*.427,.038,.404,0x96643b,mat,1)
   for(let l=0;l<4;l++)b(c,.714+.101*l,rear-.053,w*.42,.012,.017,0x33241b,mat,2)
   assortment(e,c,1.136,rear-.241,w*.407,bright?'grocer':'bottles',side+2+j)
   if(!bright){
    b(c,1.499,rear-.247,w*.423,.034,.36,0x9c723f,mat,1)
    assortment(e,c,1.52,rear-.241,w*.401,'bottles',side+4+j)
    for(let s of [-1,1])b(c+s*w*.205,1.331,rear-.33,.03,.36,.045,0x524539,metal,1)
   }
  }
 }else if(['bank','grocer','books','pharmacy','jewels','phones','optics'].includes(mode)){`)
sub("    for(let k=0;k<count;k++){\n     let u=centre+",`    if(['jewels','phones','grocer'].includes(mode)){
     assortment(e,centre,1.034,rail,w*.402,mode,j+side+2)
     b(centre,.984,rail+.176,w*.427,.013,.012,mode==='phones'?0xe5eaec:0xffd69a,light,1)
     continue
    }
    for(let k=0;k<count;k++){
     let u=centre+`)
sub("   let pos=sx-span*.5+.1",`   let category=({1:'phones',2:'phones',13:'bottles',14:'jewels'})[id]
   if(category)assortment(e,sx,y+.017,rear-.215,span-.128,category,i+id)
   let pos=sx-span*.5+.1`)
sub('    b(pos,y+.017+h*.5,rear-.21,w,h,.128,col,mat,2)','    if(!category)b(pos,y+.017+h*.5,rear-.21,w,h,.128,col,mat,2)')
sub('    if(id===1||id===2)b(pos,y+.017+h*.5,rear-.143,w*.89,h*.9,.011,0x202a36,glass,2)','    if(id===0)b(pos,y+.017+h*.53,rear-.143,w*.89,h*.163,.011,0x40a39e,mat,2)')
sub('if(id===4||id===13)decal(sx+.221','if(id===4)decal(sx+.221')

sub('for(let j=.31;j<len;j+=19.62)drain(e,j,h,front)',`for(let j=.31;j<len;j+=19.62){
     const m=ads?len/ads.length:0
     drain(e,m?clamp(Math.round(j/m)*m,.162,len-.162):j,h,front)
    }`)
sub("const bottleBody=new",`const foil=Array.from({length:5},(_,i)=>plaque(86,116,(g,w,h)=>{
 const c=['#ebe0c4','#413831','#fcf5e1','#d5b789','#702c32'][i]
 const ink=i===1||i===4?'#eee2be':'#2d2021'
 g.fillStyle=c;g.fillRect(0,0,w,h);g.strokeStyle=ink;g.lineWidth=2;g.strokeRect(4,4,w-8,h-8)
 g.beginPath();g.ellipse(43,31,14,18,0,0,TAU);g.stroke()
 typeLine(g,'✦',43,32,21,24,ink)
 typeLine(g,['ИЗАБЕЛЛА','МУСКАТ','МЕРЛО','КУПАЖ','КАБЕРНЕ'][i],43,64,14,72,ink)
 typeLine(g,'20'+(20+i),43,87,17,64,ink,'normal','Georgia')
 g.fillStyle=ink;g.fillRect(14,101,58,2)
}))
const bottleBody=new`)
sub("put(rod,mat,x,y+high*.092,d,.036,.108*high,.036,k%5?0xefe2c6:0x903d33)","let slot=floor(k/4)%5;put(rod,mat,x,y+high*.092,d,.036,.108*high,.036,[0xebe0c4,0x413831,0xfcf5e1,0xd5b789,0x702c32][slot])")
sub("b(x,y+.083*high,d+.036,.036,.012,.003,0x745142,mat,2)","decal(x,y+.092*high,d+.0365,.048,.104*high,foil[slot])")
sub("let high=.683+.072*(floor(k/4)%2)", "if(k%17===0||k%27===2)return;let high=.636+.103*(floor(k/4)%2)")
sub("d+size*(.081-.058*t*t)","d+size*(.087-.038*t*t-.028*(t**8))")
sub("y+.123+l*.023+.01*offset,d+.077-.081*l","y+.115+l*.029+.018*offset,d+.077-.081*l+.016*offset")

sub("// The small tubular fixtures",`shopGlass.customProgramCacheKey=()=>'rain-window'
shopGlass.onBeforeCompile=shader=>{
 shader.uniforms.storm={value:noise}
 shader.fragmentShader='uniform sampler2D storm;\\n'+shader.fragmentShader.replace('#include <opaque_fragment>',\`
  vec3 wp=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
  vec2 glassUV=vec2(wp.x*1.13+wp.z*.67,wp.y);
  float slant=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);
  vec4 dirt=texture2D(storm,glassUV*vec2(.86,.084));
  vec4 beads=texture2D(storm,glassUV*vec2(2.,1.61));
  float wet=smoothstep(.59,.77,beads.g+.11*(dirt.r-.5));
  float dust=smoothstep(.6,.76,dirt.b)*.055+.16*wet;
  diffuseColor.a=.187+.48*slant+dust;
  outgoingLight=outgoingLight*(1.12+slant*.18)+vec3(.38,.43,.52)*dust;
  #include <opaque_fragment>\`)
}
// The small tubular fixtures`)

