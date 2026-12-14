// Street trees, clipped hedges, turf and ruderal plants. Y up, native units metres.
// Specimens are shared as instanced cohorts. Every LOD derives from the same branching graph.
const updateGrove=(()=>{
 let seq=131223
 const random=()=>((seq=Math.imul(seq,1664525)+1013904223>>>0)/4294967296)
 const R=(a,b)=>a+(b-a)*random(),I=(a,b)=>floor(R(a,b+1)),H=(a,y=0,r=1)=>V(sin(a)*r,y,cos(a)*r)
 const jitter=(k)=>V(R(-k,k),R(-k,k),R(-k,k))
 const color=(a,b,c)=>new T.Color(a,b,c)
 const dir=(a,b)=>b.clone().sub(a).normalize()
 const across=v=>V().crossVectors(v,abs(v.y)>.94?V(1,0,0):V(0,1,0)).normalize()
 const batchesBySpecies=[],trees=[],layers=[]
 const Group=new T.Group();Group.name='Деревья и травы';scene.add(Group)
 // Vertex sway is continuous in world space, including across forks. Terminal pinnae flutter independently.
 const wave=String.raw`
 uniform float orchardTime;
 attribute float flutter;
 vec3 gust(vec3 p){
   vec3 w=(instanceMatrix*vec4(p,1.)).xyz;
   float h=max(0.,w.y-.185);
   float k=smoothstep(1.25,9.,h);
   float gusts=orchardTime*1.53-.68*w.x+.21*w.z;
   float phase=gusts*.59+.32*w.y+sin(gusts*.53);
   float rolling=k*(.048*sin(phase)+.031*sin(gusts*.8-h*.37));
   float fluttering=max(0.,flutter)*(.022*sin(gusts*1.99+2.41*h)+.012*sin(gusts*3.14+3.65*w.z));
   return p+vec3(rolling+fluttering,.32*fluttering,.44*rolling+.57*fluttering);
 }`
 function breeze(shader){
   shader.uniforms.orchardTime=time
   shader.vertexShader=wave+'\n'+shader.vertexShader.replace('#include <begin_vertex>','vec3 transformed=gust(position);')
 }
 const bark=standard(0xffffff,.84,0,{vertexColors:true,map:tex.cambium_diff,normalMap:tex.cambium_nor,normalScale:new T.Vector2(.95,.95)})
 bark.onBeforeCompile=breeze
 // High detail trunks carry an extra scan with occlusion, roughness and displacement.
 const barkClose=bark.clone()
 Object.assign(barkClose,{aoMap:tex.cambium_ard,aoMapIntensity:.34,roughnessMap:tex.cambium_ard,displacementMap:tex.cambium_ard})
 barkClose.onBeforeCompile=shader=>{
   breeze(shader)
   shader.vertexShader=shader.vertexShader.replace('#include <displacementmap_vertex>',`
     if(flutter<0.){
       float relief=texture2D(displacementMap,vDisplacementMapUv).b-.26;
       transformed+=normalize(objectNormal)*clamp(relief,-.22,.31)*.027;
     }`)
   shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     float waterHeld=1.-smoothstep(.06,.35,texelRoughness.b);
     roughnessFactor=mix(roughnessFactor,.47,.59*waterHeld);
     diffuseColor.rgb*=1.09-.14*waterHeld;`)
 }
 const leaf=new T.MeshLambertMaterial({vertexColors:true,map:tex.twigs,alphaTest:.31,side:T.DoubleSide})
 tex.twigs.anisotropy=4
 // A stable complementary screen mask exchanges two representations of the
 // same canopy. Shadow passes receive the same coverage and sway.
 function crownWind(shader){
   breeze(shader)
   shader.vertexShader='attribute float turnover;varying float vTurnover;\n'+shader.vertexShader.replace('vec3 transformed=gust(position);','vec3 transformed=gust(position);vTurnover=turnover;')
   shader.fragmentShader='varying float vTurnover;\n'+shader.fragmentShader.replace('#include <alphatest_fragment>',alphaPass)
 }
 const alphaPass=String.raw`
    vec2 texX=dFdx(vMapUv)*2048.,texY=dFdy(vMapUv)*2048.;
    float footprint=sqrt(abs(texX.x*texY.y-texX.y*texY.x));
    float cut=mix(.47,.258,smoothstep(1.,32.,footprint));
    // Concentrate minification compensation on genuinely distant sprays.
    // Edge-on leaves need less compensation, or the whole fan becomes opaque.
    cut=mix(cut,.225,.62*smoothstep(6.,18.,footprint)*(1.-smoothstep(26.,45.,footprint)));
    cut=max(cut,.149);
    // A subpixel rachis in the scanned sprigs can otherwise disappear
    // before its leaves. Keep the first quarter attached at normal mip levels.
    vec2 shoot=fract(vMapUv*4.);
    // Very small mip levels otherwise spread opaque leaves across the
    // corners of a rectangular spray. Taper just the outside of the tile.
    vec2 edgeDist=abs(shoot-vec2(.5,.54));
    float tips=smoothstep(.153,.288,dot(edgeDist,edgeDist));
    if(vMapUv.y>=.25)cut+=.081*tips*smoothstep(7.,35.,footprint);
    if(vMapUv.y>=.25&&shoot.y<.28&&diffuseColor.a<.5){
      float spine=(1.-smoothstep(.004,.012,abs(shoot.x-.5)))*(1.-smoothstep(.15,.28,shoot.y));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.053,.038,.018),spine);
      diffuseColor.a=max(diffuseColor.a,spine);
    }
    if(diffuseColor.a<cut)discard;
    if(abs(vTurnover)>.00001){
      float stipple=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
      if(vTurnover>0.?stipple>=vTurnover:stipple< -vTurnover)discard;
    }`
 leaf.onBeforeCompile=shader=>{
   crownWind(shader)
   // Thin-sheet approximation. Use light that survived the engine's shadow map on the back of each leaf.
   const direct=T.ShaderChunk.lights_lambert_pars_fragment.replace('vec3 irradiance = dotNL * directLight.color;',`
     float back=saturate(-dot(geometryNormal,directLight.direction));
     float alignment=saturate(dot(-geometryViewDir,directLight.direction));
     float rim=alignment*alignment;
     float thin=smoothstep(.028,.148,material.diffuseColor.g);
     float through=(.156+.61*back+rim*rim*(.37+.32*back))*(.78+.47*thin);
     vec3 irradiance=directLight.color*(.835*dotNL+mix(vec3(.78,.89,.41),vec3(1.,1.11,.62),thin)*through);`)
   shader.fragmentShader=shader.fragmentShader
    .replace('#include <lights_lambert_pars_fragment>',direct)
    .replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
       // Keep the macroscopic canopy normal while the curled pinnae catch
       // different amounts of sky. Back faces also receive indirect light.
       normal=normalize(normal*.23+normalize(vNormal)*.93+mat3(viewMatrix)*vec3(0.,.31,0.));`)
    .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
       float underside=.5-.5*dot(normal,viewMatrix[1].xyz);
       reflectedLight.indirectDiffuse*=1.+vec3(.12,.18,.085)*underside;`)
 }
 const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide,alphaTest:.31,map:tex.twigs})
 depth.onBeforeCompile=crownWind
 const woodyDepth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});woodyDepth.onBeforeCompile=breeze
 // A packed vertex stream for each specimen. No separate scene nodes for branches or leaves.
 class Shape{
   constructor(){this.p=[];this.n=[];this.c=[];this.t=[];this.k=[];this.i=[]}
   pt(v,n,c,u,t,k=0){
     this.p.push(v.x,v.y,v.z);this.n.push(n.x,n.y,n.z);this.c.push(c.r,c.g,c.b);this.t.push(u,t);this.k.push(k)
   }
   quad(a,b,c,d){this.i.push(a,b,c,c,d,a)}
   geo(){
     const g=new T.BufferGeometry()
     for(const [attr,key,num] of [['position','p',3],['normal','n',3],['color','c',3],['uv','t',2],['flutter','k',1]])g.setAttribute(attr,new T.Float32BufferAttribute(this[key],num))
     g.setIndex(this.i);g.computeBoundingSphere()
     return g
   }
 }
 function limb(wood,pts,rad,order,lod,dead,habit,join=0,forks=null){
   const sides=order===0?[34,13,8][lod]:(order===1?[10,5,4][lod]:order===2?[4,3,3][lod]:order===-1?10:3)
   let root=pts[0],u0=sqrt(abs(root.x*2.38+root.z+root.y)),len=0,previous,normal
   const wrap=order===0?1:order===1?.51:order<=-1?.43:.23
   const barkColor=dead?color(1.08,1.01,.94):order===0?color(.95,.97,1):order===-1?color(.81,.79,.74):color(1.05,1.07,1.02)
   const collar=join>0&&lod===0&&order===1&&pts.length>3
   const offset=habit.phase+.13*sin(habit.phase+root.x-root.z)
   barkColor.multiply(habit.bark)
   if(collar){
     // Cross the cambium at the trunk surface, then taper out of the swollen
     // collar. The branch is still rooted inside the trunk when it bends.
     const axis=dir(root,pts[1])
     const length=root.distanceTo(pts[1])
     const shoulder=clamp(join/(max(.57,hypot(axis.x,axis.z))*length),.22,.69)
     const exposed=shoulder+.194
     let p=root.clone().lerp(pts[1],shoulder),q=root.clone().lerp(pts[1],exposed)
     const r=rad[0]+(rad[1]-rad[0])*shoulder
     p.y+=min(.026,r*.19)
     q.y+=min(.018,r*.13)
     pts=[root,p,q,...pts.slice(1)]
     rad=[rad[0]*1.13,r*1.22,r*.978,...rad.slice(1)]
   }
   for(let j=0;j<pts.length;j++){
     let v=pts[j],along=dir(pts[max(0,j-1)],pts[min(j+1,pts.length-1)])
     const local=forks&&forks.filter(b=>abs(v.y-b.y)<b.size*4.5)
     if(j===0)normal=across(along)
     else{normal.addScaledVector(along,-along.dot(normal)).normalize();len+=v.distanceTo(pts[j-1])}
     let second=V().crossVectors(along,normal),index=wood.k.length
     for(let l=0;l<=sides;l++){
       const angle=TAU*l/sides
       const n=normal.clone().multiplyScalar(cos(angle)).addScaledVector(second,sin(angle))
       const ridges=sin(angle*5+u0+.58*len)+.53*sin(angle*9+len*.21+4.2*u0)
       const flare=order===0?exp(-max(0,v.y)*2.85):order===-1?.89*exp(-max(0,v.y)*3.2):0
       const radius=rad[j]*(1+ridges*(.044+.104*flare))
       const at=v.clone().addScaledVector(n,radius)
       let light=(.985+.052*ridges)*(1-.53*flare)*(order>0&&!j?.84:1)
       if(collar&&j<=2){
         const lip=(1.-n.y)*.5
         at.y-=rad[j]*.39*lip*lip
         n.addScaledVector(along,j===1?.29:.095).normalize()
         light*=1.-.16*max(0,n.y)
       }
       // Swollen cambium continues down from each fork on the trunk itself.
       // Deflect the grain around the eye instead of laying one cylinder
       // across another. This changes existing vertices only, in the near mesh.
       let grainShift=0
       if(local?.length){
         const tangent=normal.clone().multiplyScalar(-sin(angle)).addScaledVector(second,cos(angle))
         for(let b of local){
           if(b.axis.dot(n)<.13)continue
           const dx=-b.axis.dot(tangent)*radius/(1.12*b.size),dy=(v.y-b.y)/(2.56*b.size)
           const weight=max(0,1-.362*(dx*dx+dy*dy))**2
           at.addScaledVector(n,.47*weight*b.size)
           grainShift-=.066*dx*weight
           n.addScaledVector(tangent,dx*.52*weight).addScaledVector(along,.234*dy*weight).normalize()
           light*=1.+weight*(.19*dy-.107)
         }
       }
       const winding=order===0?.081*sin(len*1.4+offset)+.061*len+grainShift:.074*len
       let u=u0+l*wrap/sides+.032*sin(1.43*len+root.y)+winding+offset
       let t=len*(order===0?habit.grain:.774)+u0+offset*.411+.023*cos(angle*2.0+len*1.32)
       wood.pt(at,n,barkColor.clone().multiplyScalar(light),u,t,order===0?-1:0)
       if(l>0&&j>0)wood.quad(previous+l-1,previous+l,index+l,index+l-1)
     }
     previous=index
   }
   if(dead&&order===1&&!lod&&rad.at(-1)>.018){
     // Weathered heartwood and a thin ring of healed callus on a pruning cut.
     const end=pts.at(-1),axis=dir(pts.at(-2),end),last=wood.k.length
     wood.pt(end,axis,color(1.48,1.12,.85),.655,.418)
     for(let j=0;j<=sides;j++){
       let k=(previous+j)*3,t=TAU*j/sides
       let v=V(wood.p[k],wood.p[k+1],wood.p[k+2])
       wood.pt(v.clone().lerp(end,.177).addScaledVector(axis,.0028),axis,color(1.57,1.3,1.09),.655+.04*cos(t),.418+.04*sin(t))
       if(j){wood.i.push(last,last+j,last+j+1);wood.quad(previous+j-1,previous+j,last+j+1,last+j)}
     }
   }else if(dead||order<=0)for(let j=1;j<sides-1;j++)wood.i.push(previous,previous+j,previous+j+1)
 }
 function stem(f,slot,base,direction,right,length,width,bend,lightness,shade,normal,k,segments=1){
   // Fronds emerge at their real stem, curve away from the twig and sag under their own weight.
   let U=slot<12?slot%4*.25:(slot-12)*.125,W=slot<12?.25:.125,V0=slot<12?.75-floor(slot/4)*.25:0
   let start=f.k.length
   const shape=sin(base.x*9.392+base.y*7.915+base.z*5.38)
   if(slot<12&&segments===2&&shape>-.15){
     // Six triangles around an elevated midrib. The off-axis tips twist
     // independently. The shared centre is attached to the supporting stem.
     const face=V().crossVectors(right,direction).normalize()
     if(face.dot(normal)<0)face.negate()
     for(let i=0;i<7;i++){
       const s=i===6?0:i===0||i>=4?-1:1
       const t=i<2?0:i===3||i===4?1:.5
       const arc=t*(1.-t)*4
       const point=base.clone().addScaledVector(direction,(t-.022+s*.084*t*shape)*length)
         .addScaledVector(bend,t*t).addScaledVector(right,s*width*(.317+.194*arc+.084*t))
         .addScaledVector(face,width*(s*.198*t*shape-abs(s)*(.083*t+.147*arc)))
       const n=normal.clone().addScaledVector(right,s*(.56+.17*arc))
         .addScaledVector(direction,t*.314).addScaledVector(face,.22*arc).normalize()
       const tone=lightness.clone().multiplyScalar((shade+(1-shade)*t)*(1+s*.085*shape))
       f.pt(point,n,tone,U+(s+1)*W*.5,V0+t*.25,t*k)
       if(i<6)f.i.push(start+i,start+(i+1)%6,start+6)
     }
     return
   }
   for(let j=0;j<=segments;j++){
     let t=j/segments,p=base.clone().addScaledVector(direction,(t-(slot<16?.022:.045))*length).addScaledVector(bend,t*t)
     let c=lightness.clone().multiplyScalar(shade+(1-shade)*t)
     for(let s of [-1,1]){
       let n=normal.clone().addScaledVector(right,s*.283).addScaledVector(direction,t*.224).normalize()
       const canted=segments===1&&slot<12
       const v=p.clone().addScaledVector(right,s*width*(canted?.402+.117*t:.5))
       if(slot<16)v.addScaledVector(normal,s*width*t*.127*shape)
       if(canted)v.addScaledVector(direction,s*t*length*.151*shape)
       f.pt(v,n,c,U+(s>0?W:0),V0+t*.25,t*k)
     }
     let i=start+j*2
     if(j)f.quad(i-2,i-1,i+1,i)
   }
 }
 function treeForm(habit,seed,kind,spread,first,rad,density,shrub=false){
   seq=seed
   const limbs=[],sprigs=[],hubs=[],clusters=[],terminals=[]
   const twig=(pts,rs,order,dead=false,join=0)=>limbs.push({pts,rs,order,dead,join})
   const leaning=R(-.043,.044)*(kind===2?.64:1),heading=R(0,TAU),rise=shrub?6.86:kind===2?9.51:9.12
   const trunkHeights=[-.06,.085,.24,.54,1.05,1.64,2.08,2.6,3.3,3.84,4.51,5.16,5.86,6.64,7.15,7.9,8.44,9.12].map(n=>n*rise/9.12)
   const trunk=[],tr=[]
   for(let i=0;i<trunkHeights.length;i++){
     let y=trunkHeights[i],r=rad*(1.02-max(0,y/rise))**.83
     let p=H(heading,y,y*leaning)
     p.add(H(heading+y*(.66+habit.phase*.24),0,(.064+max(0,y-2)*habit.twist*.52)*min(1,abs(y))))
     trunk.push(p);tr.push(r*(1+.93*exp(-y*3.7))*R(.93,1.07))
   }
   twig(trunk,tr,0)
   function at(y){
     let j=1;while(j<trunk.length-1&&trunk[j].y<y)j++
     return trunk[j-1].clone().lerp(trunk[j],(y-trunk[j-1].y)/(trunk[j].y-trunk[j-1].y))
   }
   habit.spine=trunk
   // Buttress roots roll into the soil at irregular radii.
   for(let j=0;j<7;j++){
     let a=j*.897+R(-.32,.32),r=rad*R(1.9,4.3)
     let bend=.23*sin(j*4.776+habit.phase)
     let ridge=H(a+bend*.32,.043+.021*cos(4.4*j+habit.phase),rad*1.29)
     let toe=H(a+bend,-.077+.018*sin(j*3.95),r*.73)
     twig([at(R(.27,.53)),H(a,.154,rad*.89),ridge,toe,H(a+bend*.72,-.152,r)],
          [rad*.51,rad*.625,rad*.536,rad*.391,.018],-1)
     if(!shrub&&j%3===0){
       let side=ridge.clone().lerp(toe,.18)
       twig([ridge,side.add(H(a+1.22,-.016,.082)),H(a+.312,-.093,r*.7)],[rad*.32,rad*.257,.034],-1)
     }
   }
   for(let j=0;j<3;j++){
     let p=at(R(shrub?.2:1.34,first+.64)),a=R(0,TAU),v=p.clone().add(H(a,R(.037,.073),rad*.93))
     let sprout=v.clone().add(H(a+.096,.016,R(.012,.034)))
     twig([p,v,sprout],[rad*.41,rad*.255,rad*.205],1,true)
   }
   function branch(start,d,length,radius,order,dead){
     const parent=order===1?rad*(1.02-max(0,start.y/rise))**.83:0
     if(order===1)radius=min(radius*.88,parent*.616)
     const segments=[0,7,5,3][order],pts=[start],rs=[radius*1.14]
     let v=start,travel=d.clone(),bend=H(R(0,TAU),R(.1,.43),R(.03,.13))
     const leader=order===1&&d.y>.8
     // Heavy boughs sag before the extension growth turns back toward light.
     // At the edge of the crown side shoots are shorter and curve outward.
     const crownRadius=hypot(v.x,v.z)
     if(order>1)length*=clamp(1.17-.094*crownRadius,.68,1.05)
     for(let k=1;k<=segments;k++){
       let fraction=k/segments
       let lift=order===1&&!leader?.136*(fraction-.51)+habit.lift*.127:order===3?.058:.017
       travel.y+=lift
       travel.addScaledVector(bend,.16).add(jitter(order===1?habit.twist:.155)).normalize()
       if(dead)travel.y-=.087
       v=v.clone().addScaledVector(travel,length/segments)
       pts.push(v);rs.push(radius*(1-fraction*(order===3?.87:.808))**.98+.0029)
     }
     twig(pts,rs,order,dead,parent)
     if(dead){
       if(order<3)for(let j=0;j<2;j++)branch(pts[segments-2+j],travel.clone().add(jitter(.7)).normalize(),length*R(.27,.46),radius*.41,order+1,true)
       return
     }
     let a0=R(0,TAU),basis=across(travel),other=V().crossVectors(travel,basis)
     function bifurcate(i,drift){
       let a=a0+i*2.39+R(-.44,.44)
       let local=dir(pts[min(segments-1,i+1)],pts[min(segments,i+2)])
       return local.lerp(travel,.32).addScaledVector(basis,cos(a)*drift).addScaledVector(other,sin(a)*drift).normalize()
     }
     if(order===1){
       for(let j=0;j<6;j++){
         let unit=bifurcate(j,R(.87,2.35));unit.y+=R(-.24,.29)
         branch(pts[j+2],unit.normalize(),R(.76,1.57)*clamp(length*.47,.61,1.05),radius*R(.27,.51)*(1.18-j*.13),2,random()<.077)
       }
     }else if(order===2){
       for(let j=0;j<5;j++){
         let unit=bifurcate(j,R(.86,2.12));unit.y+=R(-.3,.36)
         branch(pts[j+1],unit.normalize(),R(.32,.74),radius*(.49-.055*j),3,false)
       }
       clusters.push([pts[2],dir(pts[1],pts[5]),kind,pts[4]])
     }else{
       const leafy=random()<density
       if(leafy)for(let j=0;j<3;j++)sprigs.push([pts[j+1],bifurcate(j,R(.65,2.12)),kind])
       if(!shrub&&(!leafy||v.y<5.92&&hypot(v.x,v.z)>1.62))terminals.push([pts[2],v,travel,leafy])
       hubs.push([pts[1],travel,kind,pts[2]])
     }
   }
   let n=shrub?14:I(15,20)
   for(let j=0;j<n;j++){
     let t=(j+R(0,.95))/n,y=first+t*(rise-first-.11),a=heading+j*2.39996+R(-.32,.39)
     let opening=1.05-.25*Math.max(0,cos(a-heading+.94))
     let axis=H(a,R(.11,.51)+t*.81+(1-spread)*.96+habit.lift)
     let length=spread*(.56+.57*sin(.49+t*2.83))*R(2.38,3.59)*opening*habit.spread
     if(shrub){length*=1.52;y=.23+t*t*(rise-.39)}
     let dead=j<4&&random()<.34
     if(dead)length*=.178+.107*sin(j*4.16+seed*.72)
     branch(at(y),axis.normalize(),length,rad*(1.13-t)**.77*R(.29,.53),1,dead)
   }
   // One or two competing leaders break the regular crown envelope.
   if(!shrub&&kind!==3)for(let j=0;j<I(1,2);j++){
     let y=R(first,first+2.2)
     branch(at(y),H(heading+1.22+j*3.15,1,R(.24,.74)).normalize(),R(3.24,4.4),rad*R(.35,.63),1,false)
   }
   const forks=limbs.filter(b=>b.order===1&&b.pts[0].y<5.25).map(({pts,rs})=>{
     const axis=dir(pts[0],pts[1]),flat=max(.39,hypot(axis.x,axis.z))
     const y=pts[0].y+axis.y*rad*(1.-pts[0].y/rise)/flat
     axis.y=0
     return {axis:axis.normalize(),y,size:rs[0]}
   })
   // Below the main leaders, older lateral growth arches out and hangs
   // toward the pavement. Keep a common wood graph at every distance.
   // Sampling by shoot index leaves all specimen and placement seeds alone.
   const low=[]
   const tierCount=shrub?0:seed===1355?5:seed===7568?3:kind===0?2:1
   for(let i=0;i<tierCount;i++){
     const phase=seed===1355?[-1.56,-.34,1.71,-2.66,-2.224][i]:heading+i*2.398+.83
     const anchor=at(max(first+.34,2.96)+(i===4?.249:i*.41)+.11*sin(phase*3.4))
     const reach=(seed===1355?2.57:kind===2?1.19:2.014)*(.91+.13*cos(i*1.89+habit.phase))
     const pts=[anchor],radii=[rad*.317],shoots=[]
     for(let k=1;k<=5;k++){
       const t=k*.2,a=phase+.109*sin(t*4.91+i)
       const y=(kind===2?1.53:.361)*t+.435*sin(t*PI*.98)
       pts.push(anchor.clone().add(H(a,y,t*reach)))
       radii.push(rad*(.306-.266*t))
     }
     for(let k=0;k<8;k++){
       const s=k%2===0?1:-1,ax=phase+s*(1.27-.109*k+.28*sin(k*5.92+i))
       const base=pts[2+floor(k/2)],l=.63+.19*cos(k*3.5+i)
       const elbow=base.clone().add(H(ax,.076+.177*cos(k+.788),l*.52))
       const end=elbow.clone().add(H(ax+s*.28,-habit.hang*.86+.185*cos(k*2.85),l*.54))
       shoots.push({base,elbow,end,ax,s})
     }
     low.push({pts,radii,shoots})
   }
   function lowerGrowth(wood,leaves,lod){
     // Small alternate tip leaflets break the straight outer edge of a
     // larger spray. In particular, the end of a live twig need not be bare
     // just because it missed the main flush of growth.
     if(!lod)for(let [base,end,d,leafy] of terminals){
       const phase=sin(end.x*6.71+end.z*4.1+end.y*1.87)
       let cross=across(d).applyAxisAngle(d,phase*2.67)
       for(let i=0;i<(leafy?1:3);i++){
         let sign=i===1?-1:1
         let aim=d.clone().multiplyScalar(.56).addScaledVector(cross,.772*sign)
         aim.y+=.34*phase+.14
         aim.normalize()
         let start=i===0?end:base.clone().lerp(end,i*.26)
         let l=(leafy?.287:.367)+.052*phase
         let width=across(aim).applyAxisAngle(aim,1.6*phase+1.17*i)
         let n=aim.clone();n.y+=1.22;n.normalize()
         stem(leaves,i===2?0:phase<0?7:3,start,aim,width,l,l*.83,V(0,-.22*l,0),color(.89,.972,.81),.51,n,.87)
         cross.applyAxisAngle(d,.87)
       }
     }
     for(let {pts,radii,shoots} of low){
       if(lod===2)limb(wood,[pts[0],pts[2],pts[4],pts[5]],[radii[0],radii[2],radii[4],radii[5]],2,lod,false,habit)
       else limb(wood,pts,radii,1,lod,false,habit,rad*.698)
       for(let {base,elbow,end,ax,s} of shoots){
         if(lod===2&&base===pts[3])base=pts[2].clone().lerp(pts[4],.5)
         if(lod===1)limb(wood,[base,end],[.014,.0039],2,lod,false,habit)
         if(!lod)limb(wood,[base,elbow,end],[.014,.008,.0027],2,lod,false,habit)
         const count=[8,4,2][lod]
         for(let k=0;k<count;k++){
           const t=(k+1)/count,alt=k%2===0?s:-s
           const a=ax+alt*(.37+1.04*sin(t*PI))+.24*sin(k*3.2)
           const d=H(a,(k%3===0?.41:-.34)+.31*sin(2.61*ax+k)).normalize()
           const cross=H(a+PI/2).applyAxisAngle(d,.93*sin(ax*4.17+k*2.026))
           const root=lod===2?base:lod===1?base.clone().lerp(end,t):t<.5?base.clone().lerp(elbow,t*2):elbow.clone().lerp(end,t*2-1)
           const l=[.513,.836,1.406][lod]*(.98+.19*cos(k*6.99+ax))
           const tint=.817+.197*sin(1.28*k+ax*2.91)
           const n=H(a,.83+.47*cos(k+ax)).normalize()
           const slot=lod===2?(k===1?8:11):k%4===1?3:k%3===0?4:kind+4
           stem(leaves,slot,root,d,cross,l,l*.86,V(0,-l*(.258+.179*t),0),color(tint,tint,tint*.89),.571,n,[.93,.53,.2][lod],!lod&&k%2===0?2:1)
         }
       }
     }
   }
   return [0,1,2].map(lod=>{
     const wood=new Shape(),leaves=new Shape()
     seq=seed*631+lod
     for(let {pts,rs,order,dead,join} of limbs){
       if(order===-1&&lod>0||order>3-lod){
         // The final stem spans both spray anchors. A triangular section
         // gives continuous coverage even where a former ribbon went edge-on.
         if(order===3&&lod===1&&!dead||order===2&&lod===2&&!dead){
           let end=pts[lod===1?2:4],r=lod===1?.012:.029
           limb(wood,[pts[0],end],[max(.89*rs[0],r),r*.64],order,lod,false,habit)
         }
         continue
       }
       if(lod===0&&order===0&&!shrub){
         let samples=[],radii=[]
         for(let i=1;i<pts.length;i++){
           let n=pts[i].y<4.1?Math.ceil((pts[i].y-pts[i-1].y)*12):1
           for(let j=0;j<n;j++){
             samples.push(pts[i-1].clone().lerp(pts[i],j/n))
             radii.push(rs[i-1]+(rs[i]-rs[i-1])*j/n)
           }
         }
         samples.push(pts.at(-1));radii.push(rs.at(-1))
         pts=samples;rs=radii
       }
       if(lod===2&&order===0||lod>0&&order>0&&dead){
         const last=pts.length-1
         let keep=(v,j)=>j===last||j%([1,2,3][lod])===0
         pts=pts.filter(keep);rs=rs.filter(keep)
       }
       limb(wood,pts,rs,order,lod,dead,habit,shrub?0:join,order===0&&!lod&&!shrub?forks:null)
     }
     for(let [base,vector,species,next] of [sprigs,hubs,clusters][lod]){
       let len=[.61,.91,1.51][lod]*R(.84,1.13)
       const side=across(vector).applyAxisAngle(vector,R(-1.22,1.22))
       const crownAxis=V(base.x,.61*(base.y-5.9),base.z).normalize()
       const shell=clamp(hypot(base.x,base.z)*.239+(base.y-5)*.116,.06,1)
       const value=R(.76,1.07)*(.625+.478*shell)
       const tone=color(R(.87,1.068),R(.931,1.072),R(.76,.998)).multiplyScalar(value)
       // Finer leaflets near the outline. Opposite side shoots never share
       // a plane. Their attachment points run along the supporting twig.
       const sprays=lod===2?4:lod===1?2:1
       for(let j=0;j<sprays;j++){
         const second=j%2!==0,sign=second?-1:1
         const source=second?next:base
         const axis=side.clone().applyAxisAngle(vector,j*1.42+R(-.27,.27))
         const direction=vector.clone()
         if(lod){
           direction.addScaledVector(side,sign*R(.32,.78))
           if(j>1)direction.addScaledVector(axis,R(.48,.98)).addScaledVector(vector,-.42)
           direction.y+=second?R(.01,.39):R(-.35,.04)
           direction.normalize()
         }
         const transverse=axis.addScaledVector(direction,-axis.dot(direction)).normalize()
         let n=V().crossVectors(direction,transverse)
         if(n.y<0)n.negate()
         n.multiplyScalar(.61).addScaledVector(crownAxis,1.21).addScaledVector(direction,.29)
         n.y+=.32;n.normalize()
         let l=len*(lod===2?(j>1?.80:.86):lod===1?(second?.765:.842):.949)
         let width=l*R(.72,.97)
         if(shrub){l*=1.23;width*=1.21}
         let index=species+4*I(0,1)
         if(lod===2||lod===1&&(!second||random()<.62)||lod===0&&random()<.18)index=species+8
         // Keep the coarsest broadleaf photograph away from the silhouette.
         if(lod&&species===2&&shell>.65)index=second?9:11
         if(lod===1&&species===1&&second&&shell>.79)index=11
         if(lod===2&&shell>.67&&j>1&&species!==0)index=second?8:11
         if(!lod&&random()<.104){index=12+species%3;l*=.77;width=.5*l}
         let bend=V(0,-R(habit.hang-.103,habit.hang+.115)*l,0).addScaledVector(transverse,R(-.093,.093)*l)
         let ch=tone.clone().multiplyScalar(R(.88,1.13)*(j>1?.79:1))
         // Broad, overlapping leaves in a single plane read as solid lobes
         // against the sky. Open up the outside and interleave finer shoots.
         const split=sin(7.84*source.x+4.79*source.y+11.37*source.z+3.18*j)
         if(!shrub&&index<12){
           if((index===9||index===10)&&split>-.48)index=split>.44?8:11
           if(index===1||index===5){
             if(split<-.2)index=split<-.61?7:4
             else width*=.897
           }
           if(lod<2&&split>(lod?.954:.265)){
             const s=direction.x+transverse.z<0?-1:1
             const aim=direction.clone().multiplyScalar(.58).addScaledVector(transverse,.63*s)
             aim.y+=.148+.277*split;aim.normalize()
             const blade=across(aim).applyAxisAngle(aim,s*(.64+.61*split))
             const root=source.clone().addScaledVector(direction,.067*l)
             const tip=l*(.57+.16*split)
             const under=n.clone().addScaledVector(aim,.68).normalize()
             stem(leaves,split>.86?3:species===3?0:7,root,aim,blade,tip,tip*.78,
               V(0,-tip*.315,0),ch.clone().multiplyScalar(1.138),.57,under,lod?.45:.91)
             width*=.883;l*=.947
           }
         }
         stem(leaves,index,source,direction,transverse,l,width,bend,ch,.47,n,[1,.61,.23][lod],lod?1:2)
       }
     }
     lowerGrowth(wood,leaves,lod)
     return [wood.geo(),leaves.geo()]
   })
 }


