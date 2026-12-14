drum(4.91,5.19,8.478,.042,granite)
{
 const rib=standard(0xbbbcba,.312,.79)
 for(const y of [5.482,5.58,8.374,8.472]){
 const r=mesh(new T.TorusGeometry(5.206,.0085,6,192),rib,.6,y,-1.1)
 r.rotation.x=PI/2
 }
 for(let i=0;i<60;i++){
 const a=-1.884+i*TAU/60,{p,b}=wall(.6,-1.1,a)
 for(let y of [5.535,8.421]){
 b(0,y,5.208,.006,.08,.005,0x545961,metal,1)
 for(let u of [-.023,.023])bar(p(u,5.207,y),p(u,5.214,y),.006,0xb9c0c3,rib,1)
 }
 }
}

