sub("WebGLCubeRenderTarget(256,{type,","WebGLCubeRenderTarget(256,{type:T.UnsignedByteType,colorSpace:T.SRGBColorSpace,")
sub("reflect=new T.WebGLRenderTarget(4,4,{type})","reflect=new T.WebGLRenderTarget(4,4,{type,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})")
swap(" float blur=mix(.029"," float coverage=min",`
 float level=log2(1.+float(textureSize(refMap,0).x)*mix(.0077,.0002,puddle)*(.37+.71*grainMap.r));
 vec2 uv=coord+warp*vec2(.36,.46);
 vec2 lobe=vec2(.0002,.001+.008*(1.-puddle));
 vec3 spec=.42*textureLod(refMap,uv,level).rgb+.29*(textureLod(refMap,uv+lobe,level).rgb+textureLod(refMap,uv-lobe,level).rgb);
 `)
sub('mirror.position.y=.19-cam.position.y','mirror.position.y=.042-cam.position.y')
sub("float fres=.022","float fres=.026")
sub('display.emissiveMap=display.map','display.emissiveMap=display.map')
sub('low-=.04;basin+=curb*.15-.05','low-=.024;basin+=curb*.17-.024')
sub('0x9cabb8,stationGlass','0xadb9ca,stationGlass')
sub('float r=dot(d,d);','float r=dot(d,d);')
sub('for(let k=0;k<46;k++)','for(let k=0;k<38;k++)')
sub('k*TAU/46+.145','k*TAU/38+.145')
sub('if(abs(sin(a-.145))>.51)for(let i=0;i<5;i++)','if(abs(sin(a-.145))>.51&&k%2===0)for(let i=0;i<4;i++)')
sub('.78,.035,.206,0xffe5c5,light','.68,.022,.185,0x918e83,glass')
sub('.93,.16,.34,0x605f5b','.78,.135,.29,0x454441')
sub("for(let i=0;i<13;i++){\n let x=range(-.22", "for(let i=0;i<9;i++){\n let x=range(-.22")
sub("for(let k=0;k<63000;k++)","for(let k=0;k<49000;k++)")
sub('batches.push([ob,2])','batches.push([ob,3])')
sub('(l===2?54:177)','(l===3?29:l===2?52:161)')
sub("ddddd".replace(/d/g,'').concat("seed=547"),'seed=547')
sub("WebGLRenderTarget(4,4,{type,generateMipmaps:true", "WebGLRenderTarget(4,4,{type:T.UnsignedByteType,colorSpace:T.SRGBColorSpace,generateMipmaps:true")
sub("original.call(this,shader,r)",`original.call(this,shader,r)
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',\`
 if(any(isnan(outgoingLight))||any(isinf(outgoingLight)))outgoingLight=diffuseColor.rgb*.28;
 outgoingLight=clamp(outgoingLight,vec3(0.),vec3(17.));
 #include <opaque_fragment>\`)`)
sub('49.4,81.76,.475,.048','47.1,85.2,.064,.052')
sub('-42.6,-81.1,-1.236,.172','22.5,-92.8,-.79,.359')
sub('-35.2,21.2,-1.052,.306','-30.7,27.3,-.835,.31')
sub('37.8,103.2,.221,.047','38.8,105.6,.163,.051')
sub('104,-47.7,1.684,.047','118.5,-56.1,1.798,.069')
sub("if(!i&&innerWidth/innerHeight<1.3)yaw=.55;","if(!i&&innerWidth/innerHeight<1.3)yaw=.065;")
sub("w*.84,.171,side>0?'Ⓜ   В Х О Д    '","w*.84,.171,side>0?'М   В Х О Д    '")
sub("label(u,1.866,1.178,.26,.37,'Ⓜ'","label(u,1.866,1.178,.26,.37,'М'")

