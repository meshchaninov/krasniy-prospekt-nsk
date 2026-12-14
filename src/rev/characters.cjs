// Project matching left/right likenesses onto the ear, cheek, jaw, hair and nape.
sub('const files=[',"const files=['profiles.webp',")
sub('photoUV=[],colors=[]','photoUV=[],profileUV=[],colors=[]')
sub("g.setAttribute('featuresUV'","g.setAttribute('profileUV',new T.Float32BufferAttribute(profileUV,3));g.setAttribute('featuresUV'")
sub(' function makeCitizen(i,alt=false){',` // tragus center, pinna top/end, eye x/y, chin y, crown y, nape x
 const profileAnchor=[
 [195,144,215,75,156,286,9,244],[493,148,215,381,159,281,22,523],[817,140,219,695,150,281,10,869],[1117,153,216,1005,154,280,11,1094],
 [197,444,519,74,452,580,326,245],[519,451,520,405,452,582,315,552],[816,456,535,699,458,584,323,845],[1122,449,516,1010,453,579,322,1095],
 [200,760,834,78,768,911,631,243],[501,770,836,383,778,900,651,529],[829,758,837,696,765,901,629,869],[1118,767,837,1010,772,893,633,1080],
 [196,1064,1138,75,1076,1222,942,243],[518,1074,1145,405,1081,1217,944,550],[815,1085,1160,696,1083,1207,952,828],[1131,1075,1142,1012,1085,1207,951,1104]
 ]
 function makeCitizen(i,alt=false){
 const identity=i+(alt?8:0),[ear,helix,lobe,eye,orbit,chin,crown,nape]=profileAnchor[identity]
 const step=T.MathUtils.smoothstep
 function profile(x,y,w){profileUV.push(x/1254,1-y/1254,w)}`)
sub(' let y=r<47?',` let isEar=ox>27
 let profileY=r<47?crown+7+(orbit-crown-7)*(r/47):orbit+(chin-orbit)*min(1,(r-47)/45)
 let profileX=ear-zz*(ear-eye)/34
 if(isEar){
    profile(ear-(zz+.1)*4.19-.33*(r-57),helix+1+(lobe-helix-2)*(r-47)/23,.96)
 }else{
    // Avoid sampling a second eye or a second ear behind the physical pinna.
    let reach=step(r,60,83),behind=step(-f,0,.73)
    let weight=(1-step(f,.34,.797))*(1-.36*behind)*(1-step(-f,.63,1))
    let jaw=step(r,77,92)*(1-step(f,.0,.87))
    profileX=clamp(profileX,eye+18-11*reach,ear+47-32*reach)
    if(r>46&&r<71&&abs(zz)<7)profileX=ear-zz*3.61
    profileX=min(profileX,ear+44-max(0,ear-nape+20)*reach)
    profile(profileX,min(chin-4,profileY-5*jaw),weight)
 }
 let y=r<47?`)
sub('let blend=ox>27?.12:T.MathUtils.smoothstep(f,-.02,.5)*T.MathUtils.smoothstep(r,5,16)','let blend=ox>27?.12:step(f,.03,.45)*step(r,3,12)')
sub('let c=.70-.18*T.MathUtils.smoothstep(py,top+79,top+109)',`let c=.58+.18*step(py,top+78,top+98)
   let reach=clamp((py-top-77)/36,0,1)
   profile(nape-22-25*f,chin-13+reach*29,.87)`)
sub(" let hem=region==='collar'?",` if(region!=='neck'&&region!=='face')profileUV.push(0,0,0)
 let hem=region==='collar'?`)
sub("let shadow=shade*(.94+.06*abs(f));",`let shadow=shade*(.94+.06*abs(f))
 if(region==='face'&&ox<=27)shadow*=1-.38*step(py,top+76*s,top+93*s)*(1-step(f,.23,.92))
 if(region==='neck')shadow*=.83-.18*max(0,f)+.1*step(py,top+86,top+112)
 if(region==='face'&&ox>27)shadow=.94-.24*max(0,-d*sign);
 `)

