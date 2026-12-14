// Three spatial scales in linear scene radiance, before the display curve.
// Threshold is relative to the metered exposure. Filter before decimation
// to avoid sparkling from one-pixel lights and moving specular highlights.
const scatter51=(()=>{
 const layers=[4,8,16].map(()=>new T.WebGLRenderTarget(1,1,{type,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter}))
 const quad51=(uniforms,frag)=>{
  const mat=new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,
    vertexShader:'varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:'varying vec2 coord;uniform sampler2D source;'+frag})
  const mesh=new T.Mesh(new T.PlaneGeometry(2,2),mat)
  mesh.frustumCulled=false
  return mesh
 }
 const down=quad51({source:U.img,ev:U.exposure,meter:U.meter19},`
 uniform float ev;
 uniform sampler2D meter;
 vec3 emission(vec2 p,float gain){
  vec3 c=max(vec3(0.),texture2D(source,p).rgb);
  float level=max(max(c.r,c.g),c.b);
  float b=level*gain;
  float weight=smoothstep(.39,1.62,b)*max(0.,1.-.29/max(.001,b));
  return c*(weight/(1.+level*.128));
 }
 void main(){
  float gain=2.*texelFetch(meter,ivec2(0),0).r*ev;
  vec2 px=1./vec2(textureSize(source,0));
  vec3 light=emission(coord+px,gain)+emission(coord-px,gain);
  px.x=-px.x;
  light+=emission(coord+px,gain)+emission(coord-px,gain);
  gl_FragColor=vec4(.25*light,1.);
 }`)
 const input={value:null}
 const spread=quad51({source:input},`
 void main(){
  vec2 d=1./vec2(textureSize(source,0));
  vec3 c=vec3(0.);
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
   float w=(i==0?2.:1.)*(j==0?2.:1.);
   c+=w*texture2D(source,coord+1.5*d*vec2(float(i),float(j))).rgb;
  }
  gl_FragColor=vec4(c*.0625,1.);
 }`)
 Object.assign(U,{small51:{value:layers[0].texture},middle51:{value:layers[1].texture},wide51:{value:layers[2].texture},
  profile51:{value:0},amount51:{value:0},temperature51:{value:0},diffusion51:{value:0}})
 return ()=>{
  const p=opts.cinema&&!opts.original51?opts.profile51:0
  const amt=p?opts.amount51*.01:0
  U.profile51.value=p
  U.amount51.value=amt
  U.temperature51.value=opts.temperature51*.01*amt
  U.diffusion51.value=opts.diffusion51*.01*amt
  const n=U.diffusion51.value>0?3:0
  for(let i=0;i<3;i++){
   const target=layers[i],scale=4<<i
   target.setSize(i<n?Math.ceil(frame.width/scale):1,i<n?Math.ceil(frame.height/scale):1)
   if(i>=n)continue
   if(i)input.value=layers[i-1].texture
   renderer.setRenderTarget(target)
   renderer.render(i?spread:down,ortho)
  }
 }
})()
