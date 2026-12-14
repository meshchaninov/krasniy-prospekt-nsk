{
 swap('     // Weathered heartwood and a thin ring of healed callus on a pruning cut.','   }else if(dead||order<=0)',read('knob24.js'))
 sub('grainShift-=.066*dx*weight','grainShift-=.021*dx*weight')
 sub('const sides=order===0?[34,13,8][lod]:(order===1?[10,5,4][lod]', 'const sides=order===0?[34,13,8][lod]:(order===1?[dead&&rad.at(-1)>.018?18:10,5,4][lod]')
 sub('     const cut=(pts,rs,level,dead=false,join=0)=>limbs.push({pts,rs,level,dead,join})',`     const cut=(pts,rs,level,dead=false,join=0)=>{
       if(level===1&&dead){
         const d=dir(pts[0],pts[2]),r=rs[0],span=pts[0].distanceTo(pts[2])
         const g=clamp(join/(max(.63,hypot(d.x,d.z))*span),.43,.876)
         const axis=pts[0],target=pts[2],radius=rs[2]
         pts=[axis,...[g-.16,g-.031,g+.041,g+.081].map(t=>axis.clone().lerp(target,t)),target]
         rs=[r,r*.97,r*.832,r*.716,r*.592,radius]
       }
       limbs.push({pts,rs,level,dead,join})
     }`)
}
