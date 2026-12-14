 // Pruned elm, spreading compound-leaf ash, columnar poplar, broadleaf volunteer and clipped shrubs.
 const varieties=[
   [663,1,.94,2.88,.192,.98],[1355,0,1.11,2.42,.216,.93],
   [683,2,.65,2.56,.176,1],[498,3,.93,2.13,.153,.96],
   [1162,1,1.06,3.56,.229,.87],[7568,0,.87,3.21,.171,1],
   [2662,3,1.28,.39,.125,.99,true]
 ]
 // Species-level differences in growth direction, upper crown width, twig
 // angle, bark hue, and the longitudinal scale of the bark furrows.
 const habits=[
   {phase:.17,bark:color(1.04,1,.92),grain:.655,lift:.061,spread:.98,hang:.21,twist:.108},
   {phase:.69,bark:color(.99,1.04,.97),grain:.578,lift:-.023,spread:1.05,hang:.28,twist:.092},
   {phase:.47,bark:color(1.18,1.23,1.21),grain:.476,lift:.375,spread:.98,hang:.169,twist:.071},
   {phase:.83,bark:color(1.21,1.19,1.16),grain:.746,lift:.047,spread:1.045,hang:.256,twist:.141},
   {phase:.38,bark:color(.95,.97,.96),grain:.539,lift:.176,spread:1.028,hang:.178,twist:.155},
   {phase:.26,bark:color(1.05,1.096,1.071),grain:.707,lift:-.069,spread:1.04,hang:.291,twist:.143},
   {phase:.56,bark:color(.99,1.04,1.02),grain:.687,lift:.18,spread:1.08,hang:.22,twist:.115}
 ]
 const species=varieties.map((a,i)=>treeForm(habits[i],...a))
 seq=36013
 const soil=standard(0xffffff,.91,0,{map:tex.earth_diff,normalMap:tex.earth_nor,normalScale:new T.Vector2(.72,.72),vertexColors:true})
 const soilGeo=new Shape(),groundCells=new Map(),lawn=new Shape()
 const cellAt=v=>{
   let key=floor(v.x/32)*100+floor(v.z/32)
   if(!groundCells.has(key))groundCells.set(key,new Shape())
   return groundCells.get(key)
 }
 const rimColors=[0x827f75,0x89867e,0x898783,0x8e897e,0x777470]
 function bed(x,z,a,width,depth,turf=false){
   let nx=Math.ceil(width/.23),nz=Math.ceil(depth/.23),dx=width/nx,dz=depth/nz
   let {p,b}=wall(x,z,a),start=soilGeo.k.length
   for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
     let u=i*dx-width/2,v=j*dz-depth/2
     let rootfall=turf?0:exp(-3.67*hypot(u,v))
     let border=min(i,nx-i,j,nz-j),gain=R(.78,.99)*(border?.95:.56)*(1-.87*rootfall)
     let pt=p(u,v,.186+R(-.005,.006)+.049*rootfall)
     let k=soilGeo.k.length
     soilGeo.pt(pt,V(0,1,0),color(gain,gain,gain),u/1.28,v/1.28)
     if(j&&i)soilGeo.quad(k-nx-2,k-1,k,k-nx-1)
   }
   for(let sign of [-1,1]){
     let n=Math.ceil(width/1.09),m=Math.ceil(depth/1.09)
     for(let j=0;j<n;j++)b(-width*.5+(j+.5)*width/n,.187+R(-.003,.003),sign*depth*.5,width/n-.009,.108,.077,rimColors[I(0,4)],mat,1)
     for(let j=0;j<m;j++)b(sign*width*.5,.185+R(-.003,.003),-depth*.5+(j+.5)*depth/m,.074,.104,depth/m-.008,rimColors[I(0,4)],mat,1)
   }
   const zGrass=turf?.202:.193
   if(turf){
     let g=new Shape(),tu=Math.ceil(width/.26),tv=Math.ceil(depth/.26)
     for(let i=0;i<=tu;i++)for(let j=0;j<=tv;j++){
       let u=(i/tu-.5)*(width-.064),v=(j/tv-.5)*(depth-.064),pt=p(u,v,zGrass+R(-.003,.004))
       let k=g.k.length,c=R(.67,1.02)*(.91+.09*sin(u*2.71+sin(v*2.41))+.13*cos(4.41*v+.62*u))
       const edgeFade=clamp(min(i,j,tu-i,tv-j)/2,0,1)
       const dye=c*(.864+.136*edgeFade)
       g.pt(pt,V(0,1,0),color(.667*dye,(.92+.094*edgeFade)*dye,.54*dye),pt.x*.71,-pt.z*.71)
       if(i&&j)g.quad(k-tv-2,k-tv-1,k,k-1)
     }
     let o=mesh(g.geo(),turfMaterial,0,0,0,grounds,false)
   }
   // Spatially clustered tufts leave worn patches and bare ground against curbs.
   for(let j=0;j<width*depth*(turf?27:14);j++){
     let u=R(-.5,.5)*(width-.16),v=R(-.5,.5)*(depth-.16)
     let h=turf?R(.062,.133):R(.073,.189)
     let root=p(u,v,zGrass-.008)
     if(!turf&&hypot(u,v)<.33)continue
     let cluster=sin(u*5.3+v*1.3)*sin(v*4.72)+.38*sin(u*8.76)
     if(cluster<-.62)continue
     stalks.push({root,h:h*(.86+.38*cluster),a:R(0,TAU),s:R(.74,1.24)})
   }
   for(let j=0;j<width*depth*(turf?.82:1.86);j++){
     let u=R(-.5,.5)*(width-.24),v=R(-.5,.5)*(depth-.18)
     if(!turf&&hypot(u,v)<.39)continue
     let pt=p(u,v,zGrass-.004),k=random()<.57?16:17
     for(let i=0;i<(k===16?4:7);i++){
       let a=R(0,TAU),len=k===16?R(.053,.117):R(.082,.19),rise=R(.34,1.23),ch=R(.68,1.13)
       stem(cellAt(pt),k,pt,H(a,rise).normalize(),H(a+PI/2),len,len*(k===16?.61:.27),V(0,-len*R(.14,.33),0),color(ch,ch,.85*ch),.44,H(a+PI,1).normalize(),.29,2)
     }
   }
 }
 const turfMaterial=standard(0xffffff,.953,0,{map:tex.grass_diff,vertexColors:true,normalMap:tex.grass_nor,normalScale:new T.Vector2(.64,.64)})
 turfMaterial.onBeforeCompile=s=>{
   s.uniforms.turfVariation={value:noise}
   s.fragmentShader='uniform sampler2D turfVariation;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
     vec2 plotUV=vMapUv;
     vec3 broadTint=texture2D(turfVariation,plotUV*.27).rgb;
     vec3 clover=texture2D(map,mat2(.72,-.69,.69,.72)*plotUV*2.28).rgb;
     float thin=smoothstep(.497,.665,broadTint.b);
     diffuseColor.rgb*=mix(vec3(.89,1.04,.91),vec3(1.32,1.025,.83),thin)*(.716+1.62*clover)*(.795+.41*broadTint.g);
   `)
 }
 const stalks=[]
 // Tuft prototype. Each blade has a separate dark sheath, a tapered midrib and a bended tip.
 for(let j=0;j<19;j++){
   let a=R(0,TAU),r=R(.01,.716),l=R(.61,1.18)*(1-r*.303),thick=R(.021,.048)
   let v=H(a,-.042,r),right=H(a+PI*.5),n=H(a,R(.62,1.16)).normalize(),hue=R(.77,1.125)
   let tint=random()<.12?color(.285,.214,.073):color(.16,.249,.066)
   let base=lawn.k.length
   for(let step=0;step<3;step++){
     let t=step*.5,pos=v.clone().add(H(a,l*t-.21*t*t,r*.89*t*t))
     for(let s of [-1,1])lawn.pt(pos.clone().addScaledVector(right,s*(thick*(1-t*.94))),n,tint.clone().multiplyScalar((.3+t*.92)*hue),0,t,t*.63)
   }
   lawn.quad(base,base+1,base+3,base+2);lawn.quad(base+2,base+3,base+5,base+4)
 }
 const lawnMat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
 lawnMat.onBeforeCompile=s=>{
   breeze(s)
   s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
     normal=normalize(vNormal+mat3(viewMatrix)*vec3(0.,.39,0.));`)
 }
 function place(x,z,h,family,pit=true,rot=0,check=true){
   let shrub=family===6
   if(!walks.some(p=>inside(x,z,p)))return
   if(check){
     let rr=shrub?.57:1.12
     if(trees.some(t=>hypot(t.x-x,t.z-z)<(shrub?.72:3.84)))return
     for(let [a,b,u,v,w,d] of solids)if(abs((x-a)*u+(z-b)*v)<w+rr&&abs((z-b)*u-(x-a)*v)<d+rr)return
     for(let j=0;j<8;j++){
       let a=j*PI/4
       if(data.buildings.some(b=>inside(x+cos(a)*rr*1.8,z+sin(a)*rr*1.8,b.p)))return
     }
   }
   let s=h/10
   let tree={x,z,h,family,age:R(.6,1),lod:-1}
   let sx=s*R(.87,1.12),sz=s*R(.81,1.13)
   tree.matrix=new T.Matrix4().makeRotationY(R(0,TAU)).scale(V(sx,s,sz)).setPosition(x,pit?.18:.203,z)
   tree.color=color(R(.81,1.18),R(.79,1.01),R(.78,1.1))
   tree.sphere=new T.Sphere(V(x,h*.54,z),h*.77)
   trees.push(tree)
   if(!shrub&&abs(x)<205&&abs(z)<205){
     let radius=varieties[family][4]*s*1.15
     solids.push([x,z,1,0,radius,radius])
     if(pit)bed(x,z,rot,max(1.66,s*1.46),max(1.66,s*1.46))
   }
 }
 // Lawn at Krasny 157 and 157/1, cleared corner by the station, retained street planting at the book.
 const swA=-atan2(26,58)
 for(let [u,v] of [[-56.1,72.14],[-41.6,78.64],[-27.1,85.14]])bed(u,v,swA,14.05,3.28,true)
 place(-35.8,81.24,9.65,0,false,swA,false)
 place(-50.8,74.43,8.45,5,false,swA,false)
 place(-58.56,71.28,5.94,3,false,swA,false)
 // Sparse square frontage. Most of the denser tree cover sits back inside the residential blocks.
 for(let [x,z,h,f,a] of [
  [30,-86,7.5,1,-.41],[54.8,-77.4,7.1,3,-.41],[72,-84,9.1,5,.58],[81,-92,10.82,2,.58],
  [-94,-25,11.84,0,1.55],[-94.1,4.6,9.8,1,1.55],[-92,22,6.7,3,1.55],[-112.5,-63,8.4,4,-.32],
  [39.8,113.4,9.41,2,-1.41],[37.7,105.2,7.36,0,-1.41],[-52,-160,13,4,1.71],
  [41.45,126.87,6.14,3,-1.41],[-103.4,-69,9.47,2,-.32],[-112,29.75,8.17,0,1.2]
 ])place(x,z,h,f,true,a)
 // Riparian and courtyard trees behind the street walls and along the five approaches.
 for(let [A,B,group] of [
   [[3.2,146],[35,330],0],[[46.1,148],[74,324],0],[[-48,-150],[-78,-350],0],[[2,-172],[-24,-345],0],
   [[-126,62],[-310,187],0],[[157,-79],[324,-199],0],[[104,-96],[291,-220],0],[[-179,-73],[-327,-119],0],
   [[-106,-97],[-202,-139],1],[[136,7],[162,-33],1],[[116,101],[156,80],1],[[-42,142],[-103,158],1],
   [[-144,22],[-238,42],1],[[-113,-131],[-89,-97],1],[[176,49],[183,-43],1],
   [[-103,208],[-212,264],1],[[-184,-29],[-282,16],1],[[-200,-180],[-265,-97],1],
   [[62,170],[124,153],1],[[78,-181],[18,-222],1],[[179,-126],[281,-187],1]
 ]){
   let {p,len,a}=edge(A,B)
   for(let d=R(0,3);d<len;d+=group?R(4.3,8.1):R(7.6,15)){
     let off=group?R(-6,6):R(-.8,.8),pt=p(d,off)
     place(pt.x,pt.z,R(7.7,16.1),I(0,5),!group,a)
   }
 }
 // Uneven groups of cotoneaster-like shrubs in small lawns, kept off the main pedestrian paths.
 for(let [x,z,rotation,w] of [[-46.65,76.49,swA,5.2],[-54.1,73.1,swA,3.7],[-29.5,84.07,swA,5.4]]){
   let {p}=wall(x,z,rotation)
   for(let i=-w/2;i<w/2;i+=R(.68,.94)){
     let pt=p(i,R(-.92,-.59))
     place(pt.x,pt.z,R(.49,.91),6,false,rotation,true)
   }
 }
 // Courtyard between 186 and 186/1. Planting respects the gap leading back to the shops.
 for(let [x,z,h,s,a] of [
  [85.2,89.54,10.8,5,.61],[99,78.42,9.26,3,.63],[114.5,74.44,8.78,0,.62],
  [108.6,87.7,7.51,2,.61],[83.8,106,14.31,1,.5],[84.97,114.7,11.3,4,.41],
  [124.4,115,12.16,5,.61],[135.3,102.5,8.96,4,.61],[139.5,79.1,13.05,3,.76],
  [-116.55,-95.44,10.42,1,-.33],[-106.34,-108.11,12.66,3,-.33],[-92.73,-111,9.9,2,-.33],
  [-3.4,130,10.1,3,1.73],[3.19,161.33,11.89,1,1.73],[51.18,154.32,9.31,0,1.73],
  [-42.83,-164.62,13.51,2,1.73],[-3.19,-180.47,11.87,5,1.73]
 ])place(x,z,h,s,true,a)
 // On the avenue the low shrubs occur in drifts rather than as a continuous hedge.
 const hedgeOffsets=[]
 for(let [A,B,offset] of [
   [[4.81,167.2],[13,217],4.16],[[46,157],[56.1,220],-5.62],
   [[-55,-175],[-64,-231],-4.15],[[0,-174],[-10,-232],4.37],
   [[-121,53],[-219,118],7.85],[[165,-85],[229,-127],7.54],
   [[91,100],[112,83],-.41],[[124,98],[143,86],3.31]
 ]){
   let {p,len,a}=edge(A,B)
   for(let d=R(0,4);d<len;d+=R(14,22)){
     let base=p(d,offset),w=R(5.1,7.31)
     let clear=true
     for(let side of [-1,0,1])for(let sign of [-1,1]){
       let q=p(d+side*w*.5,offset+sign)
       if(!walks.some(poly=>inside(q.x,q.z,poly))||data.buildings.some(b=>inside(q.x,q.z,b.p))||trees.some(t=>hypot(t.x-q.x,t.z-q.z)<2.3))clear=false
     }
     if(!clear)continue
     // The southwest stair occupies metres 77.13–79.75 of this frontage.
     // Centre the bed under the adjoining windows, keeping clear of the
     // parking polygon. Grow the same shrubs before moving their transforms
     // so position-dependent rejection cannot change the next yard's seed.
     const besideStair=A[0]===-121&&d+w*.5>76.58&&d-w*.5<80.3
     // Use the nearer window bay so even at minimum spacing (14 m) a
     // relocated bed cannot reach its neighbour (maximum length 7.31 m).
     const centre=besideStair?p(d<78.45?71.9:85,7.64):base,first=trees.length
     bed(centre.x,centre.z,a,w,1.45,true)
     for(let t=-w*.5+.45;t<w*.5;t+=R(.95,1.23)){
       let pos=p(d+t,offset+R(-.24,.24));place(pos.x,pos.z,R(.89,1.56),6,false,a)
     }
     if(besideStair)hedgeOffsets.push([first,trees.length,centre.sub(base)])
   }
 }
 for(let [first,end,delta] of hedgeOffsets)for(let k=first;k<end;k++){
   const t=trees[k]
   t.x+=delta.x;t.z+=delta.z
   t.matrix.setPosition(t.x,t.matrix.elements[13],t.z)
   t.sphere.center.add(delta)
 }
 // Contact falloff at trunk bases and beneath low bushes. Its extent follows the root flare.
 {
   // Older avenue inventory at Krasny 188, OSM 9785350460–63. Only the
   // northern pair is shown standing. The exact June removals are unknown.
   const saved=seq,heading=atan2(-26.5,2.3)
   seq=978535
   place(90.7,-26.2,11.42,1,true,heading)
   place(91.2,-19.9,10.31,5,true,heading)
   const wood=new Shape(),sprays=cellAt(V(91,0,-17))
   // Compact pits in the paving. An old root plate and a low saw cut keep
   // sightlines across the third position clear towards the shelter.
   const x=91.1,z=-13.1
   bed(x,z,heading,1.43,1.43)
   const ring=[0,.21,.42,.48,.62,.71,.85,.91,.98,1],sides=32
   const centre=V(x+.027,.328,z-.018)
   for(let level=0;level<3;level++)for(let i=0;i<=sides;i++){
     const a=i*TAU/sides,d=1+.072*sin(5*a)+.044*cos(9*a)+.093*sin(3*a)
     const r=[.364,.273,.247][level]*d
     const pt=centre.clone().add(H(a,[-.168,-.063,.015*sin(a)][level],r)),k=wood.k.length
     const light=[.37,.73,.94][level]*(1+.114*cos(9*a))
     wood.pt(pt,H(a,.26).normalize(),color(light,light,light),i/sides,.08*level)
     if(level&&i)wood.quad(k-sides-2,k-sides-1,k,k-1)
   }
   let last=2*(sides+1)
   for(let j=ring.length-1;j>=0;j--){
     const f=ring[j],base=wood.k.length
     for(let i=0;i<=sides;i++){
       const a=i*TAU/sides
       const pt=V().fromArray(wood.p,3*(2*(sides+1)+i)).lerp(centre,1-f)
       const g=(j===9?.68:j===8?1.48:[1.8,2.32,2.56,1.98,2.34,2.51,2.13,2.8][j])*(i===14||i===30?.75:1)
       wood.pt(pt,V(-.06,1,0).normalize(),color(g*1.34,g,g*.74),.463+f*.046*cos(a),.712+f*.046*sin(a))
       if(j<9&&i)wood.quad(last+i-1,last+i,base+i,base+i-1)
     }
     last=base
   }
   // New growth breaks through the bark in one narrow strip, as on the
   // photographed avenue trees. No low limbs extend into the walking route.
   const mother=trees.find(t=>t.x===90.7&&t.z===-26.2)
   if(mother)for(let i=0;i<20;i++){
     const a=i<7?R(1.36,2.56):R(2.56,4.63),y=i<7?R(.94,2.24):R(.81,2.63)
     const spine=habits[mother.family].spine,k=spine.findIndex(v=>v.y>=y)
     const root=spine[k-1].clone().lerp(spine[k],(y-spine[k-1].y)/(spine[k].y-spine[k-1].y)).applyMatrix4(mother.matrix)
     const knee=root.clone().add(H(a,.29,R(.32,.50)))
     const tip=knee.clone().add(H(a+.38,R(.38,.81),R(.05,.25)))
     limb(wood,[root,knee,tip],[.019,.011,.003],2,0,false,habits[1])
     for(let j=0;j<9;j++){
       const b=a+R(-1.32,1.32),l=R(.23,.46),q=knee.clone().lerp(tip,j/8)
       stem(sprays,I(1,2)+4*I(0,1),q,H(b,R(-.23,1.6)).normalize(),H(b+PI/2),l,l*.79,
          V(0,-l*.199,0),color(1.08,1.08,.84),.67,H(b,.6).normalize(),.52,2)
     }
   }
   // These pieces share one static mesh and do not use the instanced wind shader.
   const shell=bark.clone()
   shell.onBeforeCompile=()=>{}
   mesh(wood.geo(),shell,0,0,0,grounds,true)

   // Small lawn in front of the restaurant below the institute. A rounded
   // pale kerb follows the ends, exposing worn strips along the stone.
   const {p,len}=edge([-111.4,24],[-112,14]),g=new Shape()
   const half=1.50,corner=.84,nu=48,nv=16
   const border=(u,v)=>corner-hypot(max(0,abs(u-len*.5)-len*.5+corner),max(0,abs(v-half)-half+corner))
   const outline=[]
   for(let j=0;j<4;j++){
     const cx=j===0||j===3?len-corner:corner,cz=j<2?2*half-corner:corner
     for(let k=0;k<=5;k++){
       let a=(j+k/5)*PI/2
       outline.push(p(cx+corner*cos(a),cz+corner*sin(a)))
     }
   }
   for(let j=0;j<outline.length;j++){
     const m=outline[j],n=outline[(j+1)%outline.length]
     const {b,len:d}=edge([m.x,m.z],[n.x,n.z]),count=Math.ceil(d/1.08)
     for(let k=0;k<count;k++){
       let u=(k+.5)*d/count,y=.226+R(-.003,.002),w=d/count-(d<.4?.001:.008)
       b(u,y,0,w,.158,.133,0xd8d4ca,typeof gardenKerb==='undefined'?mat:gardenKerb,1)
       b(u,y+.076,0,w-.007,.013,.12,0xe4e0d6,mat,1)
     }
   }
   for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){
     const u=.034+(len-.068)*i/nu,t=abs(u-len*.5)-len*.5+corner
     const reach=half-corner+sqrt(max(0,(corner-.034)**2-max(0,t)**2))
     const v=half+reach*(2*j/nv-1),margin=border(u,v)
     const profile=clamp((margin+R(-.077,.055))/.29,0,1)
     const pt=p(u,v,.278+profile*.021+R(-.006,.004)),index=g.k.length
     const gain=R(.78,1.01)*(.92+.089*cos(4.71*u+.33*v))
     g.pt(pt,V(0,1,0),color(gain*(1.39-.62*profile),gain*(.83+.17*profile),gain*.61),pt.x*.71,-pt.z*.71)
     if(i&&j)g.quad(index-nv-2,index-nv-1,index,index-1)
   }
   mesh(g.geo(),turfMaterial,0,0,0,grounds,false)
   for(let j=0;j<675;j++){
     const u=R(0,len),v=R(0,half*2),d=border(u,v)
     if(d<R(.093,.284))continue
     const height=R(.052,.102)*(.86+.13*sin(4.7*u)*cos(5.73*v))
     stalks.push({root:p(u,v,.279),h:height,a:R(0,TAU),s:R(.74,1.09)})
   }
   seq=saved
 }
 let shade=textureCanvas(128,128,(ctx)=>{
   let gr=ctx.createRadialGradient(64,64,3,64,64,63)
   gr.addColorStop(0,'rgba(16,12,6,.83)');gr.addColorStop(.27,'rgba(16,13,7,.48)');gr.addColorStop(.58,'rgba(26,21,15,.17)');gr.addColorStop(1,'rgba(16,10,8,0)')
   ctx.fillStyle=gr;ctx.fillRect(0,0,128,128)
 })
 let contactMat=flat(0xffffff,{map:shade,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1})
 const horizontal=new T.Quaternion().setFromEuler(new T.Euler(-PI/2,0,0))
 for(let t of trees){
   let r=t.family===6?t.h*1.65:clamp(.25*t.h,1.53,3.43)
   let y=t.matrix.elements[13]>.2?.209:.203
   instance(pl,contactMat,t.x,y,t.z,r,r*.93,1,0xffffff,horizontal,1)
   if(t.family===6||t.matrix.elements[13]<.2)continue
   // Disturb the lawn at the trunk base without making a circular decal.
   // The irregular outer edge dips below grade and exposes grass between roots.
   const radius=clamp(.064*t.h,.28,.641),n=28,phase=t.x*.37+t.z*.84
   for(let k=0;k<4;k++){
     const f=[.16,.55,.86,1.12][k]
     for(let j=0;j<=n;j++){
       let a=j*TAU/n
       let ridge=sin(5*a+phase)*.53+cos(9*a-phase)*.31+sin(12*a+phase)*.16
       let d=radius*f*(.92+.14*ridge+.072*sin(a*3-.45*phase))
       let u=d*sin(a),v=d*cos(a),h=[.079,.055,.018,-.023][k]+.018*ridge
       let shade=(.58+k*.157)*(1+.092*ridge)
       let index=soilGeo.k.length
       soilGeo.pt(V(t.x+u,.202+h,t.z+v),V(u*.45,1,v*.45).normalize(),
         color(shade,shade,shade),t.x+u*.8,t.z-v*.8)
       if(k&&j)soilGeo.quad(index-n-2,index-1,index,index-n-1)
     }
   }
 }
 // Fallen foliage occurs in eddies along curbs and around existing planting, with slight curl.
 function fallenLeaf(x,z,y){
   let slot=random()<.63?18:19,a=R(0,TAU),l=R(.065,.168),shade=R(.39,.93)
   let tone=slot===19?color(1.08,.68,.36):color(.99,.84,.69)
   let s=R(.002,.008)
   stem(cellAt(V(x,y,z)),slot,V(x,y+.002,z),H(a),H(a+PI/2),l,l*(slot===18?.52:.96),V(0,s,0),
      tone.multiplyScalar(shade),.76,V(0,1,0),0,3)
 }
 for(let t of trees){
   if(t.family===6||abs(t.x)>205||abs(t.z)>205)continue
   for(let i=0;i<34;i++){
     let r=.37+6.67*random()**2,a=R(0,TAU),x=t.x+sin(a)*r,z=t.z+cos(a)*r
     let y=walks.some(P=>inside(x,z,P))?.173:.004
     if(r<.87)y=.204
     fallenLeaf(x,z,y)
   }
 }
 for(let [A,B] of [[[36,86.75],[60,66.55]],[[-68,61],[-10,87]],[[-83,-44],[-44,-77]],[[84,35],[83,-25]],[[9,-92],[66,-65]]]){
   let {p,len}=edge(A,B)
   for(let i=0;i<8;i++){
     let at=R(0,len)
     for(let j=0;j<I(4,14);j++){
       let pt=p(at+R(-2,2),R(-1,1)*random()**2*1.84)
       fallenLeaf(pt.x,pt.z,walks.some(P=>inside(pt.x,pt.z,P))?.172:.004)
     }
   }
 }
 mesh(soilGeo.geo(),soil,0,0,0,grounds,false)