sub('photoUV.push(a,b,cap?-4:-3,look)',`photoUV.push(a,b,cap?-4:-3,look)
     let ys=clamp(dy,0,46)
     let ys2=clamp(ys/46,0,1)
     let sx=ear-clamp(dz,-19,21)*2.36
     let sy=crown+14+(orbit-crown-27)*ys2
     profile(sx,sy,cap?0:(.47+.28*step(abs(dx),8,28))*(1-step(dy,39,65)))`)
sub("s.uniforms.features={value:tex.portraits};","s.uniforms.profileAtlas={value:tex.profiles};s.uniforms.features={value:tex.portraits};")
sub("attribute vec4 featuresUV;","attribute vec3 profileUV; varying vec3 portraitSide; attribute vec4 featuresUV;")
sub(' photo=featuresUV;', ' portraitSide=profileUV; photo=featuresUV;')
sub('uniform sampler2D features;', 'uniform sampler2D profileAtlas; varying vec3 portraitSide; uniform sampler2D features;')
sub("diffuseColor.rgb=mix(vec3(.46,.25,.169),faceTex,photo.z);",`diffuseColor.rgb=mix(vec3(.46,.25,.169),faceTex,photo.z);
 }
 if(portraitSide.z>.00001){
   vec3 other=texture2D(profileAtlas,portraitSide.xy).rgb;
   if(photo.z < -2.5){
     vec3 hair=other/max(vColor.rgb,vec3(.002));
     diffuseColor.rgb*=mix(vec3(1.),clamp(hair,.26,4.1),portraitSide.z);
   }else diffuseColor.rgb=mix(diffuseColor.rgb,other,portraitSide.z);`)
sub("let hairline=fringe+", "let hairline=fringe-(cap?0:8)+")
sub("let x=r*(32+radius)*d",`if(!cap)radius-=1.8*step(v,.8,1)
   let x=r*(32+radius)*d`)
sub("let height=y-(1-v)*(lift+lift*wave*r)-1","let height=y-(1-v)*(lift+lift*wave*r)-1+(cap?0:2.1*step(v,.82,1))")
sub("if(region==='collar'){tx=(xx>0?1:-1)*(34+abs(xx)*.57);ty=py+43}","if(region==='collar'){tx=(xx>0?1:-1)*(39+abs(xx)*.42);ty=py+52}")

// Fit shoulders and open collars below each character's jaw.
sub("[151,78*w,38],[138,69*w,34],[125,46,33],[119,28,27],[113,23,21,0,-2,.73],[110,20,19,0,-2,.71]],1,'body',1,18)",`[153,78*w,38],[143,69*w,35],[136,48,30],[132,33,26],[129,26,23,0,-3,.89],[128,22,21,0,-3,.72],[130,17,18,0,-3,.51]],1,'body',1,26)`)
swap(" if(i!==6&&i!==4&&i!==1)surface([[135"," surface([[383,54",` const hoody=[1,3,5,8,11,13].includes(identity)
 if(identity!==6){
 let up=hoody?5:0
 surface([[143,44+up,35,0,-6,.68],[137,40+up,35,0,-6,.86],[130,37+up,32,0,-6,.92],[121,34+up,31,0,-6],[115,32+up,29,0,-6],[114,30+up,28,0,-6,.87],[114,28+up,27,0,-6,.72],[117,26,25,0,-6,.58],[130,24,23,0,-6,.44],[139,22,20,0,-5,.37]],1,'collar',1,23)
 }`)
sub("let off=d*rx,xx=ox*sign+off,zz=oz+rz*f",`if(region==='collar'){
   let open=[.65,.74,.34,.75,.52,.51,.41,.64,.72,.65,.4,.78,.56,.5,.4,.47][identity]+.08*step(py,125,141)
   a=back?a:Math.sign(a)*(open+abs(a)*(1-open/(.5*PI)))
   f=cos(a);d=sin(a)
 }
 let off=d*rx,xx=ox*sign+off,zz=oz+rz*f
 if(region==='collar'){
   zz+=4.8*max(0,f)+.93*sin(11*a+py*.08)
   xx+=d*.97*sin(py*.31+f*3)
 }
 if(region==='body'&&py<171)zz+=2*max(f,0)*step(py,128,154)`)
