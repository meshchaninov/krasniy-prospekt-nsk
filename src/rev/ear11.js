 // A fitted pinna with a folded helix, inset concha and antihelix.
 {
  const first=Vtx.length/3,from=index.length,steps=20
  const loops=[[.015,30.45,.68],[.31,31.15,.8],[.52,32,.98],[.724,31.59,.892],[.819,32.63,.984],[.921,32.87,1.081],[1,31.1,.839],[.8,27.58,.6]]
  for(let l=0;l<loops.length;l++){
   let [radius,x,shade]=loops[l]
   for(let h=0;h<=steps;h++){
    let a=h*TAU/steps,up=cos(a),forward=sin(a)
    let dy=-10.87*up*radius
    let front=6.31*forward*radius*(1+.107*up)
    let z=front+.174*dy+.3-1.4*max(0,up)*radius
    let r=56.34+dy+.68*forward
    let xx=x+.541*up+.318*forward+1.73*max(0,-forward)*radius-.48*max(0,-up)
    Vtx.push(side*xx*k,(691-top-r*s)*k,z*k)
    let sy=helix+(lobe-helix)*(.523-.492*up*radius)
    let sx=ear-1.4-22.71*forward*radius-1.94*dy*.17
    profile(sx,sy,.944)
    uv.push(0,0)
    photoUV.push(.421,.211,-1,.143)
    ids.push(2,0,0,0);weights.push(1,0,0,0)
    let q=shade*(.913+.064*forward-.072*max(0,-up))
    colors.push(1.05*q,.937*q,.892*q)
    if(h&&l){let m=first+l*(steps+1)+h;index.push(m-steps-2,m-steps-1,m,m-steps-2,m,m-1)}
   }
  }
  simpler8(from,first,steps,loops.length)
  if([1,6,9].includes(identity)){
   // Thin wire at the lobe follows the portrait's piercing. Hide at street LOD.
   let start=Vtx.length/3,offset=index.length,r=identity===6?2.48:identity===9?2.01:3.67
   for(let t=0;t<=16;t++)for(let j=0;j<=5;j++){
    let a=t*PI/8,b=j*TAU/5,w=.398,h=r+w*cos(b)
    let y=65.69+r-h*cos(a),x=side*(31.49+.44*(1-cos(a))+.43*h*sin(a)+w*sin(b)),z=1.57+.911*h*sin(a)
    Vtx.push(x*k,(691-top-y*s)*k,z*k)
    uv.push(0,0);profileUV.push(0,0,-.266)
    photoUV.push(.631,.546,-1,.414)
    ids.push(2,0,0,0);weights.push(1,0,0,0)
    let edge=.941+.153*sin(a)
    colors.push(edge,edge,edge)
    if(j&&t){
     let m=start+t*6+j
     index.push(m-7,m-6,m,m-7,m,m-1)
    }
   }
   simpler8(offset,start,5,17,true)
  }
 }
