import {outputDevice} from './output.js'
import * as T from 'three'
import {RGBELoader} from './RGBELoader.js'
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js'
const $=s=>document.getElementById(s), C=c=>new T.Color(c), V=(x,y,z)=>new T.Vector3(x,y,z)
const {sin,cos,atan2,hypot,PI,abs,min,max,exp,sqrt,floor}=Math,TAU=PI*2,clamp=T.MathUtils.clamp
let seed=28134
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const pick=a=>a[floor(rnd()*a.length)], range=(a,b)=>a+rnd()*(b-a)
function progress(v,t){document.querySelector('progress').value=v;$('status').textContent=t+' · '+Math.round(v)+'%'}
function fail(e){$('load').hidden=false;$('status').innerText='Не удалось запустить сцену. '+e.message;console.error(e)}
window.addEventListener('error',e=>fail(e.error||e))
window.addEventListener('unhandledrejection',e=>fail(e.reason))
const canvas=$('world'),renderer=new T.WebGLRenderer({canvas,powerPreference:'high-performance',alpha:false})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
const scene=new T.Scene(),cam=new T.PerspectiveCamera(62,1,.132,730),mirror=new T.PerspectiveCamera()
cam.rotation.order='YXZ'
const opts={ev:0,fov:63,lens:66,motion:55,grain:32,sharp:18,res:100,quality:1,gi:true,air:true,reflection:true,ao:true,sound:true,flash:false}
const hdr=!!renderer.extensions.get('EXT_color_buffer_float'),type=hdr?T.HalfFloatType:T.UnsignedByteType
const frame=new T.WebGLRenderTarget(4,4,{type,depthTexture:new T.DepthTexture(4,4)}),reflect=new T.WebGLRenderTarget(4,4,{type})
const tex={},loader=new T.TextureLoader(), data=await fetch('map.json').then(r=>r.json())
const files=['labour.webp','rooms.webp','shops.webp','fine_diff.jpg','sky.hdr',...['road','grass','concrete','tiles','paving'].flatMap(n=>['diff','nor','arm'].map(m=>n+'_'+m+'.jpg'))]
let complete=0
await Promise.all(files.map(async f=>{
 const sky=f.endsWith('hdr'),t=await (sky?new RGBELoader():loader).loadAsync(f)
 if(!sky){if(f.includes('_diff')||f.endsWith('webp'))t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapT=T.RepeatWrapping}
 t.wrapS=T.RepeatWrapping;tex[f.split('.')[0]]=t;progress(70*++complete/files.length,'Материалы')
}))
const sky=tex.sky
sky.mapping=T.EquirectangularReflectionMapping
// Bound the photographic sun in the diffuse probe. Its direct component is evaluated separately.
if(sky.image.data instanceof Uint16Array){const lim=T.DataUtils.toHalfFloat(14);for(let i=0;i<sky.image.data.length;i++)if(sky.image.data[i]>lim)sky.image.data[i]=lim}
scene.environment=sky;scene.environmentIntensity=.65
scene.environmentRotation.y=-2.94-.869
scene.fog=new T.FogExp2(0xbac6d5,.00177)
const sunDir=V(-.976,.0933,-.197).normalize()
const sunlight=new T.DirectionalLight(0xffc47e,6.5),hemi=new T.HemisphereLight(0xc6ddff,0xc3a48c,1.23)
scene.add(sunlight,hemi,sunlight.target,cam)
sunlight.position.copy(sunDir).multiplyScalar(360)
sunlight.castShadow=true
Object.assign(sunlight.shadow.camera,{near:1,far:730,left:-182,right:182,top:68,bottom:-38})
sunlight.shadow.camera.updateProjectionMatrix()
sunlight.shadow.mapSize.set(3072,1536);sunlight.shadow.bias=-.00006;sunlight.shadow.normalBias=.065
const flashlight=new T.SpotLight(0xfff6d9,0,46,.39,.78,1.75)
cam.add(flashlight,flashlight.target);flashlight.target.position.set(0,0,-1)
let time={value:0}, refl={value:1},mproj={value:new T.Matrix4()}
const skyDome=new T.Mesh(new T.SphereGeometry(610,48,28),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{photo:{value:sky},time,sun:{value:sunDir}},
 vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}`,
 fragmentShader:`uniform sampler2D photo;uniform vec3 sun;uniform float time;varying vec3 d;
 void main(){vec3 v=normalize(d);float a=atan(v.z,v.x)-atan(sun.z,sun.x);float h=max(0.,v.y);
 vec2 uv=vec2(.6383+a/6.283185+time*.000064*smoothstep(.08,.35,h),.51055+asin(h)*.314);
 vec3 c=texture2D(photo,uv).rgb;float g=max(dot(v,sun),0.);
 c*=vec3(1.66,1.92,2.34)*mix(vec3(1.),vec3(1.89,1.02,.54),pow(g,4.));
 c+=vec3(1.,.55,.19)*(pow(g,55.)*.9+pow(g,800.)*3.+pow(g,30000.)*24.);
 gl_FragColor=vec4(mix(c,vec3(.74,.76,.79),.3*exp(-h*16.)),1.);
 }`
}))
skyDome.frustumCulled=false;skyDome.renderOrder=100;scene.add(skyDome)
const standard=(color=0xffffff,roughness=.74,metalness=0,o={})=>new T.MeshStandardMaterial({color,roughness,metalness,...o})
const flat=(c,o={})=>new T.MeshBasicMaterial({color:c,...o})
const mat=standard(),metal=standard(0xffffff,.34,.68),glass=standard(0xffffff,.135,.55,{envMapIntensity:1.55}),light=flat(0xffffff)
const dark=0x34383a,silver=0xbfc2c0,black=0x13171b
function textureCanvas(w,h,paint){
 let b=document.createElement('canvas');b.width=w;b.height=h;paint(b.getContext('2d'),w,h)
 let t=new T.CanvasTexture(b);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t
}
const solids=[],stairs=[],grounds=new T.Group(),batch=new Map(),batches=[],unit=new T.BoxGeometry(),pl=new T.PlaneGeometry(),rod=new T.CylinderGeometry(1,1,1,10),q=new T.Quaternion(),up=V(0,1,0),temp=new T.Object3D()
scene.add(grounds)
function mesh(geo,m,x=0,y=0,z=0,parent=scene,shadow=true){
 let obj=new T.Mesh(geo,m);obj.position.set(x,y,z);obj.castShadow=shadow;obj.receiveShadow=true;parent.add(obj);return obj
}
function instance(geo,m,x,y,z,w,h,d,c,a=0,lod=0){
 let key=[geo.id,m.id,lod,lod?floor(x/90):0,lod?floor(z/90):0].join('/')
 if(!batch.has(key))batch.set(key,{geo,m,lod,arr:[]})
 temp.position.set(x,y,z);temp.scale.set(w,h,d)
 if(typeof a==='number')temp.rotation.set(0,a,0);else temp.quaternion.copy(a)
 temp.updateMatrix();batch.get(key).arr.push([temp.matrix.clone(),C(c)])
}
function flush(){
 for(let {geo,m,lod,arr} of batch.values()){
 let obj=new T.InstancedMesh(geo,m,arr.length)
 arr.forEach(([mt,col],i)=>{obj.setMatrixAt(i,mt);obj.setColorAt(i,col)})
 obj.castShadow=m!==light&&lod!==2&&geo!==pl;obj.receiveShadow=true;scene.add(obj)
 if(lod){obj.computeBoundingSphere();batches.push([obj,lod])}
 }batch.clear()
}
const box=(x,y,z,w,h,d,c,a=0,m=mat,l=0)=>instance(unit,m,x,y,z,w,h,d,c,a,l)
function cylinder(x,y,z,r,h,c,m=metal){instance(rod,m,x,y,z,r,h,r,c)}
function bar(A,B,r,c=dark,m=metal,l=0){
 let v=B.clone().sub(A),o=B.clone().add(A).multiplyScalar(.5)
 instance(rod,m,o.x,o.y,o.z,r,v.length(),r,c,q.setFromUnitVectors(up,v.normalize()),l)
}
function wall(x,z,a){
 const dx=cos(a),dz=-sin(a),p=(u,s,y=0)=>V(x+u*dx-s*dz,y,z+u*dz+s*dx)
 function b(u,y,s,w,h,d,c,m=mat,l=0){let o=p(u,s);box(o.x,y,o.z,w,h,d,c,a,m,l)}
 function label(u,y,s,w,h,t,bg='#213035',fg='white',font='bold',lit=.27){
 let o=p(u,s,y),tx=typeof t==='string'?textureCanvas(768,192,(g,W,H)=>{
 g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle=fg;g.font=font+' '+Math.min(145,Math.round(1490*h/w))+'px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(t,W/2,H*.53,W*.94)
 }):t
 let ob=mesh(pl,standard(0xffffff,.44,.05,{map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:lit}),o.x,y,o.z,scene,false);ob.rotation.y=a;ob.scale.set(w,h,1);return ob
 }
 function block(u,s,w,d){let o=p(u,s);solids.push([o.x,o.z,dx,dz,w/2,d/2])}
 return {p,b,label,block,a}
}
function edge(A,B){let dx=B[0]-A[0],dz=B[1]-A[1];return Object.assign(wall(...A,atan2(-dz,dx)),{len:hypot(dx,dz)})}
function poly(points,y,material,parent=scene,height=0){
 const shape=new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)))
 let geo=height?new T.ExtrudeGeometry(shape,{depth:height,bevelEnabled:false}):new T.ShapeGeometry(shape)
 geo.rotateX(-PI/2);let o=mesh(geo,material,0,y,0,parent,height>0);return o
}
function pathLines(points,cb){for(let i=1;i<points.length;i++)cb(edge(points[i-1],points[i]),i)}
function inside(x,z,P){let c=false;for(let i=1;i<P.length;i++){let [a,b]=P[i-1],[d,e]=P[i];if((b>z)!=(e>z)&&x<(d-a)*(z-b)/(e-b)+a)c=!c}return c}
function noiseTex(){
 let n=512,arr=new Uint8Array(n*n*4)
 for(let i=0;i<4;i++)for(let j=0;j<7;j++){
 let s=4<<j,r=Float32Array.from({length:s*s},rnd),at=(x,y)=>r[(x%s)+(y%s)*s]
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
 let a=x*s/n,b=y*s/n,k=floor(a),l=floor(b)
 a-=k;b-=l;a=a*a*(3-2*a);b=b*b*(3-2*b)
 arr[(x+y*n)*4+i]+=((at(k,l)*(1-a)+at(k+1,l)*a)*(1-b)+(at(k,l+1)*(1-a)+at(k+1,l+1)*a)*b)*[78,56,40,31,22,16,11][j]
 }}
 let t=new T.DataTexture(arr,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t
}
const noise=noiseTex()
function materialSet(n,scale,tint,wet=0){
 const maps=['diff','nor','arm'].map(k=>tex[n+'_'+k])
 for(let t of maps)t.repeat.setScalar(1/scale)
 const m=standard(tint,.98,0,{map:maps[0],normalMap:maps[1],roughnessMap:maps[2],aoMap:maps[2],aoMapIntensity:.84})
 m.normalScale.setScalar(wet?.72:1)
 if(!wet)return m
 m.customProgramCacheKey=()=>n
 m.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{refMap:{value:reflect.texture},grit:{value:tex.fine_diff},patchTex:{value:noise},mproj,refl,time})
 s.vertexShader='varying vec3 worldP;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nworldP=(modelMatrix*vec4(transformed,1.)).xyz;')
 s.fragmentShader='uniform sampler2D refMap,patchTex,grit;uniform mat4 mproj; uniform float refl,time;varying vec3 worldP;\n'+s.fragmentShader
 s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 vec2 st=worldP.xz; vec4 f=texture2D(patchTex,st*.035)+texture2D(patchTex,st*.153)*.38;
 float n=f.x*.69+f.z*.22+texture2D(patchTex,st*.006).g*.30+(texture2D(patchTex,st*.51).b-.5)*.32;
 float puddle=smoothstep(.788,.905,n);
 float wet=clamp(.15+smoothstep(.57,.91,n),0.,1.);
 `+(wet===1?`diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(grit,st*.46).rgb,smoothstep(.4,.86,f.y)*.84)*(.64+.28*f.z);
 float wear=sin(3.67*length(st-vec2(2.,-1.)));
 diffuseColor.rgb*=1.-.12*wear*(1.-smoothstep(58.,72.,length(st)));
 `:'')+`
 diffuseColor.rgb*=mix(1.25,.58,wet)*(.43+.84*f.w);
 `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.82,.34,wet);')
 .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(mix(normal,nonPerturbedNormal,.93*puddle));')
 .replace('#include <opaque_fragment>',`
 vec4 proj=mproj*vec4(worldP.x,${wet===1?'0.0':'.18'},worldP.z,1.);
 vec2 uv=proj.xy/proj.w*.5+.5;
 float fres=pow(1.-max(dot(normalize(cameraPosition-worldP),vec3(0,1,0)),0.),4.);
 vec3 ns=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;
 vec2 warp=ns.xy*(.094-.082*puddle)+.015*(f.gb-.65);
 vec2 cell=fract(st*1.4)-.5;float r=length(cell),age=fract(time*.81+texture2D(patchTex,floor(st*1.4)*.235).r*45.);
 warp+=.012*cell*sin((r-age*.47)*126.)*exp(-abs(r-age*.47)*42.)*(1.-age)*puddle;
 uv+=warp*vec2(.7,1.);
 float blur=.018*(1.-puddle);
 vec3 spec=texture2D(refMap,uv).rgb*.4;
 spec+=.15*(texture2D(refMap,uv+vec2(0,blur)).rgb+texture2D(refMap,uv-vec2(0,blur)).rgb+texture2D(refMap,uv+vec2(.41*blur,.4*blur)).rgb+texture2D(refMap,uv-vec2(.41*blur,.4*blur)).rgb);
 float coverage=clamp((.08+.66*fres)*(.048+.19*wet+.79*puddle),0.,.88);
 outgoingLight=mix(outgoingLight,min(spec,vec3(9.)),coverage*refl);
 #include <opaque_fragment>`)
 }
 return m
}
const asphalt=materialSet('road',3,0xc4c7cb,1),tile=materialSet('tiles',1.83,0xc7b5ae,2),stone=materialSet('paving',1.78,0xc4e6ff,2)
const grass=materialSet('grass',2,0x83dd86),concrete=materialSet('concrete',3.25,0xe7efff)
progress(73,'Площадь')

