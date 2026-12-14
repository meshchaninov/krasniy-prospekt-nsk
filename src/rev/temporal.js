// Resolve coverage in linear HDR before camera effects. Preserve depth in the spare alpha channel.
const temporal=(()=>{
 const make=()=>new T.WebGLRenderTarget(1,1,{type,depthBuffer:false})
 let back=make(),out=make(),stamp=-1,previous=new T.Matrix4()
 const oldPosition=V(),oldDirection=V(),direction=V(),p=new T.Matrix4(),toOld=new T.Matrix4()
 const inputs={previousFrame:{value:null},here:{value:frame.texture},zBuffer:U.depth,
   toOld:{value:toOld},texel:U.texel,retain:{value:0}}
 const resolve=new T.Scene()
 resolve.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 uniforms:inputs,depthTest:false,depthWrite:false,
 vertexShader:`varying vec2 q;void main(){gl_Position=vec4(position.xy,0.,1.);q=uv;}`,
 fragmentShader:`
 varying vec2 q;uniform sampler2D here,previousFrame,zBuffer;
 uniform mat4 toOld;uniform vec2 texel;uniform float retain;
 float zLinear(float z){return .132/(1.-z*(1.-.132/850.));}
 vec3 loadC(vec2 uv){return clamp(texture2D(here,uv).rgb,vec3(0.),vec3(32.));}
 void main(){
 float d=texture2D(zBuffer,q).r;
 vec3 now=loadC(q);
 float distance=zLinear(d);
 vec4 old=toOld*vec4(q*2.-1.,d*2.-1.,1.);
 vec3 hit=.5+.5*old.xyz/max(.0001,old.w);
 float blend=retain;
 if(old.w<=0.||min(hit.x,hit.y)<.001||max(hit.x,hit.y)>.999)blend=0.;
 if(blend>.0){
  vec4 history=texture2D(previousFrame,hit.xy);
  vec2 stepX=vec2(texel.x,0.),stepY=vec2(0.,texel.y);
  vec3 a=loadC(q-stepX),b=loadC(q+stepX),c=loadC(q-stepY),e=loadC(q+stepY);
  vec3 lo=min(now,min(min(a,b),min(c,e))),hi=max(now,max(max(a,b),max(c,e)));
  vec3 mean=(a+b+c+e+now)*.2;
  vec3 dev=sqrt(abs((a*a+b*b+c*c+e*e+now*now)*.2-mean*mean));
  vec3 low=max(lo,mean-dev*1.3),high=min(hi,mean+dev*1.3);
  vec3 center=.5*(high+low);
  vec3 extent=.5*(high-low)+.003+.012*now;
  vec3 diff=history.rgb-center;
  vec3 m=abs(diff)/extent;
  vec3 bounded=center+diff/max(1.,max(m.x,max(m.y,m.z)));
  float move=length((hit.xy-q)/texel);
  float want=zLinear(hit.z);
  float clearance=abs(history.a-want)/max(.2,want);
  float rejected=smoothstep(.024,.32,clearance);
  vec3 l=vec3(.25,.57,.18);
  float delta=abs(dot(history.rgb-now,l))/(.055+dot(mean,l));
  float changes=smoothstep(.17,1.32,delta);
  blend*=1.-.31*smoothstep(1.,18.,move);
  blend*=1.-max(.51*rejected,.36*changes+.50*rejected*changes);
  now=mix(now,bounded,blend);
 }
 gl_FragColor=vec4(now,distance);
 }`
 })))
 const pattern=[[0,0],[-.25,.1667],[.25,-.389],[-.375,-.0556],[.125,.278],[-.125,-.278],[.375,.0556],[-.4375,.389],[.0625,-.463]]
 let enabled=false,jitterX=0,jitterY=0
 return {
  start(dt){
   enabled=hdr&&opts.quality===2&&opts.temporal
   if(!enabled){stamp=-1;U.img.value=frame.texture
    if(back.width>1){back.setSize(1,1);out.setSize(1,1)}
    return}
   cam.getWorldDirection(direction)
   if(back.width!==w||back.height!==h||frameNo===0||dt>.24||oldPosition.distanceToSquared(cam.position)>1||direction.dot(oldDirection)<.966)stamp=-1
   if(stamp<0){back.setSize(w,h);out.setSize(w,h)}
   stamp++
   oldDirection.copy(direction);oldPosition.copy(cam.position)
   const xy=pattern[stamp===0?0:1+((stamp-1)%8)]
   jitterX=xy[0]*1.64/w;jitterY=xy[1]*1.64/h
   let a=cam.projectionMatrix.elements;a[8]+=jitterX;a[9]+=jitterY
   cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
   p.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
   toOld.copy(p).invert().premultiply(previous)
   previous.copy(p)
  },
  finish(){
   if(!enabled)return
   const a=cam.projectionMatrix.elements;a[8]-=jitterX;a[9]-=jitterY
   cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
   inputs.previousFrame.value=back.texture
   inputs.retain.value=stamp===0?0:Math.min(.79,stamp/(stamp+1))
   renderer.setRenderTarget(out);renderer.render(resolve,ortho)
   U.img.value=out.texture;[back,out]=[out,back]
  }
 }
})()

