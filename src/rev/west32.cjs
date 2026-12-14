{
 // The brick district lies ~0.4–0.6 km behind the institute. Keep the
 // existing short-range and map-edge behaviour. Modulate the quadratic
 // term by the same altitude integral used for aerosols in the first term.
 sub('air25+=tail25*tail25*(.091+.921*distant25);',
 `float mid32=smoothstep(142.,350.,range25)*(1.-smoothstep(565.,783.,range25));
   float clear32=mid32*(.956-.428*layer25);
   air25+=tail25*tail25*(.091+.921*distant25)*(1.-clear32);`)
 // Reuse the district material, sampler and spatial batches. The extra
 // four atlas rows are separate from the existing seeded 32-row run.
 sub("const district=await fetch('district.json').then(r=>r.json())",
     "const district=await fetch('district.json').then(r=>r.json())\n"+read('westPlans32.js'))
 sub('const tx=textureCanvas(1536,1536,(g,w,h)=>{\n  const rect=', 'const tx=textureCanvas(1536,1728,(g,w,h)=>{\n  const rect=')
 sub('   g.restore()\n  }\n })\n tx.anisotropy=4\n const m=standard(0xffffff,.79', '   g.restore()\n  }\n'+read('westGlass32.js')+'\n })\n tx.anisotropy=4\n const m=standard(0xffffff,.79')
 sub(' for(let {p:raw,levels,type,id} of district.blocks){',`
 // The parent polygon of Timiryazeva 97 already exists. Replace that
 // envelope with its actual parts to avoid overpainting the low wing.
 const blocks32=district.blocks.filter(b=>b.id!=485657942).concat(westPlans32)
 for(let {p:raw,levels,type,id,minimum=0,metres} of blocks32){
  const dacha32=id==242172808||id==112662753
  const step32=id==570836776||id==570836795||id==570836796||id==570836797
  const tower32=step32||dacha32||id==925598223||id==925598224||id==1076278065||id==865835417`)
 sub('const step=residential?3.09:warehouse?3.74:3.43,H=floors*step', 'const step=metres?(metres-.717)/floors:residential?3.09:warehouse?3.74:3.43,H=floors*step')
 sub('let lo=(u+.025)/32,hi=(u+across-.025)/32,A=1-(v+up-.025)/32,B=1-(v+.025)/32',`
    // Rows 32–35 form four independent eight-column runs of glazing.
    const t32=tex<8?u:(tex-8)*8+floor(u*(9-across)/(33-across)),r32=tex<8?v:v-4*(tex-8)
    let lo=(t32+.025)/32,hi=(t32+across-.025)/32,A=1-(r32+up-.025)/36,B=1-(r32+.025)/36`)
 sub('   const plain=len<2.4||residential&&len<14.51&&rnd()<.51',read('westWall32.js')+'\n   const plain=len<2.4||residential&&len<14.51&&rnd()<.51')
}
