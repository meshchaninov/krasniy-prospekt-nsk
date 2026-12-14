// Institute, 157/1. Treat the three nearly collinear footprint edges as
// a continuous elevation. This prevents mullions doubling at the map nodes.
// Rectified horizontal coordinates on the 2020 photograph: 10.5 pitches.
// The end groups are one or five lights, alternating up the building.
function instituteGrid44(len,k){
 const pitch=len/10.5, inset=pitch*.10, edge=(k%2?.75:.25)*pitch
 let rows=[],x=0
 for(let j=0;j<11-k%2;j++){
   const c=edge+j*pitch
   rows.push([x,c-inset,j?6:k%2?5:1,c])
   x=c+inset
 }
 rows.push([x,len,k%2?5:1,null])
 return rows
}
function instituteFront12(e,id,base,step,h,frame){
 const {b,p,panel,pane,face,recess,len}=e
 const pitch=len/10.5,wh=1.938
 const unitPositions=[
  [4.24,7.05,8.28],[5.16,7.99,8.73,9.58],
  [4.58,5.66,8.07,8.26],
  [3.88,4.49,5.02,5.43,5.89,7.54,8.08,9.1,9.53,9.81],
  [3.46,4.44,4.9,6.39,10.03],[],[2.4,3.52,3.95,4.41,4.58]]
 const tint=[0xb2aba5,0xb0aaa3,0xb6ada6,0xada799,0xb6afa6,0xb8aea1]
 const band=(floorNo,y0,y1)=>{
   const z=floorNo===7?.273:.004
   for(let j=0;j<21;j++){
    const x=len*j/21,r=len*(j+1)/21
    let shift=.5+.5*sin(floorNo*6.92+j*37.11+sin(j+5*floorNo)*12.78)
    let uv=[shift,1-(y1-y0)*(.365+.134*shift),shift+.478+.101*shift,1]
    const start=floorNo? .736+.15*shift:.96
    face(aggregate12,[[x,y0,z],[r,y0,z],[r,y1,z],[x,y1,z]],tint[(j*5+floorNo*7)%6],uv,[.93,.94,start,start+.03])
    // Compressed joints with patches of newer, lighter sealant.
    if(j)panel(x-.011,y0,z+.005,.022,y1-y0,j%5===floorNo?0xa39e97:0x544c44,officeEnamel)
    if(j&&shift<.246)panel(x-.017,y0+.14,z+.008,.034,.17+shift*3,0x84776d,officeEnamel)
   }
   panel(0,y0,z+.005,len,.035,0x4a433c,officeEnamel)
   panel(0,y1-.049,z+.005,len,.047,0x524a43,officeEnamel)
 }
 for(let k=0;k<7;k++){
  let y=base+k*step+.485
  band(k,k?y-step+wh:base,y)
  if(k===6)band(7,y+wh,h+.189)
  b(len*.5,y-.039,.012,len,.066,.226,0x595349,metal)
  const groups=instituteGrid44(len,k)
  for(let j=0;j<groups.length;j++){
   const [left,right,num,flute]=groups[j],W=right-left,u=(left+right)*.5
   const salt=(j*19+5*k*k+7*k+47)%73
   if(flute!==null){
    const gap=.2*pitch
    const metalColor=[0x999b95,0x9c9d97,0x8d918c,0x98968c][(salt+3)%4]
    panel(right,y,-.012,gap,wh,metalColor,render,[.72,.72,.84,.85])
    // Ridge, shallow return and dark channels on corrugated inserts.
    for(let l=0;l<14;l++){
     const x=right+gap*(l+.12)/14,r=x+gap*.48/14
     face(office,[[x,y,-.011],[x+.01,y,.014],[x+.01,y+wh,.014],[x,y+wh,-.011]],0x7c7a73)
     panel(x+.01,y,.014,r-x,wh,metalColor,office,[.78,.79,.86,.86])
     face(office,[[r+.01,y,.014],[r+.02,y,-.011],[r+.02,y+wh,-.011],[r+.01,y+wh,.014]],0x7d7d7a)
    }
   }
   const worn=k===5||j===4&&k<4||salt%8===1||salt%6===2
   const c=worn?0x9d9990:[0xb5b2a9,0xd9d8d2,0xbfbdb8,0xb4b3ab,0xbab7ae][salt%5]
   const blue=k===5?0x83a3ad:k===6&&j===7?0x786493:salt%9===6?0xa5bed1:0x707f8f
   const lit=salt%19===0||k===6&&j===4||k===2&&j===8
   const closed=k===5&&j<7||k===4&&[3,4,7].includes(j)||salt%13===0
   recess(u,y+wh*.5,.002,W,wh,-.19,0x535255)
   pane(u,y+wh*.5,-.173,W,wh,28,1.02,C(lit?0xd9e4dd:blue).multiplyScalar(lit?.52:.111+.028*(salt%8)),.026*(salt%5),.87+.031*(salt%4))
   const dx=W/num
   const top=y+wh*(worn?.689:.735)
   // A folded sill projects beyond the reveal. Its lower face casts an
   // actual shadow, even on the two single-light returns.
   b(u,y+.012,-.006,W+.072,.035,.372,worn?0x8d8579:0xb3aea1,metal)
   panel(left-.036,y-.046,.182,W+.072,.074,0x89847e,officeEnamel,[.68,.73,.95,.96])
   panel(left-.041,y-.057,.181,W+.082,.016,0x353432,office)
   for(let i=0;i<num;i++){
    const L=left+i*dx,R=L+dx
    const sash=num===1||((num===5&&j===0?i+1:i)%3===1)
    const partial=(salt+3*i)%11===1, down=closed||(salt+i*5)%17===2
    if(down||partial){
     const d=down?wh*(.79+.038*((salt+i*(closed?0:3))%6)):.312+.151*(salt%6)
     const y0=y+wh-d
     const fabric=[0x657276,0x5a656d,0x888e8d,0x697171,0x85817b][(salt+(closed?1:i))%5]
     panel(L+.023,y0,-.15,dx-.046,d-.034,fabric,officeEnamel,[.68,.66,.9,.86])
     panel(L+.032,y0,-.138,dx-.064,.027,0x4f565c,officeEnamel)
    }
    b(L+.027,y+wh*.5,-.081,.061,wh,.132,c,frame,1)
    if(!sash)continue
    b((L+R)*.5,top,-.063,dx,.059,.127,c,frame,1)
    const open=!down&&!partial&&((salt+7*i)%7===1||k===5&&j>=7&&j<9)
    if(open){
     const l=L+.054,r=R-.027,Y=y+.063,Y1=top-.093
     panel(l,Y,-.113,r-l,top-Y-.045,0x101b22,officeEnamel)
     face(officeEnamel,[[l,Y,.016],[r,Y,.016],[r,Y1,-.099],[l,Y1,-.099]],0x384961)
     for(let s of [l,r])bar(p(s,.025,Y),p(s,-.091,Y1),.023,c,frame)
     b((l+r)*.5,Y1,-.084,r-l,.041,.038,c,frame,1)
    }else{
     panel(L+.045,top-.039,-.004,dx-.073,.019,0x4d4e4d,office)
     panel(L+.052,y+.063,-.012,.017,top-y-.116,0x474c4f,office)
    }
   }
   b(right-.022,y+wh*.5,-.072,.053,wh,.14,c,frame,1)
   for(let y0 of [y,y+wh-.065])panel(left,y0,-.006,W,.066,c,officeEnamel)
  }
  for(let [i,v] of unitPositions[k].entries()){
   let u=v*pitch,Y=y-.421-.04*(i%2)
   // The fittings lean back to the wall and turn up into the jamb.
   panel(u-.406,Y-.362,.016,.863,.677,0x4b4741,officeEnamel)
   for(let sign of [-1,1])panel(u+.26*sign-.023,Y-.653,.015,.046,.326,0x655b50,officeEnamel,[.89,.93,.45,.54])
   aircon(e,u,Y,.046)
   const side=i%3===2?-1:1
   const curve=s=>p(u+side*(.367+.157*sin(1.68*s)),.19-.128*s,Y+.061+.358*s*s)
   for(let t=0;t<4;t++)bar(curve(t/4),curve((t+1)/4),.025,i%3?0x958c7f:0x565551,mat,1)
  }
 }

 // Bottom seam of the coping closes the shallow roof bevel.
 b(len*.5,h+.226,.094,len,.081,.472,0x48413b,metal)
 face(officeEnamel,[[0,h+.189,.27],[len,h+.189,.27],[len,h+.189,-.09],[0,h+.189,-.09]],0x4c4644)
 for(let t of [.127,len-.127]){
  b(t,(h+base)*.5+.36,.138,.277,h-base+.72,.311,0x847968,patinated)
  b(t,h+.704,.127,.324,.057,.415,0x493e32,metal)
  b(t,h+.176,-2,.25,.29,4.36,0x87796c,patinated)
  b(t,h+.339,-2,.297,.042,4.31,0x514d48,metal)
 }
 const stair=pitch*3.13
 b(stair,h+.626,-4.098,6.42,1.25,4.29,0x6d655c,patinated)
 b(stair,h+1.441,-3.192,7.89,.131,6.958,0x41392f,metal)
 b(stair,h+1.525,-3.192,7.95,.051,7.038,0x534941,metal)
 for(let t of [-1,1]){
   let x=stair+t*3.524
   bar(p(x,-.394,h),p(x,-.394,h+1.436),.064,0x393937)
   bar(p(x,-.394,h+.96),p(x-.46*t,-.394,h+1.386),.037,0x454039)
 }
 // Masts and visible service lines. Positions from the skyline, heights
 // estimated relative to the storey pitch, with thin guy lines.
 const mast=(u,rise,long=false)=>{
   const x=pitch*u,z=-1.3
   for(const [lo,hi,r] of [[0,.54,.055],[.54,.91,.037],[.91,1,.026]])
     bar(p(x,z,h+rise*lo),p(x,z,h+rise*hi),r,0x514d4b,metal)
   for(let m of [.54,.72,.91,.953,.989])
     bar(p(x,z,h+rise*m-.04),p(x,z,h+rise*m+.035),.072,0x3c3c3d,metal)
   if(long){
    b(x-.064,h+.54*rise,z,.16,.761,.144,0x595958,metal)
    bar(p(x-.086,z,h),p(x-.086,z,h+rise*.54),.013,0x393532,metal)
    for(let [i,d] of [[-1,-1.62],[1,-1.62],[0,-9.1]])bar(p(x,z,h+rise*.787),p(x+5*i,d,h+.311),.009,0x767370,metal)
   }else for(let [height,width] of [[.969,1.69],[.603,1.31]])bar(p(x-width*.5,z,h+height*rise),p(x+width*.5,z,h+height*rise),.026,0x544f4c,metal)
 }
 mast(.728,3.46);mast(1.399,3.062);mast(2.589,10.918,true);mast(9.603,3.92)
 const junctions=[[.013,.421],[.728,1.58],[1.399,1.98],[3.04,2.65],[4.51,1.108],[9.603,1.53],[10.492,.54]]
 for(let i=0;i<junctions.length;i++){
  let [x,H]=junctions[i]
  bar(p(x*pitch,-1.374,h),p(x*pitch,-1.374,h+H),.035,0x494847,metal)
  if(i===0)continue
  let [x0,H0]=junctions[i-1]
  for(let j=0;j<3;j++){
   const pt=s=>p((x0+(x-x0)*s)*pitch,-1.374,h+H0+(H-H0)*s-j*.133-4*s*(1-s)*(.072*(x-x0)+.17+.044*j))
   for(let k=0;k<10;k++)bar(pt(k/10),pt((k+1)/10),.013,0x444240,metal)
  }
 }
}
