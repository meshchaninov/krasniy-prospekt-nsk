 // Different depths at the end of the aisle, with recessed steel
 // uprights and dark shelf returns. Depth increases into the shop.
 const inner17=w-.18,lo17=L+.09,hi17=R-.09
 function bay17(l,r,d,slot,number,lower=0){
  const width=r-l
  if(width<.32)return
  const seed=n+number+plan17*11
  rack(l,d,1,0,width,slot,seed,.885+.129*sin(number*4.125+n*1.18),lower)
  const H=(slot===3?2.095:slot===2?2.176:2.27)-lower+.24
  for(let u of [l,r])wall(u,u,d-.128,d+.117,.302,H,edge,[.51,.22,.48,.91])
  casework((l+r)*.5,d-.037,width+.01,.241,H,.037,edge)
  // Frosted edges, central glass seals, handles and pull rails on the
  // chillers. The products remain visible in their own refrigerated bays.
  if(slot===2){
   const v=d-.14
   const doors=max(1,Math.round(width/.724))
   for(let k=0;k<=doors;k++){
    const a=l+k*width/doors
    casework(a,v,.036,.045,.36,H-.606,0x43494c)
    wall(a-.006,a+.003,v-.024,v-.024,.42,H-.26,0xcad3d4)
    if(k>0)casework(a-.054,v-.061,.024,.046,.894,.667,0x9b9ea3)
   }
   casework((l+r)*.5,v,width,.069,.292,.16,0x7f9297)
   for(let j=0;j<3;j++)wall(l+.044,r-.044,v-.036,v-.036,.321+j*.035,.334+j*.035,0x394345)
  }
  if(slot!==2&&!lower&&number===0){
   const title=slot===3?7:slot===1?5:0,d0=d-.124
   let t=min(width*.414,.57)
   wall((l+r)*.5-t,(l+r)*.5+t,d0,d0,H-.191,H-.191+t*.286,0xf8f3eb,null,uv(1267,10+title*62,1652,64+title*62))
  }
 }
 function suspended17(u,d,slot){
  const half=min(.52,inner17*.243),bottom=2.386
  for(let v of [-1,1]){
   casework(u+half*v*.803,d,.011,.018,bottom+.139,h-bottom-.143,0x393334)
  }
  casework(u,d,half*2+.049,.069,bottom,.197,0x322c2a)
  wall(u-half,u+half,d-.036,d-.036,bottom+.015,bottom+.181,0xf7f5ec,null,uv(1267,10+slot*62,1652,64+slot*62))
 }
 if(plan17===1&&inner17>2.56){
  // A lit end panel with two shallow open display wings.
  const u=(n%2?-.093:.093)*inner17,half=min(.581,inner17*.149)
  bay17(lo17,u-half-.046,D-.428,id,0,.246)
  bay17(u+half+.046,hi17,D-.411,id,1,.112)
  casework(u,D-.573,half*2+.05,.402,.273,2.384,wine?0x4f3426:0x565352)
  const size=half*1.855,base=2.533-size*1.386
  wall(u-half+.01,u+half-.01,D-.778,D-.778,base-.059,2.599,0xc8bda9)
  e.decal(x+u,base+size*.693,rear-D+.786,size,size*1.386,categorySheet17(id))
  casework(u,D-.846,half*2+.026,.197,base-.109,.057,edge)
  wall(u-half,u+half,D-.946,D-.946,base-.109,base-.095,led)
 }else if(plan17===2&&inner17>2.51){
  // A visible central aisle separates two near ends. Another rank sits
  // further back and is partly hidden by the projecting end caps.
  const span=inner17*.329,u=inner17*.066
  bay17(lo17,lo17+span,D-1.588,id,0,.185)
  bay17(hi17-span*.842,hi17,D-1.339,fruit?2:id,1)
  bay17(lo17+span-.158,hi17-span*.842+.149,D-.193,id,2,.179)
  for(let [v,d] of [[lo17+span,D-1.588],[hi17-span*.842,D-1.339]]){
   const tone=wine?0x664b39:0x958b7e
   wall(v,v,d,D-.137,f,2.32,tone,[.48,.23,.45,.98])
   for(let j=1;j<6;j++)wall(v-.002,v-.002,d,D-.137,.399+.295*j,.414+.295*j,0x574e42)
  }
  suspended17(u,1.811,mobile?3:fruit?1:4)
 }else if(plan17===3&&inner17>2.15){
  // A deep staff door near the till breaks the run of shelves. It
  // stays inside the modelled room and has no gameplay collision.
  const span=min(1.094,inner17*.335),west=n%2===0
  const l=west?lo17:hi17-span,d=D-.132
  wall(l,l+span,d,d,f,2.49,0x383639)
  wall(l+.05,l+span-.05,d-.018,d-.018,f,2.433,mobile?0x8c9091:0x79695b,[.34,.4,.94,.72])
  wall(l+.211,l+span-.211,d-.026,d-.026,1.512,2.191,0x333239)
  wall(l+.232,l+span-.232,d-.031,d-.031,1.534,2.172,0x667076,[.32,.37,.86,.62])
  casework(l+.14,d-.052,.065,.044,.98,.231,0xb0b4aa)
  const a=west?l+span+.06:lo17,length=inner17-span-.06
  const count=max(1,Math.round(length/1.492))
  for(let i=0;i<count;i++)bay17(a+length*i/count,a+length*(i+1)/count,D-.475-i*.162,fruit&&i===0?2:id,i)
  suspended17(0,1.218,mobile?9:8)
 }else{
  const count=max(1,Math.round(inner17/(mobile?1.47:milk?1.61:1.84))),width=inner17/count
  for(let i=0;i<count;i++){
   let a=lo17+width*i,d=D-.314-(n+i)%3*.084
   let cold=fruit&&(plan17===4||n%3===0&&i===0&&count>1)
   bay17(a,a+width,d,cold?2:id,i)
  }
  if(plan17===4&&!milk)suspended17(0,1.72,fruit?2:mobile?11:4)
 }
