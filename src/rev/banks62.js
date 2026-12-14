// Sample the existing filtered noise field in terrain UV space at planting
// time. Both canopy densities retain their identities through LOD changes.
const terrain62=noise.image.data
// Resolve each plant against the actual indexed ring. The analytic
// displacement may differ from the tessellated turf by over a centimetre.
function anchor62(x,z,a,r,outer){
 const {p,indices,radius,inner,segments,count,y}=terrace62[outer?0:1]
 // RingGeometry rotates to (cos u, -sin u), while placement uses (sin a, cos a).
 const da=TAU/segments,u=(a-PI/2+TAU)%TAU,col=floor(u/da)%segments
 const projected=r*cos(u-da*(col+.5))/cos(.5*da)
 const row=clamp(floor((projected-inner)*count/(radius-inner)),0,count-1)
 for(let j=0;j<2;j++){
   const offset=(row*segments+col)*6+j*3
   const A=indices[offset],B=indices[offset+1],D=indices[offset+2]
   const ax=p.getX(A),az=p.getZ(A),ay=p.getY(A)
   const bx=p.getX(B)-ax,bz=p.getZ(B)-az,by=p.getY(B)-ay
   const dx=p.getX(D)-ax,dz=p.getZ(D)-az,dy=p.getY(D)-ay
   const inv=1/(bx*dz-bz*dx)
   const b=((x-ax)*dz-(z-az)*dx)*inv,d=((z-az)*bx-(x-ax)*bz)*inv
   if(j===0&&min(b,d,1-b-d)<-.00002)continue
   return [y+ay+b*by+d*dy,(by*dz-dy*bz)*inv,(dy*bx-by*dx)*inv]
 }
}
function bankSample62(x,z,frequency,ch){
 const px=x*frequency*512-.5,py=-z*frequency*512-.5
 const ix=floor(px),iy=floor(py),u=px-ix,v=py-iy
 const a=((iy&511)<<11)+ch,b=(((iy+1)&511)<<11)+ch
 const p=(ix&511)<<2,q=((ix+1)&511)<<2
 return ((terrain62[a+p]*(1-u)+terrain62[a+q]*u)*(1-v)+(terrain62[b+p]*(1-u)+terrain62[b+q]*u)*v)/255
}
const mixGrass=[0x909f45,0x839642,0x79953b,0x7c943e,0x94a04b,0x758f39,0x8e9e45,0x9ba14e]
const straw62=[0xa79451,0xab9a5c,0xb19d56,0x978648]
for(let i=0;i<42160;i++){
 const a=TAU*rnd(),r=sqrt(range(12.7**2,35.9**2))
 const outer=r>25,d=abs(sin(a-.145)),span=outer?.51:.14
 const verge=(outer?min(36-r,r-26):min(24.3-r,r-12.6))-.095
 if(verge<.05||d<sin(span))continue
 const side=r*(d*cos(span)-sin(span)*sqrt(max(0,1-d*d)))
 let trim=min(verge,side),lamp=10
 if(outer&&d>.51){
   const pitch=TAU/19,da=a-.145-pitch*Math.round((a-.145)/pitch)
   const u=r*sin(da),v=r*cos(da)-27.1
   const step=clamp(Math.round(v/1.91),0,3)
   lamp=hypot(max(0,abs(u)-.39),max(0,abs(v-1.91*step)-.145))
   trim=min(trim,lamp)
 }
 if(trim<.067)continue
 const x=r*sin(a),z=r*cos(a)
 const thin=.64*bankSample62(x,z,.0331,0)+.27*bankSample62(x,z,.2343,2)+.09*bankSample62(x,z,1.7381,1)
 const swale=.53*bankSample62(x,z,.0331,2)+.26*bankSample62(x,z,.2343,1)+.21*bankSample62(x,z,1.7381,0)
 const fleck=bankSample62(x,z,1.7381,2)-.5
 const drought=T.MathUtils.smoothstep(thin+.22*fleck,.59,.724)
 const edge=T.MathUtils.smoothstep(trim+.31*fleck,.086,.33)
 if(rnd()>(.41+.59*edge)*(1-.79*drought))continue
 const h=range(.78,1.2)*(.99+.92*(swale-.48)+.38*fleck-.24*drought)*(.58+.42*edge)
 const straw=T.MathUtils.smoothstep(thin,.494,.677)
 const color=pick(rnd()<.74*straw?straw62:mixGrass)
 const [y,sx,sz]=anchor62(x,z,a,r,outer)
 const record=[x+.6,y,z-1.1,h,color,rnd()*TAU,clamp((trim-.017)*3.16,.15,1),sx,sz]