sub("for(let j=0;j<7;j++)b(-1.03-j,.019,0,.523,.009,3.58,0xc3c0af,paint)",`for(let dy of [-.31,.31]){
 b(0,3.16+dy,-.053,.84,.038,.041,0x9a9d97,metal,1)
 for(let sx of [-.33,.33])b(sx,3.16+dy,-.083,.039,.046,.045,0xbabbb5,metal,1)
 }`)
sub("const contact=",read("curbs.js")+"\nconst contact=")
sub("b((i+.5)*len/n,.08,0,len/n-.009,.19,.23,pick([0x8c8781,0x9f9790,0x787778,0x908e8c]),mat,1)", "b((i+.5)*len/n,.078+.006*sin(i*95.67),.009*sin(i*12.2),len/n-.011,.192,.23,pick([0x968f85,0xa4a39f,0xa09c98,0x998f89]),concrete,1)")
sub("cylinder(x,4.89,z,.124,9.78,0x90918e,mat);cylinder(x,1.42,z,.191,2.84,0x9d9b93,mat)",`cylinder(x,4.89,z,.124,9.78,0xaeaead,concrete);cylinder(x,1.42,z,.191,2.84,0xbab6ad,concrete)
 for(let j=0;j<5;j++){b(0,.48+j*.38,.188,.12,.024,.046,0x696c69,metal,1)}
 b(0,3.69,-.125,.054,6.7,.03,0x393937,metal,1)
 for(let s of [-1,1]){
 b(s*.31,6.25,0,.43,.069,.072,0x333230,metal,1)
 for(let j=0;j<4;j++)b(s*.46,6.29+.059*j,0,.134,.036,.126,0x555149,metal,1)
 }`)
sub("let f=mod*(photo?0:sway)", "let f=mod*(photo?0:sway)")
sub("47.1,85.2,.064,.052","48.5,85.24,-.068,.061")
sub("-30.7,27.3,-.835,.31","-24.2,38.1,-.583,.294")
sub("118.5,-56.1,1.798,.069","119.2,-55.3,1.716,.054")
sub("22.5,-92.8,-.79,.359","21.1,-90.6,-.781,.402")
sub("let n=Math.ceil(len/1.13)","let n=Math.ceil(len/1.13)")
sub("tx=sign*(py<200?79:85)+off*.59","{tx=sign*(py<165?57:py<210?74:83)+off*.42;ty=max(py,i===6?171:152)}")
sub("if(region==='body')tx=xx*.845","if(region==='body'){tx=xx*.798;ty=max(py,i===6?162:126)}")
sub("if(region==='hand'){tx=sign*85+off*.46;ty=(i===6?377:364)+.56*(py-354)}","if(region==='hand'){tx=sign*(i===6?84:82)+off*.33;ty=(i===6?384:i===7?379:365)+.411*(py-354)}")
sub("tx=xx*.938;ty=min(top+88,py+2)","tx=clamp(xx*.917,-28,28);ty=min(top+86,py+2.44)")
sub("surface([[top+70,2,3,31],[top+61,5,6,31],[top+50,4,4,31],[top+46,1,1,31]],2,'face',side,5)","surface([[top+70,1,2,29],[top+64,3,5,30],[top+61,4,6,30],[top+53,4,5,30],[top+49,3,4,30],[top+46,1,1,30]],2,'face',side,9)")
sub("if(region==='neck'){tx*=.73;ty=106+(py-102)*.41+(i===6?22:0)}","if(region==='neck'){tx*=.69;ty=top+86+(py-98)*.146}")
sub("let off=d*rx,xx=ox*sign+off,zz=oz+rz*f","let off=d*rx,xx=ox*sign+off,zz=oz+rz*f")
sub("let v=py-top","let v=py-top;zz+=f<0?max(0,v-60)*.42:0")
sub("ty=top+17+min(25,abs(py-top)*.2)","ty=top+17+min(25,abs(py-top)*.2)")
sub("tx=sign*(py<450?34:39)+off*.74","tx=sign*(py<450?34:39)+off*.675")
sub("if(region==='shoe')tx=sign*42+off*.76","if(region==='shoe')tx=sign*41+off*.674")
sub("let wait=mode==='shop'?5:1.44","let wait=mode==='shop'?5:2.17")
sub(" let e=new T.Group();e.add(o);scene.add(e)",` let e=new T.Group();e.add(o);scene.add(e)
 let idx=citizens.length,ward=floor(idx/8)
 if(ward>0&&idx%3!==0){
 let tints=[0xffe9d0,0x8896af,0xb29187,0x77938b,0xa6bce8,0x876f67,0xa36b57,0x999590,0x818593,0xf0cdc9]
 let paint=C(tints[(ward+i*3)%10])
 let geo=g.clone(),col=geo.attributes.color,position=geo.attributes.position
 for(let r=0;r<col.count;r++){
 let py=691-position.getY(r)/k
 if(py<139||py>349)continue
 let w=clamp((py-138)/22,0,1)*clamp((350-py)/13,0,1)
 col.setXYZ(r,col.getX(r)*(1.+(paint.r-1)*w),col.getY(r)*(1.+(paint.g-1)*w),col.getZ(r)*(1.+(paint.b-1)*w))
 }
 o.geometry=geo
 }
 if(idx%4===1||idx%11===0){
 let c=idx%11===0?0x483426:idx%3?0x232429:0x5b5145,back=b[1]
 const pack=mesh(packShape,standard(c,.83),0,.215,-.165,back,true)
 let pocket=mesh(packPocket,standard(c,.73),0,.13,-.248,back,true)
 for(let s of [-1,1]){
 let strap=mesh(packStrap,pack.material,.128*s,.241,.004,back,false);strap.scale.set(.138,.21,.13);strap.rotation.y=PI/2
 }
 }
 `)
