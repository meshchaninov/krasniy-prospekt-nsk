{
 // For cropped hair under baseball caps, the azimuth of the rest surface
 // lets each follicle follow the skull. At a distance only the fade remains.
 sub('uv[uv.length-2]=f\n   uv[uv.length-1]=r','uv[uv.length-2]=i===5?5+(j/steps-.5)*PI:f\n   uv[uv.length-1]=r')
 sub('skin29=smoothstep(.017,.307,-vMapUv.x)*smoothstep(42.,57.,vMapUv.y);',`float back29=vMapUv.x>2.?cos(vMapUv.x-5.):-vMapUv.x;
     skin29=smoothstep(.017,.307,back29)*smoothstep(42.,57.,vMapUv.y);`)
 sub('vec3 base29=vec3(.324,.151,.101)*shade29;',`vec3 base29=vec3(.324,.151,.101)*shade29;
   if(abs(photo.z+1.304)<.001 && vMapUv.x>2.){
     float a=vMapUv.x-5.,h=vMapUv.y;
     float width29=1.-smoothstep(.84,1.51,abs(a));
     float cut29=67.+2.6*cos(4.7*a)+1.6*sin(9.*a)-5.*abs(a)+.6*sin(26.*a);
     vec2 roots29=vec2(108.*a+sin(h*.32),h*2.41);
     float retain29=1.-smoothstep(.56,2.,length(fwidth(roots29)));
     float speck29=fract(52.982*fract(dot(floor(roots29),vec2(.06711056,.00583715))))-.5;
     float stub29=1.-smoothstep(cut29-11.,cut29+7.,h+retain29*speck29*7.);
     base29=mix(base29*vec3(.95,1.,1.02),vec3(.021,.014,.014),width29*stub29*.934);
     base29*=1.+.52*retain29*speck29;
   }`)
 sub('warp=atlas17.xy+vec2(.21*sin(atlas17.z),atlas17.z);','warp=atlas17.xy+vec2(.21*sin(atlas17.z),atlas17.z+.27027027*atlas17.x);')
 sub('[12,12,10,15,11,1,18,16][i]','[12,12,10,15,11,1,18,22][i]')
}