// Local coordinates in metres. East is +X, south is +Z.
const walks=[
 [[-82,-32],[-85,-36],[-154,-57],[-360,-123],[-360,232],[-92,49],[-83,40],[-81,29],[-82,-32]],
 [[-85,68],[-76,64],[-68,61],[-10,87],[-3,94],[3,109],[43,364],[-360,364],[-360,258],[-85,68]],
 [[34,95],[35,87],[43,80],[75,55],[83,47],[86,36],[83,-27],[90,-40],[104,-54],[350,-220],[350,364],[77,364],[34,95]],
 [[71,-70],[62,-68],[52,-70],[10,-88],[7,-96],[-9,-203],[-32,-365],[350,-365],[350,-260],[71,-70]],
 [[-37,-89],[-39,-81],[-46,-74],[-77,-49],[-86,-46],[-98,-49],[-360,-136],[-360,-365],[-78,-365],[-37,-89]]
]
let plane=mesh(new T.PlaneGeometry(1140,1140).rotateX(-PI/2),asphalt,0,0,0,grounds,false)
for(let P of walks){
 poly(P,.17,tile,grounds)
 pathLines(P,({len,b})=>{
 let n=Math.ceil(len/1.13);for(let i=0;i<n;i++)b((i+.5)*len/n,.08,0,len/n-.009,.19,.23,pick([0x8c8781,0x9f9790,0x787778,0x908e8c]),mat,1)
 })
}
const center=[.6,-1.1]
function ring(radius,y,material,slope=0,inner=0){
 let g=new T.RingGeometry(inner,radius,180,1).rotateX(-PI/2),p=g.attributes.position,uv=g.attributes.uv
 for(let i=0;i<p.count;i++){let x=p.getX(i),z=p.getZ(i);uv.setXY(i,x,-z);if(i<=180)p.setY(i,slope)}
 g.computeVertexNormals();mesh(g,material,...[center[0],y,center[1]],material===grass?scene:grounds,false)
}
ring(46,.145,stone)
ring(36,.172,grass,1.75,26);ring(26,1.92,stone,0,24.3);ring(24.3,1.93,grass,2.06,12.6);ring(12.6,4,stone)
function drum(rt,rb,y,h,m,x=.6,z=-1.1){return mesh(new T.CylinderGeometry(rt,rb,h,144),m,x,y,z)}
drum(46,46,.06,.155,standard(0x8d8984))
function circleStrip(r,y,w,h,c){
 let prev;for(let i=0;i<=160;i++){let a=i*TAU/160,B=[.6+r*cos(a),-1.1+r*sin(a)];if(prev){let {len,b}=edge(prev,B);b(len/2,y,0,len+.012,h,w,c)}prev=B}
}
for(let [r,y] of [[46,.13],[36,.167],[26,1.945],[24.3,1.951],[12.6,4.02]])circleStrip(r,y,.19,.14,0xafa9a1)
let ramps=[.135,PI+.135,2.26,5.4]
function islandY(r){return r<12.6?4:r<24.3?1.93+(24.3-r)*.176:r<26?1.92:r<36?.17+(36-r)*.175:r<46?.145:0}
for(let a of ramps){
 let {b}=wall(.6,-1.1,a)
 for(let i=0;i<36;i++){
 let r=12.6+i*.65;if(i>18&&a<5&&a>1&&a<3)continue;b(0,islandY(r+.18)-.069,r+.325,3.9,.165,.661,0xb7b3ab)
 for(let side of [-1,1])b(side*2,islandY(r+.18),r+.325,.15,.18,.67,0xc4c0bc)
 }}
const route=pts=>new T.CatmullRomCurve3(pts.map(([x,z])=>V(x,0,z)),false)
let rail=route(data.tram)
for(let d of [-.762,.762]){
 let pts=rail.getSpacedPoints(560),prev
 for(let i=0;i<pts.length;i++){
 let p=pts[i],v=rail.getTangentAt(i/560)
 let end=[p.x+d*v.z,p.z-d*v.x]
 if(prev){let {len,b}=edge(prev,end),y=hypot(...end)<46.5?.151:.009;b(len/2,y,0,len+.03,.021,.139,0x46433f,metal);b(len/2,y+.012,0,len+.02,.015,.056,0xaea9a2,metal)}
 prev=end
 }}
// Broken lane paint and angled parking lines
const paint=standard(0xc6bfaa,.67,0,{map:tex.concrete_diff})
for(let r of [50.4,54.2,58.2,62.2,66.2]){
 for(let i=0;i<92;i++){let a=i*TAU/92
 if(r>60&&sin(5*a)<-.48)continue
 box(.6+r*sin(a),.008,-1.1+r*cos(a),1.45,.009,.118,0xe2e0dc,a,paint)
 }}
for(let i of [0,2,10,15,18,20,21,22,23,25,26,27]){
 let road=data.roads[i];pathLines(road.p,({len,p,b})=>{
 for(let j=2;j<len;j+=6){let f=p(j,0),r=f.length();if(r<73||r>333)continue
 for(let k=1;k<(road.lanes||2);k++)b(j,.008,(k-road.lanes/2)*3.38,2.95,.01,.135,0xffffff,paint)
 }})
}
const parked=[]
for(let pts of data.parking.slice(0,6)){
 let side;pathLines(pts,e=>{if(!side||side.len<e.len)side=e})
 let {p,len,b,a}=side,pt=p(len/2,1),s=inside(pt.x,pt.z,pts)?1:-1
 if(len>62)continue
 for(let u=0;u<len-2.7;u+=2.78){
 b(u,.012,s*2.6,.10,.012,5,0xffffff,paint)
 if(rnd()<.74){let v=p(u+1.4,2.5*s)
 if(!walks.some(P=>inside(v.x,v.z,P)))parked.push([v.x,v.z,a+(rnd()<.5?PI:0)])
 }
 }}
// Monument. 4 m mound, 4.5 m plinth, 26 m tapered stainless-steel spire.
let granite=standard(0x363130,.51,.23,{map:tex.concrete_diff}),rim=standard(0xc0bfc0,.24,.66)
drum(5.3,5.55,4.15,.32,granite);drum(2.43,2.52,4.68,.79,rim)
drum(5.21,2.42,5.065,.135,granite);drum(5.245,5.245,5.14,.11,rim)
const display=standard(0xaf989e,.48,.12,{map:tex.labour,emissiveMap:tex.labour,emissive:0xffffff,emissiveIntensity:.25})
const commemoration=textureCanvas(2048,588,(g,w,h)=>{
 g.drawImage(tex.labour.image,0,0,w,h)
 const grad=g.createLinearGradient(0,0,w,0)
 grad.addColorStop(0,'#201820ef');grad.addColorStop(.32,'#1e1218de');grad.addColorStop(.51,'#26141d10');grad.addColorStop(1,'#30182454')
 g.fillStyle=grad;g.fillRect(0,0,w,h);g.textAlign='center';g.fillStyle='#f4e0c2'
 g.font='bold 72px Georgia';g.fillText('НОВОСИБИРСК',401,212)
 g.fillRect(238,260,334,3);g.font='bold 53px Arial';g.fillText('ГОРОД ТРУДОВОЙ',401,351);g.fillText('ДОБЛЕСТИ',401,422)
})
commemoration.repeat.set(3,1);tex.labour.repeat.set(3,1)
let screenSlide=false
function changeScreen(t){
 let next=t%24>14
 if(next!==screenSlide){screenSlide=next;display.emissiveMap=display.map=next?commemoration:tex.labour}
 display.emissiveIntensity=.335+.07*sin(t*.67)
}
drum(5.20,5.20,6.735,3.1,display);drum(5.24,5.24,8.315,.09,rim);drum(4.8,5.19,8.425,.15,granite)
let metalArt=textureCanvas(384,2048,(g,w,h)=>{
 g.fillStyle='#a1a6aa';g.fillRect(0,0,w,h)
 for(let y=1026;y<h;y+=365){g.save();g.translate(w/2,y);if(y%2)g.scale(-1,1)
 g.drawImage(tex.labour.image,0,0,770,724,-192,0,384,368);g.restore()}
 let im=g.getImageData(0,0,w,h),a=im.data
 for(let i=0;i<a.length;i+=4){let f=a[i+1]>145?169:a[i]>117?87:19;a[i]=f;a[i+1]=f+4;a[i+2]=f+10}
 g.putImageData(im,0,0)
 for(let i=-5;i<6;i++)for(let j of [-1,1]){
 g.lineWidth=13;g.strokeStyle='#212325';g.beginPath();g.moveTo(i*130,0);g.lineTo(i*130+580*j,1210);g.stroke()
 g.lineWidth=4;g.strokeStyle='#b4b4b0';g.stroke()}
 
})
let decree=textureCanvas(480,3000,(g,w,h)=>{
 g.fillStyle='#29373d';g.fillRect(0,0,w,h)
 g.fillStyle='#e8e4cb';g.textAlign='center';g.font='bold 43px Georgia'
 ;['НОВОСИБИРСК','ГОРОД','ТРУДОВОЙ','ДОБЛЕСТИ'].forEach((s,i)=>g.fillText(s,240,1740+i*72,425))
 g.font='27px Georgia';g.fillText('2 ИЮЛЯ 2020',240,2120)
 g.strokeStyle='#dbd4b0';g.lineWidth=8;g.beginPath();g.moveTo(110,1260);g.lineTo(370,1260);g.lineTo(370,1430);g.lineTo(240,1510);g.lineTo(110,1430);g.closePath();g.stroke();g.beginPath();g.moveTo(120,1450);g.lineTo(360,1270);g.stroke()
 for(let j=0;j<16;j++){g.fillStyle='#888e8f';g.fillRect(0,j*200,w,2)}
})
for(let i=0;i<4;i++){
 let a=.14+PI/2*i,{p}=wall(.6,-1.1,a),verts=[p(-1.53,1.53,8.5),p(1.53,1.53,8.5),p(.268,.268,34.5),p(-.268,.268,34.5)]
 let g=new T.BufferGeometry().setFromPoints(verts);g.setIndex([0,1,2,0,2,3]);g.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));g.computeVertexNormals()
 mesh(g,standard(0xf8faff,.28,.5,{map:i%2?metalArt:decree,side:T.DoubleSide}))
 bar(verts[0],verts[3],.079,0xe1e3e4)
}
box(.6,34.49,-1.1,.542,.035,.542,silver,.14,metal)
progress(78,'Архитектура')
await new Promise(requestAnimationFrame)

