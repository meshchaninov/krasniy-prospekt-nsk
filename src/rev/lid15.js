{
 // Cast relief with worn chevrons around the boss and two lifting recesses.
 const x=-112.046,z=36.734
 const core=new T.CylinderGeometry(1,1,1,64)
 const casting=standard(0xffffff,.647,.332,{normalMap:tex.concrete_nor,normalScale:new T.Vector2(.38,.38)})
 casting.onBeforeCompile=s=>{
  s.uniforms.oxide15={value:noise}
  s.vertexShader='varying vec3 casting15;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    casting15=(instanceMatrix*vec4(transformed,1.)).xyz+vec3(112.046,-.178,-36.734);`)
  s.fragmentShader='varying vec3 casting15; uniform sampler2D oxide15;\n'+s.fragmentShader
  .replace('#include <map_fragment>',`#include <map_fragment>
    vec2 p15=casting15.xz+casting15.y*vec2(.26,.53);
    vec3 rough15=texture2D(oxide15,p15*4.9).rgb;
    vec3 fine15=texture2D(oxide15,p15*47.).rgb;
    vec3 grain15=texture2D(oxide15,p15*103.).rgb;
    float rust15=smoothstep(.426,.626,rough15.g*.61+fine15.r*.39);
    float polished15=smoothstep(.003,.008,casting15.y)*smoothstep(.36,.59,fine15.g);
    float grit15=clamp(.73+2.3*(fine15.b-.49)+1.95*(grain15.r-.49)+1.2*(rough15.r-.5),.22,1.49);
    diffuseColor.rgb*=mix(vec3(.76,.89,.93),vec3(1.35,.8,.46),rust15)*grit15;
    diffuseColor.rgb+=vec3(.18,.162,.143)*polished15;
    diffuseColor.rgb*=1.-.57*smoothstep(.55,.68,grain15.g);
  `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    roughnessFactor=clamp(.47+.38*rust15-.21*polished15+.7*(grain15.b-.49),.24,.92);
  `)
 }
 const roll=new T.Quaternion().setFromAxisAngle(V(1,0,0),-PI/2)
 const ring=new T.TorusGeometry(1,.019,8,72)
 function plate(r,y,h,col){instance(core,casting,x,y,z,r,h,r,col,0,1)}
 plate(.368,.166,.016,0x685548)
 plate(.343,.171,.009,0x302822)
 plate(.322,.174,.009,0x8b7058)
 for(let [radius,y,col] of [[.353,.176,0x988171],[.317,.178,0xad9282],[.286,.18,0x695442],[.165,.179,0x7d6251],[.134,.183,0xa4866c]]){
  instance(ring,casting,x,y,z,radius,radius,radius,col,roll,1)
 }
 for(let i=0;i<20;i++){
  const a=TAU*i/20+.39,s=sin(a),c=cos(a),d=.233
  const e=wall(x+d*s,z+d*c,a)
  if(i%10===0){
    e.b(0,.179,.004,.056,.003,.027,0x251c15,mat,1)
    e.b(0,.182,-.018,.06,.006,.012,0x9f8265,metal,1)
  }else{
    for(let k of [-1,1]){
     const t=e.p(k*.012,.0)
     box(t.x,.181,t.z,.019,.012,.094,k===1?0x96785c:0xab8a6a,a+k*.308,casting,1)
    }
  }
 }
 // Worn raised Cyrillic mark on the centre of the casting.
 const label=wall(x,z,.27)
 label.b(-.038,.181,0,.013,.01,.14,0xc7aa87,casting,1)
 for(let s of [-1,1]){
   const pt=label.p(.01,s*.034)
   box(pt.x,.181,pt.z,.014,.009,.111,0xbb9776,.27+s*.863,casting,1)
 }
 const debris=new T.IcosahedronGeometry(1,1)
 let state=48541
 const r=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<612;i++){
  let a=TAU*r(),d=.359+r()**2*.183
  let v=i<133?d*cos(a):r()*4.54-3.23
  let swell=1-T.MathUtils.smoothstep(abs(v+.45),.32,.98)
  let flare=swell*.149+.06*T.MathUtils.smoothstep(v,-2.7,-.62)
  let line=-.113*v-.153-flare+.014*sin(v*12.42)+.038*sin(v*6.09)+.019*sin(v*24.16)-.053*sin(v*1.4)
  let u=i<133?d*sin(a):line+.011+r()**2*(.196+flare)
  if(hypot(u,v)<.357)continue
  const t=(.003+.017*r()**3)*(i%23===0?1.64:1)
  const c=[0x796653,0x594b3f,0x645648,0x786757,0x4e4942,0x968775,0xa29280][i%7]
  instance(debris,casting,x+u,.17,z+v,t*(1.1+r()),t*.62,t*(.7+r()),c,a,2)
 }
}
