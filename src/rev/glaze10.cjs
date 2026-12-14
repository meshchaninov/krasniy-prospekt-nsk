swap('const streetMirror=(()=>{',' function setup(shader,material)',read('capture10.js'))
sub('return {register,reflectors,history,render,setup,','return {register,lift,reflectors,history,render,setup,')
sub('R.useHistory.value=0;R.paneWeight.value=0;R.paneTex.value=null','R.useHistory.value=0;for(let c of cache){c.weight.value=0;c.tex.value=null}')
sub('   uniform mat4 paneMatrix,historyMatrix;',`   varying vec2 sheetLocal;varying vec3 sheetKey;
   uniform sampler2D eastTex,skySheet;uniform vec4 eastNormal;
   uniform float eastWeight,clockSheet;uniform mat4 eastMatrix,paneMatrix,historyMatrix;`)
sub('  Object.assign(shader.uniforms,R)',`  Object.assign(shader.uniforms,R)
  let glassKind=kind==='pane'||kind==='window'||kind==='ribbon'
  if(glassKind){
    const perQuad=kind!=='pane'
    shader.vertexShader='varying vec2 sheetLocal;varying vec3 sheetKey;\\n'+(perQuad?'attribute vec3 glazier;\\n':'')+shader.vertexShader.replace('#include <project_vertex>',\`#include <project_vertex>
    \`+(perQuad?'sheetLocal=glazier.xy; float stamp=glazier.z;':\`
    sheetLocal=uv;
    #ifdef USE_INSTANCING
    float stamp=dot(instanceMatrix[3].xz,vec2(.013,.267));
    #else
    float stamp=.618;
    #endif
    \`)+\`
    sheetKey=fract(vec3(stamp)*vec3(.1031,.1030,.0973));
    sheetKey+=dot(sheetKey,sheetKey.yzx+33.33);
    sheetKey=fract((sheetKey.xxy+sheetKey.yxx)*sheetKey.zyx);
    \`)
  }`)
const film=read('silver10.js')
swap("+(kind==='pane'||kind==='window'?",'     if(useHistory>.5',`+(glassKind?\`
${film}
\`+(kind==='window'?\`
  // Shop interiors sit further behind the display pane. Keep the glass
  // highlights on the outer leaf and retain the transmitted room radiance.
  float uncovered=1.-step(11.5,tileId)+step(27.,tileId)*step(tileId,28.5)*.52;
  float roomF=(.106+.548*edgeF)*variance10;
  vec3 relight=mix(outgoingLight,heavens*tint10,skyWeight*roomF*.74);
  relight=mix(relight,outgoingLight*(1.-roomF)+roomF*incident,amount);
  outgoingLight=mix(outgoingLight,relight*corner,uncovered);
  vec3 energy=max(vec3(0.),outgoingLight-.87);
  outgoingLight-=energy*energy/(energy+1.46);
\`:kind==='ribbon'?\`
  diffuseColor.a=clamp((.294+.608*edgeF)*variance10,.215,.88);
  vec3 reflectedCoat=mix(outgoingLight,heavens*tint10*.53+outgoingLight*.165,skyWeight);
  outgoingLight=mix(reflectedCoat,.147*outgoingLight+.658*incident,amount)*corner;
\`:\`
  diffuseColor.a=mix(diffuseColor.a,clamp((.25+.61*edgeF)*variance10,.195,.88),amount*.87);
  outgoingLight=mix(fallen,.245*outgoingLight+.94*incident,amount)*corner;
\`)+\`
    \`:\``)
sub('rgb:[],uv:[],desc:[],tan:[],index:[]','rgb:[],uv:[],desc:[],tan:[],index:[],sheet:[]')
sub('for(const {m,xyz,rgb,uv,desc,tan,index}', 'for(const {m,xyz,rgb,uv,desc,tan,index,sheet}')
sub("['opening',desc,4]","['opening',desc,4],['glazier',sheet,3]")
sub('const f=buffer(m,cell),n=f.xyz.length/3,shade=C(tint)',`const f=buffer(m,cell),n=f.xyz.length/3,shade=C(tint)
  const sheetKind=streetMirror.reflectors.get(m)
  if(sheetKind==='ribbon'||sheetKind==='window'){
   const [u,v,s]=P[0],w=P[1][0]-u,h=P[2][1]-v
   const stamp=u*11.49+v*7.773+s*2.28+A[0]*.71+A[1]*.93
   f.sheet.push(0,0,stamp,1,0,stamp,1,1,stamp,0,1,stamp)
   if(sheetKind==='ribbon'||v>3.45)streetMirror.lift(p(u+w*.5,s,v+h*.5),a,w,h)
  }`)
for(const name of ['bookSpine','tintedRibbon']){
 const line=s.split('\n').find(x=>x.includes('const '+name+'=standard('))
 if(!line||line.length>500)throw Error('missing '+name)
 sub(line,line+'\nstreetMirror.reflectors.set('+name+",'ribbon')")
}
sub('const metro7Polish=',"streetMirror.reflectors.set(metro7Leaf,'pane')\nconst metro7Polish=")


