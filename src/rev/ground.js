 m.customProgramCacheKey=()=>n
 m.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{refMap:{value:reflect.texture},grit:{value:tex.fine_diff},patchTex:{value:noise},mproj,refl,time,roadsMask})
 s.vertexShader='varying vec3 worldP;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nworldP=(modelMatrix*vec4(transformed,1.)).xyz;')
 s.fragmentShader='uniform sampler2D refMap,patchTex,grit,roadsMask;uniform mat4 mproj; uniform float refl,time;varying vec3 worldP;\n'+s.fragmentShader
 s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec2 st=worldP.xz;
 vec4 bank=texture2D(roadsMask,st/390.+.5);
 // World-space moisture combines low-frequency elevation, patch variation and sub-grain capillarity.
 vec4 broad=texture2D(patchTex,st*.0127);
 vec4 crag=texture2D(patchTex,mat2(.764,.645,-.645,.764)*st*.0562+.087*broad.gr);
 vec4 flakes=texture2D(patchTex,st*.213+crag.ab*.064);
 vec4 grainMap=texture2D(patchTex,mat2(.961,-.279,.279,.961)*st*.831);
 vec3 aggregate=texture2D(grit,mat2(.74,.66,-.66,.74)*st*.648).rgb;
 vec2 materialRG=texture2D(roughnessMap,vRoughnessMapUv).rg;
 float roughSample=materialRG.g;
 float curb=bank.g;
 float edgeGrain=clamp(5.2*(aggregate.g-.06)+grainMap.r-.48,-.28,.55);
 float low=.52*broad.r+.34*crag.g+.14*flakes.b+.045*(.768-roughSample);
 float basin=.463*crag.a+.205*broad.g+.232*flakes.r+.10*grainMap.a;
 float pitted=.0;
 float microTilt=.0;
 vec2 gritNormal=texture2D(normalMap,vNormalMapUv).rg*2.-1.;
 `+(wet===1?`
 // Avoid a straight crack repeating every 3 m. Mix two road orientations with
 // a third, finer aggregate and apply the same rotation to the tangent normals.
 mat2 turnUV=mat2(.48,.87727,-.87727,.48);
 vec2 cutUV=turnUV*vMapUv*.923+vec2(.417,.563);
 float cut=smoothstep(.433,.554,.48*crag.r+.36*broad.b+.16*flakes.g);
 vec3 roadGrain=mix(sampledDiffuseColor.rgb,texture2D(map,cutUV).rgb,cut);
 vec2 cutN=texture2D(normalMap,cutUV).xy*2.-1.;
 gritNormal=mix(gritNormal,cutN*turnUV,cut);
 float repair=smoothstep(.098,.295,bank.b+.105*(grainMap.g-.48));
 float joint=smoothstep(.016,.104,bank.b)*(1.-smoothstep(.138,.342,bank.b));
 float track=bank.r*(.31+.70*broad.b+.22*flakes.a);
 float roll=clamp(.083+.721*repair+.64*smoothstep(.436,.602,broad.a+.29*(crag.b-.48)),0.,.968);
 gritNormal*=1.-.59*roll;
 vec3 stoneBits=aggregate*(1.24+2.68*(roadGrain.g-.109));
 vec3 binder=mix(roadGrain,stoneBits,roll);
 float surfaceOil=smoothstep(.598,.71,.72*crag.b+.28*flakes.a+.13*track+.14*(grainMap.r-.5));
 diffuseColor.rgb=diffuse*binder*(1.008+.38*(crag.g-.47)+.23*track);
 diffuseColor.rgb*=mix(vec3(1.),vec3(.53,.445,.382),surfaceOil);
 diffuseColor.rgb*=(1.-.24*repair)*(1.-.317*joint)*(1.+edgeGrain*.49);
 // Fine washed silt, tire polishing, the occasional exposed chip amid the binder.
 float silt=curb*smoothstep(.405,.614,.73*flakes.a+.27*grainMap.g);
 diffuseColor.rgb*=mix(vec3(1.),vec3(1.54,1.2,.824),silt);
 diffuseColor.rgb+=vec3(.043,.037,.027)*smoothstep(.109,.163,aggregate.g)*(1.-.6*track);
 pitted=clamp(.079*(binder.g-.088)+.042*(roughSample-.786)+.021*edgeGrain,-.011,.031);
 low+=curb*.189-.104*track+.023*joint+.016;
 basin+=curb*.174-.077*track-.033*repair+.036*joint+.005;
 microTilt=(1.-roll)*.034+.135*track;
 `:`
 // The paving scan is a six-by-six set of slabs. Resample full slabs, never
 // individual texels, and retain the original joint at every shared border.
 float grout=clamp((.952-materialRG.r)*2.55,0.,1.);
 `+(n==='tiles'?`
 vec2 slab=vMapUv*6.;
 vec2 slabId=floor(slab);
 vec3 hsh=fract(slabId.xyx*vec3(.1031,.103,.0973));
 hsh+=dot(hsh,hsh.yzx+33.33);
 vec3 lot=fract((hsh.xxy+hsh.yzz)*hsh.zyx);
 vec2 changedUV=vMapUv+floor(lot.xy*6.)/6.;
 vec2 gx=dFdx(vMapUv),gy=dFdy(vMapUv);
 float detailMask=1.-smoothstep(.18,.73,max(fwidth(slab.x),fwidth(slab.y)));
 vec2 border=min(fract(slab),1.-fract(slab));
 float crop=smoothstep(.008,.037,min(border.x,border.y))*detailMask;
 vec3 alternate=textureGrad(map,changedUV,gx,gy).rgb;
 vec2 altNormal=textureGrad(normalMap,changedUV,gx,gy).xy*2.-1.;
 gritNormal=mix(gritNormal,altNormal,crop);
 float tint=(lot.z-.5)*detailMask;
 vec3 limestone=mix(sampledDiffuseColor.rgb,alternate,crop);
 diffuseColor.rgb=diffuse*limestone*(1.+tint*vec3(.338,.26,.143));
 float joint=(1.-smoothstep(.0,.021+.019*grainMap.g,min(border.x,border.y)))*detailMask;
 grout=max(grout,joint*.59);
 basin+=(.49-lot.x)*detailMask*.042;
 microTilt=.065*tint;
 `:'')+`
 diffuseColor.rgb*=(.82+broad.b*.462-grout*.306)*(1.+.38*edgeGrain);
 diffuseColor.rgb*=mix(vec3(1.),vec3(.542,.438,.332),.45*curb+smoothstep(.593,.685,crag.b+.31*(flakes.g-.48))*.52);
 low-=.04;basin+=curb*.15-.05+grout*.047;
 low+=.012+.156*curb+.049*grout;
 basin+=.008+.057*(flakes.b-.49);
 pitted=.015*edgeGrain;
 `)+`
 float heightField=.717*basin+.283*low-pitted;
 float wetting=smoothstep(.372,.589,low+.33*(basin-.49));
 float filmLayer=smoothstep(.481,.561,heightField);
 float puddle=smoothstep(.564,.598,heightField);
 // A dark, steep meniscus, then a thin deposit of dust outside the receding rim.
 float footprint=clamp(fwidth(heightField),.002,.028);
 float rim=(1.-smoothstep(.003,.013+footprint,abs(heightField-.557)))*(.81+.31*grainMap.b);
 float tide=(1.-smoothstep(.001,.008+footprint,abs(heightField-.534)))*smoothstep(.446,.65,flakes.a);
 puddle=mix(puddle,smoothstep(.555,.57,heightField),.75*(1.-smoothstep(.006,.017,footprint)));
 wetting=max(wetting,.93*filmLayer);
 diffuseColor.rgb*=mix(1.49,.711,wetting)*mix(.803,1.21,broad.a)*(1.-.155*filmLayer);
 diffuseColor.rgb*=vec3(1.-.221*rim)+tide*vec3(.21,.14,.078);
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.693,.805,.867)+vec3(.002,.004,.006),puddle);
 
 `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 roughnessFactor=mix(clamp(roughSample*1.11,.618,.96),.412+.087*edgeGrain-microTilt,wetting);
 roughnessFactor=mix(roughnessFactor,.244+.107*edgeGrain,filmLayer);
 roughnessFactor=mix(roughnessFactor,.102+.056*grainMap.a,puddle);`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 vec2 slope=gritNormal*normalScale+vec2(grainMap.g-.482,grainMap.b-.483)*.168;
 slope*=1.-.486*filmLayer-.506*puddle;
 slope+=rim*(flakes.bg-.5)*.129;
 normal=normalize(tbn*vec3(slope,1.));`)
 .replace('#include <opaque_fragment>',`
 vec4 proj=mproj*vec4(worldP,1.);
 vec2 coord=proj.xy/proj.w*.5+.5;
 float mu=clamp(dot(normalize(cameraPosition-worldP),vec3(0,1,0)),0.,1.);
 float fres=.022+.978*pow(1.-mu,5.);
 vec2 tangentN=gritNormal;
 vec2 warp=tangentN*mix(.063,.0007,puddle)+(.007-.006*puddle)*(grainMap.gb-.5)+.0047*(crag.br-.5)+rim*.022*(flakes.ba-.5);
 // Isolated late drops disturb small areas. De-correlate origin, start time and radius.
 vec2 waterUV=mat2(.857,.515,-.515,.857)*st*1.36;
 vec3 delay=texture2D(patchTex,floor(waterUV)*.235).rga;
 vec2 cell=fract(waterUV)-.5-.421*(delay.gb-.5);
 float r=length(cell),age=fract(time*.397+delay.r*45.);
 float ring=r-age*.342;
 warp+=.018*cell*sin(ring*187.)*exp(-abs(ring)*35.)*(1.-age)*puddle;
 float blur=mix(.029,.0004,puddle)*(.54+.83*grainMap.r);
 vec2 uv=coord+warp*vec2(.63,1.);
 vec3 spec=texture2D(refMap,uv).rgb*.28;
 for(int i=0;i<6;i++){float theta=2.4*float(i);spec+=texture2D(refMap,uv+vec2(cos(theta)*.44,sin(theta))*blur*(.2+.15*float(i))).rgb*.12;}
 float coverage=min(.91,fres*(.006+.084*wetting+.196*filmLayer+.665*puddle));
 float safeUV=smoothstep(0.,.017,min(min(coord.x,1.-coord.x),min(coord.y,1.-coord.y)));
 outgoingLight=mix(outgoingLight,min(spec,vec3(12.)),coverage*refl*safeUV);
 #include <opaque_fragment>`)
 }
 return m
}
