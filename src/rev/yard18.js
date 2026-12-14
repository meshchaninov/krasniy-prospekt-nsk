const staff18=['СЛУЖЕБНЫЙ ВХОД','СКЛАД','ДЛЯ ПЕРСОНАЛА','СЛУЖЕБНЫЙ ВХОД'].map((t,i)=>plaque(255,84,(g,w,h)=>{
 g.fillStyle=['#253742','#696964','#963a2a','#1f4d48'][i];g.fillRect(0,0,w,h)
 g.lineWidth=2;g.strokeStyle='#cfcdc3';g.strokeRect(4,4,w-8,h-8)
 typeLine(g,t,w/2,44,i===1?33:22,227,'#e3e5da')
 for(let u of [10,w-10]){g.fillStyle='#888179';g.fillRect(u,38,4,5)}
}))
function staffDoor18(e,u,W,j){
 const {b,p,panel,decal}=e
 const k=(e.pier18*137+e.span18*47+13*j)%7
 const paint=[0x724b45,0x536777,0x66594c,0x49474a,0x4e574c,0x414a4b,0x7e736f][k]
 const rim=0x414442
 decal(u-W*.248,1.974,-.064,.589,.194,staff18[k%4])
 for(let s of [-1,1]){
  const x=u+s*W*.241
  b(x,1.017,-.156,W*.406,.969,.059,paint,mat,1)
  if(k%3!==0){
   for(let i=0;i<5;i++)b(x+.127*(i-2),1.011,-.118,.024,.864,.034,rim,metal,1)
  }else if(s===1){
   for(let i=0;i<10;i++)b(x,.696+i*.04,-.108,.621,.018,.053,rim,metal,1)
  }
 }
 if(k%2===0&&e.len>6){
  b(u+.322,1.93,-.073,.335,.407,.036,0xb6ad95,mat,1)
  for(let j=0;j<10;j++)panel(u+.199,1.793+j*.028,-.051,.211+.046*sin(j),.009,0x5d5b54,office)
 }
 if(k===2||k===4||k===6){
  for(let j=0;j<15;j++)b(u-W*.51+j*W*.073,3.012,.521,.026,.037,1.411,0x67675d,metal,1)
  for(let s of [-1,1]){
   const x=u+W*.448*s
   bar(p(x,.094,3.308),p(x,1.127,2.978),.028,rim,metal,1)
   b(x,3.303,.068,.132,.124,.129,paint,metal,1)
  }
 }
 if(W>1.63)landingRails(e,u,W)
}
// Rear service runs of the single-storey podium. Keep the positions of
// all doors, windows, railings and collision footprints intact.
function yardWindows18(e,u,w,W,j,door,h,ground){
 const {b,p,panel,len,decal}=e
 const mark=31*e.pier18+17*e.span18+7*j, salt=mark%13
 const t=[0x9b958e,0xb0ac9e,0x747169,0xbebdbc,0x92918d][mark%5]
 const dark=0x393938
 if(!door){
  for(let sign of [-1,1]){
   b(u+sign*(W*.5-.039),1.505,-.121,.078,1.59,.141,t,mat,1)
   b(u,1.505+sign*.749,-.131,W,.091,.164,t,mat,1)
  }
  if(salt<9)b(u,1.855,-.14,W,.075,.119,t,mat,1)
  if(salt<5)for(let s of [-1,1])b(u+s*W*.246,1.505,-.142,.054,1.579,.139,t,mat,1)
  if(salt===9||salt===7||salt===10){
   const y=salt===7?1.093:1.622
   panel(u-.469*W,y,-.19,W*.94,2.27-y,0x92988d,office,[.68,.65,.42,.44])
   for(let d=0;d<2.24-y;d+=.064)panel(u-.47*W,y+d,-.188,W*.94,.018,0x4c4b41,office)
  }
  if(salt%4===1||salt===4){
   for(let s of [-1,1]){
    b(u+s*(W*.5-.063),1.496,.091,.041,1.531,.044,dark,metal,1)
    b(u,1.496+s*.655,.096,W-.04,.034,.048,dark,metal,1)
    for(let y of [.91,2.063])b(u+s*(W*.5-.069),y,.03,.069,.062,.22,dark,metal,1)
   }
   for(let f=-6;f<=6;f++)b(u+W*f/14,1.496,.107,.022,1.46,.028,dark,metal,1)
  }
 }else{
  if(w<=3.93||p(u,0).length()>=226)decal(u-W*.26,1.973,-.081,.512,.173,staff18[mark%4])
  for(let f of [-1,1]){
   b(u+W*.25*f,1.977,-.151,W*.411,.625,.063,[0x3d4343,0x4c4542,0x495454,0x7d726a][salt%4],mat,1)
   b(u+W*.25*f,.414,-.12,W*.407,.251,.037,0x56605e,metal,1)
   for(let y of [.61,1.77,2.241])b(u+W*.449*f,y,-.071,.059,.131,.06,dark,metal,1)
  }
  b(u,2.905,1.214,W+.561,.151,.073,0x514d44,metal,1)
  for(let s of [-1,1])b(u+s*(W*.5+.21),2.921,.531,.051,.187,1.351,0x554e44,metal,1)
 }
 // Patinated sheet skirting, exposed service conduit and runoff.
 const metalTone=e.pier18===19?0x6a6a67:0x756b5d
 panel(u-w*.5,.067,.024,(w-W)*.5,.492,metalTone,render,[.46,.496,.917,.913])
 panel(u+W*.5,.067,.024,(w-W)*.5,.492,metalTone,render,[.496,.49,.91,.913])
 if(!door)b(u,.578,.023,w,.044,.068,0x575149,metal,1)
 if(w>3.41&&len>5){
  let x=u-w/2+.245
  if(j===0||j%5===3){
   let high=ground-.012
   const Q=(y,d)=>p(x,d,y)
   bar(Q(.413,.152),Q(high-.407,.152),.075,metalTone,metal,1)
   bar(Q(.413,.152),Q(.24,.317),.079,0x615c56,metal,1)
   bar(Q(high-.407,.152),Q(high-.186,.293),.076,metalTone,metal,1)
   bar(Q(high-.186,.293),Q(high+.162,.293),.083,metalTone,metal,1)
   b(x,high+.17,.218,.295,.09,.411,0x767268,metal,1)
   for(let y of [.678,1.82,high-.48]){
    b(x,y,.09,.073,.046,.17,dark,metal,1)
    bar(Q(y,.152),Q(y+.062,.152),.086,dark,metal,1)
   }
  }else if(salt%3===2&&w-W>1.17){
   const y=1.473+.061*(salt%4)
   x+=.076
   b(x,y,.087,.414,.522,.192,0x524e48,metal,1)
   b(x,y,.185,.376,.469,.034,0x686860,metal,1)
   for(let i=0;i<5;i++)b(x,y+.171-i*.031,.208,.225,.009,.012,0x333434,metal,1)
   b(x+.118,y-.083,.214,.046,.076,.041,0x2d3234,metal,1)
   bar(p(x,.066,y+.217),p(x,.066,ground-.383),.022,dark,metal,1)
  }
 }
}
function yardRail18(e,i,id,ground){
 const {len,p,b}=e
 if(len<4.4)return
 const y=ground-.372,c=0x3c3d39
 for(let k=0;k<2;k++)bar(p(.06,.098,y+k*.08),p(len-.058,.098,y+k*.08),.016+k*.004,c,metal,1)
 for(let x=.263;x<len-.101;x+=2.105)b(x,y+.038,.071,.046,.208,.15,0x615f56,metal,1)
 if((i===19||i===16)&&len>7){
  let u=len*.374
  b(u,ground+.543,-2.16,1.927,.859,1.198,0x75726c,patinated)
  b(u,ground+1.019,-2.16,2.135,.123,1.37,0x544c47,metal)
  b(u,ground+.625,-1.545,1.717,.438,.024,0x222224,mat,1)
  for(let j=0;j<7;j++)b(u,ground+.442+j*.056,-1.499,1.704,.026,.107,0x585552,metal,1)
  bar(p(u+1.92,-1.478,ground),p(u+1.92,-1.478,ground+.836),.129,0x5f625c,metal,1)
  bar(p(u+1.92,-1.478,ground+.804),p(u+1.92,-1.478,ground+1.011),.188,0x434345,metal,1)
 }
}
