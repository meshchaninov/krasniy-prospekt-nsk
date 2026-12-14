// Local pools use the district light atlas. Only the closest lamps need
// directional highlights on the wet binder. No shadow lights are added.
const wetLights40={value:Array.from({length:16},()=>new T.Vector2(1e4,1e4))}
const lastLight40=new T.Vector2(1e4,1e4)
const halos40=(()=>{
 const pos=[]
 for(const [x,z] of poles40)pos.push(x,12.1,z)
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 const material=new T.ShaderMaterial({
  uniforms:{streetNight:night40,screenHeight:{value:720}},
  vertexShader:`uniform float screenHeight;varying float intensity;
  void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*p;
    gl_PointSize=clamp(screenHeight*2.3/max(1.,-p.z),5.,175.);
    intensity=1.-smoothstep(100.,215.,length(p.xyz));
  }`,
  fragmentShader:`varying float intensity;uniform float streetNight;
  void main(){
    vec2 d=gl_PointCoord-.5;
    float r=length(d);
    float glow=(exp(-r*9.)*.24+exp(-r*36.)*1.6)*(1.-smoothstep(.34,.5,r));
    gl_FragColor=vec4(vec3(1.,.76,.45)*(intensity*streetNight*glow),1.);
  }`,
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,depthTest:true
 })
 const points=new T.Points(geometry,material)
 points.renderOrder=110
 scene.add(points)
 return points
})()
function lampsAt40(){
 led40.emissiveIntensity=night40.value*14
 halos40.visible=night40.value>.001
 if(!halos40.visible)return
 halos40.material.uniforms.screenHeight.value=frame.height
 const x=cam.position.x,z=cam.position.z
 if(hypot(lastLight40.x-x,lastLight40.y-z)<4)return
 lastLight40.set(x,z)
 const dist=([u,v])=>(u-x)**2+(v-z)**2
 poles40.sort((a,b)=>dist(a)-dist(b))
 for(let i=0;i<min(16,poles40.length);i++)wetLights40.value[i].set(...poles40[i])
}
