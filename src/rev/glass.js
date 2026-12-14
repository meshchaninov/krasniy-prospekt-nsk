// Closest-wall reflection with an oblique near plane. Only the main camera samples this buffer.
// All coordinates remain in the metric world. The same draw lists, animation and shadows render twice.
const streetMirror=(()=>{
 const faces=[],surface=new T.WebGLRenderTarget(2,2,{type,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 const reflected=new T.PerspectiveCamera(),point=V(),axis=V(),eye=V(),plane=new T.Plane(),q4=new T.Vector4(),clip=new T.Vector4()
 const R={paneMatrix:{value:new T.Matrix4()},paneTex:{value:null},paneNormal:{value:new T.Vector4()},paneWeight:{value:0},
 historyMatrix:{value:new T.Matrix4()},lastFrame:{value:null},useHistory:{value:0}}
 const reflectors=new WeakMap()
 let current=null,ready=false,front=V()
 function register(p,a,width,height=3){
  const n=V(sin(a),0,cos(a));faces.push({p,a,n,r:width*.5,h:height*.5,d:p.dot(n)})
 }
 function pick(){
  let choice=null,best=0
  cam.getWorldDirection(front)
  for(const face of faces){
   const {p,n,r,h,d}=face
   const side=cam.position.dot(n)-d
   if(side<=.095||side>21)continue
   const dx=p.x-cam.position.x,dz=p.z-cam.position.z,dy=p.y-cam.position.y
   const dist2=dx*dx+dz*dz+dy*dy
   if(dist2>(23+r)**2)continue
   const len=Math.sqrt(dist2)
   const facing=-front.dot(n),angle=(front.x*dx+front.z*dz+front.y*dy)/len
   if(angle<.4-min(.55,r/len)||facing<-.18)continue
   let score=(.27+clamp(angle,0,1)**3)*(.51+max(0,facing)*.59)*Math.min(1.5,r*h/(2+.145*dist2))
   if(current&&abs(current.d-d)<.17&&current.n.dot(n)>.9998)score*=1.17
   if(score>best){best=score;choice=face}
  }
  current=choice
  return best
 }
 function history(valid,texture,matrix){
  ready=valid;R.lastFrame.value=valid?texture:null
  if(valid)R.historyMatrix.value.copy(matrix)
 }
 function render(){
  R.useHistory.value=0;R.paneTex.value=null;R.paneWeight.value=0
  if(!opts.localGlass||!opts.quality||relief>0)return
  const score=pick()
  if(score<.009)return
  const {p,n,d,a}=current
  const gap=cam.position.dot(n)-d
  reflected.copy(cam,false)
  reflected.position.copy(cam.position).addScaledVector(n,-2*gap)
  reflected.rotation.set(cam.rotation.x,2*a+PI-cam.rotation.y,-cam.rotation.z,'YXZ')
  reflected.updateMatrixWorld()
  reflected.updateProjectionMatrix()
  // Reflected observer is behind the wall. Clip all geometry on its side of the visible pane.
  plane.setFromNormalAndCoplanarPoint(n,point.copy(p).addScaledVector(n,.085))
  plane.applyMatrix4(reflected.matrixWorldInverse)
  clip.set(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant)
  const m=reflected.projectionMatrix.elements
  q4.set((Math.sign(clip.x)+m[8])/m[0],(Math.sign(clip.y)+m[9])/m[5],-1,(1+m[10])/m[14])
  const scale=clip.dot(q4)
  if(scale<=.02)return
  clip.multiplyScalar(2/scale)
  m[2]=clip.x;m[6]=clip.y;m[10]=clip.z+1;m[14]=clip.w
  reflected.projectionMatrixInverse.copy(reflected.projectionMatrix).invert()
  R.paneMatrix.value.multiplyMatrices(reflected.projectionMatrix,reflected.matrixWorldInverse)
  R.paneNormal.value.set(n.x,n.y,n.z,-d)
  const ratio=opts.quality===2?.615:.37
  surface.setSize(Math.ceil(w*ratio),Math.ceil(h*ratio))
  renderer.setRenderTarget(surface)
  renderer.render(scene,reflected)
  R.paneWeight.value=T.MathUtils.smoothstep(score,.009,.074)*(1-T.MathUtils.smoothstep(gap,16,21))
  R.paneTex.value=surface.texture
 }
 function setup(shader,material){
  const kind=reflectors.get(material)
  if(!kind)return
  Object.assign(shader.uniforms,R)
  shader.fragmentShader=`
   uniform mat4 paneMatrix,historyMatrix;
   uniform sampler2D paneTex,lastFrame;
   uniform float paneWeight,useHistory;
   uniform vec4 paneNormal;
   // Walk along a reflected ray in the preceding HDR view, refining candidate depth crossings.
   vec4 streetRay(vec3 eyeHit,vec3 beam,float zView){
    vec4 o=historyMatrix*vec4(eyeHit,1.),stepClip=historyMatrix*vec4(beam,0.);
    float first=.105+.016*zView,prev=first,oldD=0.;
    bool wentIn=false;
    for(int i=0;i<19;i++){
     float j=float(i);
     float t=first+j*(.086+.006*zView)+.0061*j*j*j;
     vec4 q=o+stepClip*t;
     vec2 uv=.5+q.xy*(.5/q.w);
     if(q.w<=.14||max(abs(uv.x-.5),abs(uv.y-.5))>=.499)break;
     float depth=textureLod(lastFrame,uv,0.).a;
     float diff=q.w-depth;
     if(diff<-.035)wentIn=true;
     if(wentIn&&diff>0.&&oldD<0.){
      float l=prev,r=t;
      for(int k=0;k<4;k++){
       float mid=.5*(l+r);vec4 c=o+mid*stepClip;
       vec2 pos=.5+c.xy*(.5/c.w);
       if(c.w>textureLod(lastFrame,pos,0.).a)r=mid;else l=mid;
      }
      vec4 c=o+r*stepClip;
      vec2 pos=.5+c.xy*(.5/c.w);
      vec4 tap=textureLod(lastFrame,pos,0.);
      float fade=1.-smoothstep(.375,.49,max(abs(pos.x-.5),abs(pos.y-.5)));
      float epsilon=.072+c.w*.018;
      float valid=1.-smoothstep(epsilon*.25,epsilon,abs(c.w-tap.a));
      if(valid>.03)return vec4(min(tap.rgb,vec3(3.5)),fade*valid*smoothstep(.04,.48,r));
     }
     prev=t;oldD=diff;
    }
    return vec4(0.);
   }
  `+shader.fragmentShader.replace('#include <opaque_fragment>',`
   {
    vec3 pixelWorld=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
    vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz);
    vec3 eyeRay=normalize(pixelWorld-cameraPosition);
    float faceView=abs(dot(eyeRay,wn));
    float edgeF=pow(1.-faceView,4.);
    float dst=length(vViewPosition);
    `+(kind==='pane'||kind==='window'?`
     float congruent=paneWeight*(1.-smoothstep(.12,.56,abs(dot(paneNormal,vec4(pixelWorld,1.)))))*smoothstep(.994,.999,abs(dot(paneNormal.xyz,wn)));
     if(congruent>.002){
      vec4 coord=paneMatrix*vec4(pixelWorld,1.);
      vec2 texcoord=.5+.5*coord.xy/coord.w;
      vec2 border=min(texcoord,1.-texcoord);
      float amount=congruent*smoothstep(.003,.034,min(border.x,border.y));
      // Small waviness breaks the perfect alignment across independent panes.
      texcoord+=vec2(sin(pixelWorld.y*4.14+pixelWorld.x),sin(pixelWorld.x*2.51+pixelWorld.z*3.2))*.00047;
      vec3 incident=textureLod(paneTex,texcoord,.48+dst*.035).rgb;
      float intensity=.154+.64*edgeF;
      `+(kind==='pane'?`
       diffuseColor.a=mix(diffuseColor.a,clamp(.227+.63*edgeF,.211,.873),amount);
       outgoingLight=mix(outgoingLight,min(incident,vec3(3.6))*vec3(.72,.82,.86)+outgoingLight*.31,amount);
       `:`
       outgoingLight=mix(outgoingLight,incident*vec3(.76,.854,.948),intensity*amount);
      `)+`
     }
    `:`
     if(useHistory>.5&&dst<43.&&roughnessFactor<.41){
      vec3 beam=reflect(eyeRay,wn);
      vec4 traced=streetRay(pixelWorld+.048*wn,beam,dst);
      float confidence=traced.a*(1.-smoothstep(23.,43.,dst))*(1.-smoothstep(.18,.41,roughnessFactor));
      outgoingLight=mix(outgoingLight,traced.rgb,confidence*(`+(kind==='autoGlass'?'.22+.53*edgeF':'.102+.363*edgeF')+`));
     }
    `)+`
   }
   #include <opaque_fragment>`)
 }
 return {register,reflectors,history,render,setup,begin(){R.useHistory.value=+(ready&&opts.localGlass)},stop(){R.useHistory.value=0;R.paneWeight.value=0;R.paneTex.value=null}}
})()

