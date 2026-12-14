// Broadleaf shoots around earlier pruning scars. Individual blades use a
// single leaflet in the existing scan. Its midrib runs from atlas pixel
// (110,201) back to (29,193) in slot 14. Keep the leaves and their stems
// together in the same swaying frame as the crown and depth draws.
function shoot24(wood,green,base,end,hue){
 const tangent=dir(base,end),side=across(tangent),len=end.distanceTo(base)
 const arc=side.clone().multiplyScalar(.097*len*sin(end.y*22+end.x))
 const mid=base.clone().lerp(end,.5).add(arc)
 const fit=(t)=>t<.5?base.clone().lerp(mid,t*2):mid.clone().lerp(end,t*2-1)
 const inc=.7+R(0,2.2),count=clamp(Math.ceil(len*12.4),5,10)
 limb(wood,[base,mid,end],[.0036,.0023,.0009],3,0,false,age)
 for(let j=0;j<count;j++){
   const y=(j+.94)/count
   const root=fit(y)
   const right=side.clone().applyAxisAngle(tangent,inc+j*2.405+R(-.32,.32))
   let axis=right.clone().addScaledVector(tangent,.29+.85*y)
   axis.y+=R(-.26,.42);axis.normalize()
   const lateral=across(axis).applyAxisAngle(axis,R(-.64,.64))
   const face=V().crossVectors(lateral,axis).normalize()
   if(face.y<0)face.negate()
   let L=R(.071,.119)*(1.-.33*y*y),W=L*R(.263,.384)
   const lean=R(-.39,.33),droop=R(.152,.683)
   const c=hue.clone().multiplyScalar(R(.66,1.18)*(.76+.77*y))
   // A narrow petiole, asymmetric serration, gently folded blade and
   // compound curvature at the tip. The attachment carries zero flutter.
   let salt=R(-1,1)
   for(let j=0;j<6;j++){
    let t=[0,.142,.326,.54,.763,1][j],b=[.021,.077,.862,1,.649,.014][j]
    let v=V().copy(root).addScaledVector(axis,t*L).addScaledVector(lateral,lean*W*t*t)
    v.y+=L*(.173*sin(t*PI)-droop*t*t)
    for(let s=-1;s<=1;s++){
     let w=b*s*W*(1+s*salt*.158)
     let q=v.clone().addScaledVector(lateral,w)
     q.addScaledVector(face,abs(w)*(-.263+.227*s*t+salt*.172))
     let normal=face.clone().addScaledVector(lateral,s*b*.383+t*.149)
     normal.addScaledVector(axis,t*droop*1.54-.34).normalize()
     const gain=(s===0?1.22:.954)*(j<2?.412:.76+.28*t)*(1.+.093*s*salt)
     const color24=c.clone().multiplyScalar(gain)
     const u=110.-80.*t-2.6*b*s
     const h=201.-7.35*t+24.*b*s
     const k=green.k.length
     green.pt(q,normal,color24,(512.+u)/2048.,(512.-h)/2048.,t*t*.251)
     if(j&&s>-1)green.quad(k-4,k-3,k,k-1)
    }
   }
 }
}
function spray24(barkMesh,leaves,lod){
 const seed24=seq
 for(let i=0;i<suckers.length;i++){
    let {knee,end,a}=suckers[i]
    seq=47567+i*3137
    const branches=n?4:5
    for(let j=0;j<branches;j++){
      let tilt=(j%2?1:-1)*R(.47,1.39)
      let angle=a+tilt,initial=knee.clone().lerp(end,(j+.57)/branches)
      let point=initial.clone().add(H(angle,R(.052,.428),R(.152,.413)))
      const gain=R(.72,1.45)*(.78+.61*j/branches)
      const tone=color(gain*1.056,gain*.864,gain*.667)
      let keep=seq
      if(lod===0)shoot24(barkMesh,leaves,initial,point,tone)
      else{
        let d=dir(initial,point)
        let w=across(d)
        stem(leaves,14,initial,d,w,initial.distanceTo(point)+.096,.235,V(0,-.074,0),tone,.67,H(a,.72).normalize(),.24,1)
      }
      seq=keep
    }
 }
 seq=seed24
}