const room=standard(0xffffff,.18,.26,{map:tex.rooms,emissive:0xffffff,emissiveMap:tex.rooms,emissiveIntensity:.22,envMapIntensity:1.2})
room.onBeforeCompile=s=>s.vertexShader=s.vertexShader.replace('#include <uv_vertex>',`
#include <uv_vertex>
float id=floor(12.*fract(sin(dot(instanceMatrix[3].xyz,vec3(28.2,13.46,89.9)))*4591.75));
vMapUv=(vec2(mod(id,4.),floor(id*.25))+.015+.97*uv)/vec2(4.,3.);
vEmissiveMapUv=vMapUv;`)
const wallMat=concrete.clone()
wallMat.onBeforeCompile=s=>s.vertexShader=s.vertexShader.replace('#include <uv_vertex>',`
#include <uv_vertex>
vec2 wallUV=vec2(abs(normal.x)>.68?position.z:position.x,position.y)*.19;
vMapUv=wallUV;vNormalMapUv=wallUV;vRoughnessMapUv=wallUV;vAoMapUv=wallUV;`)
const retail=Array.from({length:4},(_,i)=>{
 let t=tex.shops.clone();t.repeat.set(.493,.493);t.offset.set(.003+(i%2)*.5,.003+floor(i/2)*.5);t.needsUpdate=true
 return standard(0xffffff,.195,.24,{map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.6})
})
const shops={4:['ВТБ','ЖИВИКА','ОПТИКА','БЕЛАЯ ЛОШАДЬ'],5:['ДУДНИК','СУМОЧНЫЙ РАЙ','СБЕРБАНК','АГФА'],6:['МТС','МегаФон','Большая кухня','КОФЕ'],7:['ЧИТАЙ-ГОРОД','СБЕРБАНК','ОЗОН','Лап Лапыч'],8:['АКСОН','Рахат'],12:['ВИЛКА ЛОЖКА','АВТОЛЮКС','МРТ ЭКСПРЕСС','ЧЕМПИОН'],15:['КАЛИНА ЦЕНТР','АКАДЕМИЯ КОФЕ']}
const boards=['#0d437d','#18483b','#782e23','#262629','#79352c','#34425c']
let signs=0
function storefront(e,n,i){
 let {b,p,label,len}=e,W=len/n
 for(let j=0;j<n;j++){
 let u=W*(j+.5),wide=W*.72
 if(data.metro.some(([x,z])=>p(u,0).distanceTo(V(x,0,z))<4))continue
 b(u,1.86,.093,wide+.22,3.4,.205,0x726c61)
 b(u,1.88,.205,wide,3.17,.084,0x262829)
 let panes=max(2,Math.round(wide/1.4))
 let center=p(u,.26,1.86)
 instance(pl,retail[(i+Math.floor(j/3))%4],center.x,center.y,center.z,wide-.07,3.026,1,0xe8e3e1,e.a,1)
 for(let k=0;k<panes;k++){
 let a=u-wide/2+wide/panes*(k+.5)
 b(a+wide/panes*.5,1.861,.285,.069,3.095,.082,silver,metal,1)
 b(a,2.78,.264,wide/panes,.074,.085,silver,metal,1)
 if(j%3===1)b(a+.33,1.27,.327,.043,.64,.048,silver,metal,2)
 }
 b(u,.325,.27,wide+.18,.21,.56,0x777170)
 if(i===4||i===5||i===7){
 let r=wide/2
 for(let k=0;k<=28;k++){let a=k*PI/28,o=p(u+cos(a)*r,.238,3.1+sin(a)*.605)
 instance(unit,mat,o.x,o.y,o.z,.158,.168,.185,0x999285,new T.Quaternion().setFromEuler(new T.Euler(0,e.a,atan2(.606*cos(a),-r*sin(a)),'YXZ')),2)}
 }
 if(j%3===1&&shops[i]){
 let name=shops[i][signs++%shops[i].length],w=min(7.8,W*2.55,.59*name.length+1.2)
 b(u,3.91,.32,w,.84,.28,black)
 label(u,3.91,.469,w-.05,.8,name,name==='ВТБ'?'#094a9b':name==='СБЕРБАНК'?'#0a6243':pick(boards))
 }
 }}
function building(B,i){
 let pts=B.p.slice(),levels=Number(B.levels)||1
 let area=pts.reduce((s,[x,z],j,p)=>s+(j?z*p[j-1][0]-x*p[j-1][1]:0),0)
 if(abs(area)<95||i===1||i===11)return
 if(area>0)pts.reverse()
 const classic=[4,5,7].includes(i),core=[4,5,6,7,8,12,13,15,17].includes(i)
 const industrial=[12,13,15,17].includes(i),step=classic?3.39:i===6?3.03:industrial?3.67:3.04
 const ground=core?4.64:3.4,h=ground+(levels-1)*step
 let m=wallMat.clone();m.onBeforeCompile=wallMat.onBeforeCompile
 m.color.set(classic?0xe3e6e3:i===6?0xbcb4a3:i===15?0x885640:pick([0xc6cbd1,0xb8ac9d,0xe1d4cb,0xe2e2de]))
 poly(pts,0,m,scene,h);poly(pts,h+.02,standard(0x555452))
 pathLines(pts,(e,id)=>{
 const {p,b,len,label,a}=e,mid=p(len/2,0)
 if(len<1.2)return
 let front=mid.dot(p(0,1).sub(p(0,0)))<10,detail=core&&front&&mid.length()<183
 b(len/2,h-.08,.09,len+.36,.36,.59,industrial?dark:0x99978d)
 if(len<3)return
 if(detail){
 b(len/2,.44,.07,len,.68,.27,0x4c4743)
 for(let j=0;j<=9;j++)b(len/2,.83+j*.394,.035,len,.018,.1,0x67635e,mat,2)
 for(let [y,dep,ht,col] of [[ground,.48,.22,0xb0aa9d],[ground+.21,.21,.11,0xb2aa99],[h-.41,.6,.21,0xcac4b9],[h-.7,.34,.16,0x706e66],[h+.2,.36,.18,0x38383c],[h-step*2,.21,.16,0xb6afa0]]){
 b(len/2,y,.09,len+.15,ht,dep,col)}
 if(classic)for(let j=.25;j<len;j+=.54)b(j,h-.65,.24,.22,.32,.39,0xb5afa1,mat,1)
 for(let u=.36;u<len;u+=17){
 let t=p(u,.25);cylinder(t.x,h*.48,t.z,.077,h*.96,0x7b7d7b)
 for(let y=1;y<h;y+=2.7)cylinder(t.x,y,t.z,.09,.047,0x353737)
 }
 for(let u=3;u<len;u+=12){
 b(u,h+.58,-2.4,1.32,1.29,1.57,0x958e84);b(u,h+1.27,-2.4,1.52,.16,1.78,dark)
 if(rnd()<.5)bar(p(u,-2.4,h+1),p(u,-2.4,h+3.56),.029)
 }
 }
 const n=max(1,Math.round(len/(industrial?2.15:classic?3.42:3.11))),w=len/n
 if(detail&&shops[i])storefront(e,max(1,Math.round(len/4.06)),i)
 for(let j=0;j<n;j++){
 let u=(j+.5)*w,balcony=(j%6===1||j%6===4)&&!industrial
 if(detail&&classic&&(j===0||j===n-1||j%8===4)){
 b(u,h*.5+1.91,.085,w*.94,h-4,.23,0x999587,mat,1)
 }
 let protrude=classic&&(j===0||j===n-1||j%8===4)&&detail?.22:0
 for(let k=0;k<levels-1;k++){
 let y=ground+step*(k+.48),ww=industrial?w*.94:min(w*.61,1.72),wh=industrial?2.12:classic?1.82:1.63
 let point=p(u,protrude+.128,y)
 if(!front&&!core&&mid.length()>255)continue
 let frameColor=pick([0xc6bfb4,0xa7a49a,0x76716b,0xe0dad2])
 let tint=pick([0xd5d5cd,0x828c92,0x585654,0x979697,0x636c7b,0xd2c1a2])
 if(detail){
 b(u,y,protrude+.024,ww+.26,wh+.29,.135,0x454341,mat,1)
 b(u,y,protrude+.088,ww+.105,wh+.11,.034,frameColor,mat,1)
 b(u,y-wh/2-.083,protrude+.19,ww+.29,.102,.36,0x8d8c86,mat,1)
 b(u,y,protrude+.157,.054,wh,.069,frameColor,mat,1)
 if(classic)b(u,y+.5,protrude+.147,ww,.048,.061,frameColor,mat,2)
 if(classic&&k===3)b(u,y+wh*.5+.23,protrude+.21,ww+.4,.175,.39,0xc3baa6,mat,1)
 if(!industrial&&rnd()<.058){
 b(u+1.06,y-.87,.37,.73,.54,.43,0xbcbab1,mat,1)
 b(u+1.04,y-.87,.595,.56,.41,.04,0x555655,mat,1)
 for(let t=0;t<7;t++)b(u+1.04,y-.697-t*.055,.623,.56,.018,.04,silver,mat,2)
 }
 }
 instance(pl,room,point.x,point.y,point.z,ww,wh,1,tint,a,0)
 if(balcony&&k>0&&front&&len>6&&core){
 let base=y-step*.45
 b(u,base,.55,2.64,.19,1.32,0x979285,mat,1)
 b(u,base+1,1.14,2.59,.076,.115,0x524f49,metal,1)
 for(let s of [-1,1])b(u+s*1.23,base+.5,.71,.073,1,.95,0x696559,mat,1)
 if(rnd()<.47){
 b(u,base+.55,1.12,2.49,.91,.09,pick([0x81786b,0xc4c2ad,0x69655b]),mat,1)
 b(u,y+.37,.71,2.49,1.76,.79,0x49535c,glass,1)
 for(let t=-2;t<=2;t++)b(u+t*.61,y+.36,1.145,.06,1.84,.085,frameColor,mat,1)
 b(u,y+1.28,.65,2.56,.14,1.15,frameColor,mat,1)
 }else for(let t=-6;t<=6;t++)b(u+t*.2,base+.5,1.14,.034,1,.043,0x383838,metal,2)
 }
 }
 }
 if(detail&&len>18&&B.num)label(1.3,3.97,.39,1.7,.53,B.num,'#124277')
 })
}
data.buildings.forEach(building)
let clockBoard=textureCanvas(512,860,()=>{}),lastMinute=-1
function clockTick(t){
 let minute=floor(t/60)+1196
 if(minute===lastMinute)return
 lastMinute=minute;let g=clockBoard.image.getContext('2d')
 g.fillStyle='#111e28';g.fillRect(0,0,512,860);g.textAlign='center';g.shadowColor='#bbebff';g.shadowBlur=9;g.fillStyle='#ecffff';g.font='bold 155px Arial'
 g.fillText(String(floor(minute/60)%24).padStart(2,'0')+':'+String(minute%60).padStart(2,'0'),256,264,500)
 g.font='bold 102px Arial';g.fillText('+19 °C',256,480)
 g.font='56px Arial';g.fillText('25 АВГУСТА',256,685)
 g.shadowBlur=0;g.fillStyle='#0005';for(let k=0;k<860;k+=5)g.fillRect(0,k,512,1)
 clockBoard.needsUpdate=true
}
clockTick(0)
function book(){
 const pts=data.buildings[11].p.slice().reverse()
 poly(pts,.12,standard(0x9ba0a0),scene,38.72)
 pathLines(pts,({len,b,p,label,a})=>{
 if(len<1)return
 b(len/2,38.94,.08,len+.1,.5,.53,0xb6b7b8,metal)
 b(len/2,38.43,.06,len,.09,.29,dark)
 for(let j=0;j<len;j+=1.4)b(j,19.7,.065,.018,37.3,.023,0x84878a,metal,1)
 })
 for(let [A,B,spine] of [[[22.9,-111.4],[48.9,-113.2]],[[54,-112.2],[66.7,-91.6]],[[48.9,-113.2],[54,-112.2],true]]){
 let {p,b,len,a,label}=edge(A,B),w=len/(spine?4:20),n=spine?4:20
 b(len/2,2.38,.23,len,4.7,.53,0x293137,glass)
 for(let k=0;k<10;k++){
 let y=6.24+k*3.33
 b(len/2,y,.22,len,2.27,.38,0x303a43,metal)
 b(len/2,y+1.65,.42,len,1.13,.65,spine?0x8b969b:0xe1e3e0,metal)
 b(len/2,y+1.13,.71,len,.054,.16,0x4e5358,metal)
 b(len/2,y-1.1,.52,len,.13,.39,0x858989,metal)
 for(let j=0;j<n;j++){
 let u=(j+.5)*w,pt=p(u,.459,y)
 instance(pl,room,pt.x,pt.y,pt.z,w-.061,2.04,1,pick([0x687482,0xb6c1c9,0x454957,0x89939a]),a)
 b(j*w,y,.485,.071,2.23,.12,0x778088,metal)
 if(j%4===0)b(j*w,y,.543,.242,2.28,.21,0xbfc4c5,metal)
 if(j%2===0)b(j*w,y+1.62,.757,.021,1.054,.022,0x777a7e)
 b(u,y+.55,.53,w,.064,.08,0x687681,metal,1)
 if(k===0)b(j*w,2.4,.57,.092,4.4,.11,0x84898b,metal)
 }
 }
 b(len/2,4.67,.48,len,.61,1.11,0xd3d4d0,metal)
 if(spine){b(len/2,10,.89,len+1,10,.49,black);label(len/2,10,1.15,len+.89,9.82,clockBoard,undefined,undefined,undefined,1.8)}
 else{
 b(A[0]<30?.39:len-.39,21.83,.58,.94,34.2,.54,0xdce0de,metal)
 for(let f of [.09,.91]){bar(p(len*f,.93,.18),p(len*f+(f<.5?-1:1),.93,4.47),.37,0xc6c4bd);bar(p(len*f,.93,.18),p(len*f+(f>.5?-1:1),.93,4.47),.32,0xc6c4bd)}
 b(len/2,3.65,1.12,7.7,.28,2.4,0x656665,metal)
 for(let d of [-1,1]){let v=p(len/2+d*3.3,2);cylinder(v.x,1.83,v.z,.084,3.5,silver)}
 }
 }
 for(let [A,B] of [[[66.7,-91.6],[83,-103.3]],[[21.5,-126.3],[22.9,-111.4]]]){
 let {b,len}=edge(A,B)
 b(len*.48,21,.14,1.36,34.2,.19,0x383d42,glass)
 for(let i=0;i<11;i++)b(len/2,4.58+3.31*i,.07,len,.036,.07,0x7c8184,metal)
 for(let side of [-1,1])b(len*.48+side*.72,21,.21,.114,34.3,.18,silver,metal)
}
for(let j=0;j<5;j++)box(39+j*6,39.45,-119,3.3,1.3,3,0x888783)
}
book()

