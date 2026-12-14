// Tables and fittings lie between the glass and the parallax room.
if(id===9&&span>1.12){
 const lacquer=['st','jd'].includes(code)
 const takeaway=['jd','gr','vl','bk'].includes(code)
 const varnish=lacquer?0x372725:takeaway?0x895e38:0x845338
 const topY=takeaway?1.08:.962
 const at=(geo,m,u,y,z,r,h,t,c,level=2)=>{
  let v=p(u,z,y)
  instance(geo,m,v.x,v.y,v.z,r,h,t,c,a,level)
 }
 const count=span<2.3?1:2
 for(let seat=0;seat<count;seat++){
  let pos=sx+(seat-(count-1)*.5)*span*.49
  let W=count===1?min(.97,span-.08):min(1.04,span*.45)
  b(pos,topY-.031,rear-.271,W,.053,.398,varnish,mat,1)
  b(pos,topY-.061,rear-.075,W,.016,.013,0x362821,metal,2)
  for(let q of [-1,1]){
   b(pos+q*(W/2-.08),(topY+.58)*.5,rear-.181,.047,topY-.6,.063,0x433631,metal,2)
   let u=pos+q*W*.256
   if(takeaway){
    at(taperCup,mat,u,topY+.069,rear-.29,.049,.143,.049,code==='gr'?0xdf6a27:0xd4c09c)
    at(rod,mat,u,topY+.146,rear-.29,.052,.015,.052,0x211d1b)
    at(rod,mat,u,topY+.152,rear-.29,.046,.011,.046,0x332f2a)
   }else{
    b(u,topY+.001,rear-.269,W*.43,.005,.326,lacquer?0x8e4231:0xf1ebcc,mat,2)
    at(rod,mat,u,topY+.012,rear-.247,.104,.018,.104,lacquer?0x393135:0xf3efe2)
    at(taperCup,mat,u,topY+.041,rear-.247,.077,.056,.077,0xeae3d8)
    at(rod,mat,u,topY+.071,rear-.247,.068,.003,.068,0x817366)
    for(let l of [-1,1])b(u+.124+l*.008,topY+.015,rear-.264,.006,.007,.238,lacquer?0x171514:0xaaa49f,metal,2)
   }
  }
  b(pos,topY+.09,rear-.299,.128,.186,.029,0x302722,mat,2)
  b(pos,topY+.013,rear-.284,.156,.019,.076,0x27231e,metal,2)
  decal(pos,topY+.092,rear-.281,.119,.17,ad)
  const height=2.28+.165*cos(seat*6.98+room)
  let cord=p(pos,rear-.274,(height+3.433)*.5)
  instance(rod,mat,cord.x,cord.y,cord.z,.005,3.433-height,.005,0x201d1b,a,1)
  at(shadeCone,metal,pos,height,rear-.274,.147,.193,.147,lacquer?0x232027:0x956438,1)
  at(rod,light,pos,height-.098,rear-.274,.135,.013,.135,C(0xffd69e).multiplyScalar(2.54),1)
  at(lampGlobe,light,pos,height-.104,rear-.274,.061,.059,.061,C(0xffc57c).multiplyScalar(3.3),1)
 }
}
