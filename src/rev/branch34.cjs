{
 // Work only on the street-tree branch graph. Neither the tiny shoots on
 // the veteran trunks nor ground-cover plants need a stouter framework.
 sub('const forks=limbs.filter(b=>b.order===1&&b.pts[0].y<5.25)',`// Taper loaded limbs by the number and spread of the shoots they
   // support. A primary can carry six laterals, each with five shoots.
   // The previous multiplicative taper pinched off to 1 mm at those
   // junctions. Keep a continuous profile out to the last leaf stalk.
   function support34(pts,rs,order,lod){
     const end=pts.length-1
     const length=pts[0].distanceTo(pts[end])
     const span=clamp(length/(order===1?2.42:order===2?.93:.52),.57,1.23)
     const size=(.907+.093*span)*(lod===2?1.42:lod?1.19:1.)
     const root=size*(order===1?.032:order===2?.0214:.0142)
     const tip=size*(order===1?.022:order===2?.0158:.0097)
     return rs.map((r,j)=>max(r,root+(tip-root)*j/end))
   }
   const forks=limbs.filter(b=>b.order===1&&b.pts[0].y<5.25)`)
 sub('       if(order===-1&&lod>0||order>3-lod){',`       if(order>0&&!dead&&!shrub)rs=support34(pts,rs,order,lod)
       if(order===-1&&lod>0||order>3-lod){`)
 sub('limb(wood,[pts[0],end],[max(.89*rs[0],r),r*.64],order,lod,false,habit)',`limb(wood,[pts[0],end],[max(.89*rs[0],r),shrub?r*.64:max(rs.at(-1),r*.64)],order,lod,false,habit)`)
 // The collapsed wood takes a straight chord through a curved stem.
 // Move the first of its two leaf anchors onto the chord while retaining
 // the original sampling coordinates for species, orientation and tint.
 sub('clusters.push([pts[2],dir(pts[1],pts[5]),kind,pts[4]])','clusters.push([pts[2],dir(pts[1],pts[5]),kind,pts[4],pts[0]])')
 sub('hubs.push([pts[1],travel,kind,pts[2]])','hubs.push([pts[1],travel,kind,pts[2],pts[0]])')
 sub('for(let [base,vector,species,next] of [sprigs,hubs,clusters][lod]){',`for(let [base,vector,species,next,heel34] of [sprigs,hubs,clusters][lod]){
       const anchor34=heel34&&!shrub?heel34.clone().lerp(next,.5):base`)
 sub('const root=source.clone().addScaledVector(direction,.067*l)', 'const root=(second?next:anchor34).clone().addScaledVector(direction,.067*l)')
 sub('stem(leaves,index,source,direction,transverse,l,width,bend,ch,.47,n,','stem(leaves,index,second?next:anchor34,direction,transverse,l,width,bend,ch,.47,n,')
}
