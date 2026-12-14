swap(" if([3,7].includes(i))surface("," for(let side of [-1,1]){\n let n=side<0?3:9",read("hair.js"))
sub(' if(photo.z<-.5)diffuseColor.rgb=vec3(photo.xy,photo.w);if(photo.z>0.001){',`
 if(photo.z < -2.5){
   float fiber=photo.x*6.2831853+.047*sin(6.*photo.y+photo.w)+.037*sin(photo.x*43.+photo.y*4.);
   float k=sin(fiber*54.)*.14+sin(fiber*115.+photo.w)*.17+sin(fiber*202.)*.13+sin(fiber*325.)*.09;
   float gain=1.-smoothstep(.011,.039,fwidth(fiber));
   float weave=cos(photo.y*190.)*cos(220.*photo.x);
   diffuseColor.rgb=photo.z < -3.5?vec3(.98+.073*weave):vec3(1.+k*gain);
 }else if(photo.z<-.5)diffuseColor.rgb=vec3(photo.xy,photo.w);
 if(photo.z>0.001){`)
sub("if(ox>27)tx=mid+sign*(88+off*1.58)*wide",`if(ox>27)tx=mid+sign*(96+(zz-1)*2.15)*wide`)
sub("let blend=ox>27?.87:T.MathUtils.smoothstep(f,-.295,.24)*T.MathUtils.smoothstep(r,5,16)",`let blend=ox>27?.63:T.MathUtils.smoothstep(f,.035,.53)*T.MathUtils.smoothstep(r,5,16)`)
sub(" diffuseColor.rgb=mix(diffuseColor.rgb,faceTex,photo.z);"," diffuseColor.rgb=mix(vec3(.46,.25,.169),faceTex,photo.z);")
sub(" if(photo.z>0.001){"," if(photo.z>0.00001){")
sub("photoUV.push(tx/1254,1-y/1254,blend,","photoUV.push(tx/1254,1-y/1254,max(.001,blend),")
sub("}else if(region==='hand')photoUV.push",`}else if(region==='neck'){
   let c=.91-.27*T.MathUtils.smoothstep(py,top+79,top+109)
   photoUV.push(.483*c,.254*c,-1,.161*c)
 }else if(region==='hand')photoUV.push`)
sub("surface([[top+70,1,2,29],[top+64,3,5,30],[top+61,4,6,30],[top+53,4,5,30],[top+49,3,4,30],[top+46,1,1,30]],2,'face',side,9)",`surface([[70,1.1,1.6,29,1,.73],[67,2.4,3.3,29.5,1],[64,3.1,4.2,30,1],[60,3,5,30,0,.75],[57,2.6,5,30,-.4,.64],[53,3.5,5,31,-1,.87],[50,3,4.7,31,-1],[48,2,3.7,30,-1],[47,.2,1,30,-1]].map(([y,a,b,x,z,c=1])=>[top+y*s,a,b,x,z,c]),2,'face',side,12)`)
sub("g.setIndex(index);g.computeVertexNormals()\n return {g,skeleton,k}",`g.setIndex(index);g.computeVertexNormals()
 // Smooth the lighting across texture seams for neck, cheek, sleeve and trouser shells.
 let adjacent=new Map(),nn=g.attributes.normal,p=g.attributes.position,norm=V()
 for(let j=0;j<nn.count;j++){
   const h=[p.getX(j),p.getY(j),p.getZ(j)].map(a=>Math.round(a*1e5)).join(',')
   if(adjacent.has(h)){
    let l=adjacent.get(h)
    norm.set(nn.getX(j)+nn.getX(l),nn.getY(j)+nn.getY(l),nn.getZ(j)+nn.getZ(l)).normalize()
    nn.setXYZ(j,norm.x,norm.y,norm.z);nn.setXYZ(l,norm.x,norm.y,norm.z)
   }else adjacent.set(h,j)
 }
 return {g,skeleton,k}`)