function metro(x,z,a,num){
 let {p,b,label,block}=wall(x,z,a)
 let v=num===1?5.6:num===2?4.2:3.87
 block(0,.42,v*2,.73);if(num<=2){b(0,2.18,-2.15,v*2,4.15,4.45,0x757574);block(0,-2.15,v*2,4.4)}
 b(0,1.82,.31,v*2,3.5,.69,0x22282b)
 for(let i=0;i<6;i++){
 let w=v*.287,u=w*(i-2.5)
 let window=p(u,.746,1.91)
 instance(pl,retail[0],window.x,window.y,window.z,w-.075,1.57,1,0x7d8992,a)
 b(u,1.87,.691,w-.053,2.84,.09,0x364044,glass);b(u+w/2,1.88,.775,.094,2.98,.19,0xa7a9a8,metal)
 b(u,2.71,.773,w,.067,.087,silver,metal)
 b(u,1.03,.774,w,.133,.09,silver,metal)
 b(u+.29,1.51,.857,.053,.71,.089,0xc8b37a,metal)
 b(u,.58,.781,w,.49,.1,0x898b8a,metal)
 }
 label(0,3.14,.805,5.25,.42,'СТАНЦИЯ «ЗАЕЛЬЦОВСКАЯ»','#16375c')
 for(let s of [-1,1]){
 b(s*v,2,.76,.65,3.82,1.64,0x9c9991);block(s*v,.76,.65,1.64)
 for(let k=1;k<10;k++)b(s*v,k*.37,1.585,.656,.014,.024,0x666764)
 bar(p(s*v,1.28,2.3),p(s*v,2.62,3.64),.065,silver)
 }
 b(0,3.72,1.19,v*2+.89,.27,3.29,0x8e9093,metal)
 b(0,4.06,1.23,v*2+.94,.57,3.34,num===1?0x7c756b:0x274477,metal)
 label(0,4.07,2.921,2*v+.85,.56,'ЗАЕЛЬЦОВСКАЯ     •     ВХОД '+num,'#19426a')
 let logo=textureCanvas(256,256,g=>{g.fillStyle='#fffefa';g.fillRect(0,0,256,256);g.fillStyle='#cd1423';g.beginPath();for(let [x,y] of [[7,201],[60,51],[128,139],[196,51],[249,201],[189,201],[175,147],[128,212],[81,147],[67,201]])g.lineTo(x,y);g.fill()})
 b(0,4.96,2.61,1.36,1.36,.27,0xe9e8e5);label(0,4.96,2.76,1.3,1.3,logo,0,0,0,.59)
 for(let k=0;k<2;k++)b(0,.24+k*.094,1.3-k*.2,2*v,.124,1.71-k*.4,0x7a746c)
 stairs.push([x,z,cos(a),-sin(a),v])
 for(let j=-1;j<=1;j++)b(j*v*.56,3.565,1.8,1.34,.04,.23,C(0xffe2bb).multiplyScalar(2),light)
}
metro(-51.9,-77.9,-.03,1);metro(6.5,-124,-1.43,2);metro(-9.1,107.5,1.71,3);metro(60.5,79.8,-2.255,4)
function fence(A,B){
 let {p,b,len,block}=edge(A,B),n=Math.round(len/2.65),w=len/n
 block(len/2,0,len,.073)
 for(let i=0;i<=n;i++){
 let u=i*w
 b(u,.693,0,.071,1.13,.071,0x777979,metal)
 b(u,1.26,0,.094,.025,.094,0xaaa9a5,metal)
 b(u,.238,0,.149,.154,.139,0x565557,metal)
 if(i===n)break
 for(let y of [.34,1.18])b(u+w/2,y,0,w,.06,.052,0x898b89,metal)
 for(let s of [-1,1])bar(p(u,0,.76+.4*s),p(u+w,0,.76-.4*s),.018,0x898b89)
 b(u+w/2,.76,0,.13,.13,.068,0x878784,metal)
 }}
fence([36,86.75],[46.4,77.65]);fence([47,77.2],[60.2,66.5]);fence([.3,103],[2.2,117]);fence([-76,-48.3],[-55,-65.1])
progress(84,'Свет и отражения')
// Street furniture, power supply and suspended contact wires
const cable=(A,B,sag=.28,width=.027)=>{
 let last=A;for(let j=1;j<=6;j++){let t=j/6,end=A.clone().lerp(B,t);end.y-=4*t*(1-t)*sag;bar(last,end,width,0x272627);last=end}
}
function mast(x,z,a,pair=false){
 const {p,b,block}=wall(x,z,a)
 cylinder(x,4.89,z,.124,9.78,0x90918e,mat);cylinder(x,1.42,z,.191,2.84,0x9d9b93,mat)
 block(0,0,.32,.32)
 for(let y of [.27,.43,2.76,2.85,5.9,6.2,6.7,9.33])cylinder(x,y,z,y<3?.205:.144,.071,0x72746e)
 for(let s of pair?[-1,1]:[1]){
 let last=p(0,0,9.45)
 for(let j=1;j<=8;j++){
 let t=j/8,pt=p(s*(2.7*t*t+.05*t),0,9.45+2.65*t-1.17*t*t)
 bar(last,pt,.048,0x8c8e8c);last=pt
 }
 b(s*2.8,10.93,0,1.09,.114,.38,0x606362,metal)
 b(s*2.8,10.866,0,.95,.03,.308,0xffe2b8,light)
 }
}
for(let i=0;i<10;i++){
 let a=i*TAU/10+.16
 let P=(a,r,h)=>V(sin(a)*r+.6,h,cos(a)*r-1.1),pole=P(a,45.36,6.44)
 mast(pole.x,pole.z,a,true)
 let outer=P(a,89,6.7);mast(outer.x,outer.z,a+PI/2);cable(pole,outer,.48)
 for(let r of [55.65,56.33,62.15,62.85]){
 for(let j=0;j<3;j++){
 let angle=a+TAU/30*j
 cable(P(angle,r,5.83),P(angle+TAU/30,r,5.83),.076,.029)
 if(j===1&&r===55.65)cable(pole,P(a+TAU/10,89,6.56),.38,.016)
 bar(P(angle,r,5.83),P(angle,r,6.08),.022)
 }}
}
for(let [A,B,n] of [[[5,115],[37,323],6],[[37,117],[69,330],7],[[-36,-102],[-69,-298],6],[[12,-92],[-18,-295],6],[[-90,44],[-264,162],7],[[-85,70],[-255,185],6],[[91,-43],[292,-180],7],[[73,-71],[271,-205],6],[[-89,-46],[-275,-110],6]]){
 let {p,a,len}=edge(A,B)
 for(let j=0;j<n;j++){
 let t=j*len/n,pt=p(t,0)
 mast(pt.x,pt.z,a+PI/2)
 for(let r of [0,7.45,8.13])cable(p(t,r,6.16),p(t+len/n,r,6.16),r===0?.53:.16);cable(p(t,0,6.55),p(t,8.16,6.16),.11);if(j===n-1)cable(p(t+len/n,0,6.55),p(t+len/n,8.16,6.16),.11)
 if(j===n-1){let end=p(t+len/n,0);mast(end.x,end.z,a+PI/2)}
 }}
const signals=[],lampGeo=new T.SphereGeometry(1,12,8)
function setLight(x,z,a,offset){
 const {p,b,block}=wall(x,z,a)
 cylinder(x,2.14,z,.078,4.3,0x818078);block(0,0,.19,.19)
 b(0,3.6,.14,.49,1.31,.263,black)
 b(0,3.6,.013,.543,1.38,.037,0x999c98)
 let bulbs=[]
 for(let k=0;k<3;k++){
 let pt=p(0,.286,4.01-k*.418),o=mesh(lampGeo,flat(0x171b1d),pt.x,pt.y,pt.z,scene,false)
 o.scale.set(.16,.16,.046);o.rotation.y=a;bulbs.push(o)
 b(0,pt.y+.186,.344,.396,.046,.297,black)
 }
 signals.push({bulbs,offset})
}
for(let [x,z,a,phase] of [[33,89,.145,0],[-1,92,3.29,0],[-35,-90,3.3,0],[7,-95,.15,0],[-78,68,-.979,12],[-94,44,2.15,12],[81,-68,2.15,12],[91,-42,-.979,12],[-90,-36,-1.9,12]])setLight(x,z,a,phase)
function bench(x,z,a){
 let {b,block}=wall(x,z,a)
 for(let i=0;i<6;i++)b(0,.645,i*.092-.2,2.52,.052,.081,0x78503a)
 for(let i=0;i<4;i++)b(0,.82+i*.109,-.23,2.52,.094,.05,0x875c3a)
 for(let s of [-1,1]){b(s*.94,.42,0,.08,.456,.46,dark,metal);b(s*.94,.8,-.229,.082,.88,.068,dark,metal)}
 block(0,0,2.54,.54)
}
const shelterGlass=standard(0x8eafba,.137,.34,{transparent:true,opacity:.32,depthWrite:false})
function busStop(x,z,a){
 let {b,label,p,block}=wall(x,z,a)
 for(let s of [-3.3,-1.1,1.1,3.3]){b(s,1.5,0,.098,2.68,.12,0x52575b,metal);b(s,.269,0,.17,.23,.19,dark,metal)}
 b(0,1.51,0,6.6,2.38,.036,silver,shelterGlass);block(0,0,6.63,.1)
 b(0,2.91,.82,7,.21,2.51,dark,metal)
 b(0,2.78,1.8,5.7,.036,.091,0xffe9c9,light)
 b(0,2.67,0,6.7,.45,.2,dark)
 label(0,2.67,.11,6.62,.414,hypot(x,z)<101?'Площадь Калинина':'Метро «Заельцовская»','#213842')
 let pt=p(-.9,.58);bench(pt.x,pt.z,a)
 b(2.36,1.54,.125,1.54,2,.13,0x423c39)
 label(2.36,2.26,.211,1.45,.48,'МАРШРУТЫ','#265783')
 let timetable=textureCanvas(384,460,(g,w,h)=>{g.fillStyle='#dedad1';g.fillRect(0,0,w,h);g.fillStyle='#162632';g.font='bold 24px Arial'
 ;['АВТОБУСЫ','13    28    34    44','64    97    19    72','106    119    27','ТРОЛЛЕЙБУСЫ','24    14'].forEach((s,i)=>{g.fillText(s,18,51+i*70,350);g.fillRect(15,68+i*70,350,2)})})
 label(2.36,1.31,.211,1.42,1.39,timetable)
 let bin=p(4,.33);cylinder(bin.x,.65,bin.z,.269,.93,0x494b4b);cylinder(bin.x,1.14,bin.z,.28,.062,black);block(4,.33,.51,.51)
 let stop=p(-3.9,1.18);cylinder(stop.x,1.82,stop.z,.052,3.35,0x989998)
 let sign=textureCanvas(192,280,(g,w,h)=>{g.fillStyle='#124889';g.fillRect(0,0,w,h);g.fillStyle='white';g.fillRect(15,16,162,170);g.fillStyle='#111';g.fillRect(29,66,134,65)
 for(let k of [58,134]){g.beginPath();g.arc(k,131,13,0,TAU);g.fill()}
 g.fillStyle='white';for(let k=0;k<5;k++)g.fillRect(34+k*26,71,21,33)})
 b(-3.9,3.37,1.16,.77,1.12,.085,dark);label(-3.9,3.37,1.21,.75,1.09,sign)
}
for(let [x,z,a] of [[89,7,-1.65],[88,33,-1.65],[69,61.5,-2.25],[1,120,1.735],[-111,48,.6],[1,-146,-1.42]])busStop(x,z,a)
function kiosk(x,z,a){
 let {b,block,label}=wall(x,z,a)
 block(0,0,3.54,2.05)
 b(0,1.52,0,3.56,2.69,2.05,0x474c51,metal)
 b(0,2.93,0,3.78,.176,2.24,dark,metal)
 label(0,2.57,1.043,3.47,.435,'ПРЕССА   •   ОТКРЫТКИ','#24527a')
 b(0,1.58,1.046,3.4,1.45,.071,black)
 for(let i=-5;i<=5;i++)for(let j=0;j<4;j++){
 if(abs(i)<=1&&j<3)continue
 let u=i*.301,y=1.066+j*.341
 b(u,y,1.095,.289,.317,.032,pick([0xefddc4,0x93261f,0xe8e2e0,0x8c9965,0xd68c44]))
 b(u,y+.103,1.117,.25,.072,.01,pick([0x29558a,0xffffff,0x711717]))
 b(u,y-.05,1.117,.136,.156,.01,pick([0x736455,0x948074,0x757468]))
 }
 b(0,.939,1.292,1.14,.074,.48,silver,metal)
}
kiosk(63,70,-1.91);kiosk(92,10,-1.66);kiosk(-88,-16,1.57)
function lid(x,z,y){
 let t=textureCanvas(512,512,g=>{
 g.fillStyle='#292725';g.fillRect(0,0,512,512);g.lineWidth=7
 for(let r=30;r<256;r+=19){g.beginPath();g.arc(256,256,r,0,TAU);g.strokeStyle='#545351';g.stroke()}
 g.fillStyle='#828078';g.textAlign='center';g.font='bold 44px Arial';g.fillText('ГТС',256,268)
 })
 let o=mesh(new T.CircleGeometry(.41,48),standard(0xffffff,.44,.6,{map:t,bumpMap:t,bumpScale:.23}),x,y+.012,z,scene,false);o.rotation.x=-PI/2
}
for(let pos of [[53.3,77,.17],[42,85,.17],[19,96,0],[36,64,0],[-44,-69,.17],[-58,-51,0],[-5,102,.17]])lid(...pos)

