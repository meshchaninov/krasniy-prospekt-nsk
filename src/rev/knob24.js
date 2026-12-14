// A turned cut with a slightly swollen bark collar and a dark checking
// crack through the heart. Narrow mesh rings carry their own UV seam.
const end=pts.at(-1),axis=dir(pts.at(-2),end)
const phase=sin(end.x*14.+end.y*3.+end.z*2.4)
const radius=rad.at(-1)
const ox=.355+.081*phase,oy=.643+.145*cos(end.y*2.73+end.z)
let before=previous
const rings=[1,.973,.889,.842,.795,.757,.732,.69,.616,.543,.513,.382,.272,.247,.127,.039,.001]
const gain=[.637,.933,1.67,1.22,.598,.321,1.246,1.469,1.62,1.45,1.171,1.43,1.381,1.02,1.26,.63,.39]
const crack=(floor(abs(phase)*29)+sides)%sides
for(let j=0;j<rings.length;j++){
 const first=wood.k.length
 for(let i=0;i<=sides;i++){
   const k=(previous+i)*3,a=TAU*i/sides
   const vec=V(wood.p[k],wood.p[k+1],wood.p[k+2]).sub(end)
   let rho=rings[j]
   let grain=rho*(1.+.028*(1.-rho)*sin(3.*a+end.y+j*.43))
   const split=i%sides===crack&&j>3&&j<15
   let lip=j===0?0:j===1?.047:j===2?.086:j===3?.073:j===4?.026:j===5?-.015:-.01
   let dent=split?-.041:.007*sin(a*4+j)
   let pt=end.clone().addScaledVector(vec,grain).addScaledVector(axis,radius*(lip+(j?dent:0)))
   let norm=axis.clone().addScaledVector(vec,(j<2?.391:j<4?-.346:.019)/radius).normalize()
   let g=gain[j]*(1.+.09*cos(2*a+end.x+5*rho))*(split?.337:1)
   wood.pt(pt,norm,color(g*1.04,g*.864,g*.709),ox+.026*grain*cos(a),oy+.026*grain*sin(a))
   if(i&&j)wood.quad(before+i-1,before+i,first+i,first+i-1)
 }
 before=first
}
for(let i=1;i<sides-1;i++)wood.i.push(before,before+i,before+i+1)