// Reflective markings belong to the dynamic instanced batches, some outside grounds.
sub('let time={value:0}', 'const roadImage={value:reflect.texture}\nlet time={value:0}')
sub('refMap:{value:reflect.texture}', 'refMap:roadImage')
sub('grounds.visible=false;renderer.setRenderTarget(reflect);renderer.render(scene,mirror);grounds.visible=true', 'grounds.visible=false;roadImage.value=null;renderer.setRenderTarget(reflect);renderer.render(scene,mirror);roadImage.value=reflect.texture;grounds.visible=true')
sub('let bush=standard(0xb7b5b1,.81,.025,{map:tex.concrete_diff,normalMap:tex.concrete_nor','let bush=standard(0xfff4da,.41,.024,{normalMap:tex.concrete_nor')
sub('b(off,.18,i*.302,.297,.019,.297,0xeab64f,bush,1)',`b(off,.181,i*.302,.294,.021,.294,[(0xc89338),(0xb58535),(0xce9d44),(0xb48228)][(i+5+row*3)%4],bush,1)`)
sub('instance(plate,bush,h.x,.195,h.z,.018,.012,.018,0xe9c769,a,2)','instance(plate,bush,h.x,.195,h.z,.023,.012,.023,0xe9be65,a,2)')
sub('let fringe=[21,19,22,23,12,36,27,20,18,21,22,23,20,35,29,21]', 'let fringe=[15,14,15,16,12,36,21,14,15,16,14,16,17,35,19,15]')
sub('13*max(0,-f)+1.2*sin(a*9+look)+sin(a*14)','(28+7*cos(look))*max(0,-f)+(1.34*sin(a*13+look)+sin(a*21)+.81*cos(a*26)+2.2*sin(a*3+look))*(.87+.43*f)')
sub('hairline=max(0,57-61*f+11*sin(2*a+.4))','hairline=max(0,46-73*f+6*sin(2*a+.4))')
sub('let level=q*shade','let level=q*shade*(cap?1:long?.68:i===1?.56:i===6||i===2?.84:.69)')
sub('let radius=1+(long?4:1.5)*w+(cap?2.7:0)+extra','let radius=.38+(long?3.1:1.24)*w+(cap?2.7:0)+extra')
sub('return [x,height,z,(.66+.42*taper+.16*strand*taper)*(.87+.13*f),u,v]',`let clump=sin(a*7+look+v*3.7)+.47*cos(a*11+look+v)
   return [x,height,z,(.61+.46*taper+.22*strand*taper+.18*clump)*(.9+.10*f),u+.0047*clump,v]`)

sub('float k=sin(fiber*54.)*.14+sin(fiber*115.+photo.w)*.17+sin(fiber*202.)*.13+sin(fiber*325.)*.09;',`float k=sin(fiber*54.)*.081+sin(fiber*114.+photo.w)*.132+sin(fiber*203.)*.156+sin(fiber*345.)*.189;
   k+=sin(fiber*460.+1.27*cos(fiber*33.))*.104+cos(fiber*521.+cos(fiber*200.))*.164;`)
sub('float gain=1.-smoothstep(.011,.039,fwidth(fiber));','float gain=1.-smoothstep(.004,.019,fwidth(fiber));')
sub('vec3(1.+k*gain);','vec3(1.+k*gain+.123*sin(fiber*17.+photo.w));')
sub('let blend=ox>27?.63:T.MathUtils.smoothstep(f,.035,.53)*T.MathUtils.smoothstep(r,5,16)','let blend=ox>27?.12:T.MathUtils.smoothstep(f,-.02,.5)*T.MathUtils.smoothstep(r,5,16)')
sub('photoUV.push(tx/1254,1-y/1254,max(.001,blend),1-e/1254)',`if(ox>27){
  let edge=clamp(.84+.18*f-.39*exp(-((py-top-57)**2)/16-zz*zz/5),.31,1.1)
  photoUV.push(.51*edge,.234*edge,-1,.144*edge)
 }else if(back){
  let age=T.MathUtils.smoothstep(r,59,85)
  let factor=(.62+.36*abs(d))*(.74+.19*age)
  photoUV.push(.462*factor,.252*factor,-1,.165*factor)
 }else photoUV.push(tx/1254,1-y/1254,max(.001,blend),1-e/1254)`)
