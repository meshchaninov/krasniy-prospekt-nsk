// Keep exposure and solar-disc occlusion on the GPU. Use one candidate
// per stratum and weighted log luminance to bound specular outliers.
const camera19=(()=>{
 const vert='varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}'
 function quad(uniforms,shader){
   let mesh=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    vertexShader:vert,fragmentShader:shader,uniforms,depthWrite:false,depthTest:false
   }))
   mesh.frustumCulled=false
   return mesh
 }
 function pass(surface,material){renderer.setRenderTarget(surface);renderer.render(material,ortho)}
 function target(x,y,f=type){
  return new T.WebGLRenderTarget(x,y,{type:f,minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:false})
 }
 const tiles=target(8,6)
 const samples=quad({light:U.img,zMap:U.depth},`
 uniform sampler2D light,zMap;
 void main(){
  vec4 sum=vec4(0.);
  for(int j=0;j<8;j++)for(int i=0;i<8;i++){
   vec2 id=(gl_FragCoord.xy-.5)*8.+vec2(i,j);
   vec2 uv=(id+.14+.72*fract(mat2(.623,.859,.356,.461)*id+vec2(.15,.07)))/vec2(64.,48.);
   float lum=dot(texture2D(light,uv).rgb,vec3(.2126,.7152,.0722));
   vec2 offset=(uv-vec2(.5,.454))*vec2(1.68,1.74);
   float ctr=1.-.7*min(1.,dot(offset,offset));
   float solid=1.-smoothstep(.99988,.999998,texture2D(zMap,uv).r);
   float k=ctr*mix(.227,1.,solid);
   sum+=vec4(k*(clamp(log2(max(.011,lum)),-6.,.6)+6.)/7.,k,
             smoothstep(.83,3.,lum),solid*smoothstep(.43,1.1,lum));
  }
  gl_FragColor=sum/64.;
 }`)
 const delta={value:0},old={value:null},uvAngle={value:new T.Vector2()}
 let buffer=target(1,1,hdr?T.FloatType:type),prior=target(1,1,hdr?T.FloatType:type)
 const evaluate=quad({prior:old,tiles:{value:tiles.texture},delta,center:U.sunUV,angle:uvAngle,zMap:U.depth},`
 uniform sampler2D tiles,prior,zMap;
 uniform vec3 center;
 uniform vec2 angle;
 uniform float delta;
 void main(){
   vec4 sum=vec4(0.);
   for(int j=0;j<6;j++)for(int i=0;i<8;i++)sum+=texelFetch(tiles,ivec2(i,j),0);
   float avg=sum.x*7./max(sum.y,.001)-6.;
   float high=sum.z/48.;
   float hot=sum.a/48.;
   float solar=0.;
   if(center.z>.0001){
    for(int i=0;i<48;i++){
     float a=2.399963*float(i);
     vec2 d=vec2(cos(a),sin(a))*sqrt((float(i)+.5)/48.);
     vec2 p=center.xy+d*angle*.0054;
     float light=smoothstep(.99995,.999997,texture2D(zMap,p).r);
     solar+=light/48.;
    }
   }
   float key=clamp(-.218*(avg+3.28)-.37*min(.56,high)-.219*min(.6,hot),-.74,.435);
   float wanted=exp2(key);
   vec4 before=texelFetch(prior,ivec2(0),0);
   float previousGain=before.r*2.;
   float openTime=wanted>previousGain?1.56:3.76;
   if(delta>=0.){
    wanted=mix(previousGain,wanted,1.-exp(-delta*openTime));
    solar=mix(before.g,solar,1.-exp(-delta*24.));
   }
   gl_FragColor=vec4(wanted*.5,solar,(avg+6.)/7.,high);
 }`)
 const scatter=target(1,1)
 const inv={value:new T.Matrix4()},observer={value:new T.Vector3()},sun={value:sunDir}
 const cover={value:null},shade={value:null},grade={value:1}
 const fogPass=quad({inv,observer,sun,solar:{value:sunlight.shadow.matrix},local:{value:closeSun.shadow.matrix},cover,shade,grade,zMap:U.depth},`
 #include <packing>
 varying vec2 q;
 uniform sampler2D zMap,cover,shade;
 uniform mat4 solar,local,inv;
 uniform vec3 observer,sun;
 uniform float grade;
 void main(){
   vec3 ray=(inv*vec4(q*2.-1.,1.,1.)).xyz;
   float angle=dot(normalize(ray),sun);
   float d=texture2D(zMap,q).r;
   float x=.132*length(ray)/(1.-d*(1.-.132/850.));
   float span=min(244.,x);
   float strength=0.;
   if(angle>.25&&span>1.8){
    vec3 D=normalize(ray)*span;
    vec3 f=(solar*vec4(observer,1.)).xyz;
    vec3 l=(local*vec4(observer,1.)).xyz;
    vec3 df=mat3(solar)*D,dl=mat3(local)*D;
    float rnd=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    int steps=grade>1.5?20:12;
    for(int j=0;j<20;j++){
      if(j>=steps)break;
      float t=(float(j)+rnd)/float(steps);
      vec3 a=f+t*df,b=l+t*dl;
      float visibility;
      if(max(abs(b.x-.5),abs(b.y-.5))<.485){
        visibility=step(b.z-.000031,unpackRGBAToDepth(texture2D(shade,b.xy)));
      }else{
        float edge=max(abs(a.x-.5),abs(a.y-.5));
        float rayLit=step(a.z-.000072,unpackRGBAToDepth(texture2D(cover,a.xy)));
        visibility=mix(rayLit,.62,smoothstep(.463,.498,edge));
      }
      strength+=visibility*(1.-.52*t*span/244.);
    }
    strength*=span*.005/float(steps);
   }
   gl_FragColor=vec4(min(strength,1.),min(1.,span/244.),0.,1.);
 }`)
 const viewSun={value:new T.Vector3()},scale={value:new T.Vector2(1,1)},fogLevel={value:0}
 Object.assign(U,{meter19:{value:null},scatter19:{value:scatter.texture},viewSun19:viewSun,scale19:scale,level19:fogLevel})
 let ready=false,lastCamera=new T.Vector3()
 function resolve(dt){
  fogLevel.value=0
  if(!opts.cinema){ready=false;return}
  delta.value=(!ready||dt>.24||frameNo===1||cam.position.distanceToSquared(lastCamera)>4)?-1:dt
  lastCamera.copy(cam.position)
  ready=true
  scale.value.set(cam.projectionMatrixInverse.elements[0],cam.projectionMatrixInverse.elements[5])
  viewSun.value.copy(sunDir).transformDirection(cam.matrixWorldInverse)
  const off=1/max(.23,-viewSun.value.z)
  uvAngle.value.set(.5*off/scale.value.x,.5*off/scale.value.y)
  old.value=prior.texture
  pass(tiles,samples)
  pass(buffer,evaluate)
  U.meter19.value=buffer.texture
  ;[buffer,prior]=[prior,buffer]
  grade.value=opts.quality
  if(opts.air&&opts.quality>0&&sunlight.shadow.map&&closeSun.shadow.map){
   let n=opts.quality===2?4:6
   scatter.setSize(Math.ceil(w/n),Math.ceil(h/n))
   observer.value.copy(cam.position)
   inv.value.copy(cam.matrixWorld).setPosition(0,0,0).multiply(cam.projectionMatrixInverse)
   cover.value=sunlight.shadow.map.texture;shade.value=closeSun.shadow.map.texture
   pass(scatter,fogPass)
   fogLevel.value=opts.quality
  }
 }
 return {resolve,read:()=>prior}
})()
