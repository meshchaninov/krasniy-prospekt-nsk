// Optical response of glazing. Per-quad coordinates describe a gently bowed
// sealed unit, and pane-to-pane variations in slope and coating.
vec2 localPane=sheetLocal-.5;
vec2 steep=localPane*(1.73-1.78*dot(localPane,localPane));
vec2 bend=(sheetKey.xy-.5)*.0038+steep*(sheetKey.z-.39)*.008;
vec3 specDir=normalize(reflect(eyeRay,wn)+vec3(wn.z*bend.x,bend.y,-wn.x*bend.x)*1.6);
float a10=atan(specDir.z,specDir.x)+2.9424;
float v10=max(0.,specDir.y);
vec2 sky10=vec2(.6383+a10*.15915494+clockSheet*.000064*smoothstep(.08,.35,v10),.51055+asin(min(1.,v10))*.314);
float glint10=max(0.,dot(specDir,vec3(-.976,.0933,-.197)));
vec3 heavens=textureLod(skySheet,sky10,0.).rgb*vec3(1.66,1.92,2.34)*mix(vec3(1.),vec3(1.89,1.02,.54),pow(glint10,4.));
heavens+=vec3(1.,.55,.19)*(.9*pow(glint10,55.)+2.7*pow(glint10,800.));
vec3 tint10=mix(vec3(.76,.838,.865),vec3(.56,.743,.835),sheetKey.x);
float skyWeight=smoothstep(.068,.29,v10);
vec3 fallen=mix(outgoingLight,min(heavens,vec3(5.5))*tint10,skyWeight*.34);
float c1=paneWeight*(1.-smoothstep(.18,.68,abs(dot(paneNormal,vec4(pixelWorld,1.)))))*smoothstep(.994,.999,abs(dot(paneNormal.xyz,wn)));
float c2=eastWeight*(1.-smoothstep(.18,.68,abs(dot(eastNormal,vec4(pixelWorld,1.)))))*smoothstep(.994,.999,abs(dot(eastNormal.xyz,wn)));
float amount=max(c1,c2);
vec3 incident=vec3(0.);
if(amount>.001){
 vec4 clipP=(c1>c2?paneMatrix:eastMatrix)*vec4(pixelWorld,1.);
 vec2 tc=.5+.5*clipP.xy/clipP.w+vec2(-.56,1.)*bend*(.68+.38*edgeF);
 vec2 margin=min(tc,1.-tc);
 amount*=smoothstep(.003,.042,min(margin.x,margin.y));
 float blurMip=clamp(.12+sheetKey.y*.37+dst*.007,0.,1.42);
 incident=c1>c2?textureLod(paneTex,tc,blurMip).rgb:textureLod(eastTex,tc,blurMip).rgb;
 incident=min(incident,vec3(6.))*tint10;
}
float gasket=1.-smoothstep(.469,.503,max(abs(localPane.x),abs(localPane.y)));
float variance10=.87+.23*sheetKey.z;
float corner=.84+.16*gasket;