sub('let c=.91-.27*T.MathUtils.smoothstep(py,top+79,top+109)','let c=.70-.18*T.MathUtils.smoothstep(py,top+79,top+109)')
sub('if(region===\'body\'){tx=xx*.798;ty=max(py,i===6?162:126)}',"if(region==='body'){tx=xx*.69;ty=max(py,i===6?162:121)}")
sub('138,69*w,34],[120,39,31],[110,20,22]', '138,69*w,34],[125,46,33],[119,28,27],[113,23,21,0,-2,.73],[110,20,19,0,-2,.71]')
sub('surface([[152,26,21,0,-5,.71],[132,21,20,0,-5,.69],[113,19,18,0,-6,.52],[99,18,16,0,-6,.49],[85,17,16,0,-6,.48]]','surface([[148,25,21,0,-4,.71],[129,22,21,0,-4,.84],[114,21,20,0,-5,.82],[100,20,19,0,-5,.77],[79,19,18,0,-5,.68]]')
sub('photoUV.push(.38+.11*f,.221+.08*f,-1,.167+.058*f)','photoUV.push(.399+.072*f,.205+.047*f,-1,.133+.041*f)')


sub('if(receding)hairline=max(0,46-73*f+6*sin(2*a+.4))','if(receding)hairline=clamp(39-57*f+3*sin(2*a+.4),0,77)')
sub('let r=Math.sqrt(max(0,1-((y-34)/36)**2))','let r=Math.sqrt(max(.00001,1-((y-34)/36)**2))+(receding?.061:.024)*T.MathUtils.smoothstep(y,-2,10)')
sub('let factor=(.62+.36*abs(d))*(.74+.19*age)\n  photoUV.push(.462*factor,.252*factor,-1,.165*factor)',`let factor=(.74+.28*abs(d))*(.74+.19*age)
  let fall=T.MathUtils.smoothstep(r,44+17*abs(f),68+17*abs(f))
  const headColor=C([0x513d34,0xac865d,0x91877f,0x382418,0x867364,0x29272b,0xb9b29f,0x4a342c,0x683b22,0x32231f,0x352a22,0x68482f,0x322826,0x282530,0x6b4738,0xbd9167][i+(alt?8:0)])
  headColor.lerp(new T.Color(.465,.237,.157),fall).multiplyScalar(factor)
  photoUV.push(headColor.r,headColor.g,-1,headColor.b)`)
sub('let height=y-(1-v)*(lift+lift*wave*r)-1','let height=y-(1-v)*(lift+lift*wave*r)-1+(cap?0:taper*1.49*strand)')
sub('let x=r*(32+radius)*d','let x=r*(32+radius)*d+(!cap&&i!==1?sin(look)*6*(1.-v)*r:0)')
sub('let curl=sin(v*8+wave+look)*v*(look===11?6:3)','let curl=sin(v*10+wave+look)*v*(look===11?6:3)')
sub('let x=(35+4*w)*dx+curl+radius*sin(a),z=37*dz-5-10*w+radius*cos(a)','let x=(35+6*w)*dx+curl+radius*sin(a),z=37*dz-4+(-4+wave*9)*w+radius*cos(a)')
sub('cut=max(cut,.149);',`cut=max(cut,.149);
    // Restore leaf coverage beyond the middle mesh range. Use eye depth rather than
    // derivative alone so the higher resolution presets retain the same silhouette.
    float farWeight=smoothstep(61.,152.,1./gl_FragCoord.w);
    cut=mix(cut,.093,farWeight);
    diffuseColor.rgb=mix(diffuseColor.rgb,max(vec3(.041,.070,.021),diffuseColor.rgb)*.84,farWeight*.64);`)