sub("function add(i,points",`const packShape=new RoundedBoxGeometry(.297,.394,.177,3,.071),packPocket=new RoundedBoxGeometry(.24,.19,.079,2,.034),packStrap=new T.TorusGeometry(1,.089,5,16)
 function add(i,points`)
sub("e.position.set(x,level(x,z)+.006,z)",`let dir=path?walk:0;
 if(path&&mode!=='cross'){
 for(let pass=0;pass<2;pass++){
 for(let [a,b,c,s,w,d] of solids){
 if(abs(a-x)>w+d+1||abs(b-z)>w+d+1)continue
 let xx=(x-a)*c+(z-b)*s,zz=(z-b)*c-(x-a)*s
 if(abs(xx)>w+.435||abs(zz)>d+.435)continue
 let ax=w+.435-abs(xx),az=d+.435-abs(zz)
 if(ax<az){ax*=Math.sign(xx||1);x+=c*ax;z+=s*ax}
 else{az*=Math.sign(zz||1);x-=s*az;z+=c*az}
 }
 }
 }
 e.position.set(x,level(x,z)+.004,z)`)
sub("return t=>{for(const c of citizens)animate(c,t)}",`return t=>{
 for(const c of citizens)animate(c,t)
 for(let i=0;i<citizens.length;i++){
 let c=citizens[i],p=c.e.position
 if(!c.e.visible)continue
 for(let j=0;j<i;j++){
 let o=citizens[j];if(!o.e.visible||(!c.path&&!o.path))continue
 let b=o.e.position,dx=p.x-b.x,dz=p.z-b.z,d=hypot(dx,dz)
 if(d>.86)continue
 let h=c.path?c:o,sign=c.path?1:-1,k=h.e.rotation.y,tx=cos(k),tz=-sin(k)
 let amount=sign*(dx*tx+dz*tz<0?-1:1)*(.86-d)*.83
 h.e.position.x+=tx*amount;h.e.position.z+=tz*amount
 }
 if(state==='walk'&&c.path){
 let dx=p.x-cam.position.x,dz=p.z-cam.position.z,d=hypot(dx,dz)
 if(d<1.5){let delta=(1.5-d)*.715;p.x+=delta*dx/max(.02,d);p.z+=delta*dz/max(.02,d)}
 }
 }
 }`)