const foliage=textureCanvas(512,512,(g,w,h)=>{
 function branch(x,y,a,len,dep){
 let X=x+cos(a)*len,Y=y+sin(a)*len
 g.strokeStyle='#50402d';g.lineWidth=dep+1;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
 if(dep===0){
 for(let i=0;i<15;i++){g.fillStyle=pick(['#828f50','#d3d678','#697748','#becb81','#495b2e']);g.beginPath();g.ellipse(X+range(-36,36),Y+range(-30,30),range(4,8),range(8,16),a+rnd()*2,0,TAU);g.fill()}
 }else for(let s of [-1,0,1])branch(X,Y,a+s*range(.44,1.1),len*range(.57,.82),dep-1)
 }
 for(let i=0;i<6;i++)branch(256,284,i*1.047,70,3)
})
const leaves=standard(0xffffff,.94,0,{map:foliage,alphaTest:.47,side:T.DoubleSide,emissive:0x594918,emissiveMap:foliage,emissiveIntensity:.19})
leaves.onBeforeCompile=s=>{
 s.uniforms.time=time;s.vertexShader='uniform float time;\n'+s.vertexShader.replace('#include <begin_vertex>',`
 #include <begin_vertex>
 transformed.x+=.029*sin(time*1.45+instanceMatrix[3].z+position.y)*uv.y;
 transformed.z+=.023*cos(time*.82+instanceMatrix[3].x); `)}
function tree(x,z,h,near=true){
 const c=pick([0x9eae61,0x81944a,0xc6bc56,0x7b9c59]),height=h*.56
 let base=V(x,.14,z),tip=V(x+.24,h*.72,z-.11)
 bar(base,tip,h*.015,0x504434,mat);wall(x,z,0).block(0,0,.33,.33)
 for(let j=0;j<(near?19:10);j++){
 let a=j*2.398,r=range(.09,.27)*h,pt=V(x+sin(a)*r,range(.51,.97)*h,z+cos(a)*r),W=h*range(.25,.45)
 if(near)bar(base.clone().lerp(tip,.59+j*.014),pt,.047,0x473b2c,mat,1)
 for(let k=0;k<(near?5:3);k++)instance(pl,leaves,pt.x+range(-.6,.6),pt.y+range(-.7,.7),pt.z+range(-.7,.7),W,W,1,C(c).multiplyScalar(range(.65,1.4)),new T.Quaternion().setFromEuler(new T.Euler(range(-1.2,1.2),a+2*k,rnd())))
 }}
for(let [x,z,h] of [[-30,79,8],[-38,76,10],[-45,72,9],[30,-86,8],[56,-78,7],[72,-84,9],[81,-92,11],[-93,-25,12],[-94,4,10],[-92,20,7],[91,-17,8],[94,-23,7],[39,113,10],[37,105,8],[-40,-96,9],[-52,-160,13],[-101,-67,9]])tree(x,z,h)
for(let [A,B] of [[[6,137],[34,330]],[[45,148],[72,324]],[[-47,-139],[-78,-350]],[[2,-170],[-24,-345]],[[-110,58],[-309,195]],[[145,-91],[325,-208]],[[108,-95],[291,-220]],[[-172,-66],[-327,-116]],[[-102,-97],[-202,-139]],[[133,8],[162,-33]],[[115,101],[156,80]]]){
 let {p,len}=edge(A,B);for(let u=0;u<len;u+=range(7,16)){let pt=p(u,range(-3,3));if(!data.buildings.some(b=>inside(pt.x,pt.z,b.p)))tree(pt.x,pt.z,range(8,16),false)}
}
// Street name plaques, crossings and utility furniture.
let crossing=textureCanvas(384,384,g=>{
 g.fillStyle='#cdd73b';g.fillRect(0,0,384,384);g.fillStyle='#f6f3ee';g.fillRect(38,38,308,308);g.fillStyle='#12397f';g.fillRect(43,43,298,298)
 g.fillStyle='#f3f6f0';g.beginPath();g.moveTo(192,56);g.lineTo(54,317);g.lineTo(330,317);g.fill()
 g.fillStyle='#16191d';g.beginPath();g.arc(184,152,15,0,TAU);g.fill()
 g.lineCap='round';g.strokeStyle='#151519';g.lineWidth=13
 for(let points of [[[188,179],[179,216],[142,267]],[[179,216],[206,233],[215,267]],[[146,207],[172,180],[193,178],[221,199]]]){
 g.beginPath();points.forEach(([x,y])=>g.lineTo(x,y));g.stroke()}
 for(let j=0;j<6;j++)g.fillRect(110+j*29,284,19,14)
})
for(let [x,z,a] of [[34,98,.147],[3,98,3.29],[-35,-102,3.29],[7,-102,.15],[-93,74,-.983],[-109,50,2.16],[102,-54,-.98],[85,-79,2.16]]){
 let {p,b,label,block}=wall(x,z,a)
 cylinder(x,1.78,z,.054,3.45,0xaeb3b5);b(0,3.16,0,.985,.985,.057,0x686767,metal)
 label(0,3.16,.034,.97,.97,crossing);block(0,0,.129,.129)
 for(let j=0;j<7;j++)b(-1.03-j,.019,0,.523,.009,3.58,0xc3c0af,paint)
}
for(let [A,B,word] of [[[44.6,92.7],[51.6,143.8],'КРАСНЫЙ ПРОСПЕКТ'],[[-68.7,75.7],[-101,97],'УЛИЦА ДУСИ КОВАЛЬЧУК'],[[-137.2,-73.9],[-86.4,-57.5],'УЛИЦА ПЕРЕВОЗЧИКОВА'],[[-46.4,-149.1],[-39.7,-98.9],'КРАСНЫЙ ПРОСПЕКТ']]){
 let e=edge(A,B),pt=e.p(0,1).sub(e.p(0,0));if(e.p(0,0).dot(pt)>0)e=edge(B,A)
 e.b(4.44,4.95,.28,4.21,.66,.11,0xd3d4cc,metal)
 e.label(4.44,4.95,.339,4.15,.603,word,'#174586')
}
for(let [x,z,a] of [[41.6,85.4,1.08],[-32,-87,.85],[41,122,.55],[86,26,-1.58],[-89,19,.2]]){
 let {p,b,label,block}=wall(x,z,a)
 block(0,0,1.14,.62)
 b(0,.35,0,1.35,.33,.77,0x585552);b(0,1.08,0,1.18,1.29,.633,0x83887d,metal)
 b(0,1.76,0,1.28,.081,.723,0x787a73,metal)
 for(let j of [-1,1]){
 b(j*.291,1.096,.328,.558,1.22,.033,0x90958b,metal)
 for(let i=0;i<6;i++)b(j*.291,1.43+i*.035,.35,.31,.014,.02,dark)
 b(j*.084,1.063,.369,.047,.168,.063,black,metal)
 }
 label(.28,.855,.355,.224,.123,'№ 157','#d7cfc0','#353535')
}
const gritGeo=new T.IcosahedronGeometry(1,0)
for(let [A,B] of [[[36,86.75],[60,66.55]],[[-85,69],[-7,91]],[[-83,-44],[-44,-77]],[[84,35],[83,-25]],[[9,-92],[66,-65]]]){
 let {p,len}=edge(A,B)
 for(let i=0;i<260;i++){
 let u=rnd()*len,s=range(-1,1)*rnd()**3,pt=p(u,s),h=walks.some(P=>inside(pt.x,pt.z,P))?.171:.002
 let sz=range(.005,.037)
 instance(gritGeo,mat,pt.x,h+.001,pt.z,sz*1.2,sz*.39,sz*.86,pick([0x87857d,0x38342d,0x756351,0x373333,0x554335]),rnd()*PI,2)
 }
}
let fallen=textureCanvas(128,128,g=>{g.fillStyle='#d9b668';g.beginPath();g.moveTo(12,98);g.bezierCurveTo(14,53,72,27,116,14);g.bezierCurveTo(89,76,89,124,12,98);g.fill()
g.lineWidth=4;g.strokeStyle='#875534';g.beginPath();g.moveTo(3,106);g.lineTo(104,29);g.stroke()})
const leafMat=standard(0xffffff,.4,0,{map:fallen,alphaTest:.5,side:T.DoubleSide})
for(let i=0;i<750;i++){
 let ang=range(0,TAU),d=range(73,105),x=d*sin(ang),z=d*cos(ang)
 if(i<130){x=range(39,59);z=80-(x-44)*.783+range(-1,5)}
 instance(pl,leafMat,x,(walks.some(P=>inside(x,z,P))?.175:.022),z,range(.08,.22),range(.065,.189),1,pick([0x8d802e,0x956532,0xd7b962]),new T.Quaternion().setFromEuler(new T.Euler(-PI/2,0,rnd()*PI)),2)
}