sub('let l=len*(lod===2?(j>1?.80:.86):lod===1?(second?.765:.842):.949)', 'let l=len*(lod===2?(j>1?.95:.93):lod===1?(second?.795:.868):.949)')
sub('let width=l*R(.72,.97)','let width=l*R(.72,.97)*(lod===2?1.065:1)')


sub('patchHair(56,15,tuft)','if(!receding)patchHair(56,15,tuft)')
sub('let fall=T.MathUtils.smoothstep(r,44+17*abs(f),68+17*abs(f))',`let fall=T.MathUtils.smoothstep(r,44+17*abs(f),68+17*abs(f))
  if(i===4&&!alt)fall=max(fall,1-T.MathUtils.smoothstep(r,6+10*abs(d),23+10*abs(d)))`)
sub("else photoUV.push(0,0,0,0)\n\n\n Vtx.push(xx*k,(691-py)*k,zz*k)",`else {
  let seam=1-T.MathUtils.smoothstep(abs(f),.0,.47)
  let mx=alt?lineup[i][0]/1536:cx/2172
  photoUV.push(2*mx-uv[uv.length-2],uv[uv.length-1]+(back?1:-1)*(alt?511/1024:.5),0,seam*.5)
 }
 let hem=region==='collar'?(max(f,0)**2*14-4*max(-f,0)):0
 Vtx.push(xx*k,(691-py-hem)*k,zz*k)`)
sub(' if(photo.z < -2.5){',`
 if(abs(photo.z)<.00001){
    vec3 otherSide=texture2D(map,photo.xy).rgb;
    diffuseColor.rgb=mix(diffuseColor.rgb,otherSide,photo.w);
    vec2 uvFine=vMapUv*vec2(1583.,2307.);
    float wool=fract(52.982*fract(dot(floor(uvFine),vec2(.06711056,.00583715))))-.5;
    diffuseColor.rgb*=1.+.151*wool*(1.-smoothstep(.56,3.,length(fwidth(uvFine))));
 }
 if(photo.z < -2.5){`)
sub("if(region==='neck'){tx*=.59;",`if(region==='collar'){tx=(xx>0?1:-1)*(34+abs(xx)*.57);ty=py+43}
 if(region==='neck'){tx*=.59;`)
sub("surface([[383,54,26]",`if(i!==6)surface([[135,42,34,0,-4,.73],[128,36,33,0,-5,.92],[119,32,30,0,-6],[110,30,28,0,-6],[108,29,27,0,-6,.96],[108,27,26,0,-6,.87],[111,23,23,0,-6,.52],[125,21,20,0,-5,.38]],1,'collar',1,19)
 surface([[383,54,26]`)
sub("if(i!==6)surface([[135", "if(i!==6&&i!==4&&i!==1)surface([[135")



sub('if(!receding)patchHair(56,15,tuft)',`if(!receding)patchHair(56,15,tuft)
 else {
  // Closely cropped grey hair follows the actual skull rings behind a receding hairline.
  patchHair(47,17,(u,v)=>{
   let a=1.07+u*(TAU-2.14),f=cos(a),d=sin(a)
   let t=T.MathUtils.smoothstep(min(u,1-u),0,.19)
   let minY=5+28*(1-t)+2.4*sin(a*7)
   let y=minY+(41+32*t-minY)*v
   let j=skull.findIndex(p=>p[0]<=y),p=skull[j-1],b=skull[j],q=(p[0]-y)/(p[0]-b[0])
   let w=p[1]+(b[1]-p[1])*q,h=p[2]+(b[2]-p[2])*q,z=(p[4]||0)*(1-q)+(b[4]||0)*q
   let thick=.41+1.03*sin(v*PI)
   let edge=.3+.61*(1.-sin(v*PI))
   return [(w+thick)*d,y,z+(h+thick)*f+(f<0?max(0,y-59)*.4:0),1.21+edge+.12*cos(11*a),u*.55,v]
  })
 }`)