sub("54.2,77,-.94","54.2,77,-.94")
sub("38.3,100,.25","35.85,102.4,.25")
sub("49.7,84.2,-2.43","51.6,84.65,-2.43")
sub("i*3+j*5)%8,p,(.12+.267*j+i*.391)%1+(j%2)","i*3+j*5)%8,p,(.184+.267*j+i*.391)%1+(j%2)")
sub("add(4,[[-100",`add(1,[[104,-47.9],[120,-57.85],[147,-76.45]],.145,1.36)
 add(6,[[103,-46.6],[126,-61.9],[143,-73]],1.3,1.13)
 add(4,[[109.7,-48.3]],0,0,-1.14)
 add(0,[[18,-99],[31,-104],[49,-104]],.29,1.18)
 add(7,[[18,-97],[28,-102],[41,-104]],1.34,1.35)
 add(6,[[43.7,118],[41.7,106],[42,97]],.16,1.2)
 add(4,[[-100`)
sub("48.5,85.24,-.068,.061","47.95,84.98,.045,.071")
sub("21.1,-90.6,-.781,.402","19.2,-90.1,-.833,.415")
sub("119.2,-55.3,1.716,.054","117.9,-54.9,1.858,.075")



sub("flush()\nconst drops=",read("finishing.js")+"\nflush()\nconst drops=")
sub("cylinder(x,1.78,z,.054,3.45,0xaeb3b5)","cylinder(x,1.78,z,.053,3.45,0xaeb3b5)")
sub("b(0,3.16,0,.985,.985,.057","b(0,3.16,.072,.985,.985,.057")
sub("label(0,3.16,.034","label(0,3.16,.105")
sub("3.16+dy,-.053","3.16+dy,.027")
sub("3.16+dy,-.083","3.16+dy,.005")
sub("19.2,-90.1,-.833,.415","16.1,-89.2,-.957,.442")
sub("38.8,105.6,.163,.051","40.1,105.2,.276,.042")
sub("117.9,-54.9,1.858,.075","114.85,-52.6,1.971,.074")
sub("47.95,84.98,.045,.071","48.05,84.97,.041,.066")
sub("add(7,[[18,-97],[28,-102],[41,-104]],1.34,1.35)","add(5,[[18,-97],[28,-102],[41,-104]],1.57,1.35)")
sub("add(6,[[43.7,118],[41.7,106],[42,97]],.16,1.2)","add(6,[[43.7,118],[42.5,106],[42,97]],.16,1.2)")
sub("let shadow=mesh(pl,blob,0,.015,0,e,false)","let shadow=mesh(pl,blob,0,.009,0,e,false)")
sub("shadow.scale.set(1.28,.92,1)","shadow.scale.set(1.05,.76,1)")
sub("let x=34+7*j","let x=34+7*j")
sub("let tx=xx*.91,ty=py","let tx=xx*.91,ty=py")
sub("if(role==1){","if(role==1){")


