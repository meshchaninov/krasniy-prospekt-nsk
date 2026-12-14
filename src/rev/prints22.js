// Print layouts share the existing diffuse atlas. Keep the shop's visual
// identity separate from geometry, so the same posters also fit a table stand.
function tile22(g,index,x,y,w,h){
 const source=tex.catalogue.image,size=source.width/4
 const width=(size-9)*min(1,w/h),height=(size-9)*min(1,h/w)
 g.drawImage(source,(index%4+.5)*size-width/2,(floor(index/4)+.5)*size-height/2,width,height,x,y,w,h)
}
function print22(code){
 const [name,id,color,hours,a,b]=outlets[code]
 const index=({mf:0,ma:1,su:2,go:3,sr:4,du:5,rh:5,fr:6,pp:6,hb:6,tt:6,sv:8,ko:8,ac:8,vl:9,sk:9,bk:9,fl:10,bu:10,ct:11,mrra:12,kl:12,la:13,mk:14,lp:14,po:15})[code]??(id===5?7:-1)
 const large=code==='mf'||code==='ma',w=large?304:160,h=large?428:225
 const white='#fcf8ee'
 return plaque(w,h,g=>{
  g.scale(w/160,h/225)
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
  const text=(str,y,size,c=white,x=80,width=144,font='bold',face='Arial')=>typeLine(g,str,x,y,size,width,c,font,face)
  const pic=(l,t,w,h)=>tile22(g,index,l,t,w,h)
  const circle=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
  const line=(y,c)=>rect(12,y,136,1,c)
  const silk='#eae3d6'
  rect(0,0,160,225,color)
  if(large){
   const green=code==='mf'
   const dark=green?'#211031':'#be0016'
   rect(0,0,160,225,dark)
   pic(0,41,160,161)
   const fade=g.createLinearGradient(0,40,0,73)
   fade.addColorStop(0,dark);fade.addColorStop(1,dark+'00')
   rect(0,40,160,34,fade)
   rect(0,193,160,33,green?'#008849':'#f7eeea')
   text('Смартфоны',22,22)
   text(green?'и аксессуары':'и планшеты',42,17,green?'#cff469':white,80,143,'normal')
   if(green){
    circle(45,209,9,white)
    rect(43,201,1.2,9,color);rect(38,209,6,1.1,color);rect(38,209,1.2,5,color)
    for(let j=0;j<3;j++)circle(46+j*2.5,208,.82,color)
   }else rect(54,202,14,14,color)
   text(name,210,15,green?white:color,green?92:87)
  }else if(id===14){
   pic(0,0,160,160)
   const band=code==='su'?'#811120':'#efe8d9'
   const ink=code==='su'?white:'#503523'
   rect(0,158,160,67,band)
   rect(0,157,160,1.5,'#c7a776')
   text(code==='su'?'Бриллианты':'Золото',179,21,ink,80,137,'normal','Georgia')
   text(name,207,12,ink)
   line(194,'#d7b572')
  }else if(code==='sr'){
   rect(0,0,160,225,'#2a201e')
   pic(7,7,146,146)
   text('Коллекция',174,21,'#f5dcb7',80,135,'italic','Georgia')
   text('СУМОК И АКСЕССУАРОВ',194,9)
   text(name,213,9,'#dab073')
  }else if(index===7){
   rect(0,0,160,225,silk)
   text(name,20,18,color)
   pic(0,40,160,131)
   rect(0,166,160,59,color)
   text(a,184,15);text(b,204,16)
  }else if(index>=0){
   const seed=code.charCodeAt(1)+code.charCodeAt(0)*13
   if(seed%3===1||index===5){
    const pale=index===5?'#fff0d6':white
    rect(0,0,160,225,pale)
    text(name,20,18,color,80,136,'bold','Georgia')
    pic(6,38,148,135)
    text(a+' '+b,197,14,'#382220')
    line(211,color)
   }else if(seed%3===0){
    pic(0,0,160,183)
    rect(0,122,160,63,'#160d09b0')
    text(a,143,18);text(b,164,18)
    rect(0,181,160,2,white)
    text(name,203,17)
   }else{
    text(a,22,17);text(b,42,18)
    pic(0,61,160,164)
    rect(9,184,142,31,white);text(name,200,15,color,80,128)
   }
  }else if(id===0||id===15){
   // Pharmacy crosses, appointment counters and clinic notices.
   const pharmacy=id===0
   rect(0,61,160,164,white)
   text(name,30,21)
   g.save();g.translate(80,109)
   if(pharmacy){
    circle(0,0,38,color)
    rect(-8,-25,16,50,white);rect(-25,-8,50,16,white)
   }else{
    g.strokeStyle=color;g.lineWidth=4;g.beginPath();g.arc(0,0,34,0,TAU);g.stroke()
    rect(-2,-24,4,25,color);g.rotate(-.74);rect(-2,-1,4,22,color)
   }
   g.restore()
   text(a,173,17,color);text(b,194,16,color)
   line(211,color)
  }else if(id===3||code==='ab'){
   for(let i=0;i<16;i++)circle(172,90+i*6,50+i*2,'#ffffff08')
   text(name,25,18)
   g.save();g.translate(80,98);g.rotate(-.2)
   g.fillStyle=white;g.beginPath();g.roundRect(-57,-36,114,72,6);g.fill()
   rect(-46,-18,19,14,'#bc9854')
   for(let j=0;j<4;j++)rect(-46+j*23,12,19,3,color)
   circle(32,-16,9,color);circle(40,-16,9,'#e8955abe')
   g.restore()
   text(a,171,15);text(b,190,17)
   line(209,white)
  }else{
   // Type-only prints for other retailers. Never copy a room into a poster.
   rect(6,6,148,213,white);rect(8,8,144,209,color)
   text(name,41,17)
   line(72,'#ffffff80')
   text(a,104,21);text(b,129,20)
   line(158,'#ffffff80')
   text(hours,190,13,white,80,124,'normal')
  }
  // Hems pick up a narrow dark lip in the retaining clips.
  const shade=g.createLinearGradient(0,0,0,225)
  for(const [s,c] of [[0,'#12100c60'],[.024,'#201c1700'],[.945,'#201c1700'],[1,'#21151047']])shade.addColorStop(s,c)
  rect(0,0,160,225,shade)
 })
}

