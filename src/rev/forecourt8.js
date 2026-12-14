{
 // Cast utility lid, raised wear bars, exposed collar, off-centre bolt recesses.
 const x=-110.24,z=34.62
 const core=new T.CylinderGeometry(1,1,1,64)
 function plate(r,y,h,col){
  instance(core,metal,x,y,z,r,h,r,col,0,1)
 }
 plate(.401,.167,.015,0x594637)
 plate(.376,.174,.01,0x7d6857)
 plate(.348,.177,.006,0x201e1d)
 plate(.328,.179,.009,0x594a41)
 const rib=new T.TorusGeometry(1,.014,6,64)
 for(let [radius,y] of [[.359,.178],[.304,.184],[.214,.184],[.14,.184],[.067,.184]]){
   instance(rib,metal,x,y,z,radius,radius,radius,0x89735f,new T.Quaternion().setFromAxisAngle(V(1,0,0),-PI/2),1)
 }
 for(let i=0;i<32;i++){
  let a=TAU*i/32+.126,s=sin(a),c=cos(a)
  if(i%16===0){
   box(x+.257*s,.184,z+.257*c,.063,.002,.031,0x221a16,a,mat,1)
   continue
  }
  for(let j=0;j<3;j++){
   if(j===2&&i%2)continue
   const d=[.259,.176,.101][j]
   box(x+d*s,.1845,z+d*c,.013,.008,[.082,.064,.059][j],i%3?0x8b7763:0x76604b,a+.213,metal,1)
  }
 }
 const debris=new T.IcosahedronGeometry(1,0)
 for(let i=1;i<=138;i++){
  const r=n=>.5+.5*sin(n*85.943+i*378.297+sin(73.238*i+n)*145)
  let a=TAU*r(8),d=.413+r(2)*.088,s=r(7)*.014+.004
  let zz=i<50?d*cos(a):5.69*r(6)-3.81,xx=i<50?d*sin(a):.54*zz+(i%2?.415:-.415)+.079*r(5)
  instance(debris,mat,x+xx,.171,z+zz,s*(1+r(3)),s*.51,s*.81,[0x8a7663,0x525251,0x706257,0xaaa093][i%4],a,1)
 }
}