const contact=textureCanvas(128,128,g=>{
 let grad=g.createRadialGradient(64,64,5,64,64,64);grad.addColorStop(0,'#000e');grad.addColorStop(.6,'#0009');grad.addColorStop(1,'#0000');g.fillStyle=grad;g.fillRect(0,0,128,128)
})
const blob=flat(0xffffff,{transparent:true,map:contact,depthWrite:false})
// Assemble a vehicle in local space, then batch its parts by geometry and finish.
const vehicles=[],fleet=new Map(),rubber=standard(0x222125,.8),enamel=standard(0xffffff,.207,.48,{envMapIntensity:1.9}),tyre=new T.CylinderGeometry(1,1,1,24).rotateZ(PI/2),soft=new RoundedBoxGeometry(1,1,1,2,.119),panelGeo=new RoundedBoxGeometry(1,1,1,1,.046)
function profile(rows){
 let P=[],idx=[],n=12
 for(let [z,h,w,y] of rows){
 for(let [s,t] of [[0,1],[.78,.975],[.94,.89],[1,.66],[.98,.22],[.91,0],[0,0],[-.91,0],[-.98,.22],[-1,.66],[-.94,.89],[-.78,.975]])P.push(w*s,y+h*t,z)
 }
 for(let i=0;i<rows.length-1;i++)for(let j=0;j<n;j++){
 let a=i*n+j,b=i*n+(j+1)%n;idx.push(a,a+n,b,b,a+n,b+n)}
 for(let j=2;j<n;j++){let f=n*(rows.length-1);idx.push(0,j-1,j,f,f+j,f+j-1)}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(idx);g.computeVertexNormals();return g
}
let hull=profile([[-2.26,.51,.702,.31],[-2.17,.676,.821,.254],[-1.86,.763,.889,.218],[-1.28,.763,.91,.19],[.78,.725,.91,.19],[1.65,.637,.88,.24],[2.12,.558,.82,.261],[2.232,.404,.72,.323]])
let cabins=[0,1,2].map(i=>profile([[-1.91-i*.069,.103,.739,.878],[-(i?1.65:1.03),i?.603:.512,.753,.91],[-.6,i?.691:.58,.756,.91],[.19,i?.657:.566,.744,.904],[.43,i?.612:.507,.738,.896],[1.25,.044,.796,.832]]))
let carPaint=[0xefece4,0xb6bdbe,0x232b34,0x323336,0x788287,0x891c21,0xd6d9d8,0x1e3442,0xe4e3de,0x9e9789,0x1c1e23,0x575c62]
function vehicle(type,path,at,limit=0){
 let bus=type>2,trolley=type===4,paint=bus?(trolley?0x2363a4:0xe16b25):pick(carPaint)
 let v={path,at,limit,speed:limit,body:new T.Object3D(),dist:0,parts:[],bus,trolley,length:bus?11.6:4.5,type}
 vehicles.push(v)
 function part(x,y,z,w,h,d,c,m=mat,g=unit,rx=0,ry=0,rz=0,role=''){
 let o=new T.Object3D();o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.set(w,h,d);o.updateMatrix()
 let key=g.id+'_'+m.id
 if(!fleet.has(key))fleet.set(key,{g,m,parts:[]})
 let item={v,o,c:C(c),role};fleet.get(key).parts.push(item);v.parts.push(item)
 }
 let rad=bus?.494:.338,X=bus?1.13:.827,F=bus?5.81:2.23
 part(0,.031,0,bus?3.74:3.02,bus?15.3:6.5,1,0xffffff,blob,pl,-PI/2)
 if(bus){
 part(0,1.6,0,2.48,2.78,11.56,trolley?0xf1f0df:paint,enamel,panelGeo)
 part(0,1.97,0,2.51,1.46,11.6,black,glass,panelGeo)
 part(0,2.93,0,2.49,.34,11.39,paint,enamel,panelGeo)
 part(0,3.21,-1,2.17,.38,6,paint,enamel,soft)
 part(0,.62,0,2.504,.55,11.55,paint,enamel,panelGeo)
 for(let s of [-1,1]){
 for(let j=0;j<10;j++)part(s*1.257,1.919,-4.95+j*1.1,.022,1.11,1.054,0x34404b,glass)
 for(let j of [-3.8,0,4.45]){
 part(-1.262,1.43,j,.044,2.33,1.13,black)
 for(let k of [-1,1])part(-1.29,1.55,j+k*.266,.02,1.884,.431,0x28303a,glass)
 }
 part(s*1.32,2.15,5.56,.18,.43,.13,black,metal,soft)
 }
 part(0,1.88,5.797,2.27,1.46,.066,0x27303a,glass)
 part(0,2.54,5.844,1.95,.237,.046,0x161717)
 for(let j=0;j<14;j++)part(-.67+j*.106,2.54,5.87,.07,.078,.008,0xe39d45,light)
 if(trolley)for(let s of [-1,1])part(s*.35,4.53,-1.66,.047,.048,6.4,0x433b31,metal,unit,.435)
 }else{
 part(0,0,0,1,1,1,paint,enamel,hull)
 part(0,0,0,1,1,1,0x454f59,glass,cabins[type])
 let H=type?1.566:1.463
 part(0,H-.015,type?-.61:-.279,1.268,.046,type?1.83:1.21,paint,enamel,soft)
 for(let s of [-1,1]){
 part(s*.744,1.173,.804,.059,.054,1.04,paint,enamel,unit,.65)
 part(s*.757,1.193,-.304,.054,.553,.104,black,metal)
 part(s*.738,1.192,type?-1.77:-1.42,.104,.094,type?.72:1.13,paint,enamel,unit,type?-1.14:-.57)
 part(s*.811,.922,-.34,.036,.026,2.77,silver,metal)
 part(s*.985,1.031,.903,.265,.127,.174,paint,enamel,soft)
 for(let j of [-1.198,-.157]){
 part(s*.91,.78,j,.048,.042,.206,silver,metal)
 part(s*.906,.584,j-.19,.009,.54,.013,0x343234,metal)
 }
 part(s*.873,.274,0,.065,.104,2.36,black,metal)
 }
 }
 for(let s of [-1,1]){
 for(let z of bus?[-3.41,3.36]:[-1.386,1.377]){
 part(s*X,rad+.011,z,rad*.7,rad,rad,0xffffff,rubber,tyre)
 part(s*(X+rad*.36),rad+.011,z,.043,rad*.662,rad*.662,0x969493,metal,tyre)
 part(s*(X+rad*.41),rad+.011,z,.02,rad*.541,rad*.541,0x27282a,metal,tyre)
 for(let j=0;j<5;j++)part(s*(X+rad*.45),rad+.011,z,.02,rad*1.07,.026,silver,metal,unit,j*PI/5,0,0,'wheel'+j)
 }
 if(!bus){
 for(let j=0;j<2;j++){
 let z=j?1.377:-1.386
 part(s*.885,.37,z,.036,.365,.365,0x24262a,mat,tyre)
 part(s*.99,.348,z,.046,.126,.126,0x989996,metal,tyre)
 }
 part(s*.878,.508,.018,.024,.012,1.91,0x4d4946,metal)
 part(s*.82,1.014,.884,.294,.044,.098,0x141311,metal)
 part(s*.669,.802,-2.104,.434,.037,.213,0x610c07,enamel,soft)
 part(s*.692,.714,2.119,.388,.112,.236,0xbbc1c6,metal,soft)
 part(s*.622,.765,2.135,.37,.022,.251,0x3c3936,metal)
 part(s*.64,.32,2.137,.218,.069,.125,0x282928,metal,soft)
 }
 let u=bus?.945:.635
 part(s*u,.681,F-.034,bus?.309:.421,.152,.142,0x988a77,metal,soft)
 part(s*u,.695,F+.039,bus?.268:.36,.069,.058,path?C(0xffe8c7).multiplyScalar(3):0xa6a8ac,path?light:metal)
 part(s*u,.741,-F+.012,bus?.284:.446,.17,.159,0x690d0a,enamel,soft)
 part(s*u,.764,-F-.068,bus?.22:.385,.063,.057,0xb01f12,light,unit,0,0,0,'brake')
 if(s<0)part(s*(u+.075),.7,-F-.092,.107,.059,.034,0xac5817,light,unit,0,0,0,'turn')
 }
 part(0,.526,F,.98,.258,.062,black,metal)
 for(let j=0;j<3;j++)part(0,.455+j*.065,F+.046,.935,.012,.012,0x888783,metal)
 for(let s of [-1,1])part(0,.49,s*(F+.062),.472,.117,.02,0xe1dfd9)
 if(!path){let [x,z,a]=at;v.body.position.set(x,0,z);v.body.rotation.y=a;wall(x,z,a).block(0,0,1.88,4.55)}
 return v
}
const loopPath=new T.CatmullRomCurve3([3,6,5,4,11,14,16,9].flatMap(i=>data.roads[i].p.slice(0,-1)).map(([x,z])=>V(x,0,z)),true)
for(let lane of [-4,0,4]){
 let N=lane===4?13:lane===0?10:8
 for(let j=0;j<N;j++){
 let v=vehicle(lane===-4&&j%6===0?(j===6?4:3):pick([0,0,0,1,2]),loopPath,(j+range(.04,.52))/N*loopPath.getLength(),lane===4?7.9:lane===0?9.4:10.2)
 v.lane=lane
 }}
for(let [ids,offset] of [[[18,12,11,17,19,23,30],0],[[29,28,26,21,13,16,9,3,0,25,27],12],[[10,3,6,5,2],0],[[22,1,5,4,11,14,16,15],12]]){
 let path=route(ids.flatMap(id=>data.roads[id].p).filter(([x,z],j,all)=>hypot(x,z)<420&&(!j||hypot(x-all[j-1][0],z-all[j-1][1])>.01)))
 let L=path.getLength(),stop=path.getSpacedPoints(320).findIndex(p=>p.length()<98)/320*L
 for(let j=0;j<13;j++){let v=vehicle(j===4?3:pick([0,0,1,2]),path,j*L/13,11);v.offset=offset;v.stop=stop;v.lane=-8.2}
}
for(let at of parked)if(hypot(at[0]+46,at[1]+71)>9)vehicle(pick([0,0,1,2]),null,at)
for(let a of fleet.values()){
 a.mesh=new T.InstancedMesh(a.g,a.m,a.parts.length);a.mesh.frustumCulled=false
 a.mesh.castShadow=[hull,panelGeo,...cabins].includes(a.g);a.mesh.receiveShadow=true
 a.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(a.mesh)
}
let mt=new T.Matrix4()
function drive(dt){
 let phase=offset=>(now+offset)%24
 for(let s of signals){let t=phase(s.offset),on=t<10?2:t<12?1:0
 s.bulbs.forEach((o,j)=>o.material.color.copy(j===on?C([0xff260c,0xffb630,0x28ea83][j]).multiplyScalar(3):C(0x252525)))}
 for(let v of vehicles)if(v.path){
 let L=v.path.getLength(),t=phase(v.offset||0),gap=v.stop-v.at
 let stop=gap>0&&gap<42&&t>=10.4&&!(gap<8&&v.speed>7)
 let target=stop?min(v.limit,sqrt(6*max(0,gap-.4))):v.limit
 for(let u of vehicles)if(u!==v&&u.path===v.path&&v.lane===u.lane&&u.at>v.at&&u.at-v.at<23)target=min(target,max(0,(u.at-v.at-(v.length+u.length)/2-2)*.87))
 v.braking=target<v.speed-.1||target<.4
 if(v.body.position.length()>30&&v.path!==loopPath){
 let a=v.body.rotation.y,c=cos(a),s=sin(a)
 for(let other of vehicles){
 if(!other.path||v.path===other.path)continue
 let dx=other.body.position.x-v.body.position.x,dz=other.body.position.z-v.body.position.z,
 forward=dx*s+dz*c,side=abs(dx*c-dz*s)
 if(forward<1.1||forward>18||side>(v.bus||other.bus?2.39:1.93))continue
 if(cos(a-other.body.rotation.y)<-.42)continue
 target=min(target,max(0,(forward-1.1-(other.length+v.length)/2)*1.15))
 }}
 v.speed+=clamp(target-v.speed,-5.4*dt,2.4*dt)
 if(v.distance<19&&state==='walk'){
 let rel=cam.position.clone().sub(v.body.position).applyAxisAngle(up,-v.body.rotation.y)
 if(abs(rel.x)<(v.bus?1.6:1.29)&&rel.z>0){v.speed=min(v.speed,max(0,rel.z-v.length/2-1.14));v.braking=true}
 }
 if(stop&&v.speed*dt>=gap-.25)v.speed=0
 v.at=(v.at+v.speed*dt)%L;v.dist+=v.speed*dt
 let p=v.path.getPointAt(v.at/L),dir=v.path.getTangentAt(v.at/L)
 let d=v.path===loopPath?v.lane:v.lane*clamp((91-p.length())/26,0,1)
 v.body.position.set(p.x+dir.z*d,.009+.007*sin(v.dist*1.7),p.z-dir.x*d)
 v.body.rotation.set(.004*sin(v.dist*.91)-(v.braking?.008:0),atan2(dir.x,dir.z),-.006*sin(v.dist*.37),'YXZ')
 }
 for(let v of vehicles){v.body.scale.set(1,v.type===2?1.07:v.type===0?.96:1,v.type===2?.89:1);v.body.updateMatrix();v.distance=v.body.position.distanceTo(cam.position)}
 for(let a of fleet.values()){
 let j=0
 for(let {v,o,c,role} of a.parts){
 if(v.distance>267||v.distance>94&&o.scale.length()<.7&&a.m!==light||v.distance>43&&role.startsWith('wheel'))continue
 if(role.startsWith('wheel')){o.rotation.x=v.dist/(v.bus?.49:.338)+Number(role[5])*PI/5;o.updateMatrix()}
 if(role==='brake')c.setRGB(v.braking?4:v.path?.91:.22,.009,.002)
 if(role==='turn')c.setRGB((v.bus||v.braking)&&now%1<.45?2.6:.3,.12,.004)
 a.mesh.setMatrixAt(j,mt.multiplyMatrices(v.body.matrix,o.matrix));a.mesh.setColorAt(j++,c)
 }
 a.mesh.count=j;a.mesh.instanceMatrix.needsUpdate=true;if(a.mesh.instanceColor)a.mesh.instanceColor.needsUpdate=true
 }
}


