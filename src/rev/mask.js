// Red = rubber polish, green = drainage and settlement, blue = road repairs.
// Linear, world-space channels carry lane-scale detail through the mip chain.
const roadsMask={value:null}
function bakeRoads(){
 const checkpoint=seed;seed=15281
 const mask=textureCanvas(3072,3072,(g,w)=>{
  g.fillStyle='#000';g.fillRect(0,0,w,w)
  g.translate(w*.5,w*.5);g.scale(w/390,w/390)
  g.lineJoin='round';g.lineCap='round';g.globalCompositeOperation='lighter'
  function stroke(arr,width,color){
   g.beginPath();for(let [a,b] of arr)g.lineTo(a,b)
   g.lineWidth=width;g.strokeStyle=color;g.stroke()
  }
  // Superpose a few sloped lobes instead of drawing hard-edged puddle decals.
  const falloff=g.createRadialGradient(0,0,0,0,0,1)
  falloff.addColorStop(0,'#00ff00');falloff.addColorStop(.32,'#00d900')
  falloff.addColorStop(.68,'#004200');falloff.addColorStop(1,'#000000')
  function settle(x,z,angle,L,W,amount){
   if(abs(x)>202||abs(z)>202)return
   g.save();g.translate(x,z);g.rotate(angle);g.scale(L,W)
   g.globalAlpha=amount;g.fillStyle=falloff;g.fillRect(-1,-1,2,2)
   g.restore()
  }
  function patch(x,z,a,L,W){
   if(abs(x)>196||abs(z)>196)return
   g.save();g.translate(x,z);g.rotate(a+range(-.044,.044))
   g.fillStyle=pick(['#000071','#0000bf','#000053','#00009c']);g.beginPath()
   let corners=[[-L,-W],[L,-W],[L,W],[-L,W],[-L,-W]]
   for(let i=0;i<4;i++){
    let [u,v]=corners[i],[h,k]=corners[i+1],n=Math.ceil(hypot(h-u,k-v)*4.1)
    for(let j=0;j<n;j++)g.lineTo(u+(h-u)*j/n+range(-.041,.041),v+(k-v)*j/n+range(-.038,.038))
   }
   g.closePath();g.fill();g.lineWidth=.112;g.strokeStyle='#002d21';g.stroke();g.restore()
   settle(x+sin(a)*W,z-cos(a)*W,a,L*1.3,.39,range(.21,.55))
  }
  // Twin polished ribbons follow the actual lane width and offset.
  function wheels(path){
   for(let [width,color] of [[1.37,'#120000'],[.94,'#180000'],[.63,'#2a0000'],[.37,'#270000'],[.18,'#170000']])stroke(path,width,color)
  }
  for(let {p,lanes} of data.roads){
   let l=Number(lanes)||2,road=new T.CatmullRomCurve3(p.map(([x,z])=>V(x,0,z)))
   let n=Math.ceil(road.getLength()/1.18),points=road.getSpacedPoints(n)
   let normals=points.map((v,j)=>points[min(j+1,n)].clone().sub(points[max(0,j-1)]).normalize())
   for(let lane=0;lane<l;lane++){
    let dx=(lane-(l-1)/2)*3.38
    for(let side of [-1,1]){
     let wheel=points.map((v,j)=>{
      let t=normals[j],d=dx+side*.803+.087*sin(v.z*.11+v.x*.18+lane)
      return [v.x+t.z*d,v.z-t.x*d]
     })
     wheels(wheel)
    }
   }
   // Longitudinal drainage, rolled seams and local repairs on each approach.
   stroke(p,l*3.53,'#000a00')
   for(let j=3;j<n-3;j+=floor(range(4,13))){
    let v=points[j],t=normals[j],a=atan2(t.z,t.x),d=range(-l*1.72,l*1.72)
    let x=v.x+t.z*d,z=v.z-t.x*d
    if(hypot(x,z)<68||abs(x)>200||abs(z)>200)continue
    settle(x,z,a,range(1.45,6.7),range(.49,2.1),range(.18,.77))
    if(rnd()<.48)settle(x+t.x,z+t.z,a+.15,2.6,1.7,.27)
    if(rnd()<.37)patch(x+t.z*2,z-t.x*2,a,range(.48,2.4),range(.37,1.66))
   }
  }
  for(let lane of [48.4,52.3,56.25,60.3,64.27,68.2]){
   for(let side of [-1,1])wheels(Array.from({length:256},(_,i)=>{
    let a=i*TAU/255,r=lane+.797*side+.092*sin(7*a+lane)
    return [.6+r*sin(a),-1.1+r*cos(a)]
   }))
  }
  for(let i=0;i<262;i++){
   let a=rnd()*TAU,r=range(46,79),x=.6+sin(a)*r,z=-1.1+cos(a)*r
   let L=range(.86,4.66),W=range(.4,1.96)
   settle(x,z,-a,L,W,range(.17,.76))
   if(rnd()<.44)settle(x+L*.36*cos(a)+.27,z-L*.36*sin(a),-a+.21,.82*L,.94*W,.24)
   if(rnd()<.26)patch(x,z,-a,range(.41,2.6),range(.31,1.34))
  }
  for(let P of walks){
   for(let [width,c] of [[3.82,'#001500'],[1.83,'#002100'],[.95,'#002900'],[.43,'#003700']])stroke(P,width,c)
   pathLines(P,({p,a,len})=>{
    for(let j=range(.4,3.8);j<len;j+=range(2.4,7.97)){
     let v=p(j,range(-.61,.69)),d=p(j+range(-1.7,1.7),range(-6.8,6.8))
     settle(v.x,v.z,-a,range(1.16,5.69),range(.37,.97),range(.2,.74))
     settle(d.x,d.z,-a+range(-.9,.9),range(.62,2.81),range(.52,2.21),range(.21,.64))
    }
   })
  }
 })
 mask.flipY=false;mask.colorSpace=T.NoColorSpace;mask.anisotropy=4;roadsMask.value=mask
 seed=checkpoint
 // Markings are added later by the shared instancing pass. Both materials now
 // use the same ground shader, so puddles and aggregate continue under the paint.
 const applied=new Set()
 function enamel(e){
  let obj=e.child,m=obj.material
  if(!obj.isInstancedMesh||obj.geometry!==unit||!m?.isMeshStandardMaterial)return
  let crossing=m.map?.isCanvasTexture&&m.bumpMap===m.map&&m.bumpScale===.15
  let line=m.map===tex.concrete_diff&&m.roughness===.67
  if(!line&&!crossing&&!applied.has(m))return
  obj.castShadow=false
  if(applied.has(m))return
  applied.add(m)
  m.copy(asphalt)
  const asphaltShader=asphalt.onBeforeCompile
  m.customProgramCacheKey=()=>crossing?'zebra-wet':'lane-wet'
  m.onBeforeCompile=s=>{
   asphaltShader(s)
   s.vertexShader='varying vec4 paintDistance;\n'+s.vertexShader.replace('worldP=(modelMatrix*vec4(transformed,1.)).xyz;',`
    worldP=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
    vec2 spans=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz));
    paintDistance=vec4(.5-transformed.xz,.5+transformed.xz)*spans.xyxy;
    vMapUv=vec2(worldP.x+860.,860.-worldP.z)/3.;
    vNormalMapUv=vRoughnessMapUv=vAoMapUv=vMapUv;`)
   s.fragmentShader='varying vec4 paintDistance;\n'+s.fragmentShader.replace('#include <color_fragment>',`
    // Match exposed road at worn edges. Use actual widths in metres.
    vec2 wear=texture2D(patchTex,st*5.73).ga;
    float edgeGap=min(min(paintDistance.x,paintDistance.y),min(paintDistance.z,paintDistance.w));
    float abrasion=smoothstep(.574,.727,wear.x*.6+grainMap.a*.4+bank.r*.101);
    float spall=clamp(.85*abrasion+.56*smoothstep(.542,.704,wear.y+.18*(crag.g-.5)),0.,1.);
    float ragged=smoothstep(-.002,.007,edgeGap-.017*spall-.007*(wear.x-.45));
    float paintOpacity=ragged*(1.-spall)*(.83-.22*track);
    vec3 pigment=vColor.rgb*${crossing?'vec3(.53,.53,.51)':'vec3(.49,.475,.433)'};
    pigment*=.71+.25*grainMap.r+1.23*aggregate.g+.84*clamp(roadGrain.g,0.,.24);
    pigment*=(1.-.335*wetting)*(1.-.217*filmLayer)*(1.-.24*puddle);
    diffuseColor.rgb=mix(diffuseColor.rgb,pigment,paintOpacity);
    // Raised paint emerges first from shallow water. Preserve the continuous reflection in deep pools.
    puddle*=1.-paintOpacity*.34*(1.-smoothstep(.576,.661,heightField));
    filmLayer*=1.-.116*paintOpacity;
    if(edgeGap<.00008)discard;
   `)
  }
  if(applied.size===2)scene.removeEventListener('childadded',enamel)
 }
 scene.addEventListener('childadded',enamel)
}
