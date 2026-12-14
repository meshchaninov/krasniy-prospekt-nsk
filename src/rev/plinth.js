// Stone return against the service stair. Retain the pharmacy recess and
// existing service core. Dimensions, stone finish and pattern are inferred.
const honed=standard(0xffffff,.57,.087,{vertexColors:true})
honed.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{flakeMap:{value:tex.fine_diff},slabMap:{value:tex.concrete_diff},oxide:{value:noise}})
 s.vertexShader='varying vec2 facadeUV;varying vec3 stairPosition;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nfacadeUV=uv;stairPosition=position;')
 s.fragmentShader='uniform sampler2D flakeMap,slabMap,oxide;varying vec2 facadeUV;varying vec3 stairPosition;\n'+s.fragmentShader.replace('#include <map_fragment>',`
 #include <map_fragment>
 vec2 t=facadeUV;
 vec3 sand=texture2D(flakeMap,t*7.3).rgb;
 vec3 stone=texture2D(slabMap,t*1.12).rgb;
 float spot=texture2D(oxide,t*vec2(3.56,.51)).b;
 float dust=texture2D(oxide,t*8.23).g;
 float rim=(1.-smoothstep(.24,.717,stairPosition.y+.32*(dust-.5)+.34*(spot-.5)));
 diffuseColor.rgb*=(vec3(.62)+1.22*stone+1.23*sand)*(.792+.39*spot)*mix(vec3(1.),vec3(.421,.379,.346),rim);
 `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor+=.22*(dust-.49)-.144*rim;')
}
function flankBase(e,id){
 const {b,panel,len}=e
 const left=id===3?len*.25+2.764:0,span=len-left
 const count=Math.ceil(span/1.436),wid=span/count
 panel(left,.15,.009,span,4.51,0x444442,office)
 for(let i=0;i<count;i++){
 const x=left+i*wid
 for(let j=0;j<7;j++){
 const y=j===0?.146:.495+(j-1)*.69,h=j===0?.349:.69
 let shade=[0x9c9b97,0xaaa8a3,0xb5b4af,0xaaa8a1,0xa8a8a4][(i+3*j+i*j)%5]
 if(j===0)shade=0x686666
 panel(x+.006,y+.006,.031,wid-.012,h-.012,shade,honed,[.91,.94,.978,.946])
 panel(x+.009,y+h-.012,.032,wid-.018,.006,0xc5c3bc,bookSkin)
 if(j===1||j===6)for(let dx of [.053,wid-.053])b(x+dx,y+.061,.033,.026,.019,.005,0x797877,metal,2)
 }
 }
 b(left+span/2,.477,.036,span,.042,.046,0x66676a,metal,1)
 b(left+span/2,4.652,.044,span,.071,.107,0x74767b,metal,1)
 b(left+span/2,4.594,.059,span,.043,.073,0x333639,metal,1)
}
