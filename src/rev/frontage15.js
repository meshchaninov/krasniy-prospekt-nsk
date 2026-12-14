// Красный проспект 188. Survey view on the southbound sidewalk and the
// mapped entrances at 6433589511, 12084711580, 6460975481 and 9908963709.
// Local x follows the facade south, local z is out over the pavement.
const enamel15=standard(0xffffff,.411,.113,{envMapIntensity:.87})
const disk15=new T.CylinderGeometry(1,1,1,40)
const cloth15=standard(0xffffff,.906,.013,{vertexColors:true,side:T.DoubleSide})
function frontage15(e,id){
 const {p,b,decal,len,face}=e
 const green=0x00af53,white=0xe2e4de,grey=0x889092,iron=0x48484a
 const bay=len/(id===4?1:id===5?6:7)
 const greenDepth=.876,Y=3.926
 const bracket=(x,D)=>{
  b(x,3.019,.053,.092,.852,.091,0x575c5a,metal,1)
  b(x,3.441,D*.484,.083,.082,D,grey,metal,1)
  bar(p(x,.072,2.717),p(x,D-.072,3.428),.033,0xb6bbb7,metal,1)
  for(let h of [2.662,3.306])b(x,h,.106,.049,.043,.029,0xafad9d,metal,2)
 }
 // Folded fascia, shadow gap, sheet seams, lower light boxes and the
 // return behind each sign. The two green pieces meet at the corner.
 const canopy=(start,end,D,col,panels)=>{
  const w=end-start,u=(end+start)*.5,H=.891
  b(u,Y,D*.48,w,H,D*.984,col,enamel15)
  b(u,Y+.462,D*.491,w+.012,.038,D+.059,0x8c9091,metal)
  b(u,Y+.441,D+.013,w,.033,.041,col,enamel15,1)
  b(u,Y-.434,D*.48,w,.028,D*.912,0xced0c7,enamel15)
  b(u,Y-.464,D*.48,w,.028,D*.915,0x474847,metal)
  for(let j=0;j<panels;j++){
   const x=start+(j+.5)*w/panels
   b(x,Y,D-.006,w/panels-.006,.881,.043,col,enamel15)
   b(x,Y-.464,D*.486,w/panels-.015,.034,D*.922,white,enamel15,1)
   if(j%2===1){
    b(x,Y-.489,D*.563,.529,.035,.146,iron,metal,1)
    b(x,Y-.51,D*.563,.483,.011,.114,0xfff6df,light,1)
   }
  }
 }
 function stamp(x,y,z,w,h,plate){
  for(let j=0;j<5;j++)decal(x,y,z+.018*j,w,h,plate,j===0?0x494641:j===4?0xffffff:0xa7aaac)
 }
 function disc(x,z,y,r,d,c){
  const pos=p(x,z,y)
  instance(disk15,enamel15,pos.x,pos.y,pos.z,r,d,r,c,
    new T.Quaternion().setFromUnitVectors(up,p(1,0).sub(p(0,0)).normalize()))
 }
 // Round blade signs are readable from either approach. Each sign face
 // uses its own tangent so the lettering reads normally from both sides.
 const blade=(x,z,y,r,plate)=>{
  b(x,y,.194,.092,.467,.136,0x4d5152,metal)
  for(let s of [-1,1]){
   b(x,y+.156*s,z*.485,.064,.053,z-.046,0x474847,metal,1)
   b(x,y+.156*s,.273,.094,.083,.061,0x767777,metal,1)
  }
  disc(x,z,y,r,.163,0x373739)
  for(let sign of [-1,1]){
   let a=p(x+sign*.086,z+sign*r),b=p(x+sign*.086,z-sign*r)
   side([a.x,a.z],[b.x,b.z]).decal(r,y,.003,2*r,2*r,plate)
  }
 }
 const frame=(j,sill=.595)=>{
  const x=(j+.5)*bay,w=bay-.53
  // The full-height polished aluminium caps are thin enough to leave
  // the original door and display aperture visible. The vent strip and
  // gasket continue above the glazed opening to the underside.
  for(let sign of [-1,1]){
   let u=x+sign*(w/2-.035)
   b(u,1.884,-.091,.084,3.181,.094,white,enamel15)
   b(u-sign*.048,1.884,-.126,.012,3.158,.043,0x292e30,metal,1)
   b(u-sign*.027,1.884,-.036,.014,3.18,.023,0xc2c7c8,metal,1)
  }
  b(x,2.682,-.108,w,.067,.102,white,enamel15,1)
  b(x,2.642,-.123,w,.011,.074,iron,metal,1)
  b(x,3.429,-.081,w,.068,.135,0x969d9d,metal)
  for(let i=1;i<4;i++)b(x+w*(i/4-.5),3.067,-.089,.039,.735,.087,0xb2b8b5,metal,1)
  if(sill>.55){
   const centre=x+(id===5&&j===0?.56:0),span=w-(centre===x?0:1.21)
   b(centre,sill+.029,.059,span,.061,.247,0x9ea6a5,metal,1)
   b(centre,sill-.017,.193,span,.041,.037,0x646867,metal,1)
  }
 }
 if(id===4){
  canopy(.012,len+.016,greenDepth,green,3)
  frame(0,.45)
  const u=len*.5
  b(u,3.026,-.135,len-.628,.597,.031,0x0b864b,enamel15,1)
  for(let x of [.294,len-.295])bracket(x,.787)
  return
 }
 if(id===5){
  canopy(-.027,bay+.029,greenDepth,green,4)
  frame(0)
  const logo=plaque(844,130,(g,w,h)=>{
   g.fillStyle='#ffffff';g.beginPath();g.arc(73,65,56,0,TAU);g.fill()
   g.fillStyle='#019e51'
   g.beginPath();g.moveTo(67,12);g.lineTo(67,61);g.lineTo(51,61);g.lineTo(51,115);g.lineTo(58,115);g.lineTo(58,68);g.lineTo(74,68);g.lineTo(74,12);g.closePath();g.fill()
   for(let k=0;k<3;k++){g.beginPath();g.arc(86+14*k,65,5.1,0,TAU);g.fill()}
   typeLine(g,'МегаФон',490,69,132,662,'#fffefd')
  })
  stamp(bay*.487,Y,greenDepth+.032,3.66,.564,logo)
  // Three raised discs in the photographic blade. The two violet and
  // single white caps are offset slightly from the enamel box.
  const X=bay-.126
  b(X,Y,1.315,.151,.898,.918,green,enamel15)
  b(X,Y+.441,1.311,.162,.023,.923,0x7bb28a,metal,1)
  b(X,Y-.441,1.311,.163,.021,.923,0x176c42,metal,1)
  for(let j=0;j<3;j++){
   const d=1.149+.177*j,c=j===2?0xfbf9e9:0x472982
   disc(X,d,Y,.091,.194,0x365248)
   for(let s of [-1,1])disc(X+s*.113,d,Y,.087,.036,c)
  }
  bracket(bay-.184,.896)
  // Flashing at the existing rainwater leader passing through the two
  // canopy skins. No change to the pivot or the clearance at the step.
  bar(p(.31,.235,3.405),p(.31,.235,3.471),.103,0x707272,metal,1)
  bar(p(.31,.235,4.373),p(.31,.235,4.466),.115,0x666964,metal,1)
  bar(p(.31,.447,.289),p(.31,.477,.271),.088,0x575c5b,metal,1)
  const right=bay-.283
  b(right,2.038,-.076,.064,2.719,.077,white,enamel15)
  // The 2024–25 mapped Sunlight premises occupy part of the older
  // survey view. Keep the jewellery case at its existing doorway.
  canopy(bay+.029,3*bay-.019,.728,0xe2dfd9,7)
  const word=plaque(750,132,(g,w,h)=>typeLine(g,'САНЛАЙТ',375,71,122,721,'#bd1924'))
  stamp(2.425*bay,Y,.756,3.746,.641,word)
  for(let j of [1,2])frame(j,j===1?.628:.399)
  bracket(2*bay,.731)
  // The rounded black-and-yellow blade is at the mapped Билайн bay.
  const bee=plaque(240,240,g=>{
   g.save();g.beginPath();g.arc(120,120,113,0,TAU);g.clip()
   g.fillStyle='#fbbe14';g.fillRect(0,0,240,240)
   g.fillStyle='#242327'
   for(let y of [51,143])g.fillRect(0,y,240,46)
   g.restore()
  })
  const beeName=plaque(606,134,(g,w,h)=>typeLine(g,'билайн',304,67,126,583,'#27272a'))
  canopy(bay*4+.143,len-.026,.716,0xe5e3df,6)
  stamp(5.009*bay,Y,.741,3.035,.665,beeName)
  frame(5)
  const at=len-.337
  bracket(at,.73)
  blade(at,1.256,Y-.018,.409,bee)
  return
 }
 // Round pastry-shop locator and the wine-coloured folding fabric
 // canopy at the south end. The existing interior and door stay in place.
 const ku=plaque(310,310,(g,w,h)=>{
  g.beginPath();g.arc(155,155,151,0,TAU);g.fillStyle='#252126';g.fill()
  g.lineWidth=3;g.strokeStyle='#c5bca8';g.beginPath();g.arc(155,155,139,0,TAU);g.stroke()
  typeLine(g,'Kuzina',155,155,89,241,'#fcf7e6','normal','Georgia')
  typeLine(g,'КОНДИТЕРСКАЯ',155,208,15,165,'#f6edde')
 })
 const left=.169,end=bay-.061
 canopy(.114,bay,.619,0x393638,4)
 const pastryName=plaque(493,137,(g,w,h)=>{
  typeLine(g,'Kuzina',w*.5,64,112,472,'#fcf7e6','normal','Georgia')
 })
 stamp(bay*.557,Y,.658,2.316,.634,pastryName)
 blade(.684,1.144,3.911,.462,ku)
 bracket(bay-.204,.672)
 const fabric=(x,v)=>[x,3.476-.691*v-.067*sin(PI*v),.154+v*1.384]
 for(let i=0;i<4;i++){
  const l=left+(end-left)*i/4,r=l+(end-left)/4
  const col=[0x8c3640,0x923942,0x973f47,0x92373e][i]
  for(let j=0;j<5;j++){
   const a=j/5,d=a+.2
   face(cloth15,[fabric(l,d),fabric(r,d),fabric(r,a),fabric(l,a)],col,null,[.94,.95,.99,1])
  }
  b((l+r)*.5,2.717,1.542,r-l-.002,.144,.027,col,enamel15)
 }
 bar(p(left,1.542,2.795),p(end,1.542,2.795),.033,0xa39389,metal,1)
 for(let t of [left+.064,end-.064]){
  const [A,B,C]=[p(t,.084,3.367),p(t,.796,2.903),p(t,1.531,2.777)]
  bar(A,B,.031,grey,metal,1);bar(B,C,.027,grey,metal,1)
  b(t,3.329,.076,.114,.214,.144,iron,metal,1)
  b(t,2.903,.796,.091,.074,.094,grey,metal,1)
 }
}