flush()
const drops=new T.InstancedMesh(rod,flat(0xe6f3fc,{transparent:true,opacity:.28,depthWrite:false}),44)
drops.frustumCulled=false;scene.add(drops)
function water(t){
 let k=0
 for(let [X,Z,a] of [[60.5,79.8,-2.255],[-9.1,107.5,1.71],[-51.9,-77.9,-.03],[6.5,-124,-1.43],[69,61.5,-2.25],[89,7,-1.65],[1,120,1.735]]){
 if(hypot(X-x,Z-z)>26)continue
 let {p}=wall(X,Z,a)
 for(let j=0;j<6;j++){
 let elapsed=(t+3.731*j+abs(X))%(2.5+j*.763),y=(X===69||X===89||X===1?2.91:4)-4.905*elapsed*elapsed
 if(y<.2)continue
 let v=p(3.4*sin(j*19.3),X===69||X===89||X===1?2:2.91,y)
 drops.setMatrixAt(k++,mt.makeScale(.004,.019+.083*elapsed,.004).setPosition(v))
 }}
 drops.count=k;drops.instanceMatrix.needsUpdate=true
}
const screenScene=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
const U={extended:{value:0},img:{value:frame.texture},depth:{value:frame.depthTexture},texel:{value:new T.Vector2()},sunUV:{value:new T.Vector3()},time}
for(let n of ['exposure','lens','grain','sharp','ao','air'])U[n]={value:0}
screenScene.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:U,
 vertexShader:`varying vec2 v;void main(){gl_Position=vec4(position.xy,0.,1.);v=uv;}`,
 fragmentShader:`varying vec2 v;uniform sampler2D img,depth;uniform vec2 texel;uniform vec3 sunUV;uniform float extended,time,exposure,lens,grain,sharp,ao,air;
 float distAt(vec2 uv){return .132/(1.-texture2D(depth,uv).r*.999819);}
 vec3 film(vec3 x){return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
 float rand(vec2 uv){return fract(52.982*fract(dot(uv,vec2(.06711056,.00583715))));}
 void main(){
 vec2 d=v-.5;float r=dot(d,d);
 vec2 uv=.5+d*(1.+lens*(.15*r-.057));
 vec2 fringe=d*r*.004*lens;
 vec3 c=texture2D(img,uv).rgb;c.r=texture2D(img,uv+fringe).r;c.b=texture2D(img,uv-fringe).b;
 vec3 left=texture2D(img,uv-vec2(texel.x,0)).rgb,right=texture2D(img,uv+vec2(texel.x,0)).rgb;
 vec3 bottom=texture2D(img,uv-vec2(0,texel.y)).rgb,top=texture2D(img,uv+vec2(0,texel.y)).rgb;
 vec3 avg=(left+right+top+bottom)*.25;
 c+=clamp(c-avg,-.13,.13)*sharp*.86;
 vec3 glow=vec3(0.);float occ=0.;float z=distAt(uv);
 float jitter=rand(gl_FragCoord.xy);
 for(int j=0;j<12;j++){
 float t=(float(j)+.5)/12.;float a=float(j)*2.4+jitter*.46;
 vec2 dir=vec2(cos(a),sin(a));
 vec3 s=texture2D(img,uv+dir*(t*t*15.+1.)*texel).rgb;
 glow+=min(max(s-.84,vec3(0.)),vec3(6.))*(1.-t*.65);
 if(ao>.01){
 vec2 ofs=dir*texel*(1.+min(34.,145./max(.5,z))*t);
 float dz=z-distAt(uv+ofs);
 occ+=smoothstep(.015,.075,dz)*(1.-smoothstep(.125,1.42,dz));}
 }
 c*=1.-min(.44,occ*.051)*ao;
 c+=glow*.014;
 if(sunUV.z>.001&&air>.01){
 vec2 ds=sunUV.xy-uv;float l=length(ds*vec2(texel.y/texel.x,1.));
 float shafts=0.;
 for(int i=0;i<24;i++){float f=(float(i)+jitter)/24.;
 vec2 q=uv+ds*f*.98;float open=smoothstep(.99947,.99998,texture2D(depth,q).r);
 shafts+=open*(.6+f*f*2.);}
 float vis=smoothstep(.99958,.99999,texture2D(depth,sunUV.xy).r);
 c+=vec3(1.,.621,.259)*sunUV.z*air*(shafts*.0061*exp(-4.*l)+vis*(.076*exp(-l*2.)+.71*exp(-l*9.)));
 }
 if(extended>.5){
 vec3 raw=max(vec3(0.),c)*exposure*1.32*(1.-lens*(.59*r+.42*r*r));
 gl_FragColor=vec4(log2(1.+raw*10.)/6.+grain*(jitter-.5)*.014,1.);return;}
 c=film(max(vec3(0.),c)*exposure);
 c=mix(c,vec3(dot(c,vec3(.23,.68,.09))),.085);
 c=pow(c,vec3(.4545));c=clamp((c-.28)*1.053+.285,0.,1.);
 c*=1.-lens*(.59*r+.42*r*r);
 c+=grain*(rand(gl_FragCoord.xy+fract(time*2.3)*100.)-.5)*.066;
 gl_FragColor=vec4(c,1.);
 }` })))