sub("if(row&&j){let n=start+row",`if(row&&j&&!(region==='collar'&&!back&&j===12)){let n=start+row`)
sub("if(region==='body'){tx=xx*.69;ty=max(py,i===6?162:121)}",`if(region==='body'){
   tx=xx*(.71+.118*(1.-step(py,131,176)))
   let edge=[142,148,146,148,145,139,174,153,138,151,151,150,133,149,152,145][identity]
   ty=py+(edge-128)*(1-step(py,128,201))
   if(back)ty=max(ty,153)
 }`)
sub("let hem=region==='collar'?(max(f,0)**2*14-4*max(-f,0)):0",`let drop=i===6?20:i===7||i===4||i===3?6:0
 let hem=region==='collar'?drop+max(f,0)**2*(hoody?32:26)-6*max(-f,0):region==='body'?(1-step(py,128,160))*(drop+max(f,0)**3*9-4*max(-f,0)):0`)
sub("if(region==='neck')shadow*=.83-.18*max(0,f)+.1*step(py,top+86,top+112)",`if(region==='neck')shadow*=.92-.23*max(0,f)+.1*step(py,top+86,top+112)
 if(region==='body')shadow*=.83+.17*step(py,129,151)`)
sub("surface([[148,25,21,0,-4,.71],[129,22,21,0,-4,.84],[114,21,20,0,-5,.82],[100,20,19,0,-5,.77],[79,19,18,0,-5,.68]],2,'neck')",`surface([[166,30,29,0,-3,.62],[153,27,26,0,-4,.72],[143,24,24,0,-4,.89],[135,22,22,0,-4,.96],[125,20.8,21,0,-4],[117,20,20,0,-4],[107,20.2,20,0,-4,.94],[96,20.8,21,0,-4,.87],[83,21,22,0,-4,.80]],2,'neck',1,19)`)
sub("if(region==='body'){m=0;t=clamp((348-py)/92,0,1)}",`if(region==='body'){m=0;t=clamp((348-py)/92,0,1)}
 if(region==='neck'){m=1;t=1-step(py,top+80,135)}
 if(region==='collar'){m=1;t=.16*(1-step(py,110,134))}`)
sub("if(region==='face'&&ox<=27)shadow*=1-.38*step(py,top+76*s,top+93*s)*(1-step(f,.23,.92))",`if(region==='face'&&ox<=27)shadow*=1-.54*step(py,top+72*s,top+92*s)*(1-step(f,.29,.89))`)
sub("let skull=[[92,8,8,0,19],[89,15,18,0,12],[84,22,26,0,5],[79,24,31,0,1],[75,25,33]",`let skull=[[94,13,14,0,9],[92,17,21,0,8],[89,20,26,0,5],[84,22,29,0,3],[79,24,31,0,1],[75,25,33]`)
sub("let v=(py-top)/(i===6?.88:1);zz+=f<0?max(0,v-59)*.4:0",`let v=(py-top)/(i===6?.88:1);zz+=f<0?max(0,v-59)*.4:0
 if(ox>27){zz+=1.57*sign*d;xx-=sign*.71*f}
 else if(v>70){xx*=1-.056*step(v,71,92)*(1-step(f,.19,.85))}`)
