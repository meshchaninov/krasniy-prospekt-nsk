// Cut the existing granite skirt to each actual reveal, including the
// coping. Keep a consistent material draw and random sequence on a panel
// that runs either side of an opening.
function skirt36(e,start,end,visit){
 let left=start
 for(const [l,r] of e.gaps36||[]){
   if(l>=end)break
   if(r<=left)continue
   if(l>left+.003)visit(left,l-left)
   left=max(left,r)
 }
 if(end>left+.003)visit(left,end-left)
}
const stepStone36=standard(0xfffbf7,.757,.021,{map:tex.concrete_diff,normalMap:tex.concrete_nor,normalScale:new T.Vector2(.475,.475)})
const nosing36=new RoundedBoxGeometry(.89,.031,.327,1,.0058)
const socket36=new RoundedBoxGeometry(.111,.119,.034,1,.009)
function landing36(e,u,W){
 const {b,p,a}=e
 const origin=p(u,0)
 const width=W+.354
 // Keep the upper surface under the threshold. A dropped drip lip
 // overlaps the face of the riser by 13 mm.
 b(u,.213,.602,width-.012,.095,1.236,0x888379,stepStone36,1)
 b(u,.278,.397,width-.019,.067,1.053,0x757066,stepStone36,1)
 b(u,.311,-.102,W,.055,.194,0x827e72,patinated,1)
 b(u,.339,-.033,W,.014,.095,0x969389,metal,1)
 for(const [depth,near,y,col] of [[.963,-.018,.322,0xbfb8ad],[.324,.941,.275,0xaea598]]){
   const count=3,span=width/count
   for(let j=0;j<count;j++){
     const x=u-span+j*span
     const t=p(x,near+depth*.5,y)
     const c=C(col).multiplyScalar(.91+.087*sin(321.9*origin.x+91.3*origin.z+4.1*j+y*317))
     instance(nosing36,stepStone36,t.x,t.y,t.z,(span-.006)/.89,1,depth/.327,c,a,1)
   }
   b(u,y-.015,near+depth-.018,width-.025,.009,.024,0x3f3a35,mat,1)
   // Slightly recessed non-slip inserts with short bare ends.
   for(let row=0;row<2;row++){
     const v=near+depth-.05-row*.031
     b(u,y+.0156,v,width-.201,.0026,.016,0x554f47,patinated,2)
   }
 }
 b(u,.179,1.226,width-.014,.017,.019,0x3d372f,mat,1)
 for(const s of [-1,1]){
   const x=u+s*(W*.5+.088)
   const t=p(x,.049,1.216)
   instance(socket36,metal,t.x,t.y,t.z,1,1,1,0x414747,a,2)
   b(x,.346,.762,.134,.024,.149,0x62594c,patinated,2)
   for(let i of [-1,1])for(let j of [-1,1]){
     let v=p(x+i*.046,.762+j*.054,.363)
     instance(rod,metal,v.x,v.y,v.z,.009,.014,.009,0x9a8e7d,a,2)
   }
 }
 // Kick plates, rubber sweeps and return jambs sit on the inset leaves.
 // Only residential double doors have the same offset as this frame.
 if(e.gaps36&&!e.pier18){
   for(let s of [-1,1]){
     const x=u+s*W*.234
     b(x,.459,-.177,W*.426,.168,.013,0x797972,patinated,1)
     b(x,.363,-.17,W*.422,.027,.019,0x171919,mat,1)
     b(u+s*(W*.5-.038),.488,-.081,.077,.298,.161,0x413f38,patinated,1)
     for(let j of [-1,1]){
       const x1=x+j*W*.19
       b(x1,.448,-.169,.013,.013,.009,0xafa99c,metal,2)
     }
   }
 }
}
