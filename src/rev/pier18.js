// One full-height texture per elevation. No vertical repetition. A narrow
// soot run begins exactly at the metal lap above it or at a sill corner.
function precast18(stack,rngSeed){
 let seed=rngSeed
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 let map=textureCanvas(768,stack?1400:512,(g,w,h)=>{
  const pixels=g.createImageData(w,h),a=pixels.data
  let i=0
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const noise=188+26*(rnd()+rnd()+rnd()-1.5)+(rnd()<.025?-37:0)
   a[i++]=noise+2;a[i++]=noise;a[i++]=noise-4;a[i++]=255
  }
  g.putImageData(pixels,0,0)
  for(let k=0;k<730;k++){
   let r=7+44*rnd(),x=w*rnd(),y=h*rnd()
   const bloom=g.createRadialGradient(x,y,0,x,y,r)
   bloom.addColorStop(0,k%3?'rgba(85,71,56,.063)':'rgba(240,235,205,.106)')
   bloom.addColorStop(1,'rgba(164,154,147,0)')
   g.fillStyle=bloom;g.fillRect(x-r,y-r,r*2,r*2)
  }
  function leak(x,y,span,height,load){
   for(let j=0;j<14;j++){
    const d=height*(.16+.92*rnd())*(j===2?1.43:1)
    const u=x+span*(rnd()+rnd()-1),w=(.043+.35*rnd())*span
    let grad=g.createLinearGradient(u,y,u,y+d)
    grad.addColorStop(0,'rgba(65,54,40,'+(.14*load)+')')
    grad.addColorStop(.23,'rgba(84,70,52,'+(.082*load)+')')
    grad.addColorStop(1,'rgba(138,134,124,0)')
    g.fillStyle=grad;g.fillRect(u,y,w,d)
   }
  }
  if(stack){
   const pos=stack*w
   for(let j=0;j<7;j++){
    const y=(j+1)*200-.558*200/3.59
    for(let s of [-1,1])leak(pos+s*35,y,8+6*rnd(),36+69*rnd(),.66+rnd()*.55)
    // Small patches of spalled edge, occasional repaired joints.
    for(let n=0;n<13;n++){
     const a=rnd()*w,b=(j+1)*200-rnd()*4.8
     if(abs(a-pos)<57)continue
     g.fillStyle=n%3?'#5d483522':'#e6e3de40'
     g.fillRect(a,b,3+rnd()*34,1.2+rnd()*3.61)
     if(n===3||n===7)leak(a,(j+1)*200,12,18+42*rnd(),.3)
    }
   }
  }
  for(let i=0;i<39;i++)leak(rnd()*w,0,4+19*rnd(),22+rnd()*173,.22+.45*rnd())
  // Fine off-axis cracks in the cement. Keep the opening centres clear.
  for(let k=0;k<17;k++){
   let x=rnd()*w,y=rnd()*(h-90)
   if(stack&&abs(x-w*stack)<89)continue
   g.beginPath();g.moveTo(x,y)
   const slope=rnd()-.5
   for(let j=0;j<19;j++){
    x+=slope*6+(rnd()-.5)*6;y+=3*rnd()
    g.lineTo(x,y)
   }
   g.strokeStyle='#34271b66';g.lineWidth=.56+rnd()*.48;g.stroke()
  }
 })
 map.wrapT=map.wrapS=T.RepeatWrapping;map.anisotropy=4
 return standard(0xffffff,.94,.011,{map,vertexColors:true,normalMap:tex.concrete_nor??null,normalScale:new T.Vector2(.086,.086)})
}
const podium18=precast18(0,75484),southEnd18=precast18(.463,22702),northEnd18=precast18(.581,73307)
// 157/1. The oblique 2020 view shows an almost continuous, pale end
// return with one vertical stack of stair lights. The two end returns
// are assumed to share its finish. Keep the surveyed footprint.
function stairReturn18(e,id,base,step,h,frame){
 const {face,b,p,panel,recess,pane,len}=e
 const x=len*(id===5?.463:.581), w=1.236, wh=1.937, L=x-w/2,H=x+w/2
 const grey=0x736b61,lead=0x49433c
 // Continuous aggregate across both horizontal and vertical cuts.
 function patch(a,l,c,r,d,shade){
  face(id===5?southEnd18:northEnd18,[[a,l,0],[c,l,0],[c,r,0],[a,r,0]],shade,
   [a/len,(l-base)/(h-base),c/len,(r-base)/(h-base)],[.91,.914,.944,.942])
 }
 for(let k=0;k<7;k++){
  const start=base+k*step,y=start+.558,top=start+step,mid=y+wh/2
  const joints=[0,L*.49,L,H,H+(len-H)*.5,len]
  for(let j=0;j<5;j++){
   const a=joints[j],r=joints[j+1],d=(j*17+k*11+id*.41)%13
   let tone=C(id===5?0xc0b9ae:0xbcb3a9).multiplyScalar(.974+.038*sin(3.28*d+.7*k))
   if(j!==2)patch(a,start,r,top,d*.21,tone)
   else{
    patch(a,start,r,y,d*.21,tone)
    patch(a,y+wh,r,top,d*.21,tone)
   }
   if(j===1||j===4)panel(a-.012,start,.005,.022,step,0x736e69,officeEnamel)
   panel(a,start,.006,r-a,.019,0x7f7976,officeEnamel)
  }
  recess(x,mid,0,w,wh,-.232,grey)
  const pale=(k*3+id)%5,paint=[0xbdb7a6,0xccc8bb,0x88857d,0xb4b4ab,0xa2a198][pale]
  pane(x,mid,-.224,w,wh,28,.85,C(0x8293a1).multiplyScalar(.17+.057*pale),.091,.94)
  const mull=x+(pale<2?-.113:.019),barY=y+(pale===2?1.246:1.431)
  for(let side of [-1,1]){
   b(x+side*(w/2-.042),mid,-.169,.085,wh,.107,paint,frame,1)
   b(x,mid+(wh/2-.045)*side,-.163,w,.096,.107,paint,frame,1)
  }
  b(mull,mid,-.156,.065,wh,.138,paint,frame,1)
  b(x,barY,-.161,w,.071,.137,paint,frame,1)
  if(pale===2||pale===0){
   // Replaced sash with an inset rubber gasket around the opening leaf.
   for(let u of [mull+.061,H-.103])b(u,(y+.067+barY)*.5,-.134,.04,barY-y-.086,.114,0xb6b1a2,frame,1)
   b(mull+.119,mid,-.104,.017,.155,.061,lead,metal,1)
  }
  b(x,y-.035,-.02,w+.102,.069,.473,0x706d68,metal,1)
  b(x,y-.082,.203,w+.091,.049,.031,0x555148,metal,1)
 }
 for(let u of [.081,len-.081]){
  b(u,(h+base)*.5,.048,.16,h-base,.135,0x96897f,patinated)
  b(u,h+.314,.075,.215,.088,.224,lead,metal)
 }
 // Galvanized parapet flashing with lap seams. Match the taller fin
 // at the front. Include a discreet roof conductor and fixings.
 const forward=id===9?0:len
 b(len/2,h+.187,.17,len+.03,.11,.283,0xa69d8d,patinated)
 for(let k=0;k<6;k++){
  const u=len/6*(k+.5)
  b(u,h+.284,.109,len/6-.024,.071,.395,k===2?0x645e57:0x514c48,metal)
 }
 b(forward,h+.473,.021,.267,.411,.294,grey,patinated)
 for(let s of [.214,.691,.894])bar(p(len*s,-.19,h+.241),p(len*s,-.19,h+.647),.022,lead,metal,1)
 bar(p(len*.214,-.19,h+.607),p(len*.894,-.19,h+.607),.014,lead,metal,1)
}
// Office details on the less documented west-facing courtyard side.
// Keep the regular bay rhythm and vary fittings by office group.
function officeRear18(e,id,j,k,x,lo,ww,wh,g){
 const {len,p,b,panel}=e
 const h=(k*23+id*17+floor(j/3)*19+j*k*3)%43
 const blind=[0xc6c8bc,0xaba699,0x778993,0xb1aa9d,0xa6a099]
 if(h%4===0||h===3||h===21){
  const height=.271+.289*(h%6),t=lo+wh-height
  panel(x-ww*.454,t,g+.009,ww*.908,height-.07,blind[h%5],office,[.61,.627,.47,.46])
  for(let n=0;n<height-.11;n+=.084)
   panel(x-ww*.449,t+n,g+.011,ww*.898,.017,0x696359,office)
 }
 if(h%6===2)b(x+.467,lo+wh*.51,g+.024,.048,wh-.137,.054,0xc6c1b3,mat,1)
 if((h===5||h===33||h===30||h===19)&&x<len-1.18&&k>0){
  const seed=archSeed
  aircon(e,x+.163,lo-.466,.04)
  archSeed=seed
  bar(p(x-.178,.23,lo-.423),p(x-.281,.059,lo-.081),.029,0x9a9081,mat,1)
 }
 if(j>0){
  panel(x-len/Math.round(len/2.14)*.5-.011,lo-.625,.011,.023,3.59,0x7b7060,officeEnamel)
 }
}
