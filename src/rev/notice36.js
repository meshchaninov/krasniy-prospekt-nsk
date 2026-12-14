// Unbranded notices. These are sample text and paper placement, not
// transcriptions. All paint is produced in the sign atlas at source size.
const announcements=Array.from({length:3},(_,mode)=>plaque(454,482,(g,w,h)=>{
 let seed=14486+137*mode
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const paint=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 paint(0,0,w,h,['#465755','#6e655a','#3b4d55'][mode])
 paint(0,0,w,47,'rgba(21,25,24,.41)')
 typeLine(g,'ОБЪЯВЛЕНИЯ',w*.5,23,24,w-51,'#e6ded0')
 for(let i=0;i<850;i++)paint(w*r(),h*r(),1+r()*4,1+r()*2,'rgba(241,237,196,.17)')
 for(let i=0;i<18;i++)paint(13+(w-26)*r(),53+(h-75)*r(),7+23*r(),4+31*r(),r()<.5?'#bcb4a2':'#968d7c')
 for(let i=0;i<6;i++){
   if(mode===i-3)continue
   const k=(i+mode*2)%6
   let height=[191,172,142,156,201,166][k]
   g.save()
   g.translate(18+143*(i%3)+r()*11,52+floor(i/3)*207+8*r())
   g.rotate((r()-.5)*.137)
   paint(2,4,132,height,'#2b302d')
   paint(0,0,132,height,['#dcdbd0','#d3dbe0','#cfc2ae','#cccac0','#ebe7da','#c9d3c3'][k])
   const ink=k===1?'#783e35':'#2c393e'
   typeLine(g,['УВАЖАЕМЫЕ ЖИЛЬЦЫ!','СОБРАНИЕ','ГРАФИК УБОРКИ','ДОМОФОН','ВАЖНО','БЕРЕГИТЕ ТИШИНУ'][k],66,20,11,119,ink)
   paint(8,30,116,1.5,ink)
   let body=['Просим закрывать дверь','Повестка общего собрания','Лестничные площадки','При вызове квартиры','Показания счётчиков','Уважайте соседей'][k]
   typeLine(g,body,66,43,9,118,ink,'normal')
   if(k===2){
     for(let j=0;j<5;j++)paint(9+j*28,57,1,69,'#545858')
     for(let j=0;j<=6;j++)paint(9,57+j*11.5,112,1,'#545858')
   }
   for(let y=58;k!==2&&y<height-17;y+=8){
     const end=122-r()*(r()<.22?56:8)
     for(let x=10;x<end;){let l=4+r()*18;paint(x,y,min(end-x,l),2+r(),'rgba(45,53,52,.76)');x+=l+2.5}
   }
   if(k===4||k===1){
     g.strokeStyle='#456289';g.lineWidth=1.44
     g.beginPath();g.arc(101,height-23,13,0,TAU);g.stroke()
     g.beginPath();g.arc(101,height-23,10,0,TAU);g.stroke()
   }
   for(let x of [7,124]){paint(x,3,4,4,'#37332e');paint(x,3,2,2,'#ebe2c0')}
   g.restore()
 }
}))
const keypad36=plaque(192,266,(g,w,h)=>{
 g.fillStyle='#454742';g.fillRect(0,0,w,h)
 for(let j=0;j<12;j++){
   const x=34+(j%3)*62,y=34+floor(j/3)*66
   g.fillStyle='#171b1a';g.beginPath();g.arc(x,y,27,0,TAU);g.fill()
   const c=g.createLinearGradient(x,y-22,x,y+17)
   c.addColorStop(0,'#d4cdb5');c.addColorStop(1,'#817e74');g.fillStyle=c
   g.beginPath();g.arc(x,y-1,21,0,TAU);g.fill()
   typeLine(g,'123456789С0В'[j],x,y,29,34,'#151919')
 }
})
function intercom36(e,x){
 const {p,b,decal,panel}=e
 // Gasket and number pad, anodised cover, perforated speaker and
 // recessed contact ring. The glazing over the display is inset.
 b(x,1.574,.229,.143,.193,.012,0x282928,patinated,1)
 decal(x,1.574,.237,.134,.183,keypad36)
 b(x,1.781,.227,.132,.06,.019,0x353635,patinated,1)
 b(x,1.781,.237,.111,.042,.004,0x0f1c19,mat,1)
 for(let l=0;l<4;l++)b(x+(l-1.5)*.021,1.781,.24,.012,.002,.002,0x884738,mat,2)
 for(let j=0;j<5;j++)panel(x-.053,1.833+j*.009,.227,.106,.004,0x33322c,office)
 for(let s of [-1,1]){
   for(let h of [1.475,1.87])bar(p(x+s*.084,.223,h),p(x+s*.084,.229,h),.006,0x434037,metal,2)
   b(x+s*.096,1.678,.226,.006,.429,.012,0x6d6962,metal,2)
 }
 bar(p(x,.225,1.71),p(x,.237,1.71),.032,0x454039,metal,1)
 bar(p(x,.237,1.71),p(x,.243,1.71),.024,0x9a998d,metal,1)
 bar(p(x,.243,1.71),p(x,.244,1.71),.016,0x363733,mat,1)
}
