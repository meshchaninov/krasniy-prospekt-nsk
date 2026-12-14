// Each steel leaf samples a complete vertical strip rather than a tiled
// wall texture. Keep the dark runs under the head and the grit at the toe.
const garageSkin13=(()=>{
 let n=225189
 const pick=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
 const map=textureCanvas(960,512,(g,W,H)=>{
  for(let col=0;col<3;col++){
   const w=W/3
   g.save();g.translate(w*col,0);g.beginPath();g.rect(0,0,w,H);g.clip()
   const wash=g.createLinearGradient(0,0,0,H)
   for(let [t,c] of [[0,'#736f64'],[.09,'#d6d5cf'],[.46,'#e9e8df'],[.83,'#d9d6ce'],[.95,'#b0a89b'],[1,'#706558']])wash.addColorStop(t,c)
   g.fillStyle=wash;g.fillRect(0,0,w,H)
   for(let i=0;i<64;i++){
    const u=pick()*w,r=.3+pick()*10
    const stain=g.createLinearGradient(0,0,0,27+pick()*406)
    stain.addColorStop(0,i%5===1?'#423a2940':'#5148391e');stain.addColorStop(1,'#46332100')
    g.fillStyle=stain;g.fillRect(u,0,r,H)
   }
   for(let i=0;i<5500;i++){
    const v=pick()
    g.fillStyle=['#28180854','#6e411d8c','#fff8df4f','#312c2227'][i%4]
    g.fillRect(w*pick(),H*(1-v*v*v*v),.25+pick()*1.94,.35+pick()*1.1)
   }
   for(let i=0;i<54;i++){
    const u=w*pick(),v=H*(.41+pick()*.55)
    g.strokeStyle=i%3?'#3d3a3934':'#fffeee5c';g.lineWidth=.46+pick()*.7
    g.beginPath();g.moveTo(u,v);g.lineTo(u+3+pick()*28,v-8+pick()*16);g.stroke()
   }
   for(let i=0;i<74;i++){
    const u=pick()*w,v=H*(.917+pick()*.083)
    const r=pick()*3.66
    g.fillStyle='#44271980';g.fillRect(u-r,v,r*1.56,.72+r*.41)
   }
   g.restore()
  }
 })
 map.anisotropy=8
 return standard(0xffffff,.582,.212,{vertexColors:true,map,normalMap:tex.concrete_nor??null,normalScale:new T.Vector2(.043,.043)})
})()

function rainPipe13(e,x,H){
 const {p,b}=e,steel=0x818588
 const pipe=(v,s=.137)=>p(x,s,v)
 b(x,H-.288,.259,.226,.164,.212,0x696e70,metal)
 bar(pipe(H-.309,.271),pipe(H-.567),.068,steel,metal)
 bar(pipe(H-.551),pipe(.391),.061,steel,metal)
 bar(pipe(.407),pipe(.291,.236),.063,steel,metal)
 bar(pipe(.313,.215),pipe(.283,.244),.068,0x43423d,metal)
 for(let y of [.609,1.663,H-.704]){
  bar(pipe(y),pipe(y+.037),.068,0x515151,metal)
  b(x,y+.016,.052,.192,.057,.074,0x585752,metal,1)
 }
}
function garageRoof13(e,H){
 const {b,len,p}=e
 // Folds, joined flashings and a shallow galvanized collection channel.
 const count=Math.max(1,Math.round(len/2.37)),step=len/count
 b(len*.5,H+.133,.061,len+.014,.259,.041,0x72726b,metal)
 b(len*.5,H+.239,.099,len+.095,.081,.059,0x484d4d,metal)
 b(len*.5,H-.139,.179,len+.071,.305,.179,0x5b5e59,metal)
 b(len*.5,H-.274,.268,len+.074,.078,.138,0x555a59,metal)
 for(let k=0;k<count;k++){
  const u=(k+.5)*step
  b(u,H-.114,.264,step-.012,.226,.033,k%5===2?0x93938c:0x898a85,metal)
  b(u,H-.197,.331,step-.007,.128,.048,0x797e7d,metal)
  b(u,H-.138,.357,step-.003,.029,.041,0xadb0ab,metal,1)
  b(u,H-.149,.331,.047,.213,.071,0x676b67,metal,1)
  b(k*step+.016,H+.114,.099,.036,.231,.028,0x5b5d59,metal,1)
 }
 if(e.utility===27&&len>40){
  const bay=len/13
  for(let index of [1,5,9,12])rainPipe13(e,bay*index,H)
 }else if(e.utility===22&&[2,4,8,9].includes(e.section)){
  rainPipe13(e,e.section===4?len-.431:.369,H)
 }
}