sub("const retail=[","const swingingDoors=[]\nconst retail=[")
sub(" let handle=centre-right*(door*.5-.153)",` const automatic=['mf','ac','ab','sr','du','ma','fi'].includes(code)&&!swingingDoors.some(d=>d.code===code)
 let handle=centre-right*(door*.5-.153)
 if(automatic){
 let pivot=new window.THREETmp.Group()
 pivot.position.copy(p(centre+right*door/2,rear+.092,.309));pivot.rotation.y=a;scene.add(pivot)
 const leaf=(u,y,v,w,h,d,material)=>{let part=mesh(unit,material,u,y,v,pivot,false);part.scale.set(w,h,d);return part}
 const trim=standard(frameTint,.35,.6),alu=standard(0xdddcd7,.28,.65)
 leaf(-right*door/2,1.12,0,door-.089,2.21,.02,standard(0x63717a,.17,.36,{transparent:true,opacity:.24,depthWrite:false}))
 for(let t of [.06,door-.06])leaf(-right*t,1.119,0,.052,2.21,.059,trim)
 for(let y of [.1,2.151])leaf(-right*door/2,y,0,door-.11,.092,.065,trim)
 leaf(-right*(door-.161),1.055,.142,.041,.758,.053,alu)
 for(let y of [.704,1.397])leaf(-right*(door-.161),y,.078,.04,.037,.169,alu)
 let infoCard=textureCanvas(194,224,(g,w,h)=>{g.fillStyle='#ede8db';g.fillRect(0,0,w,h);g.fillStyle='#173148';g.textAlign='center';g.font='bold 27px Arial';g.fillText(name,97,49,173);g.font='22px Arial';g.fillText('Ежедневно',97,106);g.fillText('ОТКРЫТО',97,173)})
 let note=mesh(pl,standard(0xffffff,.44,0,{map:infoCard,side:2}),-right*door/2,1.466,.032,pivot,false);note.scale.set(.31,.344,1)
 swingingDoors.push({code,pivot,a,right,p,centre,rear,door})
 }else{`.replace("new window.THREETmp.Group()","new Group()"))
sub("import * as T from 'three'", "import * as T from 'three'\nimport {Group} from 'three'")
sub(" decal(centre,1.774,rear+.105,.332,.443,schedule)"," decal(centre,1.774,rear+.105,.332,.443,schedule)\n }")
sub(" details(e,code,centre,sx,span,door,rear,right,frameTint)"," details(e,code,centre,sx,span,door,rear,right,frameTint)")
sub(" // Hydraulic closer, faceplate", " if(swingingDoors.some(d=>d.code===code&&d.p===p&&d.centre===centre))return\n // Hydraulic closer, faceplate")
swap(" add(1,[[94,-24]"," add(1,[[104,-47",` swingingDoors.forEach((d,i)=>{
 const {centre:u,p,rear:r,right:s}=d,pt=(a,b)=>{let h=p(u+a,r+b);return [h.x,h.z]}
 let route=[pt(s*4.5,3.16),pt(s*1.4,2.68),pt(-s*.14,1.74),pt(0,.56),pt(0,-.24)]
 add([6,0,2,3,5,1,4][i],route,(i*.217+.51)%1,1.15,0,'shop')
 citizens.at(-1).door=d
 })`)
sub("let p=path.getPointAt(u),f=path.getTangentAt(u)",`let p=path.getPointAt(u),f=path.getTangentAt(u)
 if(c.door){
 let d=c.door,reach=(1.-u)*len,amount=1.-T.MathUtils.smoothstep(reach,.98,2.24)
 if(ts>trip)amount=rev?0:1-T.MathUtils.smoothstep(min(ts-trip,trip+wait-ts),.1,1.55)
 d.pivot.rotation.y=d.a+d.right*amount*1.439
 if(!rev&&ts>trip+.14&&ts<trip+wait-.14){e.visible=false;return}
 }`)
sub("e.position.set(x,level(x,z)+.004,z)","e.position.set(x,level(x,z)+.004+(c.door?.129*(1-T.MathUtils.smoothstep(hypot(x-c.door.pivot.position.x,z-c.door.pivot.position.z),.61,1.13)):0),z)")
sub("for(let r of [0,7.45,8.13])","for(let r of [0,7.45,8.13])")
sub("hoop(48.9,88.22,.88)","hoop(46.1,85.27,.88)")
sub("[48.9,88.22,.88,[1,3]]","[46.1,85.27,.88,[1,3]]")

s=s.replaceAll('46.1,85.27,.88','46.52,80.44,-.682')
sub('e.position.set(x,level(x,z)+.004','e.position.set(x,level(x,z)+.004')

sub("let s=hypot(vx,vz),old=step;","let s=hypot(vx,vz),old=step;")
sub("let b=bPos.map", "let b=bPos.map")
sub("strap.scale.set(.138,.21,.13)","strap.scale.set(.114,.207,.112)")