sub("let tx=mid+clamp(xx*wide*3.07", "y=min(y,jaw-1);let tx=mid+clamp(xx*wide*3.07")
sub("let weight=(1-step(f,.34,.797))", "let weight=(1-step(f,.31,.766))")
sub("if(r>46&&r<71&&abs(zz)<7)profileX=ear-zz*3.61", "if(r>43&&r<73&&abs(zz)<12)profileX=ear-zz*4.05")
sub("let sx=ear-clamp(dz,-19,21)*2.36","let sx=ear+13-clamp(dz,-19,21)*2.13+dx*.51")
sub("let sy=crown+14+(orbit-crown-27)*ys2","let sy=crown+20+(orbit-crown-35)*ys2+.63*dx")
sub("profile(sx,sy,cap?0:(.47+.28*step(abs(dx),8,28))*(1-step(dy,39,65)))","profile(sx,sy,cap?0:(.18+.59*step(abs(dx),8,28))*(1-step(dy,35,58)))")
sub("let clump=sin(a*7+look+v*3.7)",`if(!cap&&height>0&&height<82){
    let j=skull.findIndex(p=>p[0]<=height),p=skull[j-1],b=skull[j],q=(p[0]-height)/(p[0]-b[0])
    let w=p[1]+(b[1]-p[1])*q,h=p[2]+(b[2]-p[2])*q,oz=(p[4]||0)*(1-q)+(b[4]||0)*q
    let coat=(long?3:1.2)+.91*strand
    let rim=step(v,.51,.97)
    x+=((w+coat)*d-x)*rim
    z+=(oz+(h+coat)*f+(f<0?max(0,height-59)*.4:0)-z)*rim
   }
   let clump=sin(a*7+look+v*3.7)`)
sub("let y=-2+(hairline+2)*v","let y=-2+(max(6,hairline)+2)*v")
sub("let length=({3:154,7:102,11:139,14:91,15:144})","let length=({3:137,7:103,11:126,14:91,15:131})")

sub("let y=start[1]+(length+6*wave-start[1])*v","let y=start[1]+(length+11*wave-start[1])*v")
sub("let radius=6.87*r","let radius=6.32*r")
sub("let x=(35+6*w)*dx+curl+radius*sin(a),z=37*dz-4+(-4+wave*9)*w+radius*cos(a)","let x=(35+2*w)*dx+curl+radius*sin(a),z=37*dz-5-3*w+radius*cos(a)+curl*.78")
sub("ids.push(2,0,0,0);weights.push(1,0,0,0)","let rest=long?.71*step(dy,77,147):0;ids.push(2,1,0,0);weights.push(1-rest,rest,0,0)")


// Keep the paving square and crown clear of the 157/1 doorway.
sub('[-112,29.75,8.17,0,1.2]','[-112,34.34,8.17,0,1.2]')
// Blend the sleeve root into the torso in bind space so the shoulder
// does not lift clear of the clavicle when the forearm swings up.
sub("[157,22,27,76],[144,18,20,70],[136,10,15,62],[133,5,8,57]],n+3,'arm',side)",`[164,22,27,77],[157,21,26,74],[150,18,23,71],[146,14,19,68],[144,10,15,64],[144,4,8,58],[146,.5,1,57]],n+3,'arm',side,14)`)
sub("ids.push(m,t?m+1:0,0,0);weights.push(1-t,t,0,0)",`if(region==='arm'&&py<185){
   let h=step(py+5*d*sign,144,182)
   ids.push(1,bone,0,0);weights.push(1-h,h,0,0)
 }else {ids.push(m,t?m+1:0,0,0);weights.push(1-t,t,0,0)}`)
sub('let drop=i===6?20:i===7||i===4||i===3?6:0','let drop=i===6?16:i===7||i===4||i===3?1:-6')
sub("if(region==='neck')shadow*=.92-.23*max(0,f)+.1*step(py,top+86,top+112)",`if(region==='neck'){
   let tendon=exp(-((abs(d)-.45+.011*(py-top-101))**2)*72)
   shadow*=(.83+.134*tendon+.16*step(py,top+90,top+110))*(1-.48*max(f,0)*(1-step(py,top+89,top+108)))
 }`)