let w=0,h=0,adapt=1
function size(){
 let aspect=innerWidth/innerHeight,ratio=Math.min(devicePixelRatio,1.65)*opts.res/100
 w=Math.round(innerWidth*ratio);h=Math.round(innerHeight*ratio)
 renderer.setSize(w,h,false);frame.samples=opts.quality>0?4:0
 frame.setSize(w,h);U.texel.value.set(1/w,1/h)
 let m=[.34,.57,.8][opts.quality];reflect.setSize(Math.ceil(w*m),Math.ceil(h*m))
 cam.aspect=aspect;cam.fov=2*Math.atan(Math.tan(opts.fov*PI/360)*max(1,.87/aspect))*180/PI;cam.updateProjectionMatrix()
}
size();window.onresize=size
let state='menu',now=0,old=performance.now(),yaw,pitch,x,z,start=0
const views=[['Заельцовская — выход из метро',49.8,81.45,.686,.046],['Вид на Дом-книжку',-46,-71,-1.125,.153],['Вид на центральную стелу',-41,16,-1.21,.264],['Красный проспект',-4.2,100,-.065,.092],['Улица Дуси Ковальчук',95,-42,1.568,.06]]
function spawn(i){
 start=i;[,x,z,yaw,pitch]=views[i];if(!i&&innerWidth/innerHeight<1.3)yaw=.344;cam.position.set(x,1.88,z);cam.rotation.set(pitch,yaw,0,'YXZ');$('choose').textContent=views[i][0]
}
spawn(0)
let frameNo=0,clock=0,count=0
function draw(dt){
 time.value=now;water(now);changeScreen(now);clockTick(now)
 cam.updateMatrixWorld()
 const dir=cam.getWorldDirection(V()),s=sunDir.clone().multiplyScalar(350).add(cam.position).project(cam)
 U.sunUV.value.set(.5+s.x*.5,.5+s.y*.5,dir.dot(sunDir)>0?1-clamp((max(abs(s.x),abs(s.y))-.93)/.14,0,1):0)
 let ev=.997*2**opts.ev*(1.02-.31*dir.y-.13*max(0,dir.dot(sunDir)))
 adapt+=(ev-adapt)*(1-exp(-dt*2.8));U.exposure.value=adapt
 for(let n of ['sharp','grain','lens'])U[n].value=opts[n]/100
 U.ao.value=+opts.ao;U.air.value=+opts.air
 scene.environmentIntensity=opts.gi?.62:.125;hemi.intensity=opts.gi?1.17:.55
 flashlight.intensity=opts.flash?98:0
 for(let [b,l] of batches){let sp=b.boundingSphere;b.visible=sp.center.distanceTo(cam.position)<sp.radius+(l===2?54:177)*[.63,1,1.5][opts.quality]}
 refl.value=+opts.reflection
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=frameNo++%(opts.quality===0?6:2)===0
 if(opts.reflection){
 mirror.copy(cam,false);mirror.position.y=.19-cam.position.y;mirror.rotation.set(-cam.rotation.x,cam.rotation.y,-cam.rotation.z,'YXZ');mirror.updateMatrixWorld()
 mproj.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
 grounds.visible=false;renderer.setRenderTarget(reflect);renderer.render(scene,mirror);grounds.visible=true
 }
 renderer.setRenderTarget(frame);renderer.render(scene,cam);renderer.setRenderTarget(null);renderer.render(screenScene,ortho)
 count++;clock+=dt;if(clock>1){$('info').textContent=w+' × '+h+' · '+(hdr?'16 бит':'8 бит')+' · '+Math.round(count/clock)+' кадр/с';clock=count=0}
}
const keys={},touch=matchMedia('(pointer:coarse)').matches
let vx=0,vz=0,step=0,height=1.7,dy=0,eye=.17,sway=0,lookX=0,lookY=0,stickX=0,stickZ=0,drag=null,prevState='menu',fly=0,lockLost=0,capture=false
function menu(mode){
 if(mode==='panel'){prevState=state;$('panel').scrollTop=0}
 state=mode
 for(let key in keys)keys[key]=false
 stickX=stickZ=0;drag=null
 $('places').hidden=true;$('choose').setAttribute('aria-expanded',false)
 $('intro').hidden=$('shade').hidden=mode!=='menu'
 $('panel').hidden=mode!=='panel';$('photo').hidden=mode!=='photo';$('mobile').hidden=!touch||mode!=='walk'
 if(mode==='walk'||mode==='photo'){
 if(mode==="photo"&&document.pointerLockElement)document.exitPointerLock();canvas.focus();if(mode==="walk"&&!touch&&!document.pointerLockElement)try{canvas.requestPointerLock()?.catch(()=>{})}catch{}
 startAudio()
 }else if(document.pointerLockElement)document.exitPointerLock()
}
function reset(i){
 spawn(i);vx=vz=step=dy=lookX=lookY=sway=fly=0;eye=level(x,z);height=1.7
 Array.from($('places').children).forEach((it,j)=>it.classList.toggle('chosen',j===i))
 menu('menu')
}
views.forEach(([name],i)=>{let btn=document.createElement('button');btn.textContent=name;btn.onclick=ev=>{ev.stopPropagation();reset(i)};$('places').append(btn)})
$('choose').parentElement.onclick=e=>{e.stopPropagation();$('places').hidden=!$('places').hidden;$('choose').setAttribute('aria-expanded',!$('places').hidden)}
document.addEventListener('click',()=>{$('places').hidden=true;$('choose').setAttribute('aria-expanded',false)})
$('go').onclick=()=>menu('walk')
$('settings').onclick=$('pause').onclick=()=>menu('panel')
$('close').onclick=()=>menu(prevState)
$('back').onclick=()=>menu(prevState==='photo'?'photo':'walk')
$('home').onclick=()=>reset(start)
$('save').onclick=$('snap').onclick=()=>{capture=true}
function syncSound(){
 $('waves').setAttribute('d',opts.sound?'M16 9q3 3 0 6m3-9q6 6 0 12':'M16 9l6 6m0-6-6 6')
 $('sound').setAttribute('aria-pressed',opts.sound)
 if(opts.sound)startAudio()
 if(audio)master.gain.setTargetAtTime(opts.sound?.42:0,audio.currentTime,.1)
}
$('sound').onclick=()=>{opts.sound=!opts.sound;$('o-sound').checked=opts.sound;syncSound()}
for(let [name,title,a,b,step,unit=' %'] of [
 ['ev','Экспозиция',-2,2,.1,' EV'],['fov','Поле зрения',40,88,1,'°'],['lens','Искажение объектива',0,100,1],['motion','Покачивание камеры',0,100,1],['grain','Зернистость',0,100,1],['sharp','Резкость',0,100,1],['res','Масштаб рендера',45,150,5],
 ['quality','Качество графики','select'],['gi','Непрямое освещение'],['air','Солнечные лучи'],['reflection','Отражения на воде'],['ao','Контактные тени'],['flash','Фонарь'],['sound','Звук']]){
 let row=document.createElement('label'),id='o-'+name
 row.htmlFor=id;row.textContent=title;$('options').append(row)
 let control=document.createElement(a==='select'?'select':'input'),output=document.createElement('output')
 control.id=id
 if(a===undefined){control.type='checkbox';control.checked=opts[name];row.append(control)}
 else if(a==='select'){['Низкое','Высокое','Ультра'].forEach((s,j)=>control.add(new Option(s,j)));control.value=opts[name];row.append(control)}
 else{Object.assign(control,{type:'range',min:a,max:b,step,value:opts[name]});row.append(output);output.textContent=opts[name]+unit;$('options').append(control)}
 control.oninput=()=>{opts[name]=a!==undefined?Number(control.value):control.checked;output.textContent=opts[name]+unit
 if(['res','quality','fov'].includes(name)){if(name==='quality'){frame.dispose();frame.depthTexture=new T.DepthTexture(w,h)}size()}
 if(name==='sound')syncSound()
 }
}
function level(x,z){
 let r=hypot(x-.6,z+1.1)
 if(r<46)return islandY(r)
 for(let [a,b,c,s,w] of stairs){
 let v=(z-b)*c-(x-a)*s
 if(abs((x-a)*c+(z-b)*s)<w&&v>0&&v<2.16)return v<1.56?.395:.302
 }
 return walks.some(P=>inside(x,z,P))?.17:0
}
const collision=data.buildings.filter((b,i)=>i!==1).map(({p})=>[p,min(...p.map(a=>a[0]))-.32,max(...p.map(a=>a[0]))+.32,min(...p.map(a=>a[1]))-.32,max(...p.map(a=>a[1]))+.32])
function clear(X,Z){
 if(abs(X)>199||abs(Z)>199||hypot(X-.6,Z+1.1)<5.8)return false
 for(let [a,b,c,s,w,d] of solids){
 if(abs((X-a)*c+(Z-b)*s)<w+.25&&abs((Z-b)*c-(X-a)*s)<d+.25)return false}
 for(let [P,l,r,t,b] of collision)if(X>l&&X<r&&Z>t&&Z<b&&(inside(X,Z,P)||inside(X+.31,Z,P)||inside(X-.31,Z,P)||inside(X,Z+.31,P)||inside(X,Z-.31,P)))return false
 for(let v of vehicles)if(v.path&&v.distance<12){
 let p=v.body.position,a=v.body.rotation.y,c=cos(a),s=sin(a)
 if(abs((X-p.x)*c-(Z-p.z)*s)<(v.bus?1.54:1.16)&&abs((Z-p.z)*c+(X-p.x)*s)<v.length/2+.29)return false}
 return true
}
function move(dt){
 let input=state==='walk'||state==='photo',photo=state==='photo'
 if(!input&&state!=='menu')return
 const held=c=>keys[c]?1:0,k=c=>held('Key'+c)
 let mod=opts.motion/100,down=k('C')&&!photo
 let speed=(held('ShiftLeft')||held('ShiftRight')?3.69:down?.94:1.61)*(photo?2:1)
 let sx=k('D')-k('A')+stickX,sz=k('W')-k('S')+stickZ
 let t=1-exp(-dt*28),u=1-exp(-dt*11)
 if(input){
 yaw+=lookX*t+dt*1.63*(held('ArrowLeft')-held('ArrowRight'))
 pitch=clamp(pitch+lookY*t+dt*1.33*(held('ArrowUp')-held('ArrowDown')),-1.51,1.51)
 lookX*=1-t;lookY*=1-t
 let scale=speed/max(1,hypot(sx,sz))
 vx+=(scale*(sx*cos(yaw)-sz*sin(yaw))-vx)*u
 vz+=(scale*(-sz*cos(yaw)-sx*sin(yaw))-vz)*u
 let n=Math.ceil(dt*speed/.12)
 for(let i=0;i<n;i++){
 let X=x+vx*dt/n,Z=z+vz*dt/n
 if(clear(X,z))x=X;else vx=0
 if(clear(x,Z))z=Z;else vz=0
 }
 let s=hypot(vx,vz),old=step;step+=dt*s*4.46;sway+=(min(1,s/1.55)-sway)*u
 if(floor(step/PI)!==floor(old/PI)&&!photo)footstep()
 if(photo)fly=clamp(fly+speed*dt*(k('E')-k('Q')),-1.34,42);else fly*=1-u
 }
 let terrain=level(x,z)
 if(eye>terrain){dy-=dt*9.8;eye=max(terrain,eye+dy*dt)}else{dy=0;eye+=(terrain-eye)*u}
 height+=((down?1.128:1.7)-height)*u
 let f=mod*(photo?0:sway)
 cam.position.set(x+.044*sin(step)*f*cos(yaw),eye+height+fly+.038*f*sin(2*step)+mod*.009*sin(now*1.51),z-.044*sin(step)*f*sin(yaw))
 cam.rotation.set(pitch+.006*f*sin(2*step+.5)+mod*.0015*sin(now*1.3),yaw+.009*f*sin(step)+mod*.002*sin(now*.65),f*.012*cos(step), 'YXZ')
}
window.addEventListener('keydown',e=>{
 if($("preview").open)return;let c=e.code
 if(e.repeat)return
 if(c==='Escape'){if(performance.now()-lockLost<220)return
 if(state==='panel')menu(prevState);else if(!$('places').hidden)$('places').hidden=true;else menu('panel');return}
 if(state==='panel')return
 if(c==='KeyF'&&e.shiftKey){e.preventDefault();(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});return}
 if(c==='KeyF'){opts.flash=!opts.flash;$('o-flash').checked=opts.flash}
 if(c==='KeyP'){menu(state==='photo'?'walk':'photo');return}
 if(c==='Enter'&&state==='photo'){capture=true;return}
 if(state==='menu'&&c.match(/^Key[WASD]$/))menu('walk')
 if(state==='walk'||state==='photo'){if(!e.ctrlKey&&!e.metaKey&&!e.altKey)e.preventDefault();keys[c]=true}
})
window.onkeyup=e=>keys[e.code]=false
window.onblur=()=>{for(let c in keys)keys[c]=false;drag=null}
document.onpointerlockchange=()=>{if(!document.pointerLockElement&&state==="walk"){lockLost=performance.now();menu('panel')}}
canvas.onpointerdown=e=>{if(state==='menu'||state==='panel')return;drag=e.pointerId;canvas.setPointerCapture(drag)}
canvas.onpointerup=canvas.onpointercancel=()=>drag=null
document.onpointermove=e=>{
 if(state!=='walk'&&state!=='photo'||!document.pointerLockElement&&drag!==e.pointerId)return
 let factor=(e.pointerType==='touch'?.004:.0022)*opts.fov/60
 lookX-=e.movementX*factor;lookY-=e.movementY*factor
}
let stick=$('stick')
stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);stick.onpointermove(e)}
stick.onpointermove=e=>{if(stick.hasPointerCapture(e.pointerId)){let r=stick.getBoundingClientRect();stickX=clamp((e.clientX-r.left-52)/40,-1,1);stickZ=clamp((r.top+52-e.clientY)/40,-1,1)}}
stick.onlostpointercapture=()=>{stickX=stickZ=0}
reset(0)

let audio,master,hiss,motors=[],station,lastBird=0
function startAudio(){
 if(!opts.sound||!window.AudioContext)return
 if(audio){audio.resume();return}
 audio=new AudioContext()
 master=audio.createGain();master.gain.value=.42;master.connect(audio.destination)
 hiss=audio.createBuffer(1,audio.sampleRate*4,audio.sampleRate)
 let arr=hiss.getChannelData(0);for(let i=0;i<arr.length;i++)arr[i]=Math.random()*2-1
 for(let [freq,vol] of [[196,.19],[564,.038],[2400,.008]])noiseSource(master,freq,vol)
 station=noiseSource(master,126,0)
 for(let i=0;i<7;i++){
 let pan=audio.createPanner();pan.panningModel='HRTF';pan.distanceModel='inverse';pan.refDistance=5;pan.rolloffFactor=1.32;pan.connect(master)
 let engine=audio.createOscillator(),vol=audio.createGain()
 vol.gain.value=0;engine.type='triangle';engine.connect(vol).connect(pan);engine.start()
 motors.push({pan,engine,vol,road:noiseSource(pan,890,0),v:null})
 }
}
function noiseSource(dest,f,level,duration=0){
 let src=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain(),t=audio.currentTime
 src.buffer=hiss;src.loop=!duration;filter.type='lowpass';filter.frequency.value=f
 src.connect(filter).connect(gain).connect(dest);gain.gain.value=level;src.start(t,Math.random()*2)
 if(duration){gain.gain.exponentialRampToValueAtTime(.00001,t+duration);src.stop(t+duration+.03)}
 return gain
}
function footstep(){if(!audio||!opts.sound)return
 let hard=level(x,z)>.1
 noiseSource(master,hard?310:215,.52,.195);noiseSource(master,hard?2150:3400,.056,.147)
 if(!hard)noiseSource(master,4600,.025,.23)
}
function sounds(){
 if(!audio||!opts.sound)return
 let t=audio.currentTime,dir=cam.getWorldDirection(V()),ear=audio.listener
 if(ear.positionX){
 for(let k of ['X','Y','Z']){ear['position'+k].setTargetAtTime(cam.position[k.toLowerCase()],t,.04);ear['forward'+k].setTargetAtTime(dir[k.toLowerCase()],t,.04)}
 }
 const near=vehicles.filter(v=>v.path).sort((a,b)=>a.distance-b.distance).slice(0,7)
 let free=near.filter(v=>!motors.some(m=>m.v===v))
 motors.forEach(m=>{
 if(!near.includes(m.v))m.v=free.shift()
 let v=m.v;if(!v)return
 let p=v.body.position
 m.pan.positionX.setTargetAtTime(p.x,t,.045);m.pan.positionZ.setTargetAtTime(p.z,t,.045)
 m.engine.frequency.setTargetAtTime((v.bus?v.trolley?125:31:42)+v.speed*(v.trolley?18:3.2),t,.14)
 m.vol.gain.setTargetAtTime(v.bus?v.trolley?.016:.083:.024,t,.1)
 m.road.gain.setTargetAtTime(.006+v.speed*.009,t,.14)
 if(!v.hissed&&v.braking&&v.bus){noiseSource(m.pan,4200,.16,1.3);v.hissed=true}
 if(!v.braking)v.hissed=false
 })
 let d=Math.min(...data.metro.map(([a,b])=>hypot(x-a,z-b)))
 station.gain.setTargetAtTime(.42*exp(-d/8)*(.63+.28*sin(t)),t,.42)
 if(t-lastBird>13){lastBird=t+Math.random()*11
 for(let j=0;j<3;j++){let o=audio.createOscillator(),g=audio.createGain(),at=t+.17*j;o.connect(g).connect(master);o.frequency.setValueAtTime(2860-j*100,at);o.frequency.exponentialRampToValueAtTime(3850,at+.081);g.gain.value=.00001;g.gain.linearRampToValueAtTime(.009,at+.03);g.gain.exponentialRampToValueAtTime(.00001,at+.135);o.start(at);o.stop(at+.15)}
 }
}


let present
if(hdr)outputDevice(canvas,$('options'),U.extended).then(f=>present=f)
progress(93,'Первый кадр')
await new Promise(requestAnimationFrame)
function loop(t){
 let dt=Math.max(0,(t-old)/1000);old=t
 if(state!=='panel'&&state!=='photo')now+=Math.min(dt,.1)
 move(Math.min(dt,.085));drive(state==="panel"||state==="photo"?0:Math.min(dt,.12));sounds();draw(dt);if(present&&U.extended.value){present();if(capture){U.extended.value=0;renderer.render(screenScene,ortho);U.extended.value=1}}if(capture){capture=false;canvas.toBlob(blob=>{
 if(!blob)return
 let img=$('still'),link=$('jpg')
 if(img.src)URL.revokeObjectURL(img.src)
 img.src=link.href=URL.createObjectURL(blob)
 $('preview').showModal()
 },'image/jpeg',.97)}
 if(frameNo===2){$('load').hidden=true;$('intro').hidden=false}
 requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
