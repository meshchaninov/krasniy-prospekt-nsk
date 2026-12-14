// Select based on ordinal within each vehicle class. The logical type
// remains unchanged for traffic, path following, wheel angle and sound.
sub(' const batches={},lists=[],rgb=C(0)',` const occurrences17=Array(6).fill(0)
 for(let v of cars){
   let alt=v.type<6&&occurrences17[v.type]++%2===0
   v.body17=v.type+(alt?16:0)
   v.rim17=alt?[3,2,3,1,0,2][v.type]:v.m.rim
   if(alt){
    const finishes17=[
     [0xc3bfb1,0x1f292d,0x716960,0x617685,0xedecea],
     [0xb6bbc0,0x182739,0xe5e3df,0x723232,0x555b60],
     [0x7a7565,0x293636,0x484f5a,0xa29c88,0xe1e0da],
     [0x9b2f29,0xb2b6b0,0x456d80,0x243440,0xc8b595],
     [0x535e56,0xeee9dc,0x5c626a,0x536882,0xbcbfc4],
     [0x292b34,0xe9e8e8,0x555b61,0x74272c,0x1d3548]
    ]
    v.paint.copy(C(finishes17[v.type][((occurrences17[v.type]-1)/2)%5]))
   }
 }
 // Resolve close colour matches locally using distance in approximate display
 // space. This runs at load time. No materials or lights change in motion.
 const parkedColors17=[]
 for(let v of cars){
  if(v.m.bus)continue
  const near=parkedColors17.filter(a=>hypot(a.bound.x-v.bound.x,a.bound.z-v.bound.z)<43)
  const options=[v.paint.clone(),...[0x29405c,0x8e2c29,0x53443e,0x283432,0x434548,0xe7e6e1,0x191c21,0x827e78,0xacacb3,0xb9b1a1,0x4a6069,0x374c56,0x703c34].map(c=>C(c))]
  const weight=(a,i)=>{
   let score=i===0?1:-.12+.205*sin(v.serial*11.52+i*5.01)
   for(let prior of near){
    let gap=hypot(prior.bound.x-v.bound.x,prior.bound.z-v.bound.z),b=prior.paint
    let diff=hypot(sqrt(a.r)-sqrt(b.r),sqrt(a.g)-sqrt(b.g),sqrt(a.b)-sqrt(b.b))
    score-=max(0,1-diff/(v.type===prior.type?.56:.37))*(v.body17===prior.body17?6.7:v.type===prior.type?3.6:1.67)*(1.-gap/49.)
   }
   return score
  }
  let best=0,cost=weight(options[0],0)
  for(let i=1;i<options.length;i++){
   let t=weight(options[i],i)
   if(t>cost){cost=t;best=i}
  }
  v.paint.copy(options[best]).multiplyScalar(.943+.059*sin(v.serial*1.61))
  parkedColors17.push(v)
 }
 const batches={},lists=[],rgb=C(0)`)
sub('id===9?2:id>=14?cars.filter(v=>v.m.bus).length*2:cars.filter(v=>id>=10?v.m.rim===id-10:v.type===id).length*(id>=10?4:1)', 'id===9?2:id===14||id===15?cars.filter(v=>v.m.bus).length*2:id>=10&&id<14?cars.filter(v=>v.rim17===id-10).length*4:cars.filter(v=>v.body17===id).length')
sub('b[i*3+2]=id<6?1+floor(i*4/count):0','b[i*3+2]=(id<6||id>=16)?1+floor(i*4/count):0')
sub('else if(id<6&&lod<2)','else if((id<6||id>=16)&&lod<2)')
sub('end13=models[id].L*.5-.254,half13=models[id].W*.5-.132','end13=models[id%16].L*.5-.254,half13=models[id%16].W*.5-.132')
sub('if(!glass&&id<10){','if(!glass&&(id<10||id>=16)){')
sub('glass?windows:id>=10?rubber:paint','glass?windows:id>=10&&id<16?rubber:paint')
sub('obj.castShadow=!glass&&id<10','obj.castShadow=!glass&&(id<10||id>=16)')
sub('let key=v.type*10+lod*2','let key=v.body17*10+lod*2')
sub('v.hull14=batches[v.type*10+2]', 'v.hull14=batches[v.body17*10+2]')
sub('m.bus&&z===m.r?15:10+m.rim','m.bus&&z===m.r?15:10+v.rim17')
sub('m.bus&&z===m.r?15:10+m.rim','m.bus&&z===m.r?15:10+v.rim17')

sub('float portrait=role>=20?4.+floor((float(role)-20.)/4.):mod(serial*3.,4.);','float portrait=role>=20?4.+floor((float(role)-20.)/4.):mod(serial*3.+floor(serial*.123),4.);')
sub('float weave=texture2D(autoNoise,(vBodyCoord.xy+',`if(role<20){
       vec3 jacket17=mix(vec3(.88,.7,.681),vec3(.187,.438,.646),fract(serial*.201));
       if(mod(serial,5.)<1.)jacket17=vec3(1.43,.37,.215);
       diffuseColor.rgb*=jacket17;
      }
      float weave=texture2D(autoNoise,(vBodyCoord.xy+`)
sub('diffuseColor.a=clamp(.578+.132*privacy13+.304*fresnel+.067*visor13,.52,.976);',`float hatch17=1.-smoothstep(-.028,.063,paneLocal.z);
    float shade17=smoothstep(.728,.976,sealUV.y);
    diffuseColor.a=clamp(.501+.181*privacy13+.358*fresnel+.094*visor13+.045*shade17,.465,.978);
    outgoingLight*=vec3(.931,.951,.972)*(1.-.084*shade17);
    if(!wind13)outgoingLight*=1.-.106*hatch17;`)

