{
 sub("// Positions and heights are estimates from two oblique photographs.",read('needles45.js')+"\n// Positions and heights are estimates from two oblique photographs.")
 sub('let crown=many(green,leaf,count,lod!==2)',`let crown=many(green,leaf,count,lod!==2)
     if(i===conifer45){crown.material=spray45;crown.customDepthMaterial=shadow45}`)
 sub('for(let pit of pits24)delete pit.height24',`{
   const before45=seq
   // Paving meets the soil at a few cut kerbs rather than at a circular decal.
   for(let [x,z,w,d] of [[-139.9,16.43,2.73,2.29],[-137.81,-4.52,2.36,2.78]]){
     bed(x,z,-.043,w,d)
     const {p}=wall(x,z,-.043)
     for(let i=0;i<42;i++){
       const a=R(0,TAU),r=R(.55,1.018)
       const q=p(sin(a)*r,cos(a)*r)
       fallenLeaf(q.x,q.z,.196+.046*exp(-3.67*r))
     }
     for(let i=0;i<27;i++){
       const u=R(-.48,.48)*w,v=(i%2===0?1:-1)*(d*.5+R(.08,.14)+random()**4*.92)
       let q=p(u,v)
       fallenLeaf(q.x,q.z,.174)
     }
   }
   seq=before45
 }
 for(let pit of pits24)delete pit.height24`)
 sub('limb(wood,trunk,rad,0,lod,false,habit)\n   for(let tier=0;tier<29;tier++)',`limb(wood,trunk,rad,0,lod,false,habit)
   // Broken buttress roots turn down through the top layer of litter.
   if(lod<2)for(let i=0;i<9;i++){
    const a=i*2.399+.14*sin(i*12.7),r=.74+.23*sin(i*3.67)
    let foot=H(a,.366,.178),branch=H(a+.048,.061,r*.56)
    limb(wood,[foot,H(a,.129,.304),branch,H(a-.175,.022,.86*r),H(a-.22,-.061,r)],
     [.105,.123,.087,.038,.012],-1,lod,false,habit)
    if(lod===0)limb(wood,[branch,H(a+.352,.034,r*.77),H(a+.457,-.044,.871*r)],[.051,.028,.008],-1,lod,false,habit)
   }
   // Thin dry remnants below the lowest complete whorl.
   if(lod===0)for(let j=0;j<8;j++){
    const a=j*2.291,y=1.65+.149*j,p0=axis(y)
    limb(wood,[p0,p0.clone().add(H(a,.032,.264)),p0.clone().add(H(a,.07,.32+.12*(j%3)))],
      [.046,.033,.016],1,lod,true,habit,.245)
   }
   for(let tier=0;tier<29;tier++)`)
 sub('const y=2.93+tier*.551','const y=2.93+tier*.551+.092*sin(tier*1.121)')
 sub('span=R(.77,1.13)*(.24+2.59*(1-t)**.771)', 'span=R(.72,1.15)*(.18+3.17*(1-t)**.782)*(.96+.121*sin(tier*1.49))')
 sub('const sag=R(.16,.391)*(1-t)-.19*t,tip=R(.107,.239)','const sag=R(.18,.383)*(1-t)-.20*t,tip=R(.08,.221)')
 sub('const n=[9,5,3][lod]','const n=[12,7,4][lod]')
 sub('const u=(k+.81)/n','const u=(k+.84+.129*sin(tier*6.+k*3.+j))/n')
 sub('(.3+.39*(1-u)+.087*span)*(.54+.46*(1-t)**.41)*[1,1.19,1.52][lod]', '(.39+.414*(1-u)+.102*span)*(.46+.54*(1-t)**.41)*[1,1.18,1.51][lod]')
 sub('R(-1.28,-.31)+.76*u+.31*t','R(-1.56,-.47)+.66*u+.51*t')
 sub('color(.45*sky,.684*sky,.81*sky).multiplyScalar(R(.71,1.17))','color(.77*sky,.83*sky,.882*sky).multiplyScalar(R(.67,1.24))')
 sub('stem(fans,lod===2?8:lod?4:k%2?4:0,location,needle,H(b+PI*.5),L,L*(.61+.115*lod)', 'stem(fans,4*lod+((k+2*tier+j+side+1)%4),location,needle,H(b+PI*.5),L,L*(.71+.112*lod)')
 sub('V(0,-L*.319,0),tint,.68', 'V(0,-L*.312,0),tint,.51')
 sub('const L=(.32+.17*span)*[1,1.25,1.56][lod]','const L=(.314+.19*span)*[1,1.28,1.47][lod]')
 sub('stem(fans,lod===2?8:4,location,H(a,.4+.57*t).normalize(),H(a+PI*.5),L,L*.61,', 'stem(fans,4*lod+(k+tier+j)%4,location,H(a,.21+.79*t).normalize(),H(a+PI*.5),L,L*.75,')
 sub('color(.55,.73,.86),.59','color(.756,.896,.94),.56')
}
