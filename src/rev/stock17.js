// Keep the same product categories across each storefront. Different
// sections show a long rack, a tall feature case, an aisle, the checkout,
// or a cold cabinet. No effect on global traffic and pedestrian seeds.
function stockPlan17(e){
 const [i,k,j,labels]=e.bay||[0,0,0,[]],key=i+'/'+k
 if(key==='36/1')return [0,3,2,1,4][j]??0
 if(key==='7/5')return j===9?4:1
 if(key==='7/6')return 2
 if(key==='6/1')return ({7:0,8:1,9:3,10:1,11:2})[j]??0
 if(key==='4/3')return j===3?4:1
 if(key==='30/4')return j===8?1:j===9?2:3
 const code=labels?.[j]
 return ({ma:3,mf:0,kl:3,blz:4,wh:0,kw:1,so:2,mrra:0})[code]??0
}
// A single set of category illustrations printed into the existing atlas.
// Only the featured wall uses a graphic. Cases and products remain separate
// from the wall, with shadows and view-dependent occlusion in front of it.
let categorySheets17
function categorySheet17(which){
 if(!categorySheets17)categorySheets17={}
 if(categorySheets17[which])return categorySheets17[which]
 return categorySheets17[which]=plaque(290,402,(g,w,h)=>{
  const bg=['#453136','#315f3c','#315773','#343d4c'][which]
  g.fillStyle=bg;g.fillRect(0,0,w,h)
  g.lineWidth=2;g.strokeStyle='#ffffff4f';g.strokeRect(8,8,w-16,h-16)
  function ellipse(x,y,a,b,colour,phi=0){
   g.fillStyle=colour;g.beginPath();g.ellipse(x,y,a,b,phi,0,TAU);g.fill()
  }
  ellipse(142,196,122,122,'#ffffff10')
  if(which===3){
   for(let i=0;i<2;i++){
    g.save();g.translate(112+i*68,191+i*31);g.rotate(i?.14:-.17)
    g.fillStyle='#13181c';g.fillRect(-55,-117,110,234)
    const gradient=g.createLinearGradient(-48,-99,41,119)
    gradient.addColorStop(0,i?'#557eaa':'#9e4b62');gradient.addColorStop(1,i?'#312442':'#472f51')
    g.fillStyle=gradient;g.fillRect(-50,-111,100,222)
    for(let j=0;j<6;j++)ellipse(4+j,16,41-4*j,62-6*j,'#ffffff1a',-.45)
    g.fillStyle='#151618';g.fillRect(-17,-113,34,7)
    g.fillStyle='white';g.fillRect(-18,101,36,2)
    g.restore()
   }
  }else if(which===1){
   for(let j=0;j<6;j++){
    const x=[81,174,150,68,220,145][j],y=[161,118,204,244,213,273][j]
    ellipse(x+8,y+9,45,44,'#11170e7a')
    ellipse(x,y,45,44,['#c5412e','#cd9433','#bdae43','#b83d32','#85312e','#d5892a'][j])
    ellipse(x-12,y-19,17,9,'#fff6bc55',-.59)
    ellipse(x+10,y-41,19,8,'#728946',-.56)
   }
  }else{
   g.strokeStyle='#dabf88';g.lineWidth=2
   for(let i=0;i<4;i++)for(let j=0;j<4-i;j++){
    g.beginPath();g.arc(144+41*(j-(3-i)*.5),154+36*i,19,0,TAU);g.stroke()
   }
   ellipse(115,110,34,14,'#aa8855',.42)
   ellipse(177,103,36,17,'#ddbe81',-.55)
   for(let j=0;j<5;j++){
    g.beginPath();g.moveTo(32,295+j*5);g.quadraticCurveTo(96,301+j*5,258,261+j*7);g.stroke()
   }
  }
  typeLine(g,['ВИНО','ФРУКТЫ','МОЛОКО','СМАРТФОНЫ'][which],144,355,28,245,'#faefdd')
 })
}
