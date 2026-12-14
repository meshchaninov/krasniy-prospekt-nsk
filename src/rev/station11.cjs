// Run after metro7, stride8, verge7, glaze10 and the later street finishes.
// Geometry: OSM entrance nodes 669459399 and 669459402. The long sides of
// way 220034667 line up with stairway 80497397. Way 220034664 encloses
// stairs 80497395 on three sides. The final two entrances stay in the houses.
// https://mirmetro.net/metro/novosibirsk/stations/stanciya-zaelcovskaya
// https://novosibirsk-history.ru/projects/metro/stantsiya-zaeltsovskaya/
// https://metroworld.ruz.net/nsk/images/len_01_zayeltsovskaya_gelio_02.jpg
// The archival stair photograph guides the stone, paired channels and lower
// doors. The present slope, flashings and stone modules of the roof over
// entrance 1, and open condition and portal frame of 2, are interpretations.
{
 sub('function metro(x,z,a,num){',read('station11.js')+'\nfunction metro(x,z,a,num){')
 sub('let {p,b,label,block}=wall(x,z,a),v=num===1?5.51:num===2?4.24:4.11,stone=0xdad8d1',`
 // Keep both thresholds at the tagged OSM points. The original door
 // plane sits about one metre ahead of wall(), hence the local setback.
 if(num===1){x-=1.045*sin(a);z-=1.045*cos(a)}
 const {p,b,label,block}=wall(x,z,a),v=num===1?3.382:4.11,stone=0xdad8d1
 if(num===2){northStair11(x,z,a);return}`)
 sub('metro(-51.9,-77.9,-.03,1);metro(6.5,-124,-1.43,2);','metro(-51.9,-77.9,-.941,1);metro(6.5,-124,-3.029,2);')
 sub('[-51.9,-77.9,-.03],[6.5,-124,-1.43]','[-51.9,-77.9,-.941],[6.5,-124,-3.029]')
 swap(' if(num<=2){b(0,2.24,-2.15',' for(let side of [-1,1]){\n let mid=side*hub',`
 b(0,2.24,.385,2*v,4.22,.122,0x1d201d)
 if(num===1)northHouse11(p,b,a,v,block)
 const half=num===1?1.186:1.026,hub=v*.48`)
 sub('const n=half>1.5?3:2','const n=num===1?3:2')
 // Rotate the virtual aperture to the pavement for the open cut.
 // Keep all projected geometry in the 6 cm above the existing ground.
 sub('pos.w=1.-position.z/(max(0.,eyePos.z)+.31);','pos.w=1.-position.z/(max(0.,eyePos.z)+(dimensions.y > 10.0 ? .06 : .31));')
 // Lighting of this exterior opening differs from the three covered halls.
 // Local axes on this particular aperture are width, depth, height.
 sub('  if(finish<.5){\n   vec3 stone=texture2D(stoneMap,st*.38).rgb;',`
  if(span.y>10.){
   float wallGap=span.x-abs(local.x);
   float descent=local.y;
   float contact=.51+.49*smoothstep(0.,.56,wallGap);
   float ambient=1.-.44*smoothstep(.5,11.,descent);
   vec2 tileUv=vec2(local.x+d*.73,descent+d*.81);
   if(finish<.5){
    // Shallow reflective stains, diagonal shadow along the stair stringer.
    float ground=.154*clamp((descent-.672)/.303,0.,15.)+.154*clamp((descent-6.597)/.303,0.,14.);
    albedo*=.54+.75*texture2D(stoneMap,tileUv*.5).rgb+.22*flecks;
    albedo*=.51+.49*smoothstep(-.1,.55,ground-d);
    albedo*=.64+.36*smoothstep(0.,.31,d);
   }else if(finish<1.5){
    albedo*=.83+.27*flecks;
   }else if(finish<2.5){
    albedo*=texture2D(plate,printUV).rgb;
   }else if(finish<3.5){
    vec3 n=normalize(cross(dFdx(local),dFdy(local)));
    albedo*=.48+.41*abs(n.z)+.32*abs(n.y)+.38*pow(1.-abs(dot(n,normalize(eyePos-local))),3.);
   }else if(finish<4.5){
    float wear=cos(4.25*local.x-.3);
    albedo*=.47+texture2D(stoneMap,tileUv*vec2(.71,.92)).rgb+.33*flecks;
    albedo*=(.94+.095*wear)*contact;
    albedo*=.60+.40*smoothstep(0.,.108,mod(descent-(descent>=6.597?6.597:.672),.303));
    float gap=abs(abs(local.x-1.507)-.286);
    if((descent>.67&&descent<5.217)||(descent>6.596&&descent<10.84)){
     albedo*=.42+.58*smoothstep(.072,.179,gap);
    }
   }else if(finish>5.5){
    vec3 direction=normalize(eyePos-local);
    float stripes=cos(6.5*local.x-8.75*direction.x);
    albedo+=vec3(.082,.09,.096)*smoothstep(.12,.97,stripes)*(1.-smoothstep(2.33,3.84,d));
   }
   if(finish<4.5||finish>5.5)albedo*=ambient;
  }else if(finish<.5){
   vec3 stone=texture2D(stoneMap,st*.38).rgb;`)
 sub('  if(finish<4.5){\n   // Light intervals','  if(span.y<10.&&finish<4.5){\n   // Light intervals')
}