sub("if(v.path&&v.distance<12)", "if(v.distance<12)")
sub("if(abs(X)>199||abs(Z)>199","if(abs(X)>221||abs(Z)>218")
sub("let mod=opts.motion/100","let mod=opts.cinema?opts.motion/100:0")
sub("let ev=.997","let ev=1.024")

sub("vec3 avg=(left+right+top+bottom)*.25;",`vec3 avg=(left+right+top+bottom)*.25;
 vec3 luma=vec3(.2126,.7152,.0722);
 vec2 gradient=vec2(dot(right-left,luma),dot(top-bottom,luma));
 vec2 side=vec2(gradient.y,-gradient.x)/(length(gradient)+.00005);
 vec3 edgeSamples=(texture2D(img,uv-side*.72*texel).rgb+texture2D(img,uv+side*.72*texel).rgb)*.5;
 c=mix(c,edgeSamples,.365*optics*smoothstep(.065,.28,length(gradient)));
 `)
sub("c=film(max(vec3(0.),c)*exposure);",`c=film(max(vec3(0.),c)*exposure);
 float lum=dot(c,vec3(.213,.715,.072));
 vec3 grade=vec3(.965,.985,1.01)+smoothstep(.1,.88,lum)*vec3(.064,.018,-.043);
 c=mix(c,c*grade,optics);
 `)
sub("float safeUV=", "float safeUV=")
sub("float coverage=min(.91,fres*(.006+.084*wetting+.196*filmLayer+.665*puddle))","float coverage=min(.91,fres*(.011+.101*wetting+.211*filmLayer+.677*puddle))")
sub("float puddle=smoothstep(.564,.598,heightField)","float puddle=smoothstep(.548,.576,heightField)")
sub("sway=0,lean=0","sway=0,lean=0")
sub("progress(93,'Первый кадр')","progress(93,'Подготовка освещения')")
html=html.replace('· <a href="LICENSE">Three.js</a>','· <a href="LICENSE">Three.js</a><br><a href="botany-cc0.txt" target="_blank">Растительность · CC0</a> · <a href="district.json" target="_blank">Окрестности · ODbL</a>')

sub('114.85,-52.6,1.971,.074','115.6,-51.28,1.959,.061')
sub('function add(i,points,start=0','const groundShade=blob.clone();groundShade.opacity=.355\n const print=blob.clone();print.opacity=.81\n const shoeMarks=new T.InstancedMesh(pl,print,256),shoePose=new T.Object3D()\n shoeMarks.frustumCulled=false;scene.add(shoeMarks)\n function add(i,points,start=0')
sub('let shadow=mesh(pl,blob,0,.009,0,e,false);shadow.rotation.x=-PI/2;shadow.scale.set(1.05,.76,1)','let shadow=mesh(pl,groundShade,0,.009,0,e,false);shadow.rotation.x=-PI/2;shadow.scale.set(1.02,.85,1)')
sub('citizens.push({e,b,o,k,points','citizens.push({feet:[{},{}],e,b,o,k,points')
sub('let knee=2*Math.acos','c.feet[j].z=(targetZ+16)*k;c.feet[j].lift=walk*lift\n let knee=2*Math.acos')
sub('for(const c of citizens)animate(c,t)','shoeMarks.count=0;for(const c of citizens)animate(c,t)')
sub('p.z+=delta*dz/max(.02,d)}\n }\n }','p.z+=delta*dz/max(.02,d)}\n }\n }\n for(let c of citizens){if(!c.e.visible||cam.position.distanceToSquared(c.e.position)>36**2)continue\n let a=c.e.rotation.y,p=c.e.position;for(let i=0;i<2;i++){let f=c.feet[i],dx=(i?44:-44)*c.k+c.b[0].position.x,dz=f.z,r=1-f.lift*.81;shoePose.position.set(p.x+cos(a)*dx+sin(a)*dz,p.y+.006,p.z-sin(a)*dx+cos(a)*dz);shoePose.rotation.set(-PI/2,a,0,"YXZ");shoePose.scale.set(.232*r,.398*r,1);shoePose.updateMatrix();shoeMarks.setMatrixAt(shoeMarks.count++,shoePose.matrix)}\n }\n shoeMarks.instanceMatrix.needsUpdate=true')
sub('add(4,[[109.7,-48.3]],0,0,-1.14)','add(4,[[109.25,-48.35]],0,0,-.66)')
sub('let bob=walk*(6*cos(2*pulse+PI)-10)','let bob=walk*(9*cos(2*pulse+PI)-17)')
sub('targetY=307+bob-49*lift*walk','targetY=308+bob-49*lift*walk')
sub('b[1].rotation.set(.047+walk*.04,-walk*.23*cos(pulse),.026*sin(v)+.037*walk*sin(pulse))','b[1].rotation.set(.028+.021*sin(offset)+walk*.04,-walk*.23*cos(pulse)+.113*(1-walk)*sin(.59*v),.026*sin(v)+.037*walk*sin(pulse))')
sub('b[n+4].rotation.x=-.21-.20*walk+.115*walk*cos(f*TAU)','b[n+4].rotation.x=-.21-.20*walk+.115*walk*cos(f*TAU)-(!path&&((floor(offset*10)+j)%4===0)?.84+.17*sin(.33*v):0)')

