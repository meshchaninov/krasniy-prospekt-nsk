// Work in the original 305 mm grid. Rotate whole stones about the centre,
// including their wear, roughness, AO and normals. The old resampling
// retained a repeated dark stain every six stones along every border.
vec2 local61=fract(slab)-.5;
vec2 gx=dFdx(vMapUv),gy=dFdy(vMapUv);
vec2 pixel61=max(fwidth(slab),vec2(.0001));
float far61=max(pixel61.x,pixel61.y);
float detailMask=1.-smoothstep(.18,.73,far61);
float near61=1.-smoothstep(.032,.265,far61);
vec2 border=.5-abs(local61);
vec2 slope61=(lot.rg-.5)*vec2(.030,.027);
float turn61=fract(lot.y*6.+lot.x*7.);
vec2 cardinal61=vec2(1.,0.);
if(turn61>.5)cardinal61=cardinal61.yx;
cardinal61*=turn61>.25&&turn61<.75?-1.:1.;
mat2 R61=mat2(cardinal61,vec2(-cardinal61.y,cardinal61.x));
vec2 scatter61=floor(lot.xy*6.);
vec2 sample61=(scatter61+.5+R61*local61)/6.;
vec2 tangent61=R61*gx,binormal61=R61*gy;
vec3 alternate=textureGrad(map,sample61,tangent61,binormal61).rgb;
vec2 altNormal=(textureGrad(normalMap,sample61,tangent61,binormal61).xy*2.-1.)*R61;
vec2 arm61=textureGrad(roughnessMap,sample61,tangent61,binormal61).rg;
materialRG=mix(materialRG,arm61,detailMask);
roughSample=materialRG.g;
grout=clamp((.952-materialRG.r)*2.55,0.,1.);
gritNormal=mix(gritNormal,altNormal,detailMask);
float tint=(lot.z-.5)*detailMask;
vec3 limestone=mix(sampledDiffuseColor.rgb,alternate,detailMask);
// Chamfer contacts and the two orthogonal joints are independently
// filtered. A grazing view can still resolve a longitudinal seam.
vec2 bleed61=.0025+.009*vec2(grainMap.g,grainMap.r);
vec2 width61=clamp(pixel61*.52,vec2(.003),vec2(.07));
vec2 groove61=(1.-smoothstep(bleed61-width61,bleed61+width61,border))*
  (1.-smoothstep(vec2(.047),vec2(.27),pixel61));
float joint=max(groove61.x,groove61.y);
vec2 spall61=border+vec2(.008,.009)*(grainMap.rb-.5);
vec2 lip61=smoothstep(vec2(.004),vec2(.013),spall61)*(1.-smoothstep(vec2(.014),vec2(.028),spall61))*near61;
float beat61=dot(slope61,local61);
float settle61=dot(lot.gb-.5,vec2(.0046,.0021))+.305*beat61;
float hollow61=clamp(.48-settle61*113.,0.,1.);
vec2 yaw61=sign(local61);
gritNormal+=1.39*detailMask*slope61+.46*lip61*yaw61;
float dusky61=max(lip61.x,lip61.y);
float soak61=dot(vec3(broad.a,crag.g,flakes.b),vec3(.21,.54,.25));
float mineral61=smoothstep(.411,.604,soak61+.109*(grainMap.g-.5));
vec3 mix61=mix(vec3(.88,.918,.985),vec3(1.02,1.011,.991),mineral61);
vec3 base61=diffuse*limestone*mix61;
diffuseColor.rgb=base61*(1.+tint*vec3(.158,.129,.107));
diffuseColor.rgb*=1.-joint*(.178+.176*hollow61)+.12*dusky61;
grout=max(grout,joint*.69);
basin+=((.5-lot.x)*.018-.027*(.5-hollow61))*detailMask;
microTilt=.036*tint;
