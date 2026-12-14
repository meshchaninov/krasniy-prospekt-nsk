{
 // Only the rendered east sidewalk is pierced. Keep the walk polygon, kerbs,
 // level queries and the collision footprints untouched.
 sub("for(let P of walks){\n const pathSeed=seed\n poly(P,.17,tile,grounds)",`const pits24=[[90.7,-26.2],[91.2,-19.9]].map(([x,z])=>{
 const step=1.83/6,lo=v=>floor((v-.965)/step),hi=v=>Math.ceil((v+.965)/step)
 const l=lo(x),r=hi(x),t=lo(z),b=hi(z)
 return {x,z,step,l,r,t,b,edges:[[l,t],[l,b],[r,b],[r,t]].map(([i,j])=>new T.Vector2(i*step,-j*step))}
})
let walk24
for(let P of walks){
 const pathSeed=seed
 if(P!==walks[2])poly(P,.17,tile,grounds)
 else{
  const shape=new T.Shape(P.map(([x,z])=>new T.Vector2(x,-z)))
  for(const pit of pits24)shape.holes.push(new T.Path(pit.edges))
  walk24=new T.ShapeGeometry(shape)
  walk24.rotateX(-PI/2)
  mesh(walk24,tile,0,.17,0,grounds,false)
 }`)
 // Keep the original random draws in bed() including those in the rim and
 // ground-cover loops. Retire their outputs only for the two open root plates.
 sub(" function bed(x,z,a,width,depth,turf=false,strip=-1){",` const open24=(x,z)=>x===90.7&&z===-26.2||x===91.2&&z===-19.9
 function bed(x,z,a,width,depth,turf=false,strip=-1){
   const detached24=open24(x,z)?new Shape():null`)
 sub("   let {p,b}=wall(x,z,a),start=soilGeo.k.length","   let {p,b}=wall(x,z,a),start=soilGeo.k.length\n   if(detached24)b=()=>{}")
 sub("     soilGeo.pt(pt,V(0,1,0),color(gain,gain,gain),u/1.28,v/1.28)", "     if(!detached24)soilGeo.pt(pt,V(0,1,0),color(gain,gain,gain),u/1.28,v/1.28)")
 sub("     if(j&&i)soilGeo.quad(k-nx-2,k-1,k,k-nx-1)","     if(j&&i&&!detached24)soilGeo.quad(k-nx-2,k-1,k,k-nx-1)")
 const tuft24="     stalks.push({root,h:h*(.86+.38*cluster),a:R(0,TAU),s:R(.74,1.24)})"
 sub(tuft24,tuft24+"\n     if(detached24)stalks.pop()")
 sub("       stem(cellAt(pt),k,pt,H(a,rise).normalize()", "       stem(detached24||cellAt(pt),k,pt,H(a,rise).normalize()")
 sub("   function sprout(q,h,grass,along,shadow=true){","   let detached24=false\n   function sprout(q,h,grass,along,shadow=true){")
 const tint24="        tint:color(tone*(.83+.43*dry),tone*(1.04-.19*dry),tone*.82)})"
 sub(tint24,tint24+"\n     if(detached24)cells.get(key).list.pop()")
 const beds24="   for(let [x,z,a,w,d,turf] of beds13){"
 sub(beds24+"\n     const {p}=wall(x,z,a)",beds24+"\n     detached24=open24(x,z)\n     const {p}=wall(x,z,a)")
 sub("   // Tree root plates which break directly through the paving", "   detached24=false\n   // Tree root plates which break directly through the paving")
 sub(beds24+"\n     if(turf||draw()<.37)",beds24+"\n     detached24=open24(x,z)\n     if(turf||draw()<.37)")
 sub("   seed=saved\n   seams13.length=", "   detached24=false\n   seed=saved\n   seams13.length=")
 const root24=" // Contact falloff at trunk bases and beneath low bushes. Its extent follows the root flare."
 sub(root24,read("roots24.js")+"\n"+root24)
 sub("     tree.family=family\n     tree.matrix.identity().setPosition(tree.x,.18,tree.z)", "     tree.family=family\n     rootPlate24(n,limbs)\n     tree.matrix.identity().setPosition(tree.x,.18,tree.z)")
 sub("    veteran12(trees.find(t=>t.x===91.2&&t.z===-19.9),1)","    veteran12(trees.find(t=>t.x===91.2&&t.z===-19.9),1)\n    joinWalk24()")
 // Leave the ambient shadow above even the highest lifted edge. At grade
 // its plane intersects the tilted faces, slicing tiles into white wedges.
 const apron24=" float sill11=smoothstep(.604,.958,deposit.b);"
 sub(apron24,` if(abs(st.x-90.95)<1.58 && abs(st.y+23.05)<4.51){
   bool north24=st.y< -23.05;
   vec2 from24=st-(north24?vec2(90.7,-26.2):vec2(91.2,-19.9));
   float g24=length(from24)-(north24?.782:.713);
   float soil24=1.-smoothstep(-.069,.368,g24+.37*(flakeNoise-.49)+.28*(grainMap.b-.49));
   float dust24=soil24*(.47+.41*streak+.29*joint+.254*(.55-grainMap.g));
   float scatter24=clamp((1.+2.49*joint)*dust24,0.,1.);
   vec3 silt24=(vec3(.042,.027,.014)+granules*.347)*(.61+.521*flakeNoise);
   diffuseColor.rgb=mix(diffuseColor.rgb,silt24,scatter24*.791);
   diffuseColor.rgb*=1.-.17*soil24;
   roughSample=mix(roughSample,.91,soil24);
   basin-=.092*soil24;
 }
`+apron24)
 sub(" function fallenLeaf(x,z,y){", " function fallenLeaf(x,z,y){\n   if(x>89.61&&x<92.51&&z> -27.51&&z< -18.82)for(let pit of pits24)if(pit.height24)y=pit.height24(x,z,y)")
 sub(" mesh(soilGeo.geo(),soil,0,0,0,grounds,false)"," for(let pit of pits24)delete pit.height24\n mesh(soilGeo.geo(),soil,0,0,0,grounds,false)")
}