function garageReturn13(e,H){
 const {panel,b,len}=e
 panel(0,.061,0,len,H-.061,0xbfb9ab,bond447,[.51,.51,.93,.93])
 b(len*.5,.305,.026,len,.356,.091,0x686760,patinated)
 b(len*.5,.478,.067,len,.045,.049,0x797870,metal,1)
 b(len*.5,H-.419,.043,len,.188,.171,0x958877,patinated)
 if(e.section===7){
  b(len*.5,1.752,.032,.803,.844,.089,0x484942,metal,1)
  for(let j=0;j<11;j++)b(len*.5,1.409+.071*j,.099,.756,.032,.069,0x787971,metal,1)
  b(len*.5,1.309,.098,.889,.069,.216,0x83837e,metal,1)
 }
}

function garageBay13(e,x,w,H,j,entry){
 const {b,p,panel,face,decal}=e,garage=e.utility===27
 // Match the original utilityBay calls exactly. In particular each
 // personnel landing has two existing short rails with collision.
 if(entry)R();else{R();R()}
 const landing=entry&&w>3.93&&p(x,0).length()<226
 const variant=(j*j*3+j*17+e.section*7+e.utility*5)%19
 const endWall=garage&&e.len<20
 const door=garage&&!endWall||entry||w>5.446
 const W=min(w-.577,garage&&!endWall?3.313:door?2.391:1.613)
 const y=door?.185:1.525,T=door?2.674:2.415
 const left=x-W*.5,right=x+W*.5,half=(w-W)*.5
 const wallColor=garage?[0xbba88e,0xb3a288,0xc1ab91][variant%3]:0xbfb9ab
 const iron=0x454746,shade=0x303333,plate=0x76746c
 const brick=(u,v,W,h,ao)=>{
  if(h>.001)panel(u,v,0,W,h,wallColor,bond447,ao)
 }
 brick(x-w*.5,.063,half,H-.063,[.62,.43,.72,.93])
 brick(right,.063,half,H-.063,[.43,.61,.94,.73])
 brick(left,T,W,H-T,[.5,.52,.87,.84])
 brick(left,.063,W,y-.063,[.51,.52,.76,.73])
 for(let s of [-1,1]){
  const u=x+s*(w+W)*.25
  b(u,.299,.021,half,.367,.083,0x787068,patinated,1)
  b(u,.489,.059,half,.036,.047,0x66635b,metal,1)
  // Strong reveal shadow, an inset steel angle and a concrete jamb.
  const post=x+s*W*.5
  b(post+s*.046,(T+y)*.5,.029,.134,T-y+.081,.193,0x817565,patinated,1)
  b(post-s*.018,(T+y)*.5,.074,.053,T-y+.028,.071,iron,metal,1)
  b(post-s*.061,(T+y)*.5,.051,.029,T-y+.011,.032,shade,metal,1)
 }
 b(x,H-.42,.046,w-.004,.199,.163,0x908575,patinated)
 b(x,H-.516,.078,w-.005,.025,.109,0x515147,metal,1)
 b(x,(T+y)*.5,-.065,W+.063,T-y+.055,.069,0x202222,mat)
 b(x,T+.089,.069,W+.243,.148,.225,0x97887a,patinated)
 b(x,T+.161,.127,W+.29,.044,.327,0x636361,metal,1)
 b(x,T+.141,.283,W+.292,.036,.035,0x797973,metal,1)
 b(x,T-.026,.041,W,.071,.075,iron,metal,1)
 if(!door){
  b(x,.296,.021,W,.361,.083,0x77736b,patinated,1)
  b(x,.49,.061,W,.034,.049,0x66635b,metal,1)
  for(let k=0;k<13;k++)b(x,y+.04+k*.067,.042,W-.101,.036,.081,0x757977,metal,1)
  b(x,(T+y)*.5,.112,.058,T-y,.043,iron,metal,1)
  b(x,y-.04,.086,W+.221,.068,.201,plate,metal,1)
  if(!garage&&variant%2)decal(x-.261,.914,.022,.419,.352,exposed[variant%3])
  return
 }
 const palette=[0x7a7464,0x5c6962,0x71828b,0x7d695d,0x777b70,0x5b696e,0x6b7062]
 const tint=garage?palette[variant%palette.length]:0x53696a
 const louver=!garage||variant%4===3
 const brace=garage&&!landing&&(variant===5||variant===2||variant===12)
 const ribbed=garage&&!landing&&!brace&&!louver&&variant%3!==1
 function skin(l,r,B,U,z,col,index,ao){
  let a=(index%3)/3
  face(garageSkin13,[[l,B,z],[r,B,z],[r,U,z],[l,U,z]],col,[a+.002,.005,a+.331,.995],ao)
 }
 function pull(u,h,v){
  for(let f of [-1,1])b(u,h+f*.096,v-.039,.031,.032,.098,0x656660,metal,1)
  bar(p(u,v,h-.116),p(u,v,h+.116),.016,0x95938a,metal,1)
 }
 for(let s of [-1,1]){
  const u=x+s*(W*.25-.009),a=W*.25-.039,V=variant+(s>0?1:0)
  const steel=C(tint).multiplyScalar(.926+.066*(V%3))
  skin(u-a,u+a,y,T-.041,.033,steel,V,[.82,.79,.92,.85])
  for(let sign of [-1,1]){
   let t=u+sign*(a-.025)
   b(t,(y+T)*.5,.064,.055,T-y-.071,.053,iron,metal,1)
   b(t+sign*.022,(y+T)*.5,.09,.009,T-y-.086,.016,plate,metal,2)
  }
  for(let h of [y+.062,T-.097])b(u,h,.059,a*2-.073,.071,.048,iron,metal,1)
  const hinge=u+s*(a-.013)
  for(let h of [y+.394,T-.462]){
   b(hinge-s*.044,h,.093,.165,.106,.023,0x5b534a,metal,1)
   bar(p(hinge,.123,h-.093),p(hinge,.123,h+.091),.031,0x6c6052,metal,1)
   bar(p(hinge,.123,h-.013),p(hinge,.123,h+.012),.035,0x423e37,metal,1)
  }
  if(landing&&s===1){
   // Narrow wicket in the right leaf clears the existing upper tread.
   const width=min(1.014,2*a-.146),B=.349,U=2.338
   b(u,(B+U)*.5,.079,width,U-B,.069,0x292d2d,metal,1)
   skin(u-width*.5+.039,u+width*.5-.039,B+.042,U-.038,.116,steel,V+1,[.83,.791,.92,.862])
   b(u,B+.119,.131,width-.084,.157,.031,plate,metal,1)
   b(u-width*.324,1.286,.138,.069,.261,.033,iron,metal,1)
   pull(u-width*.324,1.309,.203)
   for(let h of [.594,2.084])bar(p(u+width*.46,.134,h-.063),p(u+width*.46,.134,h+.071),.023,plate,metal,1)
  }else if(louver){
   const L=a*1.245
   b(u,T-.502,.052,L+.044,.364,.035,shade,metal,1)
   for(let k=0;k<6;k++)b(u,T-.647+k*.056,.089,L,.027,.052,0x81827b,metal,1)
   b(u,T-.313,.092,L+.077,.031,.106,0x545651,metal,1)
  }else if(brace){
   bar(p(u+s*(a-.074),.071,y+.129),p(u-s*(a-.074),.071,T-.136),.027,0x494e4c,metal,1)
  }else if(ribbed){
   for(let k=1;k<8;k++){
    const t=u-a+2*a*k/8
    b(t,(T+y)*.5,.045,.027,T-y-.243,.026,steel,metal,1)
   }
  }else b(u,y+.451,.049,a*2-.114,.042,.033,iron,metal,1)
 }
 b(x,1.287,.117,.281,.112,.044,0x494544,metal,1)
 b(x+.034,1.268,.143,.073,.137,.044,plate,metal,1)
 pull(x-.229,1.277,.163)
 if(!garage)decal(x+(landing?-.477:.443),1.547,.097,.288,.294,utilityTag)
 if(landing)landingRails(e,x,min(w-.48,2.45))
}
