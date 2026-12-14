 // Shoulder heights in fractions of the bottle. Flutes have a gradual
 // transition to the neck, the claret shapes a shorter, rounder shoulder.
 const heights31=[.339,.301,.291,.315,.296,.318,.307,.301,.299,.313,.312,.307]
 const radii31=[.034,.038,.041,.037,.041,.037,.039,.037,.041,.038,.038,.04]
 const foil31=[0x365c4c,0x7c222f,0xbc9147,0x712c34,0xae9b61,0x282124,0x731427,0x25514d,0x4e3833,0xd0c3a3,0x75151b,0x29272b]
 const paper31=slot=>[slot%6*160,floor(slot/6)*204,156,200]
 const lining31=[.71,.03,.027,0],glass31=[.116,.104,.067,2]
 function bottle9(x,y,z,slot,turn,small=false,back=false){
  let tall=min(heights31[slot],compact?.319:.341)*(small?.913:1)
  let r=radii31[slot],type=[0,2,1,2,1,2,2,0,1,0,2,1][slot]
  const c=[0x303e17,0x3d1b1c,0x825021,0x22191c,0x746324,0x271e22,0x321920,0x637027,0x42241b,0x807834,0x34181a,0x261a1a][slot]
  const h=tall*[.50,.556,.671][type],l=foil31[slot]
  const slope=type===0?.81:type===1?.83:.96
  const n=back?8:12
  imprint(x,y,z,min(.104,2.64*r),.112,0x987452,oak)
  const rows=[[.82*r,0,.16],[.969*r,.004,.36],[r,.011,.58],[r,.028,1.16],[r,h,1.13],
   [slope*r,h+.046*tall,1.39],[.017,tall*(type===0?.71:type===1?.758:.779),1.14],[.013,tall*.816,.85],[.013,tall*.906,.66]]
  turned(x,y,z,rows,n,c,glass31)
  // A thin bevel at the cap and a separate raised neck wire or foil edge.
  const stop=tall*(type===0?.815:.849)
  turned(x,y,z,[[.014,stop,.66],[.014,tall-.018],[.0157,tall-.015],[.0157,tall-.002],[.014,tall],[.0001,tall]],back?7:10,l,metallic)
  if(!back){
   const ribbon=slot%2?0x72242a:0xe4cc86
   turned(x,y,z,[[.0144,stop+.002],[.0144,stop+(type===1?.010:.006)]],9,ribbon,bright9)
   if(type===0||slot===2)turned(x,y,z,[[.0161,tall-.016],[.0161,tall-.012]],10,0xf3d9a1,bright9)
  }
  let base=[.032,.037,.051][type],height=tall*[.352,.316,.386][type]
  const span=[1.245,1.381,1.191][type]
  turn+=.131*sin(x*14.9+z*19.34+slot)
  const art=paper31(slot),q=r+.001
  turned(x,y+base,z,[[q,0,.763],[q,height]],back?7:11,0xffffff,ink,turn-span,turn+span,art)
  if(!back&&type!==2){
   // Metallic overprint follows the curved label rather than the window.
   const level=y+base+.146*height
   turned(x,level,z,[[q+.0007,0],[q+.0007,.00185]],9,0xc9ab68,bright9,turn-span*.58,turn+span*.58)
  }
 }

 // Folded paperboard. The upper seam, manufacturer's side strip, and a
 // real recess between the lid and box stay in the display's shared batch.
 function carton31(x,y,z,slot,height,tint,style){
  const w=.11,D=.103,frontZ=z+D*.5,brass=style%2?0xc49855:0xe0c987
  imprint(x,y,z,.144,.141,0x987452,oak)
  box9(x,y+height*.5,z,w,height,D,tint,lining31)
  const left=x-w*.5-.00045,t=y+height
  const face=[left,y+.044,z-.025]
  quad([face,[left,y+.044,z+.027],[left,y+.184,z+.027],[left,y+.184,z-.025]],0xe9d9be,ink,[1419,1035,87,155])
  front(x,y+height*.541,frontZ+.001,.088,.121,0xffffff,ink,paper31(slot))
  front(x,y+.029,frontZ+.001,.108,.0034,brass,metallic)
  front(x,y+.032,frontZ+.001,.108,.0014,0x473528,oak)
  if(style%3===0){
   // Narrow cloth tie and metal end, offset from the illustrated panel.
   front(x+.047,y+height*.5,frontZ+.0015,.009,height,0x9e6141,lining31)
   top(x+.047,t+.0007,z,.009,D,0xad6846,lining31)
   front(x+.047,t-.031,frontZ+.002,.011,.013,brass,metallic)
  }
  box9(x,t-.017,z,.114,.035,.106,tint,oak)
  front(x,t-.032,frontZ+.002,.113,.004,brass,metallic)
  top(x,t+.001,z-.012,.109,.0015,0x36252a,lining31)
 }

 function cradle31(x,y,z,slot){
  // A lined single-bottle gift case. Both upright leaves are hinged
  // outside the opening, folded back to leave the glass fully visible.
  const H=heights31[slot]+.035,d=.108,w=.138
  box9(x,y+H*.5,z-.055,w,H,.013,0x41292b,oak,grain)
  front(x,y+H*.5,z-.047,.12,H-.013,0xab8f67,lining31,null,[.16,.15,.74,.84])
  for(const side of [-1,1]){
   const U=x+side*.064
   box9(U,y+H*.5,z,.011,H,d,walnut,oak,grain)
   front(U,y+H*.5,z+.055,.006,H,0xb69157,metallic)
   const a=U+side*.004,b=U+side*.057
   quad([[a,y,z+.057],[b,y,z+.08],[b,y+H,z+.08],[a,y+H,z+.057]],0x915c39,oak,grain,[.41,.64,.96,.68])
   for(const j of [.062,H-.062])box9(a,y+j,z+.057,.014,.025,.007,0xcba662,metallic)
  }
  box9(x,y+.01,z,.121,.02,d,veneer,oak,grain)
  box9(x,y+H-.006,z,.12,.012,d,veneer,oak,grain)
  const h=heights31[slot]
  for(const s of [-1,1])box9(x+s*.038,y+h*.878,z-.004,.042,.027,.087,0x946941,oak)
  bottle9(x,y+.02,z,slot,-.126,false,true)
  front(x,y+.017,z+.06,.029,.012,0xb7a067,metallic)
 }

 function step31(X,y,pitch,step,slot,t,side){
  const wood31=side>0?0x966846:0x764b36,T=y+step
  box9(X,y+step*.5,-.35,pitch-.005,step,.186,wood31,oak,grain)
  top(X,T+.0003,-.35,pitch-.005,.186,0x987452,oak,null,[1,1,.674,.674])
  front(X,y+.011,-.256,pitch-.007,.022,0x563c2c,oak,null,[.31,.32,.93,.94])
  front(X,T-.016,-.255,pitch-.005,.006,0xdebd76,metallic)
  for(const s of [-1,1]){
   const x=X+s*(pitch*.5-.019)
   front(x,y+step*.5,-.256,.019,step-.003,0x734f39,oak,null,[.66,.64,1,1])
   for(const k of [.024,step-.031])front(x,y+k,-.255,.005,.005,0xc09c6e,bright9)
  }
  if(step>.205){
   front(X,y+.12,-.256,pitch-.047,.003,walnut,oak)
   front(X,y+.123,-.256,pitch-.047,.002,0x9b7352,oak)
   box9(X,T-.064,-.253,.13,.034,.009,0x332420,lining31)
   front(X,T-.073,-.248,.122,.005,0x9a7353,oak)
  }
  const shade=side>0?[0x29423a,0x965e3b,0x40312b,0x673333]:[0x532638,0x3e3331,0x60382e,0x31262b]
  if(pitch>.426&&t%3===2){
   const orient=t%2?-1:1
   cradle31(X+orient*.063,T,-.35,slot)
   carton31(X-orient*.139,T,-.342,slot,.341,shade[t%4],t)
  }else if(pitch>.397&&t%3===1){
   const mid=X-.061
   box9(mid,T+.017,-.347,.232,.034,.143,walnut,oak,grain)
   for(let j of [-1,1])bottle9(mid+j*.052,T+.034,-.346,slot,j*.141,false,true)
   const x=X+.125
   box9(x,T+.08,-.365,.116,.16,.023,walnut,oak)
   box9(x,T+.007,-.348,.124,.014,.099,walnut,oak)
   front(x,T+.087,-.352,.099,.128,0xffffff,ink,paper31(slot))
   front(x,T+.152,-.351,.099,.003,0xcfb064,metallic)
  }else{
   const count=min(3,max(1,floor(pitch/.135)))
   for(let j=0;j<count;j++){
    const U=X+(j+.5-count*.5)*.127
    if(j===1)bottle9(U,T,-.349,slot,.05,false,true)
    else carton31(U,T,-.344+.012*cos(t+j),slot,.331+.007*(t%3),shade[(j+t)%4],j+t)
   }
  }
  const count=max(1,min(4,floor((pitch-.04)/.106)-(t%3===0||t%4===3?1:0)))
  const pitch31=min(.115,(pitch-.03)/count)
  for(let j=0;j<count;j++){
   const x=X+(j+.5-count*.5)*pitch31
   const level=t%4===3&&j===count-1?.069:t%3===1&&j<2?.038:0
   const z=-.154+.026*sin(t*1.47+j*2.04)
   if(level){
    const d=pitch31-.005
    box9(x,y+level*.5,z,d,level,.119,veneer,oak,grain)
    front(x,y+level-.008,z+.06,d,.003,0xba955d,metallic)
   }
   bottle9(x,y+level,z,slot,.297*cos(2*j+t),t%5===1)
  }
  price(X,y-.028,-.049,slot)
 }
