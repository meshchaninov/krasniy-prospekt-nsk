// Full-resolution horizon visibility, resolved before temporal filtering and lens warp.
// The stored depth is perspective. Build neighbour positions in view space
// and project their elevation on the local tangent, ignoring distant silhouettes.
const cavity10=(()=>{
 const target=new T.WebGLRenderTarget(1,1,{format:T.RedFormat,type:T.UnsignedByteType,depthBuffer:false})
 const visibility={value:target.texture},active={value:0},invProj={value:new T.Vector2()},phase={value:0}
 const apertures=new T.Scene()
 apertures.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
   depthTest:false,depthWrite:false,uniforms:{zTex:U.depth,texel:U.texel,invProj,phase},
   vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`
   varying vec2 q;uniform sampler2D zTex;uniform vec2 texel,invProj;uniform float phase;
   float readZ(vec2 uv){return .132/(1.-textureLod(zTex,uv,0.).r*(1.-.132/850.));}
   vec3 viewAt(vec2 uv){return vec3((uv*2.-1.)*invProj,-1.)*readZ(uv);}
   vec3 nearestAxis(vec2 dir,vec3 origin){
     vec3 a=viewAt(q+dir)-origin,b=origin-viewAt(q-dir);
     return abs(a.z)<abs(b.z)?a:b;
   }
   float horizon(vec3 hit,vec3 N,vec2 t,float bias){
     vec2 u=q+t*texel;
     if(max(abs(u.x-.5),abs(u.y-.5))>.49999)return 0.;
     vec3 ray=viewAt(u)-hit;
     float d2=max(.0000001,dot(ray,ray));
     float ca=(dot(N,ray)-bias)*inversesqrt(d2);
     return clamp(ca-.084,0.,1.)*max(0.,1.-d2*.68)/(1.+d2*3.9);
   }
   void main(){
     vec3 v=viewAt(q);float z=-v.z;
     if(z>113.){gl_FragColor=vec4(1.);return;}
     vec2 ex=vec2(texel.x,0.),ey=vec2(0.,texel.y);
     vec3 X=nearestAxis(ex,v),Y=nearestAxis(ey,v);
     vec3 norm=cross(X,Y);
     vec3 N=norm*inversesqrt(max(dot(norm,norm),1.e-18));
     float px=2.*z*texel.y*invProj.y;
     float radius=clamp(.558/px,4.,71.);
     float bias=.0012+.049*px+z*z*1.1e-6;
     float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+phase);
     float jitter=fract(.45+noise*7.3289);
     float sum=0.;
     for(int i=0;i<4;i++){
      float a=(float(i)+noise)*.78539816;
      vec2 dir=vec2(cos(a),sin(a));
      vec2 limits=vec2(0.);
      for(int j=0;j<4;j++){
        float scale=(float(j)+.4+.66*jitter)*.25;
        vec2 dp=round(dir*(1.7+scale*scale*radius));
        limits=max(limits,vec2(horizon(v,N,dp,bias),horizon(v,N,-dp,bias)));
      }
      sum+=limits.x+limits.y;
     }
     float fit=1.-smoothstep(.65,3.,max(abs(X.z),abs(Y.z)));
     float ambient=1.-clamp(sum*.153*fit*(1.-smoothstep(57.,113.,z)),0.,.61);
     gl_FragColor=vec4(ambient);
   }`
 })))
 return {visibility,active,render(){
    active.value=+(opts.ao&&hdr&&opts.temporal&&opts.quality===2)
    if(!active.value)return
    U.ao.value=0
    target.setSize(w,h);invProj.value.set(1/cam.projectionMatrix.elements[0],1/cam.projectionMatrix.elements[5])
    phase.value=((frameNo*5)%8)/8
    renderer.setRenderTarget(target);renderer.render(apertures,ortho)
 }}
})()
