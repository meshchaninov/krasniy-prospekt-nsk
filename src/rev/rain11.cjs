// Bake drainage traces into the existing street atlas, then layer capillary
// wetting and the receding film over the same surfaces as the road paint.
{
 const atlasEnd=' })\n m.flipY=false;m.colorSpace=T.NoColorSpace;m.anisotropy=4\n edgeMoisture.value=m;yardSurface9()'
 sub(atlasEnd,read('rainCatch11.js')+'\n'+atlasEnd)
 sub('for(let P of walks){\n const pathSeed=seed',read('rainKerb11.js')+'\nfor(let P of walks){\n const pathSeed=seed')
 sub('pathLines(P,({len,b})=>{\n let n=Math.ceil(len/1.13);for(let i=0;i<n;i++)b((i+.5)*len/n,.078+.006*sin(i*95.67),.009*sin(i*12.2),len/n-.011,.192,.23,pick([0x968f85,0xa4a39f,0xa09c98,0x998f89]),concrete,1)',
 `pathLines(P,({len,p,a})=>{
 let n=Math.ceil(len/1.13)
 for(let i=0;i<n;i++){
  const o=p((i+.5)*len/n,.009*sin(i*12.2))
  instance(kerbGeo11,kerbMaterial11,o.x,.084+.005*sin(i*95.67),o.z,len/n-.011,.192,.23,pick([0x968f85,0xa4a39f,0xa09c98,0x998f89]),a,1)
 }`)
 // A low-frequency depression need not leave a perfect ellipse. Advect
 // only its contour. Rubber marks and repair cuts remain on their axes.
 sub('float curb=bank.g;',`float apronRange=1.-smoothstep(188.,195.,max(abs(st.x),abs(st.y)));
 vec2 runoffBend=(crag.rb-.491)*1.073+(flakes.ag-.491)*.634+(grainMap.br-.49)*.213;
 float bankFlow=texture2D(roadsMask,(st+runoffBend)/390.+.5).g*apronRange;
 float curb=mix(bank.g,bankFlow,.768);`)
 sub('float silt=curb*smoothstep(.405,.614,.73*flakes.a+.27*grainMap.g);',
     'float silt=clamp(curb*(1.2+.53*joint)*smoothstep(.391,.647,.63*flakes.a+.37*grainMap.g),0.,1.);')
 sub('low+=curb*.189-.104*track+.023*joint+.016;',`
 float shoal=clamp(curb*(1.069+1.05*(flakes.g-.49)+.58*(grainMap.b-.49)),0.,1.);
 float looseStone=smoothstep(.105,.177,aggregate.g)*smoothstep(.36,.65,flakes.b+.33*shoal);
 diffuseColor.rgb+=vec3(.047,.035,.022)*looseStone*(.24+.98*silt);
 low+=shoal*.17-.103*track+.023*joint+.017;`)
 sub('basin+=curb*.174-.077*track-.033*repair+.036*joint+.005;',
     'basin+=shoal*.158-.081*track-.033*repair+.036*joint+.003-.028*looseStone;')
 sub('deposit.r*.718+deposit.b*.26','deposit.r*.718+deposit.b*.183')
 sub('float trough=.222*wash+.052*darkJoint+.042*streak-.073*deposit.r;',
     read('rainSlabs11.js'))
 // The raised kerb intercepts the water on the asphalt side. Damp grit on
 // the paving above it absorbs light and breaks the long bright stripe.
 sub('low-=.024;basin+=curb*.17-.024+grout*.047;',
     'low-=.019;basin+=curb*.079-.023+grout*.053;')
 sub('low+=.012+.156*curb+.049*grout;',
     'low+=.016+.107*curb+.047*grout;')
 swap(' float heightField=.717*basin+.283*low-pitted;',' wetting=max(wetting,.93*filmLayer);',read('rainFilm11.js'))
 sub('vec3(1.-.221*rim)+tide*vec3(.21,.14,.078)','vec3(1.-.182*rim)+tide*vec3(.28,.204,.106)')
 sub('slope+=rim*(flakes.bg-.5)*.129;','slope+=(rim*.143+tide*.066)*(flakes.bg-.5)+meniscus11;')
 sub('vec2 uv=coord+warp*vec2(.36,.46);',`level+=.59*rim+.21*surfGrit11;
 vec2 uv=coord+(warp+.052*meniscus11)*vec2(.36,.46);`)
 sub('float coverage=min(.91,fres*(.011+.101*wetting+.211*filmLayer+.677*puddle));',
    'float coverage=min(.885,fres*(.012+.101*wetting+.224*filmLayer+.641*puddle)*(1.-.163*surfGrit11));')
}