sub('profile(nape-22-25*f,chin-13+reach*29,.87)','profile(nape-29-31*f,chin-15+reach*31,.95)')
sub('profile(sx,sy,cap?0:(.18+.59*step(abs(dx),8,28))*(1-step(dy,35,58)))','profile(sx,sy,cap?0:(.14+.51*step(abs(dx),8,28))*(1-step(dy,35,58)))')
sub('let tx=mid+clamp(xx*wide*3.07','let tx=mid+clamp(xx*wide*3.07')
sub('let hairline=fringe-(cap?0:8)+','let hairline=fringe-(cap?0:identity===10||identity===0?2:7)+')
sub("let coat=(long?3:1.2)+.91*strand","let coat=(long?3:1.4)+.77*strand")
sub("let rim=step(v,.51,.97)","let rim=step(v,.38,.85)")
sub("let y=r<47?a+4+(e-a-4)*r/47:", "let y=r<47?a+8+(e-a-8)*r/47:")
// Fit a relaxed hand or phone grip in the wrist's actual reference frame.
sub("function makeCitizen(i,alt=false)","function makeCitizen(i,alt=false,gripping=false)")
const act=s.match(/ const activity=mode==="bench".*/)[0]
s=s.replace(act,"")
sub(" const key=i+(alt?8:0)",act+"\n const key=i+(alt?8:0)+(activity===1?16:0)")
sub("avatars.set(key,makeCitizen(i,alt))","avatars.set(key,makeCitizen(i,alt,activity===1))")
swap(" surface([[385,7,11,85"," }\n let g=new T.BufferGeometry()",`
 if(gripping&&side===-1){
    let align=new T.Euler(.897,.008,-.09)
    const point=(x,y,z)=>V(x*.001,y*.001,z*.001).applyEuler(align).add(V(.03,-.068,.019))
    function digit(path,radii,thumb=false){
      let start=Vtx.length/3
      for(let u=0;u<path.length;u++){
       let center=path[u],axis=path[min(u+1,path.length-1)].clone().sub(path[max(0,u-1)]).normalize()
       let right=V().crossVectors(axis,V(.13,.34,.95)).normalize(),back=V().crossVectors(axis,right)
       for(let t=0;t<=10;t++){
          let a=t*TAU/10,p=center.clone().addScaledVector(right,.001*radii[u]*cos(a)).addScaledVector(back,.001*radii[u]*sin(a)*(thumb?.9:.94))
          Vtx.push(-86*k+p.x,337*k+p.y,p.z)
          let shadow=(.85+.11*cos(a)+.07*sin(a))*(u===2?.89:1)
          uv.push(0,0);profileUV.push(0,0,0);photoUV.push(.44,.219,-1,.15)
          ids.push(8,0,0,0);weights.push(1,0,0,0);colors.push(shadow,shadow,shadow)
          let j=start+u*11+t
          if(u&&t)index.push(j-12,j-11,j,j-12,j,j-1)
       }
      }
    }
    digit([V(0,.012,0),V(-.004,-.022,.009),point(-43,2,-18),point(-46,-2,-6),point(-46,-7,2)],[23,25,21,14,8])
    for(let f=0;f<4;f++){
       let y=24-16.2*f,len=[-4,1,-4,-15][f],r=1.-.05*f
       digit([point(-43,y*.55,-18),point(-48,y*.87,-6),point(-44,y,7),point(-31,y,13),point(len-7,y-3,12),point(len-2,y-4,11),point(len,y-4,10)],[10,9.8,8.35,7.88,7,5,1.35].map(a=>a*r))
    }
    digit([point(-41,3,-26),point(-36,16,-22),point(-27,24,-16),point(-15,27,-14),point(-11,28,-14)],[16,13,10,9,1.2],true)
 }else{
  surface([[385,7,11,85,4],[378,10,14,85,5],[369,11,14,86,4],[365,11,12,86,2],[354,10,11,86]],n+5,'hand',side,12)
  surface([[389,.51,.61,74,14],[387,2.9,3.1,74,15],[380,4,4,76,16],[375,4.6,5,77,13],[368,6,7,79,9]],n+5,'hand',side,9)
  for(let r=0;r<4;r++){
    let a=[396,400,403,401][r],z=r*6.16-5
    surface([[a,.65,.75,77,z+1],[a-1,2.39,2.33,78,z+1],[a-4,2.9,2.78,80,z+.5],[a-8,3.18,2.87,82,z],[387,3.45,3.11,84,z],[384,3.72,3.36,85,z],[378,4,3.7,86,z]],n+5,'hand',side,8)
  }
 }
`)