sub("stone=materialSet('paving',1.78,0xc4e6ff,2)","stone=materialSet('paving',5.26,0xcee5f6,2)")
sub('function busStop(x,z,a){',read('area.js')+'\nfunction busStop(x,z,a){')
sub(" label(2.36,2.26,.211", ` let mapPanel=label(2.36,1.54,-.048,1.384,1.846,vicinity,'#fff','white','bold',.13);mapPanel.rotation.y+=PI
 b(2.36,1.54,-.019,1.507,1.97,.05,0x535b5f,metal)
 for(let i of [-1,1]){
 b(2.36+i*.722,1.54,-.055,.045,1.942,.041,0x9ea6a9,metal,1)
 b(2.36,1.54+i*.943,-.055,1.459,.046,.041,0x9ea6a9,metal,1)
 }
 label(2.36,2.26,.211`)
sub('let dt=Math.max(0,(t-old)/1000);old=t','if(state==="panel"&&!capture&&t-old<95){requestAnimationFrame(loop);return}\n let dt=Math.max(0,(t-old)/1000);old=t')
sub("if(state!=='panel'&&state!=='photo')now+=Math.min(dt,.1)","if(state!=='panel'&&state!=='photo')now+=Math.min(dt,.1)")

sub(" count++;clock+=dt;if(clock>1){$('info').textContent=w+' × '+h+' · '+(hdr?'16 бит':'8 бит')+' · '+Math.round(count/clock)+' кадр/с';clock=count=0}",` if(state==='walk'){
 if(count<0){clock=count=0}
 else{count++;clock+=dt}
 if(clock>=1){$('info').textContent=w+' × '+h+' · '+(hdr?'16 бит':'8 бит')+' · '+Math.round(count/clock)+' кадр/с в движении';clock=count=0}
 }else if(state==='panel'&&count>=3&&clock>.38){
 $('info').textContent=w+' × '+h+' · '+(hdr?'16 бит':'8 бит')+' · '+Math.round(count/clock)+' кадр/с в движении';clock=count=0
 }`)
