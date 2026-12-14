 // Draw the contacts as continuous swept conductors. Keep the centre
 // of each real span in world coordinates. Filter across its projected
 // diameter rather than rasterising a very narrow polygonal cylinder.
 const xyz=[],nrm=[],rgb=[],ix=[],wireAxis27=[],wireSide27=[]
 function strand(points,r,col){
   const tint=C(col)
   for(let j=0;j<points.length;j++){
     const a=points[j],d=points[min(points.length-1,j+1)].clone().sub(points[max(0,j-1)]).normalize()
     let i=xyz.length/3
     for(const side of [-1,1]){
       xyz.push(a.x,a.y,a.z);rgb.push(tint.r,tint.g,tint.b)
       nrm.push(0,-1,0);wireAxis27.push(d.x,d.y,d.z)
       wireSide27.push(r*side)
     }
     if(j)ix.push(i-2,i-1,i+1,i+1,i,i-2)
   }
 }

