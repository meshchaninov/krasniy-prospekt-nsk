{
 // All three surfaces share a curve through the occiput. A narrow overlap
 // nests the upper neck inside the skull, then the skull inside the neck.
 sub(" if(back&&region==='face')steps=14"," if(back&&region==='face')steps=identity===4?28:14")
 sub(" function surface(rows,bone,region='body',sign=1,steps=10){",`
 function nape29(y,d,f,x,z,layer,thickness=0){
  const u=step(y,53,87)
  let w=step(-f,.045,.53)
  if(layer===1)w*=step(y,62,75)*(1-step(y,84,93))
  else w*=step(y,54,63)*(1-step(y,87,94))
  const inset=layer===1?-1.63*(1-step(y,72,82)):layer===0?-2.1*step(y,77,86):thickness
  const rx=29.36-9.1*u+inset,rz=35.42-15.4*u+inset
  return [x+(rx*d-x)*w,z+(-4*u+rz*f-z)*w]
 }
 function surface(rows,bone,region='body',sign=1,steps=10){`)
 sub(" if(region==='body'&&bone===1){\n  // Hems, armholes",` if(identity===4&&back&&(region==='neck'||region==='face'&&ox<27)){
  ;[xx,zz]=nape29(py-top,d,f,xx,zz,region==='neck'?1:0)
 }
 if(region==='body'&&bone===1){
  // Hems, armholes`)
 sub('  photoUV.push(headColor.r,headColor.g,-1,headColor.b)',`  if(identity===4){
   uv[uv.length-2]=f
   uv[uv.length-1]=r
  }
  photoUV.push(headColor.r,headColor.g,identity===4?-1.304:-1,headColor.b)`)
 sub('1-y/1254,-1.234,[2,4,6,10,14].includes(identity)?1:.42)', '1-y/1254,-1.234,identity===4?1+.2*step(-f,.043,.493):[2,6,10,14].includes(identity)?1:.42)')
 sub('  const top=5+28*(1-t)+2.4*sin(7*a)',`  const top=1.24+31*(1-t)+1.13*sin(7*a)`)
 sub('  const cut=41+18*t+10*rear+fleck*(.31+.69*t)',`  const cut=41+16*t+13*rear+fleck*(.26+.377*t)`)
 sub('  const thick=.29+high*(.994+.449*bend)-.49*thin-.181*(1-t)',`  const thick=.41+high*(.912+.358*bend)-.697*thin-.777*(1-step(min(u,1-u),0,.065))`)
 sub('  return [(w+thick)*d,y,z+(h+thick)*f+nape,gloss,u*.55,v]',`  const x0=(w+thick)*d,z0=z+(h+thick)*f+nape
  const [xp,zp]=nape29(y,d,f,x0,z0,2,thick)
  return [xp,y,zp,gloss,u*.55,v]`)
 sub('   if(b.getX(n)!==2)continue\n   let x=p.getX(n)/k,y=(691-p.getY(n)/k-top)/vertical,z=p.getZ(n)/k',`   if(b.getX(n)!==2){
    if(look===4&&abs(face.getZ(n)+1.234)<.001){
     const y=691-p.getY(n)/k-top
     const w=step(face.getW(n),1,1.19)*(1-step(y,84,101))
     p.setX(n,p.getX(n)*(1+w*width))
    }
    continue
   }
   let x=p.getX(n)/k,y=(691-p.getY(n)/k-top)/vertical,z=p.getZ(n)/k`)
 sub('const last=(receding?r?1.036:.634:r?.887:.596)+.049*sin(1.91*seed)','const last=(receding?r?.972:.634:r?.887:.596)+.049*sin(1.91*seed)')
 sub('const lift=(receding?.55:1.05)','const lift=(receding?.407:1.05)')
 sub('let side=root+sweep+width*edge*(.64+.34*lobe-.58*tip)','let side=root+sweep+width*edge*(.64+.34*lobe-(receding?.634:.58)*tip)')
 // The skin and cropped bundles converge on the same diffuse value before
 // the individual tips disappear beneath the scalp. Mix after the portrait
 // projection and compensate for the different vertex colours on each.
 sub(' vec2 combSlope26=vec2(0.);',' vec2 combSlope26=vec2(0.);\n float edge29=0.;')
 swap('     float base26=smoothstep(.696,.985,t26', '   }\n\n }else if(photo.z<-.5)',`
     edge29=smoothstep(.519,.976,t26+.027*wake26+.135*comb26);
     combSlope26*=1.-edge29*.96;
     diffuseColor.rgb*=vec3(.894,.946,1.013);
`)
 sub(" if(photo.z < -2.5 && photo.z > -3.5 && (abs(photo.w-8.)",` if(abs(photo.z+1.304)<.001||abs(photo.z+1.234)<.001||edge29>0.){
   float shade29=1.;
   float skin29=edge29;
   if(abs(photo.z+1.304)<.001){
     skin29=smoothstep(.017,.307,-vMapUv.x)*smoothstep(42.,57.,vMapUv.y);
     shade29=mix(.521,1.,smoothstep(48.,66.,vMapUv.y));
   }else if(abs(photo.z+1.234)<.001){
     skin29=smoothstep(1.,1.198,photo.w);
     shade29=1.-.39*smoothstep(-9.,7.,vMapUv.y);
   }
   vec3 base29=vec3(.324,.151,.101)*shade29;
   diffuseColor.rgb=mix(diffuseColor.rgb,base29/max(vColor.rgb,vec3(.002)),skin29);
 }
 if(photo.z < -2.5 && photo.z > -3.5 && (abs(photo.w-8.)`)
 sub(' if(photo.z < -2.5 && photo.z > -3.5)roughnessFactor=.607;',` if(abs(photo.z+1.304)<.001)roughnessFactor=.722;
 if(photo.z < -2.5 && photo.z > -3.5)roughnessFactor=.607+.115*edge29;`)
 // The overlapping rings do not share indices. Match their tangent planes
 // from the derivative of the fitted depth curve in bind space.
 sub(' copy8(index.length)\n const street8=',` if(identity===4){
  const feature=g.attributes.featuresUV
  for(let j=0;j<p.count;j++){
   const tag=feature.getZ(j)
   const lock=tag< -2.5
   if(!lock&&abs(tag+1.304)>.001&&abs(tag+1.234)>.001)continue
   const y=691-top-p.getY(j)/k
   if(y<48||y>94)continue
   let t=step(y,53,87),x=p.getX(j)/k,z=p.getZ(j)/k+4*t
   const f=z/(35.42-15.4*t)
   const weight=step(-f,.07,.53)*step(y,lock?48:55,lock?62:68)*(1-step(y,84,93))
   if(weight<.001)continue
   let h=clamp((y-53)/34,0,1)
   const slope=6*h*(1-h)*(9.1+2.32*f*f)/34
   const target=V(x/(29.36-9.1*t),-slope,f).normalize()
   norm.fromBufferAttribute(nn,j).lerp(target,weight).normalize()
   nn.setXYZ(j,norm.x,norm.y,norm.z)
  }
 }
 copy8(index.length)
 const street8=`)
}