sub("w=Math.round(innerWidth*ratio);h=Math.round(innerHeight*ratio)","w=Math.round(innerWidth*ratio);h=Math.round(innerHeight*ratio)\n $('info').textContent=w+' × '+h+' · '+(hdr?'16 бит':'8 бит')")
sub(" state=mode\n for(let key", " state=mode\n if(mode==='walk'){count=-1;clock=0}\n for(let key")
sub('document.onpointerlockchange=()=>{if(!document.pointerLockElement', 'let suppressWarp=false\ndocument.onpointerlockchange=()=>{suppressWarp=!!document.pointerLockElement;if(!document.pointerLockElement')
sub(" let factor=(e.pointerType", " if(suppressWarp){suppressWarp=false;if(hypot(e.movementX,e.movementY)>80)return}\n let factor=(e.pointerType")
sub("if(state===\"panel\"&&!capture&&t-old<95)","if(state===\"panel\"&&!capture&&t-old<95)")
sub('quality:1,gi:true','quality:1,autoScale:true,gi:true')
sub("['gi','Непрямое освещение']", "['autoScale','Адаптивный масштаб (кроме Ультра)'],['gi','Непрямое освещение']")
sub('let w=0,h=0,adapt=1',`let w=0,h=0,adapt=1
// Hysteresis keeps a steady resolution when the GPU is near the target.
// Never change the requested preset or the fixed Ultra profile.
let relief=0,slowTime=0,fastTime=0,observed=0
function tuneFrame(dt){
 if(!opts.autoScale||opts.quality===2||state!=='walk'||dt<=0){slowTime=fastTime=observed=0;return}
 const sample=min(.2,dt)
 observed+= (sample-observed)*(1-exp(-sample*3))
 if(observed>1/25){slowTime+=sample;fastTime=0}
 else if(observed<1/43){fastTime+=sample;slowTime=0}
 else{slowTime=max(0,slowTime-sample);fastTime=0}
 if((slowTime>1.46&&relief<3)||(fastTime>5.2&&relief>0)){
 relief+=slowTime>1.46?1:-1;slowTime=fastTime=observed=0
 size();count=-1;clock=0
 }
}`)
sub('opts.res/100*(opts.quality===0?.8:1)','opts.res/100*(opts.quality===0?.8:1)*[1,.89,.775,.665][relief]')
sub('renderer.setSize(w,h,false);frame.samples=opts.quality>0?4:0',`renderer.setSize(w,h,false)
 const samples=opts.quality>0&&relief===0?4:0
 if(frame.samples!==samples){frame.dispose();frame.depthTexture=new T.DepthTexture(w,h);U.depth.value=frame.depthTexture;frame.samples=samples}`)
sub("if(['res','quality','fov'].includes(name)){if(name==='quality'){frame.dispose();frame.depthTexture=new T.DepthTexture(w,h)}size()}", "if(['res','quality','fov','autoScale'].includes(name)){relief=slowTime=fastTime=observed=0;size();frameNo=Math.max(6,Math.ceil(frameNo/60)*60)}")
sub('let m=[.32,.59,1.][opts.quality]','let m=[.32,.59,1.][opts.quality]*(relief?.74:1)')
sub('frameNo++%(opts.quality===0?5:1)===0','frameNo++%(opts.quality===0?5:relief?3:1)===0')
sub('frameNo%[6,3,2][opts.quality]===1','frameNo%(opts.quality===0?10:relief?6:[6,3,2][opts.quality])===1')
sub('if(opts.reflection&&(opts.quality>0||frameNo%2===1))','if(opts.reflection&&((opts.quality>0&&!relief)||frameNo%(relief>1?3:2)===1))')
sub('let dt=Math.max(0,(t-old)/1000);old=t','let dt=Math.max(0,(t-old)/1000);old=t;tuneFrame(dt)')
sub('let q=opts.quality,heading=cam.rotation.y','let q=relief>=2?0:opts.quality,heading=cam.rotation.y')
sub('let near=[13,19,29][opts.quality],med=[33,53,84][opts.quality]','let near=[13,19,29][opts.quality]*(relief>=2?.72:1),med=[33,53,84][opts.quality]*(relief>=2?.71:1)')
sub('e.visible=distance<[76,136,205][opts.quality]','e.visible=distance<(relief>1?71:[76,136,205][opts.quality])')

