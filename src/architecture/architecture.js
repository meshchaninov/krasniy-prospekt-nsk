// Facade survey, metre units. Positive local depth points out into the street.
const retail=[standard(0x647783,.22,.23)]
let clockTick
{
let archSeed=78231
const R=()=>((archSeed=(Math.imul(archSeed,1664525)+1013904223)>>>0)/4294967296), get=a=>a[floor(R()*a.length)]
const render=concrete.clone()
render.vertexColors=true
render.customProgramCacheKey=()=>'mineral-roughcast-4'
render.onBeforeCompile=s=>{
 s.uniforms.soot={value:noise}
 s.vertexShader='varying vec3 plasterPosition;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nplasterPosition=position;')
 s.fragmentShader='uniform sampler2D soot; varying vec3 plasterPosition;\n'+s.fragmentShader.replace('#include <map_fragment>',`
 #include <map_fragment>
 vec2 stone=vMapUv;
 vec4 damp=texture2D(soot,stone*vec2(.31,.124));
 float run=texture2D(soot,stone*vec2(2.6,.088)).r;
 float deposit=smoothstep(.34,.69,damp.g)*smoothstep(.34,.65,run);
 vec3 grain=texture2D(map,stone*3.13).rgb;
 diffuseColor.rgb*=mix(vec3(1.0),vec3(.64,.61,.56),deposit)*(.80+.52*damp.a)*(.84+.49*grain);
 float salt=(1.-smoothstep(.14,.96,plasterPosition.y+.64*(damp.r-.48)));
 diffuseColor.rgb*=1.-salt*.47;
 if(plasterPosition.y<4.6){
   float course=plasterPosition.y/.459;
   float dx=clamp(fwidth(course),.001,.43);
   float joint=1.-smoothstep(.0,.022+dx,abs(fract(course+.49)-.5));
   float bevel=1.-smoothstep(.0,.022+dx,abs(fract(course+.458)-.5));
   diffuseColor.rgb*=1.+(.24*bevel-.43*joint)*(1.-smoothstep(.03,.28,dx));
 }
 `)
}
const windowGlass=standard(0x172532,.16,.08,{envMapIntensity:1.36,vertexColors:true})
windowGlass.customProgramCacheKey=()=>'street-glass-5'
windowGlass.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{domestic:{value:tex.rooms},commercial:{value:tex.interiors},soot:{value:noise}})
 const vary='varying vec2 pane; varying vec4 desc; varying vec3 rays;\n'
 s.vertexShader=vary+'attribute vec4 opening; attribute vec3 tangentX;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 pane=uv;desc=opening;
 vec3 direction=position-cameraPosition;
 rays=vec3(dot(direction,tangentX),direction.y,-dot(direction,normal));
 `)
 s.fragmentShader=vary+'uniform sampler2D domestic,commercial,soot;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 // Compute first hit on an inset room box. Atlas tiles include the back wall and furnishings.
 vec2 offset=rays.xy/max(rays.z,.0001)/desc.zw;
 vec2 intercept=mix(vec2(0.),vec2(1.),step(vec2(0.),offset));
 vec2 hit=(intercept-pane)/(offset+vec2(0.0000001));
 float reach=min(desc.y,min(hit.x,hit.y));
 vec2 projected=pane+offset*max(0.,reach);
 float edge=smoothstep(0.,.015,min(min(pane.x,pane.y),min(1.-pane.x,1.-pane.y)));
 float wall=1.-smoothstep(.0,.06,desc.y-reach);
 vec2 sampleAt=mix((pane-.5)*.9+.5,projected,.63);
 sampleAt=mix(sampleAt,(sampleAt-.5)*.94+.5,1.-wall);
 vec3 insideLight;
 float tileId=floor(desc.x+.5);
 if(tileId<12.){
  vec2 s=(vec2(mod(tileId,4.),floor(tileId/4.))+.025+.95*sampleAt)/vec2(4.,3.);
  insideLight=texture2D(domestic,s).rgb*1.45;
 }else{
  float index=tileId-12.;
  vec2 s=(vec2(mod(index,3.),5.-floor(index/3.))+.015+.97*sampleAt)/vec2(3.,6.);
  insideLight=texture2D(commercial,s).rgb;
 }
 vec2 drops=pane*desc.zw;
 vec4 grime=texture2D(soot,drops*.55);
 float wetTracks=smoothstep(.49,.79,texture2D(soot,drops*vec2(2.,.09)).r);
 float fresnel=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
 float smudge=.78+.30*grime.b+.054*wetTracks;
 outgoingLight=(outgoingLight*vec3(.86,1.02,1.1)*.84+insideLight*vColor.rgb*(.8-.74*fresnel)*mix(.37,1.,wall))*smudge*(.45+.55*edge);
 if(tileId>=12. && length(vViewPosition)<16.){
   // Settled beads and wash marks, attenuated before they can shimmer at distance.
   vec2 wet=drops*vec2(35.,31.);
   vec2 cellId=floor(wet),p=fract(wet)-.5;
   vec3 hash=fract(vec3(cellId.xyx)*vec3(.1031,.1030,.0973));
   hash+=dot(hash,hash.yzx+33.33);
   hash=fract((hash.xxy+hash.yxx)*hash.zyx);
   vec2 bead=(p+.65*(hash.xy-.5))*vec2(1.0,.77);
   float r=length(bead);
   float drop=(1.-smoothstep(.045,.115,r))*smoothstep(.65,.9,hash.z);
   vec3 sparkle=vec3(.87,.89,.94)*max(.0,bead.y)*2.9;
   outgoingLight=mix(outgoingLight,.72*outgoingLight+sparkle,drop*(1.-smoothstep(.01,.17,fwidth(wet.x))));
 }
 #include <opaque_fragment>`)
}
const office=standard(0xd1d8db,.29,.38,{vertexColors:true})
const signSheets=[]
// Shelf pack signs into a shared atlas, with a few pixels of bleed margin.
function plaque(w,h,paint){
 const W=2048,H=2048
 let a=signSheets.at(-1)
 if(a&&a.x+w+10>W){a.y+=a.row;a.x=0;a.row=0}
 if(!a||a.y+h+10>H){
  let ctx,tx=textureCanvas(W,H,g=>ctx=g)
  tx.anisotropy=8
  let m=standard(0xffffff,.52,.07,{map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.38,alphaTest:.44,vertexColors:true})
  a={x:0,y:0,row:0,g:ctx,m};signSheets.push(a)
 }
 let {x,y,g,m}=a
 g.save();g.translate(x+4,y+4);g.beginPath();g.rect(0,0,w,h);g.clip();paint(g,w,h);g.restore()
 a.x+=w+8;a.row=max(a.row,h+8)
 return [m,(x+4.6)/W,1-(y+3.4+h)/H,(x+3.4+w)/W,1-(y+4.6)/H]
}
function typeLine(g,text,x,y,size,width,color,font='bold',face='Arial'){
 g.fillStyle=color;g.font=font+' '+size+'px '+face;g.textAlign='center';g.textBaseline='middle';g.fillText(text,x,y,width)
}
const blueNumber=(road,num)=>plaque(448,112,(g,w,h)=>{
 g.fillStyle='#104078';g.fillRect(0,0,w,h);g.lineWidth=3;g.strokeStyle='#e3f2fd';g.strokeRect(4,4,w-8,h-8)
 g.fillStyle='#d8e7f6';g.fillRect(304,5,3,101)
 typeLine(g,road==='Красный проспект'?'КРАСНЫЙ':'ДУСИ КОВАЛЬЧУК',154,45,41,278,'white')
 typeLine(g,road==='Красный проспект'?'ПРОСПЕКТ':'УЛИЦА',154,82,19,245,'white')
 typeLine(g,num,374,57,62,121,'white')
})
const vent=plaque(264,212,(g,w,h)=>{
 g.fillStyle='#a6a298';g.fillRect(0,0,w,h)
 let c=g.createRadialGradient(132,106,0,132,106,103);c.addColorStop(0,'#111411');c.addColorStop(.76,'#474640');c.addColorStop(1,'#181c1b')
 g.fillStyle=c;g.beginPath();g.arc(132,106,103,0,TAU);g.fill()
 for(let j=0;j<4;j++){g.save();g.translate(132,106);g.rotate(j*1.57);g.fillStyle='#20201c';g.beginPath();g.ellipse(27,45,45,22,.7,0,TAU);g.fill();g.restore()}
 g.lineWidth=2;g.strokeStyle='#93958e';for(let r=7;r<104;r+=6){g.beginPath();g.arc(132,106,r,0,TAU);g.stroke()}
 for(let r=0;r<20;r++){g.beginPath();g.moveTo(132,106);g.lineTo(132+102*cos(TAU*r/20),106+102*sin(TAU*r/20));g.stroke()}
})
const fractures=Array.from({length:4},()=>plaque(208,360,(g,w,h)=>{
 let x=110,y=0
 for(;y<h;){let t=x+R()*26-13,k=y+2+R()*13;g.beginPath();g.moveTo(x,y);g.lineTo(t,k)
 if(R()<.18)g.lineTo(t+R()*58-29,k+15*R());g.lineWidth=1.2+2*R();g.strokeStyle='#4b4944';g.stroke();x=t;y=k}
}))
// Oriented quad batches, indexed once per building group. Stagger vertices for recess shadows.
const surfaces=new Map()
function buffer(m,cell){
 const key=m.id+'_'+cell
 if(!surfaces.has(key))surfaces.set(key,{m,xyz:[],rgb:[],uv:[],desc:[],tan:[],index:[]})
 return surfaces.get(key)
}
function finish(){
 for(const {m,xyz,rgb,uv,desc,tan,index} of surfaces.values()){
  const g=new T.BufferGeometry()
  for(let [name,arr,n] of [['position',xyz,3],['color',rgb,3],['uv',uv,2],['opening',desc,4],['tangentX',tan,3]])if(arr.length)g.setAttribute(name,new T.Float32BufferAttribute(arr,n))
  g.setIndex(index);g.computeVertexNormals()
  mesh(g,m,0,0,0,scene,m===render||m===office||m===windowGlass)
 }
 surfaces.clear()
}
function side(A,B){
 const e=edge(A,B),{len,a,p}=e,dx=cos(a),dz=-sin(a),at=p(.5*len,0),cell=floor(at.x/126)+'/'+floor(at.z/126)
 function face(m,P,tint=0xffffff,coords=null,light=null,params=null){
  const f=buffer(m,cell),n=f.xyz.length/3,shade=C(tint)
  for(let i=0;i<4;i++){
    let [u,y,s]=P[i],ao=light?light[i]:1
    let x=A[0]+u*dx-s*dz,z=A[1]+u*dz+s*dx
    f.xyz.push(x,y,z)
    f.rgb.push(shade.r*ao,shade.g*ao,shade.b*ao)
    if(coords)f.uv.push(coords[(i===0||i===3)?0:2],coords[i<2?1:3])
    else f.uv.push((u+A[0]*.57+A[1]*.37+s)*.24,(y+s)*.24)
    if(params){f.desc.push(...params);f.tan.push(dx,0,dz)}
  }
  f.index.push(n,n+1,n+2,n,n+2,n+3)
 }
 function panel(x,y,z,w,h,c,m=render,ao=null){
  if(w<=.001||h<=.001)return
  if(e.skin&&m===render&&z===0&&y+h>.72){
   m=e.skin
   c=C(c).lerp(C(e.wallColor),.65)
  }
  face(m,[[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]],c,null,ao)
 }
 function quad(x,y,z,w,h,m,tint,uv,params){
  face(m,[[x-w*.5,y-h*.5,z],[x+w*.5,y-h*.5,z],[x+w*.5,y+h*.5,z],[x-w*.5,y+h*.5,z]],tint,uv,null,params)
 }
 function decal(x,y,z,w,h,[m,...uv],tint=0xffffff){quad(x,y,z,w,h,m,tint,uv)}
 function pane(x,y,z,w,h,id,depth,tint,lo=0,hi=1){
  const inset=(1-(hi-lo))*.408
  quad(x,y,z,w,h,windowGlass,tint,[lo,inset,hi,1-inset],[id,depth,w/(hi-lo),h/(1-2*inset)])
 }
 function recess(x,y,z,w,h,rear,clr){
  let l=x-w*.5,r=x+w*.5,b=y-h*.5,t=y+h*.5
  for(let [u,v] of [[[l,b],[l,t]],[[l,t],[r,t]],[[r,t],[r,b]],[[r,b],[l,b]]]){
   face(render,[[...u,z],[...u,rear],[...v,rear],[...v,z]],clr,null,[.83,.30,.31,.88])
  }
 }
 return Object.assign(e,{face,panel,decal,pane,recess})
}

// Reference positions near ground-floor entrances, from OSM POIs and visual survey.
const outlets={
 rp:['RESPUBLICA',10,'#80352f','12:00 – 02:00','БАР','БИЗНЕС-ЛАНЧ'],
 cm:['ЧебурекМи',9,'#bc3d18','09:00 – 22:00','ЧЕБУРЕКИ','С СОБОЙ'],
 gp:['ГАЗПРОМБАНК',3,'#25374c','09:00 – 18:00','ОФИС','БАНКА'],
 mv:['МИЛАВИЦА',6,'#74294d','10:00 – 20:00','НОВАЯ','КОЛЛЕКЦИЯ'],
 mrra:['Мария-Ра',13,'#ab2919','08:00 – 22:00','ПРОДУКТЫ','КАЖДЫЙ ДЕНЬ'],
 eco:['ЭКОНА',0,'#157449','08:00 – 21:00','СЕТЬ','АПТЕК'],
 bj:['Белая',0,'#19765e','09:00 – 21:00','АПТЕКА','ЗАКАЗЫ'],
 mk:['Мокрый нос',8,'#e77122','09:00 – 21:00','КОРМА','ДЛЯ ПИТОМЦЕВ'],
 jd:['Японский домик',9,'#272931','10:00 – 22:00','СУШИ','И РОЛЛЫ'],
 so:['Сомелье',13,'#531f2a','10:00 – 21:00','ВИННЫЙ','МАГАЗИН'],
 soB:['Совкомбанк',3,'#103f84','09:00 – 19:00','ОБСЛУЖИВАНИЕ','ФИЗИЧЕСКИХ ЛИЦ'],
 adz:['Аджикинежаль',9,'#58332b','11:00 – 23:00','ГРУЗИНСКАЯ','КУХНЯ'],
 maxa:['Максавит',0,'#296141','08:00 – 22:00','АПТЕКА','ЗАКАЗЫ'],
 blz:['Белый замок',13,'#156799','08:00 – 21:00','МОЛОЧНАЯ','ПРОДУКЦИЯ'],
 psb:['ПСБ',3,'#2b3a6a','09:00 – 19:00','ДОПОЛНИТЕЛЬНЫЙ','ОФИС'],
 vt:['ВТБ',3,'#0657b2','09:00 – 19:00','ОБСЛУЖИВАНИЕ','ЧАСТНЫХ ЛИЦ'],
 oz:['Озерки',0,'#065f83','08:00 – 22:00','АПТЕКА','БРОНЬ ЛЕКАРСТВ'],
 or:['ОРТЕКА',15,'#09688b','09:00 – 21:00','САЛОН','ОРТОПЕДИИ'],
 op:['Оптимист',5,'#234f6f','10:00 – 21:00','САЛОН','ОПТИКИ'],
 pa:['Паралинз',5,'#146e7c','10:00 – 20:00','КОНТАКТНЫЕ','ЛИНЗЫ'],
 fr:['Форне',11,'#6c362b','09:00 – 21:00','СВЕЖАЯ','ВЫПЕЧКА'],
 su:['САНЛАЙТ',14,'#c21523','09:00 – 21:00','ЮВЕЛИРНЫЙ','МАГАЗИН'],
 la:['Лазер Лав',7,'#8f5964','10:00 – 20:00','САЛОН','КРАСОТЫ'],
 kl:['Калина-Малина',13,'#493d30','08:00 – 22:00','ФЕРМЕРСКИЕ','ПРОДУКТЫ'],
 jv:['ЖИВИКА',0,'#388945','08:00 – 22:00','АПТЕКА','НИЗКИХ ЦЕН'],
 fl:['Флора Опт',12,'#604d52','08:00 – 21:00','СВЕЖИЕ','ЦВЕТЫ'],
 wh:['БЕЛАЯ ЛОШАДЬ',13,'#3d2730','КРУГЛОСУТОЧНО','МАГАЗИН','24 ЧАСА'],
 hb:['Хлебница',11,'#653422','07:00 – 22:00','СВЕЖАЯ','ВЫПЕЧКА'],
 go:['585 ЗОЛОТОЙ',14,'#a32826','09:00 – 21:00','ЮВЕЛИРНЫЙ','МАГАЗИН'],
 du:['Дудник',11,'#9f1530','08:00 – 22:00','СВЕЖИЕ','ДЕСЕРТЫ'],
 sr:['Сумочный рай',6,'#272626','10:00 – 20:00','СУМКИ','И АКСЕССУАРЫ'],
 sb:['СБЕРБАНК',3,'#008341','09:00 – 19:00','БАНКОМАТ','24 ЧАСА'],
 od:['Очки даром',5,'#bd2421','09:00 – 21:00','ПРОВЕРКА','ЗРЕНИЯ'],
 sk:['Скоморохи',9,'#4e453c','09:00 – 21:00','ГОРЯЧИЕ','ОБЕДЫ'],
 ma:['МТС',1,'#cf0914','09:00 – 21:00','СМАРТФОНЫ','И ПЛАНШЕТЫ'],
 mf:['МегаФон',2,'#00995c','09:00 – 21:00','МОБИЛЬНАЯ','СВЯЗЬ'],
 ko:['КОФЕ',10,'#3d3632','07:30 – 22:00','КОФЕ','С СОБОЙ'],
 bk:['Большая кухня',9,'#4f332a','08:00 – 21:00','ДОМАШНЯЯ','КУХНЯ'],
 in:['ИНВИТРО',15,'#097b87','07:00 – 15:00','МЕДИЦИНСКИЕ','АНАЛИЗЫ'],
 kw:['Красное & Белое',13,'#9e1824','09:00 – 22:00','ПРОДУКТЫ','НАПИТКИ'],
 ph:['54 плюс',0,'#008864','10:00 – 19:00','АПТЕКА','54 ПЛЮС'],
 sy:['Сытый прайд',9,'#42372e','12:00 – 24:00','КАФЕ','РЕСТОРАН'],
 ct:['Читай-город',4,'#1566ac','09:00 – 21:00','КНИЖНЫЙ','МАГАЗИН'],
 cv:['Счастливый взгляд',5,'#622c54','10:00 – 21:00','САЛОН','ОПТИКИ'],
 sv:['Скуратов',10,'#333132','07:00 – 23:00','КОФЕ','С СОБОЙ'],
 po:['ПОЧТА РОССИИ',17,'#07398e','08:00 – 20:00','ОТДЕЛЕНИЕ','630049'],
 lp:['Лап Лапыч',8,'#ac5a29','09:00 – 21:00','ЗООМАГАЗИН','КОРМА'],
 ra:['Радуга',5,'#13648a','09:00 – 20:00','ОПТИКА','ПРОВЕРКА ЗРЕНИЯ'],
 rh:['Рахат',11,'#883524','09:00 – 20:00','КОНДИТЕРСКИЕ','ИЗДЕЛИЯ'],
 ak:['АКСОН',15,'#20586c','09:00 – 20:00','МЕДИЦИНСКИЙ','ЦЕНТР'],
 fi:['Фармаимпекс',0,'#32773c','07:30 – 22:00','АПТЕКА','ФАРМАИМПЕКС'],
 vl:['ВИЛКА-ЛОЖКА',9,'#bd3524','08:00 – 23:00','СЫТНЫЕ','ОБЕДЫ'],
 pp:['Пеку-пеку',11,'#af4b24','08:00 – 21:00','ГОРЯЧАЯ','ВЫПЕЧКА'],
 av:['АВТОЛЮКС',15,'#26496f','11:30 – 18:30','АВТОШКОЛА','НАБОР ГРУПП'],
 mr:['МРТ ЭКСПРЕСС',15,'#12828d','07:00 – 23:00','ДИАГНОСТИКА','ПО ЗАПИСИ'],
 ap:['АптекаПлюс',0,'#287442','09:00 – 21:00','АПТЕКА','ВЫДАЧА ЗАКАЗОВ'],
 bu:['Букет Опт',12,'#82384a','КРУГЛОСУТОЧНО','ЦВЕТЫ','24 ЧАСА'],
 tt:['Тесто-ресто',11,'#a23828','07:00 – 20:00','ПИРОГИ','С СОБОЙ'],
 gr:['Грильница',9,'#432d22','09:00 – 01:00','ГРИЛЬ','И НАПИТКИ'],
 ab:['Альфа-Банк',17,'#c21a24','09:00 – 20:00','ОФИС','БАНКА'],
 ac:['Академия кофе',10,'#393731','07:30 – 23:00','КОФЕ','С СОБОЙ'],
 st:['Суши Терра',9,'#932e2a','10:00 – 22:00','РОЛЛЫ','И СУШИ'],
 nk:['Ника',0,'#196d67','08:00 – 21:00','АПТЕКА','НИКА'],
 kc:['КАЛИНА ЦЕНТР',15,'#463936','10:00 – 21:00','ТОРГОВЫЙ','ЦЕНТР']
}
// Keys are building and clockwise outside segment indices. Empty intervals contain residential/service doors.
const fronts={
 16:{13:'- oz - - adz'},
 30:{4:'- - - soB - mk bj jd - - so - - - - - - - - - - -'},
 35:{1:'blz - maxa - - - - - - - - - - - - - - - - - - -'},
 36:{1:'mrra - - - - -'},
 54:{3:'- - - - - - psb - - - vl eco'},
 4:{1:'- op - - or kl oz - - pa - -',3:'- go - - ma - vt',5:'- - - - -',6:'- - - - jv hb fl -',7:'- wh - -'},
 5:{6:'rh - - -',7:'la fr - od sb - -',8:'- sr du -',9:'- - - - - - sk - - oz -'},
 6:{1:'- - - sy - ph - kw - - - -',2:'ma',3:'maWin',4:'mfWin',5:'mf - su - - -',7:'- ko - - - go bk',8:'- - - in'},
 7:{5:'- - ra - - - - lp - - -',6:'- - - cv - - sv ct - - - - -',7:'- - - - po - - - - -'},
 8:{1:'- fi -',2:'ak - -'},
 12:{12:'- - bu - ap - - - - - -',13:'- vl - - - -',14:'av - mr - pp - - - -'},
 15:{3:'- st - kc - -',4:'- - - - -'}
}
const signLookup={}
function identity(code){
 if(signLookup[code])return signLookup[code]
 let [name,id,color,hours,p1,p2]=outlets[code],lit=[9,10,11,12,13,14].includes(id)
 const raised=['ct','du','vl','in','sb','go','sr','lp','ac','pp','ra'].includes(code)
 const board=plaque(536,102,(g,w,h)=>{
  if(!raised){g.fillStyle=color;g.fillRect(0,0,w,h)}
  if(code==='gp'){
   // Round enamel sign adjacent to the bank's individual white letters.
   g.fillStyle='#faf8ed';g.beginPath();g.arc(49,51,39,0,TAU);g.fill()
   g.save();g.clip()
   g.strokeStyle=color;g.lineWidth=4.8
   for(let j=-3;j<=3;j++){
    g.beginPath();g.moveTo(4,50+j*11);g.bezierCurveTo(15,12+j*11,80,89+j*11,91,50+j*11);g.stroke()
   }
   g.restore();typeLine(g,name,308,56,68,421,'#f9f6ed')
   return
  }
  if(code==='ac'){
   typeLine(g,'АКАДЕМИЯ КОФЕ',267,55,58,507,'#fff2d6')
   return
  }
  g.shadowColor='#1d1d1dda';g.shadowBlur=5;g.shadowOffsetY=4
  let textX=w/2
  if(code=='mf'||code=='vt'||id===0||code=='ma'){
   textX+=47;g.fillStyle='white'
   if(code=='mf'){
    g.beginPath();g.arc(51,51,35,0,TAU);g.fill()
    g.fillStyle='#00995c';g.fillRect(43,15,4,40);g.fillRect(46,51,6,22)
    for(let i=0;i<3;i++){g.beginPath();g.arc(54+i*11,45,3.5,0,TAU);g.fill()}
   }else if(code=='vt'){
    g.fillStyle='#49c5f3';g.transform(1,0,-.29,1,0,0)
    for(let i=0;i<3;i++)g.fillRect(47,22+i*21,87,14)
    g.setTransform(1,0,0,1,g.getTransform().e,g.getTransform().f)
   }else if(code=='ma'){g.fillRect(18,17,68,68)}
   else{g.fillRect(41,17,20,68);g.fillRect(17,41,68,20)}
  }
  let style=['du','sr','hb','sv','ac','ra'].includes(code)?'Georgia':'Arial'
  typeLine(g,name,textX,55,name.length>12?59:74,textX>w/2?399:500,'#f6f5ed','bold',style)
 })
 const schedule=plaque(152,206,(g,w,h)=>{
  g.fillStyle=color;g.fillRect(0,0,w,h)
  g.fillStyle='#ededeb';g.fillRect(5,56,w-10,144)
  typeLine(g,name,76,31,23,141,'white')
  typeLine(g,'РЕЖИМ РАБОТЫ',76,82,14,126,'#232323')
  typeLine(g,hours,76,126,23,127,'#202226')
  g.fillStyle=color;g.fillRect(18,99,w-36,2)
  typeLine(g,'ВХОД',76,178,15,118,'#242424')
 })
 const ad=plaque(160,225,(g,w,h)=>{
  g.fillStyle='#f5f3e9';g.fillRect(0,0,w,h)
  g.fillStyle=color;g.fillRect(0,0,w,65)
  typeLine(g,p1,80,20,17,148,'white');typeLine(g,p2,80,45,18,147,'white')
  g.drawImage(tex.interiors.image,id%3*512+100,floor(id/3)*341.33+70,310,237,0,65,160,123)
  typeLine(g,name,80,207,16,145,'#22272b')
 })
 return signLookup[code]={id,lit,color,board,raised,ad,schedule,name}
}
const price=plaque(124,66,(g,w,h)=>{
 g.fillStyle='#f7e8b6';g.fillRect(0,0,w,h)
 typeLine(g,'от 199 ₽',62,30,25,116,'#191717')
 for(let i=10;i<116;i+=R()*5+1){g.fillStyle='black';g.fillRect(i,50,1,9)}
})
// Signage and display dressing. Generated only for the businesses visible from the metro.
const confectionery=plaque(336,144,(g,w,h)=>{
 g.fillStyle='#f3ecdf';g.fillRect(0,0,w,h)
 g.drawImage(tex.interiors.image,1257,1159,239,195,161,0,175,144)
 g.fillStyle='#af2029';g.fillRect(0,3,159,3)
 typeLine(g,'Дудник',80,39,32,147,'#a81c29','bold','Georgia')
 typeLine(g,'КОНДИТЕРСКАЯ',80,75,15,143,'#6b2b28')
 typeLine(g,'ТОРТЫ НА ЗАКАЗ',80,108,12,143,'#392e29')
})
const leather=plaque(328,192,(g,w,h)=>{
 g.fillStyle='#182229';g.fillRect(0,0,w,h)
 g.drawImage(tex.interiors.image,238,744,249,250,0,0,186,192)
 typeLine(g,'НОВАЯ',254,54,26,125,'#ffecce','bold','Georgia')
 typeLine(g,'КОЛЛЕКЦИЯ',254,84,17,127,'#ffecce','bold','Georgia')
 g.fillStyle='#ffd3a9';g.fillRect(201,111,111,2)
 typeLine(g,'Сумочный рай',254,142,14,128,'#fff2e4','bold','Georgia')
})
const security=plaque(86,106,(g,w,h)=>{
 g.fillStyle='#111827';g.fillRect(0,0,w,h)
 g.fillStyle='#fcf1d8';g.fillRect(5,5,w-10,h-10)
 g.fillStyle='#172129';g.fillRect(17,15,40,26);g.beginPath();g.moveTo(55,27);g.lineTo(73,16);g.lineTo(73,41);g.fill()
 typeLine(g,'ВЕДЁТСЯ',43,60,11,73,'#222327')
 typeLine(g,'ВИДЕОНАБЛЮДЕНИЕ',43,82,10,74,'#222327')
})
function details(e,code,centre,sx,span,door,rear,right,frameTint){
 const {p,b,decal}=e
 const s=rear+.15
 if(code==='du')decal(sx+right*span*.245,1.32,s-.041,span*.39,span*.172,confectionery)
 if(code==='sr'){
  let u=sx+right*span*.25
  for(let sg of [-1,1])bar(p(u+sg*.377,s,1.805),p(u+sg*.377,s,2.61),.006,silver,metal,2)
  b(u,1.52,s,.95,.588,.014,0x1c2224,mat,1)
  decal(u,1.52,s+.013,.936,.571,leather)
  for(let sg of [-1,1])b(u,1.52+sg*.292,s+.017,.96,.014,.024,silver,metal,1)
  // Narrow clear shelf and hand-stitched box satchel. Tubular loop handle with strap tabs and clasp.
  let X=sx-right*span*.223
  b(X,.81,rear-.219,.759,.036,.324,0xb8c5c9,metal,1)
  const satchel=0x743c26
  b(X,.988,rear-.228,.508,.32,.185,satchel,mat,1)
  b(X,1.063,rear-.127,.494,.145,.026,0x80442e,mat,1)
  for(let sg of [-1,1]){
   b(X+sg*.234,.989,rear-.116,.014,.306,.01,0x442c23,mat,2)
   b(X+sg*.148,1.122,rear-.108,.034,.076,.018,0x422b23,mat,1)
   b(X+sg*.148,1.121,rear-.097,.014,.016,.008,0xd9b577,metal,1)
  }
  b(X,1.003,rear-.103,.066,.064,.023,0xd5ad63,metal,1)
  b(X,1.002,rear-.088,.032,.011,.007,0x513826,metal,2)
  for(let t=0;t<14;t++){
   let v=i=>p(X+.148*cos(PI*i/14),rear-.111,1.145+.123*sin(PI*i/14))
   bar(v(t),v(t+1),.012,0x4c3023,mat,1)
  }
 }
 // Hydraulic closer, faceplate, latch, security sticker and door gasket
 b(centre+right*.211,2.465,s,.281,.067,.081,frameTint,metal,1)
 bar(p(centre+right*.219,s+.031,2.474),p(centre+right*.058,s+.071,2.553),.011,0x484b4b,metal,2)
 b(centre-right*door*.443,1.222,s,.052,.163,.018,0xa9a996,metal,2)
 b(centre-right*door*.444,1.244,s+.011,.013,.046,.01,0x303430,metal,2)
 decal(centre+right*door*.306,2.229,s-.042,.098,.13,security)
 for(let q of [-1,1])b(centre+q*(door*.5-.058),1.434,s-.027,.012,2.25,.01,0x272322,mat,2)
}
// Additional contiguous bays are keyed by building, outside segment and window.
// Per-display variation uses the location rather than the global deterministic traffic sequence.
const adjacent={
 '5/9': ['bank','bank','textile','wardrobe','textile','canteen',null,'canteen','pharmacy',null,'pharmacy'],
 '5/7': [null,null,'cake',null,null,'bank','bank'],
 '6/5': [null,'jewels',null,'jewels','bank','bank'],
 '6/1': ['canteen','canteen','canteen',null,'pharmacy',null,'pharmacy',null,'bottles','bottles','phones','phones'],
 '7/6': ['cake','grocer','optics',null,'optics','coffee',null,null,'books','books','books','blinds','blinds'],
 '7/5': ['blinds','optics',null,'optics','cake','cake','blinds',null,'pet','grocer','grocer'],
 '4/1': ['optics',null,'optics','blinds',null,null,null,'pharmacy','optics',null,'bank','bank'],
 '4/3': ['jewels',null,'cake','phones',null,'bank',null],
 '4/5': ['bank','bank','office','blinds','office'],
 '36/1':[null,'grocer','grocer','grocer','grocer','blinds'],
 '16/13':['pharmacy',null,'pharmacy','canteen',null],
 '30/4':['blinds','office','bank',null,'bank',null,null,null,'grocer','bottles',null,'blinds'],
 '54/3':[null,null,null,null,null,'bank',null,'bank','canteen','canteen',null,null]
}
const layouts={bank:3,office:15,textile:6,wardrobe:6,canteen:9,pharmacy:0,blinds:16,cake:11,jewels:14,bottles:13,grocer:13,phones:1,optics:5,books:4,coffee:10,pet:8}
const produceDeals=['ТОМАТЫ','ЯБЛОКИ','БАНАНЫ'].map((s,i)=>plaque(186,237,(g,w,h)=>{
 g.fillStyle='#d7b139';g.fillRect(0,0,w,h)
 g.fillStyle='#be2d1a';g.fillRect(0,0,w,46)
 typeLine(g,'АКЦИЯ',w*.5,25,27,156,'white')
 typeLine(g,s,w*.5,81,26,156,'#511b14')
 typeLine(g,['129⁹⁹','99⁹⁹','119⁹⁹'][i],w*.5,151,71,157,'#6c1f0d')
 typeLine(g,'руб. / кг',w*.5,210,18,150,'#611b14')
}))
function boutique(e,x,w,T,z,shade,trim,drop){
 const [i,id,j,list]=e.bay||[0,0,0,[]],key=i+'/'+id
 const {p,b,panel,pane,decal,face,recess,a}=e
 const mode=adjacent[key]?.[j]||((j+i*3+id)%7===3?'shutter':shade?'blinds':'office')
 const L=x-w*.5,base=.63,rear=z-.245,H=T-base,n=mode==='textile'||mode==='wardrobe'
 let s=(i*9393+id*318+j*791+49183)>>>0
 const rnd=()=>((s=Math.imul(s,1664525)+1013904223)>>>0)/4294967296
 const signAt=(u,y,depth,W,h,c)=>{b(u,y,depth-.05,W+.04,h+.043,.087,0x393533,metal,1);decal(u,y,depth,W,h,c)}
 const slats=(h,c)=>{
  let q=Math.ceil(h/.103)
  panel(L,base+H-h,rear-.102,w,h,c,office,[.9,.85,.53,.58])
  for(let k=0;k<q;k++)panel(L,base+H-h+k*h/q,rear-.094,w,.019,0x343734,office)
 }
 if(mode==='shutter'){
  slats(H,0x8d8b80)
  b(x,base+.054,rear-.053,w,.107,.082,0x424442,metal,1)
  for(let sg of [-1,1])b(x+sg*w*.48,base+H*.5,rear-.066,.073,H,.093,0x444644,metal,1)
  return
 }
 const retail=layouts[mode],lit=mode!=='blinds'&&mode!=='office',frame=n?0x553f41:trim
 const D=.48+.38*rnd()
 recess(x,base+H*.5,rear,w,H,rear-D,0x736c5d)
 b(x,base-.028,rear-D*.5,w,.059,D+.16,0x8e8176,mat,1)
 // Split view ray samples of the rear wall. A curtain covers apparel bays.
 if(n){
  panel(L,base,rear-D,w,H,0x55443e,office)
  for(let k=0;k<42;k++){
   let W=w/42
   let baseZ=rear-D+.042
   let point=(t,Y)=>[L+W*t,Y,baseZ+.033*(t%2)]
   face(render,[point(k,base),point(k+1,base),point(k+1,T),point(k,T)],k%2===1?0x897067:0xc4a699,null,[.7,.64,.95,.91])
  }
 }else{
  // Only a slice of the shelves is visible from flanking windows.
  let crop=mode==='office'||mode==='blinds'?[0,1]:j%2?[.04,.616]:[.417,.963]
  if(key==='36/1'&&j<=4)crop=[[0,1],[.018,.435],[.183,.799],[.582,.987],[.08,.592]][j]
  pane(x,base+H*.5,rear-D,w,H,12+retail,.53+.58*rnd(),C(mode==='coffee'||mode==='cake'||mode==='canteen'?0xffedd5:0xdfe8ef).multiplyScalar(lit?.57+.23*rnd():.19+.13*rnd()),...crop)
 }
 if(mode==='blinds')slats(.42+drop*.95,0x83837b)
 let posts=mode==='bank'||mode==='blinds'?3:2
 for(let k=0;k<=posts;k++){
  let u=L+.048+(w-.096)*k/posts
  b(u,1.65,rear+.013,.069,2.04,.093,frame,metal,1)
  b(u+.027,1.66,rear+.063,.012,2.039,.012,0x202324,mat,2)
 }
 b(x,2.68,rear+.027,w,.07,.14,frame,metal,1)
 b(x,.718,rear+.037,w,.092,.101,frame,metal,1)
 let v=p(x,rear-.025,base+H*.5)
 instance(pl,shopGlass,v.x,v.y,v.z,w,H,1,0xbdcdd2,a,1)
 if(lit){
  b(x,2.832,rear-.244,w*.776,.051,.098,0x40362f,metal,1)
  b(x,2.797,rear-.226,w*.741,.018,.07,n?0xffcf8e:0xfff4d1,light,1)
 }
 if(key==='36/1'&&(j===1||j===3)){
  let t=j===1?1:2
  for(let k=0;k<t;k++){
   let X=x+(k?t*.125:-.238)*w
   for(let side of [-1,1])bar(p(X+side*.315,rear-.147,2.252),p(X+side*.315,rear-.147,2.664),.006,silver,metal,2)
   signAt(X,1.763,rear-.095,.77,.98,produceDeals[j===1?0:k+1])
  }
 }
 if(n){
  let rack=rear-D*.55
  bar(p(L+.22,rack,2.398),p(x+w/2-.22,rack,2.398),.019,0xcfb282,metal,1)
  for(let sg of [-1,1])bar(p(x+sg*(w/2-.226),rack,.626),p(x+sg*(w/2-.226),rack,2.409),.022,0xc8ae86,metal,1)
  const folds=[0x705562,0x784655,0x7f4b52,0xe4bfb1,0xd3b7ac,0x43424c,0x353238,0x96776e]
  let nGarments=max(2,floor((w-.42)/.53))
  for(let k=0;k<nGarments;k++){
   let u=x+(k+.5-nGarments*.5)*.534,top=2.237,edge=.963+rnd()*.235,off=rack+.03*rnd()
   let c=C(folds[(k+j*3)%folds.length])
   bar(p(u,rack,2.402),p(u,off,top),.009,silver,metal,2)
   for(let sg of [-1,1])bar(p(u,off,top),p(u+sg*.204,off,top-.071),.013,0xa48665,mat,2)
   let profile=(t,f)=>{
    let y=top-.124-(top-edge-.081)*f-.052*abs(t)+.027*cos(t*9)*f
    return [u+t*(.17-.03*sin(PI*f)+.088*f*f),y,off+.056+.016*cos(t*15)*(.6+f)]
   }
   for(let side of [-1,1]){
    let low=profile(side*.78,0),end=u+side*.133
    let loop=(x,y,z)=>[x,y,z]
    let l=loop(low[0]-.011,low[1]-.013,low[2]),r=loop(low[0]+.011,low[1]-.013,low[2])
    let lt=loop(end-.011,top-.043,off+.013),rt=loop(end+.011,top-.043,off+.013)
    face(render,[l,r,rt,lt],c)
   }
   for(let j=0;j<9;j++){
    let a=j/4.5-1,b=a+2/9
    for(let l=0;l<3;l++)face(render,[profile(a,(l+1)/3),profile(b,(l+1)/3),profile(b,l/3),profile(a,l/3)],c,null,[.7,.86,.88,1])
   }
  }
  if(mode==='wardrobe')signAt(x,3.976,z+.162,min(w-.1,3.42),.53,identity('mv').board)
  else {
    let t=plaque(208,268,(g,w,h)=>{
     g.fillStyle='#e9dcd1';g.fillRect(0,0,w,h)
     g.strokeStyle='#753345';g.lineWidth=1.5;g.strokeRect(9,9,w-18,h-18)
     typeLine(g,'МИЛАВИЦА',104,49,19,175,'#743043')
     typeLine(g,'Новая',104,123,38,174,'#652337','normal','Georgia')
     typeLine(g,'коллекция',104,161,33,171,'#652337','normal','Georgia')
     typeLine(g,'А В Г У С Т',104,229,15,150,'#753345')
    })
    let u=x+((j%4)?.248:-.248)*w
    for(let sg of [-1,1])bar(p(u+sg*.261,rear-.134,2.28),p(u+sg*.261,rear-.134,2.65),.006,silver,metal,2)
    signAt(u,1.843,rear-.099,.681,.878,t)
   }
 }else if(['bank','grocer','books','pharmacy','jewels','phones','optics'].includes(mode)){
  let u=x-w*.23,rail=rear-.245
  if(mode==='bank'&&j===1&&key==='5/9'){
   b(u,1.272,rail,.794,1.278,.366,0x244167,mat,1)
   b(u,1.611,rail+.201,.617,.44,.063,0x172229,mat,1)
   b(u,1.611,rail+.233,.517,.333,.017,0x477c9b,light,1)
   b(u,1.253,rail+.187,.615,.061,.094,0x17212b,mat,1)
   b(u,1.015,rail+.194,.453,.039,.082,0x161c22,mat,1)
  }else{
   let count=mode==='jewels'?3:mode==='optics'?6:10
   for(let side of [-1,1]){
    let centre=x+side*w*.236
    b(centre,.809,rail,w*.424,.317,.339,mode==='phones'?0xba271e:0x81796e,mat,1)
    b(centre,.996,rail,w*.43,.073,.344,0xc2bcb0,metal,1)
    for(let k=0;k<count;k++){
     let u=centre+(k+.5-count*.5)*min(.144,w*.399/count)
     let h=.133+rnd()*.15,t=mode==='jewels'?0x383036:mode==='pharmacy'?0xe0e3d8:[0x35353a,0x6f4b3a,0x7e8876,0xbcb299][floor(rnd()*4)]
     b(u,1.034+.5*h,rail,.066+rnd()*.038,h,.098,t,mat,2)
    }
   }
  }
 }else if(['coffee','canteen','cake'].includes(mode)){
  for(let side of [-1,1]){
   let X=x+side*w*.237
   b(X,1.089,rear-.263,w*.411,.063,.425,0x755438,mat,1)
   for(let k=0;k<3;k++){
    let pt=p(X+(k-1)*.31,rear-.235,1.198)
    instance(rod,mat,pt.x,pt.y,pt.z,.055,.147,.055,0xe9d9bc,0,2)
    instance(rod,mat,pt.x,pt.y+.08,pt.z,.058,.018,.058,0x4e453e,0,2)
   }
  }
 }
}
function shop(e,x,width,code,h,classic,z=0,plain=false){
 const {face,panel,decal,pane,b,p,a,len,recess}=e
 const w=min(width-(plain?.24:classic?.82:.53),5.14),L=x-w*.5,U=x+w*.5,T=classic?3.58:3.53,f=.25
 const adBay=code?.endsWith('Win')
 const c=code?identity(adBay?code.slice(0,-3):code):null,clr=classic?0xb2a898:0x948e82
 let post=(width-w)/2
 panel(x-width/2,0,z,post,h,clr,render,[.53,.49,.97,1])
 panel(U,0,z,post,h,clr,render,[.49,.54,1,.92])
 panel(L,0,z,w,f,0x585557)
 panel(L,T,z,w,h-T,clr,render,[.85,.84,.70,.72])
 let rear=z-.245
 recess(x,(T+f)*.5,z,w,T-f,rear,clr)
 if(adBay){
  let color=code==='maWin'?0xb11217:0x038855
  let d=w*.5
  pane(x,1.91,rear-.039,w,3.28,12+c.id,.67,0xababab)
  for(let s of [-1,1]){
   b(x+(d-.047)*s,1.92,rear,.089,3.29,.093,0x6e7474,metal,1)
   b(x,1.907+s*1.554,rear,w,.185,.093,color)
  }
  b(x,1.577,rear+.072,w*.671,2.11,.063,0xa0a1a0,metal,1)
  decal(x,1.577,rear+.112,w*.657,2.072,c.ad)
  b(x,.304,z-.025,w+.041,.307,.483,0x80807e)
  return
 }
 if(classic){
  const r=min(.89,w*.36)
  for(let j=0;j<16;j++){
   let arc=(k,out=0)=>[x+(w/2+out)*cos(k*PI/16),T-r+(r+out)*sin(k*PI/16)]
   let [l,y0]=arc(j+1),[u,y1]=arc(j),v=arc(j+1,.104),q=arc(j,.104)
   face(render,[[l,y0,z],[u,y1,z],[u,T,z],[l,T,z]],clr)
   face(render,[[l,y0,z],[l,y0,rear],[u,y1,rear],[u,y1,z]],0x847d71,null,[.92,.41,.41,.92])
   face(render,[[l,y0,z+.048],[u,y1,z+.048],[...q,z+.048],[...v,z+.048]],0xc7bcaa)
  }
 }
 if(!c){
  // Keep the bay-level variation deterministic across detail settings.
  let bottom=.63
  panel(L,f,rear,w,bottom-f,0x615c55)
  let shade=R()<.36,trim=0x858789,drop=.379
  if(!shade){
   const vintage=R(),wear=R()
   trim=get([0x838687,0xaba99e,0x645f58])
   trim=C(trim).multiplyScalar(.73+.16*wear+.34*R()+.1*vintage)
   if(R()<.58)drop=.38+R()*.71
  }
  boutique(e,x,w,T,z,shade,trim,drop)
  b(x,bottom,z-.06,w+.07,.088,.47,0x787675)
  b(x,(bottom+.21)*.5,z-.126,w,bottom-.21,.243,0x706962)
  return
 }
 // Foreground display geometry offset from the back wall for actual motion parallax.
 let {id,lit,color,board,raised,ad,schedule,name}=c,frameTint=get([0x394145,0xc6c1b5,0x6c7275,0x413f3c])
 let glow=(lit?.79:.51)*(.84+R()*.3)
 pane(x,(T+f)/2,rear-.51,w,T-f,12+id,.75,C(lit?0xffecd9:0xe1ebf7).multiplyScalar(glow))
 recess(x,(T+f)/2,rear,w,T-f,rear-.515,0x565d62)
 let door=clamp(w*.35,.9,1.12),right=R()<.5?1:-1
 // Fixed hinge sides keep the entrance clear of each pedestrian's mapped approach.
 if(['ma','mf','sr','du','ac','ab'].includes(code))right=code==='ma'&&p(x,0).x>0?1:-1
 if(code==='fi')right=1
 let centre=x+right*(w/2-door/2-.11),sx=x-right*(door*.5),span=w-door-.18
 let sill=.59
 b(sx,(f+sill)/2,rear,span+.12,sill-f,.105,frameTint)
 b(sx,(f+sill)/2,z-.035,span,sill-f,.207,0x79736b)
 b(sx,.271,z+.075,span,.104,.066,0x575450)
 b(sx,sill,z-.085,span+.16,.115,.46,0x797475)
 for(let side of [-1,1]){
  b(x+side*(w-.074)*.5,1.49,rear+.025,.096,2.48,.118,frameTint,metal)
  let u=centre+side*door*.5
  b(u,1.45,rear+.05,.085,2.4,.128,frameTint,metal)
 }
 for(let y of [.32,2.585])b(centre,y,rear+.073,door,.123,.11,frameTint,metal)
 b(x,2.678,rear+.037,w,.091,.154,frameTint,metal)
 if(span>1.55)b(sx,1.6,rear+.045,.063,2.07,.104,frameTint,metal)
 let handle=centre-right*(door*.5-.153)
 bar(p(handle,rear+.22,.941),p(handle,rear+.22,1.72),.024,0xc9cbcd,metal,1)
 for(let y of [.982,1.676])bar(p(handle,rear+.085,y),p(handle,rear+.222,y),.02,silver,metal,1)
 for(let y of [.65,1.59,2.29])bar(p(centre+right*door/2,rear+.14,y),p(centre+right*door/2,rear+.14,y+.094),.021,silver,metal,2)
 decal(centre,1.774,rear+.105,.332,.443,schedule)
 details(e,code,centre,sx,span,door,rear,right,frameTint)
 if(span>.82)decal(sx-right*span*.254,1.77,rear+.094,min(.57,span*.38),min(.8,span*.53),ad)
 b(centre,.215,z+.055,door+.49,.143,.76,0x75726e)
 b(centre,.294,z+.03,door+.12,.027,.538,0x3f403f)
 for(let i=-6;i<=6;i++)b(centre+i*.066,.31,z+.03,.013,.008,.518,0x262623,mat,2)
 if([0,1,2,4,13,14].includes(id)){
  const tier=id===4?3:2
  for(let i=0;i<tier;i++){
   let y=.76+i*.252
   b(sx,y,rear-.204,span,.03,.36,0xb7adaa,metal,1)
   let pos=sx-span*.5+.1
   for(;pos<sx+span*.5-.08;){
    let w=id===4?.056+R()*.053:.108+R()*.043,h=id===4?.13+R()*.064:.141+R()*.076
    let col=id===0?get([0xe6ecda,0x9dc6d2,0xc9d1ce]):get([0x795b44,0x1e2427,0xb7b0a0,0x674c4f,0x404d54])
    if(id===14)col=0x3c3436
    b(pos,y+.017+h*.5,rear-.21,w,h,.128,col,mat,2)
    if(id===1||id===2)b(pos,y+.017+h*.5,rear-.143,w*.89,h*.9,.011,0x202a36,glass,2)
    pos+=w+.009+R()*.025
   }
   if(id===4||id===13)decal(sx+.221,y-.025,rear-.01,.114,.058,price)
  }
 }
 // Glazed seal; reflections via environment probe over exterior of physical furnishing.
 const v=p(x,rear-.006,(T+f)/2)
 instance(pl,shopGlass,v.x,v.y,v.z,w,T-f,1,0xbed5dc,a,1)
 b(x,T-.083,rear-.29,w*.7,.025,.084,C(lit?0xffd393:0xcadce9).multiplyScalar(2),light,1)
 const signW=code==='gp'?2.85:min(width-.182, max(1.59,.311*name.length+.54)),signH=min(.68,signW*.22),Y=T+.46
 if(code==='gp')x-=.696
 for(let s of [-1,1]){
  b(x+s*signW*.335,Y,z+.091,.068,signH,.2,0x393936,metal,1)
  b(x,Y+s*signH*.26,z+.14,signW-.13,.043,.049,0x524f4b,metal,1)
 }
 if(!raised)b(x,Y,z+.22,signW+.042,signH+.042,.129,0x282929)
 decal(x,Y,z+.292,signW,signH,board)
}
const shopGlass=standard(0x506578,.16,.32,{transparent:true,opacity:.24,envMapIntensity:2.4,depthWrite:false})
// The small tubular fixtures use an uncapped six-sided profile away from eye level.
const tube=new T.CylinderGeometry(1,1,1,6,1,true)
function bar(P,Q,r,c,m=metal,l=1){
 const v=Q.clone().sub(P),center=P.clone().add(Q).multiplyScalar(.5)
 instance(r>.14?rod:tube,m,center.x,center.y,center.z,r,v.length(),r,c,q.setFromUnitVectors(up,v.normalize()),l)
}

// Concrete balcony brackets, cast iron balustrades, and piecemeal enclosure repairs.
function balcony(e,x,y,z,w,classic,model,clr){
 const {b,p,pane}=e
 let D=classic?1.03:1.17,H=classic?2.8:2.62,closed=R()<(classic?.29:.68),raf=closed?get([0x929d9e,0xc5c5c2,0x69635d]):0x3b3a34
 let width=min(w-.22,classic?2.63:3.08),lip=z+D
 b(x,y,z+D*.45,width+.16,.155,D+.1,clr,mat,1)
 b(x,y-.099,z+D*.44,width-.01,.061,D-.055,0x645f55,mat,1)
 for(let s of [-1,1]){
  let u=x+s*width*.324
  bar(p(u,z,y-.43),p(u,lip-.26,y-.1),.073,0x736e63,mat,1)
  b(u,y-.19,z+.29,.218,.16,.68,0x908b7e,mat,1)
 }
 let fill=closed||model===1||R()<.14
 let panel=get([0xaba598,0xd1c8b8,0x7c817d,0x918681,0x828582])
 b(x,y+.98,lip,width+.081,.068,.092,raf,metal,1)
 b(x,y+.199,lip,width,.044,.057,raf,metal,1)
 for(let sign of [-1,1]){
  b(x+sign*width*.5,y+.98,z+D*.5,.057,.058,D,raf,metal,1)
  b(x+sign*width*.5,y+.53,lip,.063,.94,.074,raf,metal,1)
  if(fill)b(x+sign*width*.5,y+.532,z+D*.5,.045,.87,D,panel,mat,1)
  else for(let j=1;j<6;j++)b(x+sign*width*.5,y+.527,z+D*j/6,.026,.9,.027,raf,metal,2)
 }
 if(fill){
  b(x,y+.531,lip-.023,width,.844,.053,panel,mat,1)
  for(let j=0;j<18;j++)e.panel(x+(j-8.5)*width/18,y+.112,lip+.021,.019,.8,C(panel).multiplyScalar(.77),office)
 }else{
  for(let j=-7;j<=7;j++)b(x+j*width/16,y+.54,lip,.026,.85,.03,raf,metal,1)
  if(model===0){
   b(x,y+.779,lip,width,.026,.043,raf,metal,1)
   for(let k of [-1,1])for(let s of [-1,1])bar(p(x+k*width*.25-.279,lip,y+.49-.27*s),p(x+k*width*.25+.279,lip,y+.49+.27*s),.017,raf,metal,2)
  }
 }
 if(closed){
  const h=H-1
  pane(x,y+1+h/2,lip-.044,width,h,floor(12*R()),.247,0xacaeaa)
  for(let s of [-1,1])b(x+s*width*.5,y+1+h*.5,z+.5*D,.054,h,D,0x425157,glass,1)
  for(let j=0;j<=4;j++)b(x+(j-2)*width*.25,y+1+h*.5,lip,.053,h,.103,raf,metal,1)
  b(x,y+H-.39,lip,width,.038,.076,raf,metal,1)
  b(x,y+H,z+D*.48,width+.14,.086,D+.21,raf,metal,1)
 }
}
function aircon(e,x,y,z){
 const {b,p,decal}=e
 const c=get([0xbdbbad,0xc7c4ba,0x999a90,0x96948d])
 b(x,y,z+.256,.805,.537,.389,c,mat,1)
 b(x,y+.279,z+.261,.829,.029,.425,c,mat,1)
 decal(x-.077,y,z+.454,.617,.494,vent)
 b(x+.302,y+.182,z+.468,.123,.051,.01,0x316587,mat,2)
 for(let i of [-1,1]){
  let a=x+i*.28
  b(a,y-.298,z+.238,.041,.043,.451,0x625f57,metal,1)
  bar(p(a,z,y-.546),p(a,z+.337,y-.298),.022,0x625f57,metal,1)
 }
 bar(p(x+.409,z+.147,y-.042),p(x+.605,z+.041,y-.433),.025,0x76726c,mat,2)
}
function drain(e,u,h,front){
 const {b,p}=e
 let s=.235
 let pt=(y,z=s)=>p(u,z,y)
 bar(pt(.42),pt(h-.61),.077,0x807c74,metal,1)
 bar(pt(h-.61),pt(h-.3,.408),.085,0x807c74,metal,1)
 bar(pt(.42),pt(.27,.478),.084,0x79756f,metal,1)
 e.block(u,.231,.164,.186)
 for(let y=.52;y<h-.61;y+=2.71){
  b(u,y,.093,.083,.067,.231,0x484640,metal,2)
  bar(pt(y),pt(y+.052),.089,0x5a5754,metal,1)
 }
}
function wires(e,y){
 const {p,len}=e
 let n=Math.ceil(len/7)
 for(let j=0;j<n;j++){
  let drop=R()*.41+.086, z=.32+R()*.061,pt=t=>p(len*(j+t)/n,z,y-drop*4*t*(1-t))
  for(let k=1;k<=5;k++)bar(pt((k-1)*.2),pt(k*.2),.014,0x252525,mat,2)
 }
}
const entries=Array.from({length:5},(_,i)=>plaque(178,86,(g,w,h)=>{
 g.fillStyle='#1f4f7d';g.fillRect(0,0,w,h)
 g.strokeStyle='#c8d5e3';g.lineWidth=2;g.strokeRect(4,4,w-8,h-8)
 typeLine(g,'ПОДЪЕЗД '+(i+1),w/2,31,21,154,'#eef4f6')
 typeLine(g,'КВ. '+(1+i*20)+' – '+((i+1)*20),w/2,59,15,145,'#dae6ef')
}))
const announcements=plaque(286,292,(g,w,h)=>{
 g.fillStyle='#57625c';g.fillRect(0,0,w,h)
 typeLine(g,'ОБЪЯВЛЕНИЯ',143,24,19,224,'white')
 for(let k=0;k<5;k++){
  g.save()
  g.translate(9+k%3*92,43+Math.floor(k/3)*122)
  g.rotate((k%2-.5)*.112)
  g.fillStyle=['#dfddd2','#ecede4','#dbc8ae','#b3c3c5','#dddace'][k]
  g.fillRect(0,0,82,119)
  typeLine(g,['СОБРАНИЕ','ВАЖНО','РЕМОНТ','ОБЪЯВЛЕНИЕ','УБОРКА'][k],41,13,9,67,'#3b4043')
  for(let j=0;j<13;j++){
   g.fillStyle=j%3?'#716e69':'#565457'
   g.fillRect(9,27+j*6,j%3?60:40,1.8)
  }
  g.restore()
 }
})
function backDoor(e,u,W,ground,j){
 const {b,p,decal,panel}=e
 if(W<1.63)return
 let number=floor(abs(p(u,0).x*.2+p(u,0).z*.17))%5
 decal(u-W*.248,2.031,-.085,.415,.199,entries[number])
 b(u-W*.263,1.916,-.144,W*.396,.815,.071,0x262e2e,metal,1)
 let x=u+W*.5+.449
 if(x<e.len-.38){
  b(x,1.74,.049,.715,.754,.084,0x413d36,metal,1)
  decal(x,1.741,.095,.666,.704,announcements)
  b(x,2.155,.081,.807,.033,.214,0x6a6a60,metal,1)
 }
 landingRails(e,u,W)
}
function landingRails(e,u,W){
 const {b}=e
 let darkMetal=0x424848
 for(let s of [-1,1]){
  let X=u+s*(W*.5+.088)
  e.block(X,.433,.061,.817)
  b(X,.738,.762,.059,.983,.059,darkMetal,metal,1)
  b(X,.347,.762,.109,.106,.117,darkMetal,metal,1)
  b(X,1.216,.439,.061,.062,.806,darkMetal,metal,1)
  for(let i=0;i<3;i++)b(X,.729,.176+i*.182,.019,.93,.023,darkMetal,metal,2)
 }
 b(u,.307,.621,W+.354,.059,.629,0x868176,mat,1)
 b(u,.235,1.083,W+.36,.111,.321,0x736d63,mat,1)
}
function crawlSpace(e,u,w){
 const {b,p,panel}=e
 let span=min(1.21,w*.48)
 b(u,.435,.022,span+.137,.45,.097,0x767169,mat,1)
 panel(u-span/2,.283,.079,span,.312,0x171b20,office)
 b(u,.635,.085,span+.184,.073,.259,0x817769,mat,1)
 for(let k=0;k<11;k++)panel(u+(k-5)*span/12,.278,.099,.015,.323,0x686260,office)
}
// Outer approaches to the square. Addresses and store categories use the
// mapped commercial blocks. The arrangement within each tenancy is inferred.
const approachModes={
 30:['florist','florist','florist','office','office','office','blinds','phones','phones','phones'],
 35:['clinical','clinical','clinical','blinds','joinery','joinery','joinery','joinery','blinds','office','office','blinds','phones','phones','phones','office','office','office','blinds'],
 45:['business','business','business']
}
const westPlaques={
 30:blueNumber('улица Дуси Ковальчук','260'),
 35:blueNumber('Красный проспект','161'),
 37:blueNumber('улица Дуси Ковальчук','179'),
 45:blueNumber('Красный проспект','184'),
 48:plaque(458,112,(g,w,h)=>{
  g.fillStyle='#234776';g.fillRect(0,0,w,h);g.strokeStyle='white';g.lineWidth=3;g.strokeRect(6,6,w-12,h-12)
  typeLine(g,'МИХАИЛА',179,31,31,314,'white')
  typeLine(g,'ПЕРЕВОЗЧИКОВА',179,77,34,312,'white')
  typeLine(g,'3',391,60,68,82,'white')
 })
}
const fasciaWords={}
for(let [key,word] of Object.entries({business:'АЙСБЕРГ',florist:'ЦВЕТЫ',clinical:'ГЕМОТЕСТ',repairs:'РЕМОНТ ТЕЛЕФОНОВ',phones:'МОБИЛЬНАЯ СВЯЗЬ',joinery:'МЕБЕЛЬ'})){
 fasciaWords[key]=plaque(482,91,(g,w,h)=>{
  typeLine(g,word,w*.5,h*.54,66,w-11,'#fffdf9','bold',key==='florist'?'Georgia':'Arial')
 })
}
const flowerStem=Array.from({length:3},(_,i)=>plaque(158,197,(g,w,h)=>{
 // Small translucent gaps between the flowers preserve depth over the counter.
 let seed=2932+i*8,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let j=0;j<65;j++){
  let x=79+(r()-.5)*147,y=26+71*r()
  g.lineWidth=1.3;g.strokeStyle=j%2?'#465732':'#788657'
  g.beginPath();g.moveTo(63+r()*34,196);g.quadraticCurveTo(78,132,x,y);g.stroke()
  g.fillStyle=j%2?'#34432a':'#73805b';g.beginPath();g.ellipse(x,y,5,21,x/50,0,TAU);g.fill()
 }
 for(let j=0;j<44;j++){
  let a=r()*TAU,t=Math.sqrt(r()),x=79+cos(a)*t*64,y=58+sin(a)*t*42,size=5+r()*5
  g.fillStyle=[['#96233f','#be4c62','#fed3ab'],['#f7e4ba','#f0f2e7','#d6ae7f'],['#b9739f','#faa9b5','#efc2e1']][i][floor(r()*3)]
  g.beginPath();g.arc(x,y,size,0,TAU);g.fill()
  g.fillStyle='#653532aa';g.beginPath();g.arc(x+1,y+1,size*.43,0,TAU);g.fill()
  g.strokeStyle='#fff0e899';g.lineWidth=1.1;g.beginPath();g.arc(x,y,size*.72,a,a+3);g.stroke()
 }
}))
function commercialBay(e,x,w,H,j,door,biz){
 const i=e.gallery,mode=approachModes[i][j-(i===30?12:i===35?5:0)]
 const {p,b,panel,pane,decal,recess}=e
 // The original bays consumed two decisions for glass, one for a painted
 // entrance, and none for the central business door. Preserve every draw.
 if(!door){R();R()}else if(!biz)R()
 const tower=i===45,street=i===35,quiet=mode==='office'||mode==='blinds'
 const head=tower?2.662:street?3.122:3.349
 const frame=tower?0x8f9798:mode==='florist'?0x32483b:mode==='clinical'?0xaebabe:mode==='joinery'?0x534b46:quiet?0x7b7971:0x43474d
 const sill=door?.262:quiet?.849:tower?.453:mode==='joinery'?.547:.601
 const fascia=tower?0x3b4753:mode==='florist'?0x425647:mode==='clinical'?0x275987:mode==='joinery'?0x654436:mode==='phones'?street?0x363d45:0x852f33:0x76736f
 const post=quiet?.355:street?.296:tower?.16:.203
 const W=w-2*post,mid=(sill+head)*.5,high=head-sill,L=x-W*.5,D=door?.391:.122
 const rear=D+(mode==='joinery'?1.895:.755)+(j%3)*.185
 const c=i===35?0xb9a58e:i===30?0xaaa399:0xbdc1c1
 const offset=mode==='clinical'?.075:.025
 panel(x-w*.5,0,0,w,sill,0x6b635c,render,[.44,.41,.83,.79])
 panel(x-w*.5,head,0,w,H-head,c,render,[.82,.86,.85,.68])
 for(let k of [-1,1]){
  b(x+k*(W+post)*.5,mid,.017,post,high,.167,c,patinated)
  for(let t=.483;t<head;t+=.511)panel(x+k*(W+post)*.5-post*.5,t,.103,post,.013,0x59534c,office)
 }
 recess(x,mid,.044,W,high,-rear,0x746a5e)
 const atlas=({clinical:0,business:15,office:15,blinds:16,joinery:16,phones:1,florist:12})[mode]
 const crop=j%3===0?[.021,.581]:j%3===1?[.24,.92]:[.445,.988]
 pane(x,mid,-rear,W,high,12+atlas,.59,quiet?0x8c8984:tower?0x879598:0xcfbaa8,...crop)
 // Framework, standing seams and sill caps are independent of the room texture.
 const barY=head-(tower?.469:street?.584:.692)
 for(let y of [sill+.035,barY,head-.031])b(x,y,-D,W,.079,.117,frame,metal,1)
 let bars=door?[L,x-1.032,x,x+1.032,L+W]:[L,x,L+W]
 if(!door&&W>4.2)bars=[L,L+W/3,L+2*W/3,L+W]
 for(let u of bars)b(u,mid,-D,.082,high,.138,frame,metal,1)
 if(!door)b(x,sill-.039,.028,W+.087,.097,.334,0x81796d,patinated,1)
 const sheet=p(x,-D-.021,mid)
 instance(pl,shopGlass,sheet.x,sheet.y,sheet.z,W,high,1,0xbfd1d6,e.a,1)
 b(x,head-.107,-D-.429,W*.64,.036,.12,tower?0xdbe8f6:quiet?0xb8b6a4:0xffe0b4,quiet?mat:light,1)
 if(door){
  const deep=street?.437:tower?1.01:.918
  if(!biz&&w>3.93&&p(x,0).length()<226)landingRails(e,x,min(w-.48,2.45))
  for(let k of [-1,1]){
   b(x+k*.519,.384,-D+.024,.99,.231,.113,frame,metal,1)
   b(x+k*.519,1.238,-D+.047,.984,.079,.093,frame,metal,1)
   let u=x+k*.164
   bar(p(u,-D+.165,.972),p(u,-D+.165,1.667),.017,0xc0c6c5,metal)
   for(let y of [1.02,1.62])bar(p(u,-D+.052,y),p(u,-D+.165,y),.015,0xacaea7,metal)
   b(x+k*.738,barY-.083,-D+.074,.361,.085,.121,0x5d615f,metal,1)
  }
  b(x,.204,.5*deep-.174,W+.176,.137,deep+.431,0x716c63,patinated)
  b(x,.279,.5*deep-.123,W-.231,.024,deep+.264,0x423e37,mat,1)
  for(let k=-5;k<=5;k++)b(x+k*.163,.293,.5*deep-.123,.024,.013,deep+.23,0x595653,metal,2)
  b(x,head-.02,deep*.51,W+.216,.084,deep+.154,frame,metal,1)
  b(x,head-.074,.357,1.328,.025,.152,0xffedd2,light,1)
  for(let k of [-1,1])bar(p(x+W*.433*k,.047,head+.314),p(x+W*.433*k,deep,head-.02),.019,0x494a48,metal)
 }else if(mode==='florist'){
  for(let l=0;l<2;l++){
   let s=-D-.19-l*.335,top=.736+l*.441
   b(x,top,s,W-.183,.046,.311,0x9c8970,patinated,1)
   for(let k=0;k<8;k++){
    let u=x+W*(k-3.5)*.115,h=.492+.169*cos(j*2+k*4+l)
    bar(p(u,s,top),p(u,s,top+.201),.108,k%2?0x747978:0x383d34,metal)
    decal(u,top+.147+h*.49,s+.046,.423,h,flowerStem[(k+j+2*l)%3])
   }
  }
 }else if(mode==='phones'||mode==='clinical'){
  b(x,.835,-D-.351,W-.259,.361,.465,mode==='clinical'?0xabb4ad:0x5a5b5e,mat,1)
  for(let row=0;row<2;row++){
   let y=1.032+row*.293
   b(x,y,-D-.36,W-.227,.029,.421,0x929693,metal,1)
   for(let n=0;n<7;n++){
    let u=x+W*(n-3)*.116
    b(u,y+.104,-D-.297,.131,.176,.096,mode==='phones'?0x312a29:0xe6dfd2,mat,1)
    panel(u-.06,y+.05,-D-.246,.12,.111,[0x8d5841,0x535f77,0x438685,0x8f4651,0x39728a][(n+row+j)%5],office)
   }
  }
 }else if(mode==='joinery'){
  const fabric=[0x946c58,0x758977,0xb5a588][j%3]
  for(let k of [-1,1]){
   const u=x+k*.19*W,z=-D-.597
   for(let side of [-1,1])for(let d of [-1,1])bar(p(u+side*.464,z+d*.302,.557),p(u+side*.442,z+d*.284,.763),.032,0x46342b)
   b(u,.797,z,.953,.208,.754,fabric,patinated,1)
   b(u,1.061,z-.314,.955,.604,.167,fabric,patinated,1)
   b(u,.933,z+.103,.916,.124,.543,C(fabric).multiplyScalar(1.13),mat,1)
   for(let d of [-1,1])b(u+d*.486,.963,z,.103,.331,.794,fabric,mat,1)
   b(u+.173,1.149,z-.198,.311,.296,.126,0xd8b978,mat,1)
   const lamp=u+k*.328
   bar(p(lamp,-D-1.05,.547),p(lamp,-D-1.05,2.245),.018,0x4b4037)
   bar(p(lamp,-D-1.05,1.936),p(lamp,-D-1.05,2.215),.189,0xf2d6a7,light)
  }
 }else if(quiet||tower){
  let depth=mode==='blinds'?high-.23:high*(.187+.103*(j%5))
  panel(L+.052,head-depth,-D-.132,W-.11,depth-.073,0xbabbb2,office,[.83,.86,.55,.54])
  for(let k=.105;k<depth;k+=.088)panel(L+.052,head-k,-D-.126,W-.11,.016,0x737675,office)
  b(x,1.123,-D-.447,W-.463,.053,.491,0x8b775f,patinated,1)
  b(x+.297,1.398,-D-.444,.608,.362,.081,0x313638,metal,1)
  b(x+.297,1.235,-D-.444,.06,.222,.062,0x35383a,metal,1)
 }
 const signH=tower?.594:street?.73:.786
 b(x,head+signH*.5+.107,offset,w-.014,signH,.146,fascia,patinated)
 b(x,head+signH+.109,offset+.009,w,.052,.237,0x878278,metal,1)
 const key=mode==='phones'&&street?'repairs':mode
 if(door&&fasciaWords[key]){
  const width=min(w-.336,key==='florist'?2.897:4.311)
  for(let k=0;k<3;k++)decal(x,head+.104+signH*.5,offset+.082+k*.027,width,signH*.797,fasciaWords[key],k===2?0xffffff:k===1?0xafa399:0x5d5551)
 }
 if((i===30&&j===21)||(i===35&&j===9)||(tower&&j===1)){
  b(x,barY+.261,-D+.097,1.342,.353,.046,0x434446,metal,1)
  decal(x,barY+.261,-D+.126,1.317,.33,westPlaques[i])
 }
}
// Utility footprints and the long garage on the northern side street have
// opaque double doors or louvres, never living rooms. Keep earlier rails.
function utilityBay(e,x,w,H,j,entry){
 const {b,p,panel,decal}=e
 const garage=e.utility===27
 const variant=(j*37+e.utility*17+e.section*3)%13
 const door=garage||entry||w>5.446
 const color=[0x56605a,0x645a51,0x495b64,0x7a8276][variant%4]
 const W=min(w-.577,garage?3.313:door?2.391:1.613)
 const y=door?.189:1.525,T=door?2.674:2.415
 const steel=garage?color:0x606b6b
 const back=garage?0xaf9c86:0xb8b3a7
 if(entry)R();else{R();R()}
 panel(x-.5*w,.063,0,w,H-.063,back,bond447,[.49,.5,.92,.86])
 b(x,.302,.012,w,.369,.086,0x646158,patinated,1)
 b(x,H-.426,.048,w,.181,.162,0x776f64,patinated,1)
 b(x,.5*(T+y),.049,W+.107,T-y+.125,.109,0x313333,metal,1)
 for(let s of [-1,1]){
  const u=x+s*(W*.5+.068)
  b(u,(T+y)*.5,.082,.109,T-y+.109,.141,0xa79b8a,patinated,1)
 }
 b(x,T+.091,.117,W+.246,.126,.258,0x928777,patinated,1)
 b(x,T+.173,.151,W+.307,.043,.336,0x5b5e5b,metal,1)
 if(door){
  for(let k of [-1,1]){
   const u=x+k*W*.249
   b(u,(T+y)*.5,.108,W*.491,T-y,.048,steel,patinated,1)
   for(let h of [y+.069,T-.09])b(u,h,.143,W*.474,.059,.029,0x424945,metal,1)
   for(let z of [-.23,.23])b(u+z*W,(T+y)*.5,.144,.05,T-y,.027,0x424640,metal,1)
   if(!garage||variant%3===1){
    panel(u-W*.159,T-.617,.147,W*.318,.327,0x222625,office)
    for(let n=0;n<6;n++)panel(u-W*.16,T-.614+n*.052,.15,W*.32,.034,0x807e6c,office)
   }else{
    for(let h of [.673,2.244])bar(p(u+k*W*.217,.167,h),p(u+k*W*.217,.167,h+.183),.034,0x86735f)
    if(variant%3===0)bar(p(u-.217*W,.168,.327),p(u+.217*W,.168,2.436),.025,0x424943)
   }
  }
  b(x-.144,1.265,.193,.029,.321,.091,0x565958,metal,1)
  if(!garage)decal(x+.443,1.547,.164,.288,.294,utilityTag)
  if(entry&&w>3.93&&p(x,0).length()<226)landingRails(e,x,min(w-.48,2.45))
 }else{
  for(let k=0;k<13;k++)b(x,y+.04+k*.067,.115,W-.054,.038,.078,color,metal,1)
  b(x,(T+y)*.5,.154,.053,T-y,.062,0x56544f,metal,1)
  panel(x-.863,.912,.024,.829,.413,0x888278,render)
  if(variant%2)decal(x-.229,.914,.033,.414,.342,exposed[variant%3])
 }
}
function entrance(e,u,w,ground,clr,j,biz=false){
 const {b,p,panel,pane,recess,decal}=e,W=min(w-.48,2.45)
 let door=j%4===1||biz,base=door?.21:.71,h=door?2.45:1.59
 if(e.gallery)return commercialBay(e,u,w,ground,j,door,biz)
 if(e.utility)return utilityBay(e,u,w,ground,j,door)
 panel(u-w/2,0,0,(w-W)/2,ground,clr,render,[.46,.48,1,.85])
 panel(u+W/2,0,0,(w-W)/2,ground,clr,render,[.46,.48,.88,.95])
 panel(u-W/2,0,0,W,base,0x686259)
 panel(u-W/2,base+h,0,W,ground-base-h,clr,render,[.83,.86,.73,.68])
 recess(u,base+h*.5,0,W,h,-.198,clr)
 if(door){
  if(biz)pane(u,base+h*.5,-.2,W,h,27,1.25,0x9ea2a0)
  else panel(u-W*.5,base,-.198,W,h,get([0x514f47,0x3f4c49,0x3e454e,0x604f42]),office,[.42,.43,.95,.85])
  for(let d of [-.47,0,.47])b(u+d*W,base+h*.5,-.126,.069,h,.11,0x383938,metal,1)
  b(u,h-.094,-.129,W,.091,.094,0x3c3c39,metal,1)
  b(u+.178,1.28,-.009,.04,.44,.049,silver,metal,2)
  b(u,h+.471,.52,W+.52,.128,1.42,0x686760,metal,1)
  b(u,h+.39,.47,.48,.053,.139,0xffecb9,light,1)
  for(let d of [-1,1])bar(p(u+d*W*.46,0,h+.084),p(u+d*W*.46,1.15,h+.436),.044,0x4c4b4a,metal,1)
  b(u,.205,.31,W+.34,.17,.93,0x817a70,mat,1)
  b(u-.25*W,1.371,-.078,.171,.269,.086,0x1e2226,metal,2)
  for(let t of [1.293,1.384,1.436])b(u-.25*W,t,-.026,.102,.024,.025,silver,metal,2)
  if(!biz&&w>3.93&&p(u,0).length()<226)backDoor(e,u,W,ground,j)
 }else{
  if(j%3===0&&p(u,0).length()<226)crawlSpace(e,u,w)
  pane(u,base+h/2,-.201,W,h,floor(R()*12),.49,0x909597)
  b(u,base+h*.5,-.163,.071,h,.11,0x96928b,mat,1)
  b(u,base,-.026,W+.18,.089,.393,0x78736f,mat,1)
  if(R()<.47)for(let d=-5;d<=5;d++)panel(u+W*d/12,base,-.01,.024,h,0x393732,office)
 }
}
function roofDetail(e,h,classic,core){
 const {b,len,p}=e
 b(len/2,h+.021,-.094,len+.048,.419,.286,0x888780)
 b(len/2,h+.261,-.094,len+.074,.056,.387,0x505454,metal,1)
 if(classic){
  for(let [y,w,d,c] of [[-.022,.18,.97,0xa7a192],[-.18,.083,.86,0x666158],[-.34,.252,.61,0x989488],[-.484,.046,.64,0xc9c0b1],[-.73,.097,.468,0xb0a996]])b(len/2,h+y,.041,len+.149,w,d,c)
  if(core)for(let j=.25;j<len;j+=.472)b(j,h-.557,.245,.151,.235,.309,0xb5ac9e,mat,1)
 }else b(len/2,h-.148,0,len+.14,.291,.511,0x8d8c87)
 if(len<10||!core)return
 for(let j=5;j<len-3;j+=13+3*R()){
  b(j,h+.563,-2.77,1.58,1.31,1.09,0x776e63)
  b(j,h+1.25,-2.77,1.74,.16,1.24,0x444743,metal)
  for(let t=-2;t<=2;t++)b(j+t*.267,h+.977,-2.194,.183,.122,.039,0x343634,mat,1)
  if(R()<.36){
   let top=h+2.59+1.5*R()
   bar(p(j,-2.9,h),p(j,-2.9,top),.023,0x514e48,metal,1)
   for(let k=0;k<4;k++)bar(p(j-.38,-2.91,top-k*.22),p(j+.38,-2.91,top-k*.22),.012,0x57534d,metal,1)
  }
 }
}
// Utility and entry details on exposed courtyard elevations.
const exposed=Array.from({length:3},(_,j)=>plaque(292,176,(g,w,h)=>{
 let seed=63774+j*17,next=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 g.save();g.beginPath()
 for(let k=0;k<82;k++){
  let a=TAU*k/82,r=.54+next()*.29+.117*cos(5*a)+.09*cos(3*a)+.039*sin(a*11)
  g.lineTo(146+136*r*cos(a),88+84*r*sin(a))
 }
 g.closePath();g.clip()
 g.fillStyle='#897e6b';g.fillRect(0,0,w,h)
 for(let k=0;k<8;k++)for(let t=-1;t<6;t++){
  g.fillStyle=['#724e39','#764532','#81614c','#875a48','#875b41'][floor(next()*5)]
  let x=56*t+28*(k%2),y=k*23
  g.fillRect(x,y,53,20)
  g.fillStyle='#32261a88';g.fillRect(x,y,53,3)
  for(let q=0;q<50;q++){g.fillStyle=q%2?'#2f222233':'#cebcac33';g.fillRect(x+next()*49,y+next()*19,2+next()*3,2)}
 }
 g.restore()
}))
const utilityTag=plaque(144,152,(g,w,h)=>{
 g.fillStyle='#c4b83c';g.beginPath();g.moveTo(72,3);g.lineTo(138,139);g.lineTo(5,139);g.closePath();g.fill()
 g.strokeStyle='#24261f';g.lineWidth=5;g.stroke()
 g.fillStyle='#24261f';g.beginPath()
 for(let [x,y] of [[74,37],[51,92],[72,84],[63,124],[95,69],[69,76]])g.lineTo(x,y)
 g.closePath();g.fill()
})
const patinated=standard(0xe9e6da,.66,.29,{map:tex.concrete_diff})
function yardFittings(e,i,id,ground,h,clr){
 const {b,p,len,panel,decal}=e
 let seed=i*414+id*712+1717,rand=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 // Dark, jointed granite skirt, washed limescale at the capping edge.
 const units=Math.ceil(len/1.38),W=len/units
 for(let j=0;j<units;j++){
  let x=j*W
  panel(x+.007,.148,.016,W-.014,.444,C(0x777269).multiplyScalar(.83+.29*rand()),render,[.43,.48,.93,.96])
 }
 b(len*.5,.6,.023,len,.043,.128,0x766f67,patinated,1)
 if(len<5)return
 let rise=ground-.51,height=rise+.38
 if(len>10){
  let bend=1.85+rand()*2
  const points=[[.063,rise],[bend,rise],[bend+.194,height],[len-.29,height]]
  for(let k=0;k<points.length-1;k++){
   let [u,y]=points[k],[v,t]=points[k+1]
   bar(p(u,.164,y),p(v,.164,t),.034,0x887659,patinated,1)
  }
  for(let x=bend+.33;x<len-.2;x+=3.72){
   b(x,height,.093,.048,.152,.16,0x524942,metal,2)
   b(x,height,.176,.072,.084,.058,0x584e49,patinated,2)
  }
  if(rand()<.7)wires(e,ground-.115)
 }
 const n=max(1,Math.round(len/4.86)),w=len/n
 if(n>=2&&w>3.9){
  let x=w
  let y=1.65+rand()*.34
  let steel=rand()<.43?0x87908d:0x747066
  panel(x-.35,y-.49,.019,.795,.921,0x777772,render,[.65,.78,.78,.75])
  b(x,y,.156,.583,.735,.239,steel,patinated,1)
  b(x,y,.286,.525,.673,.021,0x393835,metal,1)
  b(x,y,.309,.496,.65,.031,0xb3b5ae,patinated,1)
  b(x,y+.384,.206,.629,.044,.365,0x727471,patinated,1)
  decal(x,y+.041,.327,.129,.133,utilityTag)
  for(let k=0;k<4;k++)b(x,y-.242+k*.026,.334,.287,.009,.022,0x3d4143,metal,2)
  for(let s of [-1,1])b(x-.244,y+s*.198,.337,.019,.098,.032,0x807463,metal,2)
  b(x+.183,y-.015,.337,.035,.076,.026,0x504f4b,metal,1)
  for(let s of [-1,1]){
   let u=x+s*.138
   bar(p(u,.16,y+.37),p(u,.16,height),.021,0x494a46,metal,1)
   bar(p(u,.139,.29),p(u,.139,y-.32),.027,0x585955,metal,1)
   b(u,.84,.11,.081,.043,.113,0x474747,metal,2)
  }
  e.block(x,.168,.586,.336)
 }
 for(let k=0;k<n;k++){
  let x=(k+.5)*w
  const pattern=(k*29+i*13+id*41)%37
  if(k%4!==1&&w>3.87&&p(x,0).length()<196){
   // Sawn stone jambs, drip ledge, steel reveals and grilles on the
   // older ground floor windows. The ironwork stands off the plaster.
   const warm=pattern%3!==0,old=pattern%6<4
   let W=2.45,frame=warm?0x6d6153:0x5d6669
   b(x,2.288,-.116,W,.086,.128,frame,metal,1)
   for(let s of [-1,1]){
    b(x+s*1.181,1.506,-.116,.078,1.578,.128,frame,metal,1)
    if(old)panel(x+s*1.29-.083,.729,.026,.166,1.648,0x9a9183,render,[.71,.84,.89,.99])
   }
   if(old){
    b(x,2.378,.079,2.839,.115,.184,0x9b9286,patinated,1)
    b(x,2.441,.125,2.937,.049,.287,0x69645c,patinated,1)
    b(x,.819,.211,2.598,.043,.058,0x594f47,metal,1)
   }
   if(pattern%5<2){
    for(let y of [.886,1.266,1.868,2.193])b(x,y,.087,W,.032,.043,0x3f4240,metal,1)
    for(let j=-7;j<=7;j++){
     const u=x+j*.165
     b(u,1.515,.064,.023,1.495,.031,0x393c38,metal,1)
     if(j%2===0)b(u,1.56,.061,.057,.146,.046,0x635f4e,metal,2)
    }
   }else if(pattern%3){
    b(x,1.89,-.107,W,.057,.089,0x858077,metal,1)
    b(x,1.917,-.046,W,.012,.028,0x414241,metal,2)
   }
   if(k%3!==0&&pattern%4===1){
    b(x,.372,.042,.944,.243,.071,0x353634,metal,1)
    for(let l=0;l<5;l++)panel(x-.44,.289+l*.041,.091,.88,.013,0x878278,office)
   }
  }
  if(rand()>.65&&w>3.83){
   let u=x-w*.405,y=.81+rand()*1.6
   decal(u,y,.032,.569,.36,exposed[floor(rand()*3)],0xaca69d)
   decal(u+.07,y+.434,.026,.445,.709,fractures[floor(rand()*4)],0x989790)
  }
  if(k%4===1&&w>3.93){
   let tone=rand()<.47?0x7b746a:0x898274
   for(let s of [-1,1]){
    let u=x+s*1.327
    panel(u-.129,.17,.019,.269,2.59,tone,render,[.62,.58,.93,.86])
    b(u,2.673,.084,.315,.118,.241,0x8e887b,patinated,1)
    b(u,.414,.118,.294,.404,.256,0x69645a,patinated,1)
    for(let j=0;j<6;j++)panel(u-.099,.644+j*.326,.033,.204,.311,tone,render,[.92,.84,.98,.97])
   }
   // Corrugated awning with a rolled edge, drain and a lit bulkhead.
   b(x,2.91,1.199,2.987,.156,.093,0x3b4143,patinated,1)
   b(x,2.698,.077,.371,.133,.175,0x48443c,metal,1)
   b(x,2.684,.168,.283,.086,.021,0xffefb4,light,1)
   for(let j=0;j<23;j++)b(x+(j-11)*.122,2.99,.568,.025,.056,1.292,0x636764,patinated,2)
   for(let s of [-1,1])for(let y of [.546,1.431,2.24]){
    let u=x+s*1.176
    bar(p(u,-.052,y),p(u,-.052,y+.118),.027,0x5e5850,metal,2)
   }
   b(x+.598,1.462,-.15,.948,1.482,.061,0x4a514c,patinated,1)
   for(let y of [.823,2.091])b(x+.598,y,-.106,.854,.049,.049,0x3c4542,metal,1)
   for(let u of [.194,1.001])b(x+u,1.462,-.106,.049,1.248,.05,0x454943,metal,1)
  }
 }
}
// Дом проектных институтов, Красный проспект 157/1. The seams and
// doors below are in measured ground-plan space, with photographic bay ratios.
// Coarse grey precast panels. The mineral chips vary independently of the
// full-height seams and the vertical weather marks beneath each sill.
const instituteStone=(()=>{
 let n=50329
 const next=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
 const map=textureCanvas(384,384,(g,W,H)=>{
  g.fillStyle='#c7c6c2';g.fillRect(0,0,W,H)
  const colors=['#efece2','#89898a','#9e9d97','#e2e1e2','#626467','#f2f1ee','#afa897']
  for(let i=0;i<23000;i++){
   let x=next()*W,y=next()*H,size=.69+next()*3.2
   g.fillStyle=colors[floor(next()*colors.length)]
   g.fillRect(x,y,size,size*(.65+next()*.72))
  }
  for(let i=0;i<142;i++){
   g.fillStyle='rgba(86,76,57,.09)'
   g.fillRect(next()*W,next()*H,1+next()*7,next()*83)
  }
 })
 map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4
 return standard(0xffffff,.884,.015,{map,vertexColors:true})
})()
// The newer oblique view (Kalinin Square 06) shows six lights per
// group, paired transoms and a short group at the north end. In the
// frontal view (03), continuous aggregate bands link ten whole groups
// plus the two ends across three collinear map segments. No upright
// column splits the elevation at those intermediate OSM nodes.
const aggregate12=(()=>{
 let n=351761
 const next=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
 const map=textureCanvas(768,256,(g,w,h)=>{
  g.fillStyle='#b5afaa';g.fillRect(0,0,w,h)
  const samples=['#605e59','#a49e97','#787776','#85807a','#e8e1d8','#c2bcb2','#beb7b3','#d8d8d3']
  for(let i=0;i<42000;i++){
   let x=next()*w,y=next()*h,t=next()*2.57+.42
   g.fillStyle=samples[floor(next()*samples.length)]
   g.fillRect(x,y,t,t*(.64+next()*.94))
  }
  for(let i=0;i<90;i++){
   const x=next()*w,t=2+next()*14
   let streak=g.createLinearGradient(0,0,0,(.23+.79*next())*h)
   streak.addColorStop(0,next()>.4?'#433a2e37':'#34271e1c');streak.addColorStop(1,'#41372d00')
   g.fillStyle=streak;g.fillRect(x,0,t,h)
  }
  for(let [x,r] of [[51,19],[272,28],[681,27]]){
   let bloom=g.createRadialGradient(x,0,1,x,0,r*3.8)
   bloom.addColorStop(0,'#342d26c8');bloom.addColorStop(1,'#2f292100')
   g.fillStyle=bloom;g.fillRect(x-r*4,0,8*r,4*r)
  }
 })
 map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4
 return standard(0xffffff,.91,.012,{map,vertexColors:true,normalMap:tex.concrete_nor??null,normalScale:new T.Vector2(.11,.11)})
})()
function instituteFront12(e,id,base,step,h,frame){
 const {b,p,panel,pane,face,recess,len}=e
 const n=id===8?3:4,w=len/n,wh=1.93
 const lift=(s,t,d=0)=>p(s,d,t)
 const bank=id===6?0:id===7?4:8
 // Offsets of visible condensers in the wide survey, in window pitches.
 const units=[[4.21,7.37,8.69],[5.78,8.31,9.17,10.02],[4.95,6.02,8.62,8.86],
  [3.97,4.67,5.31,5.72,6.11,7.91,8.29,9.04,10.01,10.44],
  [4.05,5.02,5.48,10.89],[],[2.75,3.93,4.31,4.78,4.94]]
 const tone=[0xb0a69c,0xb9b0a6,0xb1aaa0,0xb5ada5,0xb1a89e,0xb7b0aa]
 const band=(index,Y,Z,depth=.004)=>{
  for(let j=0;j<n;j++){
   const x=w*j,u=.29*index+.51*(j+bank),end=Z-Y
   const tint=tone[(index*5+3*j+id)%tone.length]
   face(aggregate12,[[x,Y,depth],[x+w,Y,depth],[x+w,Z,depth],[x,Z,depth]],tint,
    [u,1-min(1,end*.551),u+1.02,1],[.84,.85,.93,.94])
   if(index>0){
    panel(x,Y,depth+.005,w,.044,0x554b41,officeEnamel)
    panel(x,Z-.038,depth+.005,w,.037,0x564e47,officeEnamel)
   }
   panel(x+w*.5-.012,Y,depth+.005,.021,end,0x6e675f,officeEnamel)
  }
 }
 for(let k=0;k<7;k++){
  const y=base+k*step+.544
  band(k,k?y-step+wh:base,y)
  b(len*.5,y-.034,.016,len,.065,.285,0x595349,metal)
  if(k===6)band(7,y+wh,h+.189,.273)
  for(let j=0;j<n;j++){
   // Vertical fluted metal strips interrupt the horizontal window ribbon.
   let u=(j+.5)*w,left=u-.539
   const scuffed=(j+3*k+bank)%8===2
   panel(left,y,-.009,1.078,wh,scuffed?0x91887b:0x999895,render,[.79,.79,.92,.87])
   for(let l=0;l<13;l++){
    let t=left+l*.0828
    panel(t+.012,y,.012,.036,wh,l%3===1?0xaaa89e:0xb2b1ae,office,[.74,.85,.92,.81])
   }
  }
  for(let j=0;j<=n;j++){
   const group=j+bank,salt=(group*19+5*k*k+7*k+47)%73
   const full=w-1.078,T=full/6,L=max(0,j*w-full*.5),W=j===0||j===n?full*.5:full
   const c=[0xbbb9af,0xd6d5d1,0xc4c3bd,0xbdc1c1,0xaba89f][salt%5]
   const blue=k===6&&group===7?0x775091:k===5||salt%7===3?0x81aacc:salt%9===6?0xadcbd8:0x6283aa
   const shut=k===5&&group<6||group===3&&k===1||k===4&&group===4||salt%13===0
   const on=salt%19===0
   recess(L+W*.5,y+wh*.5,0,W,wh,-.206,0x535255)
   pane(L+W*.5,y+wh*.5,-.203,W,wh,28,.79,C(on?0xf2e5df:blue).multiplyScalar(on?.62:.118+.031*(salt%8)),.039*(salt%5),.851+.031*(salt%4))
   if(on)b(L+W*.5,y+wh-.211,-.181,W*.59,.041,.037,0xe1e5e5,light,1)
   for(let i=0;i<(j===0||j===n?3:6);i++){
    let u=L+i*T,sash=i%3===1
    const graded=shut||((salt+i*5)%17===2)
    if(graded||((salt+3*i)%11===1)){
     let depth=graded?wh*(.908+.021*(salt%4)):.286+.143*(salt%6)
     panel(u+.023,y+wh-depth,-.159,T-.043,depth-.027,
      [0x79858c,0x616c74,0x919799,0x8e9190][(salt+(shut?1:i))%4],officeEnamel,[.75,.75,.94,.87])
    }
    b(u,y+wh*.5,-.052,.062,wh,.124,c,frame,1)
    if(!sash)continue
    const top=y+wh*(salt%8===3?.672:.746)
    b(u+T*.5,top,-.044,T,.059,.099,c,frame,1)
    if(!graded&&((salt+7*i)%8===1||k===5&&group>=6&&group<9)){
     const l=u+.04,r=u+T-.04,Y=y+.059
     panel(l,Y,-.103,r-l,top-Y-.041,0x131923,officeEnamel)
     face(officeEnamel,[[l,Y,.014],[r,Y,.014],[r,top-.177,-.085],[l,top-.177,-.085]],0x34415b)
     for(let v of [l,r])bar(p(v,.024,Y),p(v,-.081,top-.178),.018,c,frame)
     b(u+T*.5,top-.179,-.081,T-.079,.041,.042,c,frame,1)
    }
   }
   b(L+W,y+wh*.5,-.041,.059,wh,.128,c,frame,1)
   for(let y0 of [y,y+wh-.063])panel(L,y0,-.017,W,.063,c,officeEnamel)
  }
  for(let v of units[k]){
   if(v<bank||v>=bank+n)continue
   const u=(v-bank)*w,Y=y-.436
   // Pipework, water marks below brackets and a visible shadowed recess.
   panel(u-.374,Y-.389,.015,.912,.723,0x49453e,officeEnamel)
   for(let s of [-1,1])panel(u+.26*s-.029,Y-.717,.015,.051,.402,0x544a42,officeEnamel)
   aircon(e,u,Y,.046)
   bar(p(u+.411,.201,Y),p(u+.522,.092,Y+.298),.031,0x766e64,mat,1)
  }
 }
 // Narrow end fins close the side walls. No extra concrete columns at
 // the joins between the segments of the mapping polygon.
 b(len*.5,h+.227,.098,len,.081,.453,0x48413b,metal)
 if(id===6||id===8){
  let u=id===6?.127:len-.127
  b(u,(h+base)*.5+.36,.138,.277,h-base+.72,.311,0x847968,patinated)
  b(u,h+.704,.127,.324,.057,.415,0x493e32,metal)
 }
 // Wide rooftop stair landing with a projecting dark canopy. The
 // lightly sagging cables follow its roof-line stanchions, above the deck.
 if(id===6){
  const u=len*.826
  b(u,h+.618,-4.098,6.42,1.218,4.29,0x6d655c,patinated)
  b(u,h+1.442,-3.192,7.89,.131,6.958,0x47423a,metal)
  for(let s of [-1,1])bar(p(u+s*3.524,-.394,h),p(u+s*3.524,-.394,h+1.436),.055,0x393937)
  for(let [s,H] of [[.167,2.82],[.262,3.46],[.683,5.981],[.781,2.27]]){
   const X=len*s
   bar(p(X,-1.346,h),p(X,-1.346,h+H),.043,0x5c5d5c,metal)
   for(let h0 of [H-.127,H-.448])bar(p(X-.251,-1.346,h+h0),p(X+.251,-1.346,h+h0),.018,0x606161,metal,1)
  }
 }
 if(id===8){
  const X=len-3.837
  bar(p(X,-1.237,h),p(X,-1.237,h+3.172),.041,0x434542,metal)
  for(let H of [h+2.948,h+1.924])bar(p(X-.941,-1.237,H),p(X+.935,-1.237,H),.027,0x514f4a,metal)
 }
 if(id!==7){
  const U=id===6?.152:len-.131
  bar(p(U,-1.374,h),p(U,-1.374,h+1.56),.038,0x5b5956,metal)
 }
 for(let j=0;j<2;j++){
  let f=u=>{let d=(u/w+bank)/11;return lift(u,h+.318+.96*abs(d-.58)+.538*j+1.08*max(0,1-abs(d-.271)*7),-1.374)}
  for(let k=0;k<10;k++)bar(f(k*len/10),f((k+1)*len/10),.014,0x464443,metal,1)
 }
}
function institute(e,id,base,step,h){
 const frame=typeof windowVinyl10==='undefined'?metal:windowVinyl10
 if(id===6){instituteFront12(e,id,base,step,h,frame);return}
 if(id===7||id===8){instituteFront12(e,id,base,step,h,frame);return}
 const {len,b,p,panel,pane,recess}=e
 const granite=0xb7a999
 b(len/2,h+.173,.127,len+.019,.289,.305,0x6e6862,patinated)
 for(let u of [.16,len-.16])b(u,(h+base)*.5,.078,.269,h-base,.233,0x9d9485,patinated)
 for(let k=0;k<7;k++){
  const Y=base+k*step,y=Y+.544,wh=1.93
  panel(0,Y,0,len,y-Y,granite,instituteStone,[.87,.92,.74,.71])
  panel(0,y+wh,0,len,step-wh-.544,granite,instituteStone,[.82,.8,.92,.91])
  const W=1.37,x=id===5?len*.354:len*.681
  for(let m=0;m<3;m++){
   const l0=m*len/3,l1=(m+1)*len/3
   for(let [a,t] of [[l0,min(x-W*.5,l1)],[max(l0,x+W*.5),l1]]){
    if(t>a)panel(a,y,0,t-a,wh,0xb3a798,render,[.83,.83,.89,.88])
   }
   panel(l0,Y,.007,.027,step,0x655d55,render)
   panel(l0,Y+step-.031,.007,len/3,.021,0x756f67,render)
  }
  recess(x,y+wh*.5,0,W,wh,-.204,0x645d57)
  pane(x,y+wh*.5,-.196,W,wh,28,.52,0x697780)
  b(x,y+wh*.5,-.11,.067,wh,.183,0xd4d2bf,frame,1)
  b(x,y+1.433,-.11,W,.076,.178,0xc0c1b8,frame,1)
 }
}
// Вилка Ложка at Красный проспект 157/1. Model the signed corner return,
// shallow hung fascia and ventilated screen separately. Local s points east.
function timberRestaurant(e,ground){
 const {len,p,b,panel,decal,pane,face,block}=e,w=len/6,right=w*4
 const jamb=2.619,glass=4.232,end=right-.573,head=3.263,front=1.036
 // Preserve the walk-through and food atlas registration of the previous bay.
 if(typeof diningViews!=='undefined'){
  const eye=p(1.5*w,4.85)
  diningViews.push([eye.x,eye.z,e.a,.045,1.5,'vl'])
 }
 // Keep the seeded variations of neighbouring tenancies unchanged.
 for(let i=0;i<5;i++)R()
 let grainSeed=731652
 const grain=()=>((grainSeed=Math.imul(grainSeed,1664525)+1013904223>>>0)/4294967296)
 const boards=textureCanvas(512,1536,(g,W,H)=>{
  g.fillStyle='#efe5da';g.fillRect(0,0,W,H)
  for(let i=0;i<4300;i++){
   const u=grain()*W,y=grain()*H,h=grain()*378+4
   g.strokeStyle=grain()>.5?'rgba(79,39,21,.14)':'rgba(255,250,232,.44)'
   g.lineWidth=.17+grain()*.97;g.beginPath();g.moveTo(u,y)
   g.bezierCurveTo(u+sin(y*.054)*1.6,y-h*.46,u+sin(y*.019)*.89,y-h*.72,u+grain()-.5,y-h);g.stroke()
  }
  for(let i=0;i<44;i++){
   const x=grain()*W,y=grain()*H,r=grain()*1.9+.34
   for(let j=1;j<5;j++){
    g.beginPath();g.ellipse(x,y,j*r,j*r*(j+1.2),.01,0,TAU)
    g.strokeStyle='rgba(98,54,26,.25)';g.lineWidth=1/j;g.stroke()
   }
  }
 })
 boards.anisotropy=8
 const wood=standard(0xf1f2e6,.68,.019,{map:boards,vertexColors:true})
 function timber(s,L,R,Y,T,d,D,N,broad=false){
  const pitch=(R-L)/N
  for(let k=0;k<N;k++){
   const x=L+(k+.5)*pitch,l=x-(broad?.019:pitch*.331),r=2*x-l,t=T-grain()*.007
   const z=d+(grain()-.5)*.007,q=d-D,offset=.717*grain(),v=.1*grain()
   const color=C([0xeac2a0,0xffd4a9,0xffdbb2,0xf0bd95,0xf4ccab][floor(grain()*5)]).multiplyScalar(.84+.36*grain())
   const ao=Y<.18?[.52,.61,.98,1]:broad?[.68,.67,.85,.86]:[.91,.97,1,.98]
   s.face(wood,[[l,Y,z],[r,Y,z],[r,t,z],[l,t,z]],color,[offset,v,offset+.045,v+(t-Y)*.255],ao)
   // Side returns of each slat darken into the joint. The broad fins
   // have sufficient depth to screen the room at an oblique approach.
   s.face(wood,[[l,Y,q],[l,Y,z],[l,t,z],[l,t,q]],color,[offset,v,offset+.236,v+(t-Y)*.255],broad?[.113,.468,.527,.128]:[.22,.68,.82,.27])
   s.face(wood,[[r,Y,z],[r,Y,q],[r,t,q],[r,t,z]],color,[offset,v,offset+.236,v+(t-Y)*.255],broad?[.497,.124,.154,.475]:[.64,.18,.23,.7])
  }
 }
 // The south wall carries a small enamel plaque. The front is unmarked here.
 const origin=p(0,0),pt=p(0,front),turn=side([origin.x,origin.z],[pt.x,pt.z])
 b(jamb*.5,head*.5,.466,jamb,head,.951,0x604234,mat)
 b(right*.5,3.883,.421,right,1.244,1.092,0x5b4232,mat)
 b(right*.5,4.555,.484,right+.021,.172,1.177,0xf4f4ee,metal)
 for(let x=1.911;x<right;x+=2.151)b(x,4.555,1.073,.011,.162,.005,0x595754,metal,1)
 b(jamb*.5,head,1.002,jamb,.046,.078,0x28272a,metal,1)
 timber(e,0,jamb,.102,head-.023,front,.098,39)
 timber(e,0,right,head+.025,4.494,front,.091,274)
 b(.033,2.287,front*.5,.071,4.403,front,0x553a2c)
 timber(turn,.035,front,.102,head-.023,.066,.074,16)
 timber(turn,.035,front,head+.025,4.494,.066,.074,16)
 turn.b(.51,head,.046,1.027,.046,.051,0x302729,metal)
 turn.b(.535,4.555,.029,1.109,.175,.111,0xe3e4df,metal)
 block(jamb*.5,.512,jamb,1.045)
 const notice=plaque(200,252,(g,W,H)=>{
  g.fillStyle='#f6f4e9';g.fillRect(0,0,W,H)
  for(let [i,txt] of ['УЛИЦА','НОСИТ ИМЯ','ЕВДОКИИ БОРИСОВНЫ','КОВАЛЬЧУК','(1881–1919 гг.)'].entries())typeLine(g,txt,100,20+22*i,i===3?17:14,174,'#544e47')
  for(let [i,txt] of ['МУЖЕСТВЕННОЙ ГЕРОИНИ','БОЛЬШЕВИСТСКОГО ПОДПОЛЬЯ,','ПОГИБШЕЙ','ОТ РУК БЕЛОГВАРДЕЙЦЕВ','В БОРЬБЕ ЗА ВЛАСТЬ','СОВЕТОВ'].entries())typeLine(g,txt,100,137+19*i,12,174,'#554f49')
  for(let x of [11,189])for(let y of [11,241]){g.fillStyle='#565652';g.fillRect(x-2,y-2,4,4)}
 })
 turn.b(.529,1.823,.079,.381,.487,.024,0xa99a80,metal,1)
 turn.decal(.529,1.823,.093,.376,.481,notice)
 // Warm folded metal lining of the recess and the flush, round ceiling lamps.
 b(jamb,1.716,.555,.059,3.113,.968,0xd7a167,mat)
 b((right+end)*.5,1.706,.464,right-end,3.186,.984,0xc28c5d,mat)
 timber(e,right-.267,right,.104,head-.018,front,.101,4)
 block((end+right)/2,.487,right-end,1.037)
 b((right+jamb)*.5,head,.481,right-jamb,.049,1.11,0xefba7e,mat)
 for(let j=0;j<11;j++){
  const x=jamb+.676+(right-jamb-1.39)*j/10
  bar(p(x,.694,3.222),p(x,.694,3.246),.095,0x786044,metal)
  bar(p(x,.694,3.205),p(x,.694,3.227),.079,j===3||j===8?0xada89b:0xffecd0,j===3||j===8?mat:light)
  if(j%2===1)b(x+.575,3.236,.484,.008,.006,1.108,0x745033,metal,1)
 }
 // A single white metal door, narrow sidelight, lock rail, pull and hinges.
 const door=3.353,doorW=1.165,alum=0xf2f2eb,room=tex.dining?35:21
 const emblem=(g,x,y,r)=>{
  g.save();g.translate(x,y);g.scale(r*.01,r*.01)
  g.fillStyle='#298633';g.beginPath();g.arc(0,3,94,0,TAU);g.fill()
  g.fillStyle='#166d38';g.beginPath();g.moveTo(-8,-66)
  for(let [u,v] of [[-44,-93],[-32,-105],[-13,-92],[-13,-115],[8,-115],[8,-93],[29,-107],[42,-99],[14,-66]])g.lineTo(u,v)
  g.closePath();g.fill()
  g.fillStyle='#fffcf2';g.beginPath();g.ellipse(-44,-17,17,29,-.19,0,TAU);g.fill()
  g.lineWidth=8;g.strokeStyle='#fffcf2';g.beginPath();g.moveTo(-42,-11);g.bezierCurveTo(-43,69,41,70,46,-9);g.stroke()
  for(let i=-1;i<2;i++)g.fillRect(43+i*10,-40,5,36)
  g.beginPath();g.ellipse(45,-7,13,11,.01,0,TAU);g.fill();g.restore()
 }
 const hours=plaque(186,242,(g,W,H)=>{
  emblem(g,93,71,57)
  typeLine(g,'08–23',93,165,46,149,'#fffdf7')
  typeLine(g,'ЕЖЕДНЕВНО',93,201,11,151,'#faf6f0')
  g.fillStyle='#ede8d3';g.fillRect(23,218,140,2)
 })
 b((glass+jamb)*.5,2.937,.533,glass-jamb,.609,.181,0xc79363,mat)
 b(2.708,1.504,.52,.151,2.311,.183,0xc68755,mat)
 b(glass-.035,1.5,.289,.091,2.321,.608,0xc68755,mat)
 pane(3.477,1.511,-.426,1.496,2.265,room,.352,0x6c747a,.234,.56)
 e.recess(3.477,1.511,.501,1.496,2.265,-.43,0x665644)
 for(let x of [door-doorW*.5,door+doorW*.5,4.134]){
  b(x,1.527,.536,.103,2.267,.132,alum,metal)
  b(x-.049,1.536,.604,.013,2.214,.009,0x57575a,metal,1)
 }
 for(let [y,h] of [[.488,.15],[1.384,.092],[2.558,.131]]){
  b(door,y,.54,doorW,h,.129,alum,metal)
  b(door,y+h*.5,.595,doorW-.087,.016,.016,0x595753,metal,1)
 }
 for(let y of [.604,1.303,2.313])bar(p(2.776,.623,y),p(2.776,.623,y+.142),.022,alum,metal)
 b(3.934,1.413,.628,.059,.22,.023,0x777575,metal,1)
 bar(p(3.836,.697,1.143),p(3.836,.697,1.712),.023,0xebe8db,metal)
 for(let y of [1.176,1.683])bar(p(3.836,.598,y),p(3.836,.697,y),.019,0xbebeb7,metal)
 decal(door,2.054,.562,.324,.429,hours)
 const seal=p(3.455,.542,1.52)
 instance(pl,shopGlass,seal.x,seal.y,seal.z,1.41,2.179,1,0xbed5dc,e.a,1)
 // Full-height fins. Behind the screen, a single dining room divided into
 // three spans, with real window rails, oak counter, stools and pendant lamps.
 const span=(end-glass)/3
 for(let i=0;i<3;i++){
  const x=glass+(i+.5)*span
  pane(x,1.808,-1.435,span+.004,2.869,room,.815,[0xa6764f,0x7a624f,0x94725b][i],.07+i*.198,.58+i*.19)
  b(x,3.182,-.738,span,.139,1.521,0x6e5140)
  b(x,.752,-.726,span,.761,1.484,0x382a24)
  b(x,1.179,-.566,span-.025,.075,.606,0xb38a61,patinated,1)
  b(x,2.588,-.034,span,.054,.058,0x67605b,metal,1)
  for(let k of [-1,0,1]){
   let u=x+k*span*.5
   b(u,1.894,-.016,.064,2.667,.091,0x675046,metal,1)
  }
  for(let j=0;j<3;j++){
   let u=x+span*(j-1)*.282+grain()*.128
   bar(p(u,-.956,.55),p(u,-.956,1.02),.04,0x2f2924,metal)
   b(u,1.02,-.956,.378,.09,.385,i===1?0x725849:0x917453,patinated,1)
   b(u,1.258,-1.113,.343,.392,.071,0x704937,mat,1)
   if(j!==1){
    const h=2.39+grain()*.18
    bar(p(u,-.737,h),p(u,-.737,3.13),.009,0x473c34,mat)
    bar(p(u,-.737,h-.16),p(u,-.737,h+.019),.162,0xc6945b,metal)
    bar(p(u,-.737,h-.168),p(u,-.737,h-.147),.145,0xffdba2,light)
   }
  }
  const sheet=p(x,.046,1.825)
  instance(pl,shopGlass,sheet.x,sheet.y,sheet.z,span,2.738,1,0x95adb8,e.a,1)
 }
 for(let y of [.514,3.127])b((end+glass)*.5,y,.249,end-glass,.054,.392,0x8a7564,metal,1)
 timber(e,glass,end,.44,3.261,.531,.193,54,true)
 block((end+glass)*.5,.242,end-glass,.585)
 // Raised channel letters and tomato logo. Side laminations stop the
 // letters disappearing at grazing angles along the street.
 const badge=plaque(240,258,(g,w,h)=>emblem(g,w*.5,h*.53,116))
 const name=plaque(1440,170,(g,W,H)=>typeLine(g,'ВИЛКА ЛОЖКА',W*.5,H*.541,168,W-17,'#ffffff','bold'))
 const tagline=plaque(518,79,(g,W,H)=>typeLine(g,'фермерское кафе',W*.5,H*.531,56,W-12,'#fffcf9'))
 bar(p(5.493,1.035,3.856),p(5.493,1.147,3.856),.474,0xe1ddd0,metal,0)
 decal(5.493,3.901,1.156,1.04,1.118,badge)
 for(let i=0;i<8;i++){
  const col=i===7?0xffffff:i===0?0x251e19:0x968a79
  decal(9.783,3.864,1.049+.014*i,6.81,.811,name,col)
  if(i%2===1)decal(15.294,3.705,1.043+.011*i,3.291,.481,tagline,col)
 }
 // Stone landing and the two shallow treads. Use real riser height above
 // the surrounding pavement, which is approximately 0.14 m above road grade.
 const stone=0x565657,nose=0xada89e,iron=0x3f3935,left=2.534,rail=5.897
 b((end+jamb)*.5,.249,.216,end-jamb,.256,.766,0x4d4542,patinated)
 b((end+rail)*.5,.421,.244,end-rail+.025,.055,.801,stone,patinated)
 for(let [edge,y] of [[1.777,.231],[1.457,.337],[1.121,.437]]){
  b((left+rail)*.5,(.12+y)*.5,(edge+.256)*.5,rail-left,y-.12,edge-.256,stone,patinated)
  b((left+rail)*.5,y,edge-.033,rail-left+.017,.028,.093,nose,patinated,1)
  for(let j=1;j<=3;j++)b(left+(rail-left)*j/4,y+.002,edge-.17,.009,.013,.236,0x302e2c,mat,1)
 }
 block((left+rail)*.5,.864,rail-left,1.714)
 b(door,.458,.834,1.15,.013,.461,0x33302e,mat,1)
 for(let i=0;i<17;i++)b(door+(i-8)*.063,.468,.834,.018,.011,.427,0x514a41,mat,2)
 for(let [z,y,h] of [[.621,.452,1.328],[1.115,.435,1.328],[1.78,.146,1.06]]){
  bar(p(rail,z,y),p(rail,z,h),.023,iron)
  bar(p(rail,z,y),p(rail,z,y+.048),.059,0x787169)
 }
 bar(p(rail,.624,1.328),p(rail,1.115,1.328),.024,iron)
 bar(p(rail,1.115,1.328),p(rail,1.78,1.06),.024,iron)
 for(let x of [6.934,7.413]){
  for(let t of [.74,1.628]){
   bar(p(x,t,.124),p(x,t,.486),.021,0xafaaa0,metal)
   bar(p(x,t,.122),p(x,t,.184),.058,0x666665,metal)
  }
  let arc=k=>p(x,1.184+.444*cos(PI*k/15),.486+.444*sin(PI*k/15))
  for(let j=0;j<15;j++)bar(arc(j),arc(j+1),.021,0xbcb9b1,metal)
  block(x,1.182,.076,.933)
 }
 // Three open staved waste baskets with steel frames and folded liners.
 for(let [u,s,green] of [[1.451,1.405,true],[2.219,1.403,false],[6.301,1.489,false]]){
  let rim=green?0x228148:0x302c2a,staff=green?0xe4ab6e:0x83503c
  b(u,.427,s,.49,.553,.485,rim,metal,1)
  for(let j=0;j<4;j++){
   let c=C(staff).multiplyScalar(.71+grain()*.51),y=.241+j*.118
   for(let k of [-1,1]){
    b(u,y,s+k*.243,.539,.069,.044,c,patinated,1)
    b(u+k*.245,y,s,.048,.069,.473,c,patinated,1)
   }
  }
  for(let k of [-1,1]){
   b(u,.732,s+k*.226,.558,.045,.088,rim,metal,1)
   b(u+k*.236,.732,s,.085,.045,.372,rim,metal,1)
  }
  b(u,.711,s,.418,.024,.391,0x161412,mat,1)
  if(green)decal(u,.479,s+.271,.155,.169,badge)
  {
   const cut=k=>{let t=clamp(k/9,0,1);return[u-.231+.462*t,.619+grain()*.021-.064*sin(t*PI),s+.276+grain()*.016]}
   let l=cut(0)
   for(let i=0;i<9;i++){
    let r=cut(i+1)
    face(officeEnamel,[l,r,[r[0],.71,s+.242],[l[0],.703,s+.248]],C(0x282627).multiplyScalar(.54+grain()*1.64))
    l=r
   }
  }
  block(u,s,.542,.534)
 }
 // The last two bays of the frontage are a recessed arcade. Painted red
 // round supports here are visibly papered and chipped in the survey view.
 const A=right,W=len-right,X=A+W*.5
 b(X,3.83,.035,W,1.333,1.875,0x494647,patinated)
 b(X,3.157,-.718,W,.108,3.409,0xb7af9f,patinated)
 b(X,4.459,.982,W,.058,.072,0x242427,metal)
 b(X,.132,-1.153,W,.015,2.427,0x807871,patinated)
 b(X,1.658,-2.405,W,3.097,.193,0xc4beb4,mat)
 for(let j=0;j<31;j++)panel(A,.283+j*.092,-2.302,W,.011,0xaaa298,officeEnamel)
 b(X,.295,-2.221,W,.357,.205,0x484345,patinated)
 for(let u of [A+.04,len-.04])b(u,1.629,-1.192,.085,3.07,2.527,0x87817c,patinated)
 const door2=A+2.43
 b(door2,1.364,-2.241,1.607,2.191,.118,0xe2ded6,metal,1)
 b(door2,1.394,-2.16,1.265,2.062,.085,0xbab9b3,metal,1)
 for(let i=0;i<3;i++)b(door2+(i-1)*.23,.73,-2.112,.143,.444,.013,0x434143,metal,1)
 b(door2-.473,1.623,-2.102,.109,1.195,.012,0x524f4a,metal,1)
 for(let j=0;j<2;j++)b(door2,.191+j*.105,-1.83-j*.19,2.293,.121,.781,0x4b4542,patinated,1)
 pane(len-1.492,1.72,-2.291,2.782,2.532,25,.846,0xb1aaa5)
 for(let j=0;j<5;j++)b(len-.115-j*.69,1.729,-2.221,.055,2.579,.074,0x28292a,metal,1)
 for(let y of [2.138,2.963])b(len-1.486,y,-2.216,2.806,.053,.106,0x28292a,metal,1)
 for(let [j,u] of [A+.717,A+3.528,A+6.409,len-.376].entries()){
  const color=j<3?0x8b2227:0xd7d6cf,s=.369
  bar(p(u,s,.139),p(u,s,3.114),.212,color,mat,0)
  bar(p(u,s,.108),p(u,s,.244),.229,0x403e40,metal,1)
  b(u,3.085,-.862,.205,.129,3.119,0xb4ad9f,patinated,1)
  block(u,s,.415,.417)
  if(j===3)continue
  for(let i=0;i<43;i++){
   const phi=grain()*2.7-1.73,y=.526+grain()*1.452
   const dx=.021+grain()*.46,h=.017+grain()*.174
   const v=(angle,y)=>[u+.218*sin(angle),y,s+.218*cos(angle)]
   face(officeEnamel,[v(phi,y),v(phi+dx,y),v(phi+dx,y+h),v(phi+.02,y+h*.8)],i%5===0?0x41648b:0xbcb8a9)
  }
  b(u,2.654,.593,.238,.171,.035,0xd2c8ae,mat,1)
  for(let k of [-1,0,1])b(u,2.654+k*.037,.612,.177,.012,.005,0x8c3934,mat,1)
 }
 // In the more recent restaurant-side view the orthopaedic sign is in
 // raised gold letters on a grey band. Secondary plaques mark offices in
 // the institute, including the driving school up on the sixth floor.
 panel(A,3.182,.977,W,1.249,0x716f6e,officeEnamel,[.71,.79,.96,.96])
 for(let j=1;j<5;j++)panel(A+j*W/5,3.192,.98,.018,1.23,0x3f3f40,officeEnamel)
 const channel=(u,text,sub,ink,w)=>{
  const lettering=plaque(456,137,(g,W,H)=>{
   typeLine(g,text,W*.5,48,75,441,ink)
   typeLine(g,sub,W*.5,111,37,406,'#f6f4ed')
  })
  for(let x of [u-w*.339,u+w*.339])b(x,3.821,1.009,.082,.438,.067,0x999688,metal,1)
  for(let j=0;j<5;j++)decal(u,3.834,.999+j*.022,w,w*.30,lettering,j===4?0xffffff:j===0?0x363536:0xa39c91)
 }
 channel(A+1.681,'ОРТОПЕДИЯ','ДЛЯ ВСЕХ','#efca71',2.639)
 channel(A+4.852,'АВТОШКОЛА','6 ЭТАЖ  •  ОФИС 604/1','#accafa',2.423)
 channel(A+7.523,'МРТ','ДИАГНОСТИКА','#8ad8cb',1.974)
 for(let j=0;j<3;j++){
  const u=A+1.444+2.813*j
  b(u,3.044,-.814,1.298,.072,.199,0x777674,metal,1)
  b(u,3.001,-.814,1.226,.021,.156,0xeee7d7,light,1)
 }
}
// Wrap the actual window and door reveals on the three short returns
// in silver cassettes and red corner panels. Small display shelves sit
// within the existing window depth. No extension into the footway.
function monroReturn12(e,id,ground){
 const {len,p,panel,face,b,decal}=e
 const n=id===16?1:2,w=len/n,W=2.45
 const brick=0xa11e2b,pale=0xb2b5b4,edge=0x686767
 const sheet=(x,y,w,h,c)=>{
  if(w<.022||h<.018)return
  panel(x,y,.016,w,h,edge,officeEnamel)
  panel(x+.01,y+.009,.019,w-.02,h-.018,c,officeEnamel,[.79,.82,.97,.94])
 }
 for(let j=0;j<n;j++){
  const u=w*(j+.5),red=id===16||id===17&&!j,post=(w-W)*.5
  const c=red?brick:pale
  for(let s of [-1,1]){
   const x=s<0?j*w:u+W*.5
   for(let k=0;k<5;k++)sheet(x,.157+k*.813,post,.813,c)
   b(u+s*W*.5,1.531,.021,.056,j?2.531:1.656,.104,0x6e6f6f,metal,1)
  }
  let y=j?2.662:2.313
  for(let s of [-1,1]){
   const x=u+(s-1)*W*.25
   for(let k=0;k<3;k++)sheet(x,y+(4.222-y)*k/3,W*.5,(4.222-y)/3,red&&s>0?brick:pale)
  }
  b(u,4.279,.061,w-.008,.148,.135,red?brick:pale,metal)
  if(j){
   const text=plaque(472,81,(g,W,H)=>typeLine(g,'МОНРО',W*.5,44,78,384,'#fffaf5'))
   b(u,3.586,.129,2.67,.615,.216,brick,mat)
   decal(u,3.583,.249,2.454,.421,text)
   continue
  }
  // Merchandise with curved uppers and contrasting rubber soles,
  // viewed behind a separate layer of reflective display glass.
  b(u,1.503,-.094,W-.04,1.55,.021,0x544c43,mat,1)
  for(let k=0;k<3;k++){
   let y=.774+k*.451
   b(u,y,.001,W-.036,.044,.174,0xbcb6a7,metal,1)
   for(let item=0;item<5;item++){
    const x=u+(item-2)*.443,Y=y+.029
    const c=[0x413732,0x995c42,0x28282b,0x865541,0xe2dbcc][(item+id*3+2*k)%5]
    let last
    const dir=k===1?-1:1
    for(let [t,h] of [[-.147,.097],[-.122,.128],[-.067,.104],[-.026,.151],[.064,.081],[.136,.062],[.155,.031]]){
     let v=[x+dir*t,Y+h,.034]
     if(last){
      const [a,d]=dir>0?[last,v]:[v,last]
      face(officeEnamel,[[a[0],Y+.021,.034],[d[0],Y+.021,.034],d,a],c,null,[.65,.72,.98,.99])
      face(officeEnamel,[a,d,[d[0],d[1],-.052],[a[0],a[1],-.052]],c)
     }
     last=v
    }
    b(x,Y+.014,-.011,.308,.028,.099,k?0xd0cabb:0x574537,mat,1)
   }
  }
  b(u,2.279,.003,W,.046,.169,0x544d47,metal,1)
  b(u,2.249,-.018,W-.192,.018,.068,0xffe5b9,light,1)
  const glass=p(u,.086,1.503)
  instance(pl,shopGlass,glass.x,glass.y,glass.z,W-.037,1.543,1,0xc9d2db,e.a,1)
  b(u,1.499,.095,.032,1.565,.041,0x494846,metal,1)
 }
}
// The red corner is behind the low shop row, level with the mapped
// Монро location. The upper cabinets sit above the existing roof.
function northRetail12(e,id,ground){
 const {b,p,decal,len,panel}=e
 if(id===14){
  const w=len/9
  for(let j=0;j<9;j++){
   const x=w*(j+.5),u=j*w
   panel(u,3.521,.012,w-.013,1.102,j%3===2?0x727171:0x6c6967,officeEnamel,[.76,.74,.98,.94])
   b(x,3.504,.157,w-.008,.076,.347,0x494644,metal)
   b(x,3.575,.306,w-.008,.032,.045,0xb7b2a5,metal,1)
   b(x,4.592,.052,w-.011,.072,.239,0x938e84,metal)
   if(j===0||j===2||j===4)continue
   for(let s of [-1,1])b(x+s*.694,3.459,.118,.044,.039,.192,0x58534e,metal,1)
   b(x,3.436,.117,1.515,.034,.143,0xc5c1b6,metal,1)
  }
  return
 }
 if(id!==16)return
 const height=ground+2.682,W=len-.086
 const red=0xbc2b2e
 b(len*.5,ground+1.3,-1.932,W,2.744,3.927,0x736969,metal)
 b(len*.5,height,-1.932,W+.117,.069,4.041,0x847f77,metal)
 const type=plaque(626,139,(g,w,h)=>typeLine(g,'МОНРО',w*.5,74,147,w-9,'#fffefa'))
 const start=p(.043,.029),corner=p(len-.043,.029),end=p(len-.043,-3.871)
 for(const [A,B] of [[start,corner],[corner,end]]){
  const f=side([A.x,A.z],[B.x,B.z]),d=f.len
  for(let j=0;j<2;j++)for(let k=0;k<3;k++)
   f.b((j+.5)*d*.5,ground+.436+k*.884,.059,d*.5-.03,.861,.135,(k+j)%3===1?0xc03531:red,mat)
  for(let j=0;j<3;j++)f.b(j*d*.5,ground+1.318,.115,.021,2.621,.024,0xd4d3ca,metal,1)
  for(let k=0;k<2;k++)f.b(d*.5,ground+.879+k*.884,.115,d,.02,.028,0xbcb9ad,metal,1)
  for(let j=0;j<6;j++)f.b((j+.22)*d/5.45,height+.359,-.149,.037,.726,.064,0x403e3b,metal)
  f.b(d*.5,height+.133,-.131,d,.033,.049,0x383b3d,metal)
  f.b(d*.5,height+.668,-.131,d,.036,.049,0x393a39,metal)
  for(let k=0;k<6;k++)f.decal(d*.5,height+.545,-.114+k*.027,d-.079,.899,type,k===5?0xffffff:0x554f49)
 }
}
// Zinc roof with mitred hips at the irregular plan of Красный проспект 188.
function roof188(pts,h){
 const {face}=side([104,-42],[105,-42])
 const base=h+.224
 const A=[154.7,-67.35],K=[107.51,-34.02],L=[111.67,20.84],M=[123.41,27.04]
 const top=base+1.689
 function R(P,y){return [P[0]-104,y,P[1]+42]}
 function roofPlane(i,j,U,V,color){
  const a=pts[i],b=pts[j]
  const corners=[R(a,base),R(b,base),R(V,top),R(U,top)]
  // Clockwise footprint in x,z gives an upward face in the scene.
  face(office,corners,color,null,[.78,.79,.991,.928])
  const n=max(2,Math.round(hypot(a[0]-b[0],a[1]-b[1])/1.045))
  for(let k=1;k<n;k++){
   const f=k/n
   const low=V3(a,b,f,base+.014),upper=V3(U,V,f,top+.014)
   bar(low,upper,.014,0xa09b92,metal,1)
  }
  bar(V3(a,a,0,base),V3(U,U,0,top),.068,0x7b7b74,metal)
 }
 function V3(a,b,f,y){return V(a[0]+(b[0]-a[0])*f,y,a[1]+(b[1]-a[1])*f)}
 roofPlane(0,3,A,K,0xa5a8a7)
 roofPlane(3,7,K,L,0x929697)
 roofPlane(7,8,L,M,0x9fa1a0)
 roofPlane(8,11,M,M,0x8d908e)
 roofPlane(11,12,M,L,0x8e918e)
 roofPlane(12,13,L,K,0x999d9b)
 roofPlane(13,15,K,A,0x969b9c)
 roofPlane(15,0,A,A,0x858383)
 for(let [U,W] of [[A,K],[K,L],[L,M]]){
  const e=side(U,W),{len,b}=e
  b(len/2,top,.01,len+.18,.143,.22,0x717573,metal)
  for(let x=2.174;x<len-2;x+=9.48){
   let H=top+.722+.32*sin(x)
   b(x,H-1.033,.85,1.281,2.066,.82,0xa26b4d,patinated)
   b(x,H+.06,.85,1.411,.125,.92,0x544d44,metal)
   b(x,H-.172,.85,1.345,.093,.89,0xac765b,patinated)
   b(x,H+.241,.85,.829,.254,.614,0x594e45,metal)
  }
 }
}
// Individually altered upper sashes. Some flats have fitted secondary glazing,
// open vent lights or a lowered woven blind. Keep mapped openings unchanged.
function secondarySash(e,x,Y,g,ww,wh,code,trim){
 const {panel,face,b}=e
 const right=code%2===1?1:-1
 const tint=code%5===1?0xc1c3b5:code%5===2?0xcac4b9:trim
 if(code%8===0||code%9===3){
  let u=x+right*ww*.242,W=ww*.402,H=.44+(code%7)*.085
  const y=Y+wh*.417
  panel(u-W/2,y-H,g+.019,W,H,code%3===1?0xa4a094:0x857e72,office,[.89,.89,.57,.56])
  for(let j=0;j<6;j++)panel(u-W/2,y-(j+1)*H/6,g+.024,W,.012,0x524f4a,office)
 }
 if(code%6===1){
  let W=ww*.414,H=wh*.61,u=x+right*ww*.242
  for(let s of [-1,1]){
   b(u+s*W*.5,Y-wh*.103,g+.021,.042,H,.066,tint,metal,1)
   b(u,Y-wh*.103+s*H*.5,g+.021,W,.048,.067,tint,metal,1)
  }
  b(u-right*W*.389,Y-.235,g+.081,.035,.179,.062,0x4f4d4c,metal,2)
 }
 if(code%11===5){
  const y=Y+wh*.25,D=.212,w=ww*.404,H=wh*.201
  let u=x+right*ww*.244
  let p=(tx,t)=>[u+tx,y+H*t,g+.041+D*t]
  face(office,[p(-w/2,0),p(w/2,0),p(w/2,1),p(-w/2,1)],0x60717f,null,[.64,.63,.95,.91])
  b(u,y+H,g+.041+D,w,.044,.047,tint,metal,1)
  for(let s of [-1,1]){
   let f=s*w*.5
   face(office,[p(f-.027,0),p(f+.027,0),p(f+.027,1),p(f-.027,1)],tint)
  }
 }
}
// Красный проспект, west elevation at 179/2. The manufacturing wing and
// the two projecting circulation blocks have different construction grids.
// Preserve the mapped height. Four levels of industrial glazing each span
// two of the model's normal floor pitches.
const officeEnamel=standard(0xf8f7f1,.47,.16,{vertexColors:true})
const tintedRibbon=standard(0x7791aa,.22,.39,{vertexColors:true,transparent:true,opacity:.265,depthWrite:false,envMapIntensity:1.84})
function plantUpper(e,id,base,h){
 const {b,p,len,panel,face,recess,pane}=e
 const step=(h-base)/4,sideWall=[15,17,19,21].includes(id),projected=id===16||id===20
 const count=id===14?36:id===18?36:id===22?9:13
 const shade=(k,j,t=1)=>.5+.5*cos(id*7.06+k*84.14+j*73.98+t*316.26)
 if(sideWall){
  // Both flank returns continue the horizontal joints of the stairs.
  for(let k=0;k<16;k++){
   panel(0,base+k*step/4,0,len,step/4,0x6f7474,office)
   panel(0,base+k*step/4+.018,.016,len,step/4-.033,0xbac0c0,officeEnamel,[.79,.81,.935,.91])
  }
  panel(0,0,0,len,base,0x736f66,render)
  b(len/2,h+.694,-.102,len,1.42,.216,0x85898a,metal)
  return
 }
 if(projected){
  // The broad noses of the concrete piers shade narrow strips of glazing.
  // The survey shows these deep piers only at changes of building line.
  const N=7,W=len/N,top=h+1.445
  for(let j=0;j<N;j++){
   let x=(j+.5)*W
   for(let k=0;k<8;k++){
    let y=base+k*step*.5,H=step*.5
    pane(x,y+H*.5,-.146,W,H,28,.663,C(0x8493a0).multiplyScalar(.24+.175*shade(k,j)),.225,.709)
    panel(x-W*.5,y,-.071,W,H,0x46586a,tintedRibbon)
    for(let t of [.32,.67])panel(x-W*.5+t*W,y,-.021,.044,H,0x49545d,officeEnamel)
    for(let a of [.19,.641])b(x,y+H*a,.012,W,.065,.091,0x555c5e,metal,1)
    b(x,y+.054,.013,W,.105,.098,0x474d51,metal)
   }
  }
  for(let j=0;j<=N;j++){
   let x=j*W
   const tint=C(0xb2b3ad).multiplyScalar(.84+.18*shade(0,j))
   b(x,(top+base)*.5,.249,.703,top-base,.904,tint,patinated)
   for(let k=0;k<8;k++){
    let y=base+k*step*.5
    panel(x-.332,y+.013,.719,.664,step*.5-.028,tint,officeEnamel,[.99,.81,.845,.965])
    b(x,y+.021,.277,.757,.041,.979,0x65645f,metal,1)
   }
   b(x,top,.248,.769,.114,.986,0x878b89,metal)
  }
  b(len*.5,h+.688,-.81,len+.244,1.51,1.963,0xa0a39e,mat)
  b(len*.5,base+.127,.318,len+.672,.266,.913,0x505555,metal)
  return
 }
 const w=len/count
 // Coated metal panel rainscreen, narrow glazing bars, deep sill and flashing.
 for(let k=0;k<4;k++){
  let y=base+step*k,wh=k===0?3.04:3.33,Y=y+wh*.5
  for(let j=0;j<count;j++){
   const x=w*(j+.5),u=j*w,roof=step-wh
   const lightGroup=shade(k,floor(j/3),4)
   const litGroup=lightGroup>.804&&k<3
   const tint=litGroup?(lightGroup>.93?0xffedc5:0xc3dfe4):0x8998ad
   const amount=litGroup?.73+shade(k,j)*.18:.191+shade(k,j)*.134
   const paint=C(0xdadad3).multiplyScalar(.84+shade(k,j,6)*.17)
   const offset=shade(k,j,7)*.525
   pane(x,Y,-.228,w,wh,28,.771,C(tint).multiplyScalar(amount),.016+offset,.42+offset)
   if(litGroup&&j%3!==0)b(x,y+wh-.275,-.165,w*.682,.059,.08,0xeef9ee,light,1)
   if(shade(k,j,3)>.81&&k<3){
    let drop=1.216+shade(k,j,5)*1.38
    panel(u+.045,y+wh-drop,-.149,w-.09,drop-.077,litGroup?0x989789:0x636c73,officeEnamel,[.75,.88,.71,.76])
   }
   panel(u,y,-.112,w,wh,litGroup?0x8f9caa:0x4f6074,tintedRibbon)
   b(u+.031,Y,-.038,.071,wh,.117,0x606466,metal)
   let hinge=shade(k,j,11)>.847
   for(let a of [.467,.965])panel(u,y+wh*a,-.024,w,.075,0x686967,officeEnamel)
   if(hinge){
    for(let a of [-1,1])panel(x+a*(w*.415)-.022,y+wh*.505,.01,.05,wh*.427,0x9a9c99,officeEnamel)
    b(x,y+wh*.509,.021,w*.862,.061,.079,0xb9b9b6,metal,1)
   }else if(j%3===0)panel(x-.026,y,-.009,.053,wh,0x646867,officeEnamel)
   panel(u,y+wh,.018,w,roof,0x585d5c,officeEnamel)
   for(let r=0;r<2;r++){
    let v=y+wh+r*roof*.5
    panel(u+.041,v+.027,.072,w-.082,roof*.5-.048,paint,officeEnamel,[.79,.968,.997,.84])
    panel(u+.063,v+.03,.081,.03,roof*.5-.052,0x888a84,officeEnamel)
   }
   b(u+.016,y+wh+roof*.5,.127,.087,roof,.214,0x8d918d,metal)
   if(j%3===0)b(u+.016,Y,.089,.071,wh,.117,0x636965,metal,1)
  }
  b(len/2,y+.067,-.041,len,.137,.423,0x353b40,metal)
  b(len/2,y+wh-.052,-.037,len,.138,.342,0x3a3f45,metal)
  b(len/2,y+step-.022,.156,len,.07,.145,0x7e8485,metal)
 }
 for(let s of [0,len])b(s,(base+h)/2,.025,.157,h-base,.54,0x7d8285,metal)
}
const zoomAd=plaque(336,211,(g,w,h)=>{
 g.fillStyle='#242324';g.fillRect(0,0,w,h)
 g.fillStyle='#de6124';g.fillRect(0,0,w,82)
 typeLine(g,'DNS',101,42,72,162,'#fff')
 typeLine(g,'3 этаж',254,42,36,132,'white')
 typeLine(g,'Выдача заказов',w/2,126,31,302,'#f4f4f5')
 typeLine(g,'10:00 – 21:00',w/2,175,33,289,'#fff0d5')
})
const electricAd=plaque(329,439,(g,w,h)=>{
 g.fillStyle='#a90e23';g.fillRect(0,0,w,h)
 g.fillStyle='#ef2d35';g.beginPath();g.arc(32,129,242,0,TAU);g.fill()
 typeLine(g,'ТЕХНИКА',164,63,51,284,'white')
 typeLine(g,'ДЛЯ ДОМА',164,123,49,284,'white')
 for(let [x,y,d] of [[175,173,119],[34,231,139]]){
  g.fillStyle='#c0c3bf';g.fillRect(x,y,d,369-y)
  g.fillStyle='#eae6d9';g.fillRect(x+8,y+2,d-8,367-y)
  g.fillStyle='#545858';g.fillRect(x+16,y+7,d-25,11)
  if(x<130){
   for(let [r,c] of [[53,'#838583'],[43,'#2b3032'],[32,'#383e42']]){
    g.fillStyle=c;g.beginPath();g.arc(x+74,y+77,r,0,TAU);g.fill()
   }
  }else g.fillRect(x+8,y+119,d-8,4)
 }
 typeLine(g,'Эльдорадо',164,406,37,246,'white')
})
const zoomNames={
 dns:plaque(632,127,(g,w,h)=>{
  g.fillStyle='#c85116';g.fillRect(0,0,w,h)
  typeLine(g,'DNS',145,68,111,239,'white')
  typeLine(g,'ЦИФРОВАЯ И БЫТОВАЯ',425,41,25,326,'white')
  typeLine(g,'ТЕХНИКА',425,89,54,326,'white')
 }),
 mall:plaque(385,137,(g,w,h)=>{
  g.fillStyle='#252931';g.fillRect(0,0,w,h)
  typeLine(g,'ТЦ',56,74,39,65,'#ded9cd')
  typeLine(g,'ЗУМ',220,74,118,234,'#fcf9e9')
 }),
 el:plaque(864,142,(g,w,h)=>{
  g.fillStyle='#c61129';g.fillRect(0,0,w,h)
  typeLine(g,'Эльдорадо',w*.5,74,129,811,'white')
 })
}
const screenSets=['#34709b','#8d503a','#49427e'].map((c,k)=>plaque(256,144,(g,w,h)=>{
 let grad=g.createLinearGradient(0,0,0,h)
 grad.addColorStop(0,c);grad.addColorStop(.67,['#c2dfde','#e9ae6c','#d99793'][k]);grad.addColorStop(1,'#283139')
 g.fillStyle=grad;g.fillRect(0,0,w,h)
 g.fillStyle='#ffe5bb';g.beginPath();g.arc(59+58*k,73,15,0,TAU);g.fill()
 for(let i=0;i<4;i++){
  g.fillStyle=['#58606c88','#444d57bb','#2a3640cc','#1c252d'][i]
  g.beginPath();g.moveTo(0,h)
  for(let x=0;x<=w;x+=4)g.lineTo(x,76+i*16+19*sin(x*.036+i+2*k)+5*sin(x*.06+k+i*3)+sin(x*.74+i*.92)*2)
  g.lineTo(w,h);g.closePath();g.fill()
 }
}))
function plantDisplay(e,x,W,kind,j){
 const {b,p,panel,pane,recess,decal}=e
 const officeLobby=kind==='entry'||kind==='dns',catering=kind==='bar',red=kind==='el'
 const frame=catering?0x54423a:officeLobby?0x879297:0x4c5155
 const reveal=officeLobby?.886:.328,base=officeLobby?.219:.53,top=3.484,height=top-base,L=x-W/2,rear=-reveal
 const src=officeLobby?27:red?13:catering?22:28
 const q=(j*41+13)%7
 const cut=catering?(j%2===0?[.054,.482]:[.518,.951]):[.024+q*.047,.657+q*.051]
 recess(x,base+height*.5,0,W,height,rear-.729,0x524f4c)
 pane(x,base+height*.5,rear-.72,W,height,src,.889,C(catering?0xffe8c8:0xcedef1).multiplyScalar(officeLobby?.845:catering?.54:red?.58:.369),...cut)
 panel(L,base,rear-.048,W,height,0xa5b9c4,tintedRibbon)
 b(x,base*.5,-.103,W,base,.343,0x625c54,patinated)
 b(x,top-.027,rear,W,.133,.163,frame,metal)
 b(x,2.642,rear,W,.082,.188,frame,metal)
 b(x,base+.043,rear,W,.092,.183,frame,metal)
 const n=officeLobby?4:3
 for(let t=0;t<=n;t++)b(L+.048+t*(W-.096)/n,base+height*.5,rear,.084,height,.168,frame,metal)
 if(!officeLobby)b(x,base,.012,W+.173,.093,.295,0x9c9690,patinated)
 for(let i of [-1,1])b(x+i*W*.238,top-.186,rear-.342,W*.392,.04,.126,catering?0xffd4a0:0xe9f6fa,light,1)
 if(officeLobby){
  for(let s of [-1,1]){
   let c=x+s*.117
   bar(p(c,rear+.189,.868),p(c,rear+.189,1.748),.023,silver,metal,1)
   for(let y of [.984,1.655])b(c,y,rear+.096,.032,.034,.185,silver,metal,1)
   b(x+s*W*.123,.423,rear+.064,W*.233,.231,.027,0x797f82,metal,1)
   b(x+s*W*.117,1.51,rear+.06,.116,.116,.014,0xdeb838,mat,1)
  }
  decal(x-W*.365,1.646,rear+.058,.942,kind==='dns'?.59:1.255,kind==='dns'?zoomAd:electricAd)
  b(x,.193,-.142,W+.254,.135,2.17,0x76736b,patinated)
  b(x,.266,-.218,W*.542,.021,.944,0x222527,mat,1)
  for(let i=-10;i<=10;i++)b(x+i*W/41,.281,-.217,.02,.015,.891,0x4d5151,metal,2)
  const S=W+.439
  b(x,3.409,.59,S,.094,2.246,0x606465,metal)
  b(x,3.378,1.726,S,.199,.156,0x454b4e,metal)
  for(let s of [-1,1]){
   let u=x+s*S*.412
   bar(p(u,.053,4.395),p(u,1.611,3.461),.027,0x54575a,metal,1)
   b(x+s*.912,3.342,.639,1.403,.045,.112,0xfff0d6,light,1)
  }
 }else if(red){
  const span=W*.303
  if(j===1||j===5){
   // Perforated merchandising backboards behind the larger appliance displays.
   panel(L+.008,base,rear-.682,W-.016,height-.182,j===1?0xa7adb1:0X9a1623,officeEnamel,[.43,.53,.99,.96])
   for(let k=0;k<17;k++)panel(L+.011,.715+k*.15,rear-.664,W-.022,.014,0x524643,office)
  }
  for(let a of [-1,0,1]){
   let m=x+a*W*.32
   b(m,.738,rear-.428,span,.372,.479,0x9f1827,mat,1)
   b(m,.952,rear-.428,span+.016,.048,.526,0xebe4d6,mat,1)
   if(j===1||j===5&&a!==0){
    let c= j===1 ? 0xddddda : 0xa6afb2
    b(m,1.45,rear-.372,.843,.947,.482,c,mat,1)
    b(m,1.819,rear-.122,.788,.122,.027,0x484b4f,metal,1)
    for(let [depth,r,color] of [[.132,.288,0x656971],[.115,.239,0x1f2530],[.093,.187,0x364351]]){
     let point=p(m,rear-depth,1.355)
     instance(rod,mat,point.x,point.y,point.z,r,.044,r,color,new T.Quaternion().setFromUnitVectors(V(0,1,0),V(sin(e.a),0,cos(e.a))),1)
    }
   }else if((j+a)%2===0){
    b(m,1.586,rear-.332,span*.912,span*.54,.09,0x1c2226,metal,1)
    decal(m,1.586,rear-.282,span*.871,span*.49,screenSets[(j+a+4)%3])
    b(m,1.164,rear-.333,.097,.378,.086,0x22252a,metal,1)
   }else{
    b(m,1.55,rear-.407,.635,1.148,.52,0xd2d3d0,mat,1)
    b(m,1.623,rear-.133,.582,.031,.05,0x54575a,metal,1)
    for(let y of [1.362,1.813])b(m-.243,y,rear-.11,.036,.249,.075,0x747479,metal,1)
   }
  }
  if(j===2)decal(x+W*.313,1.827,rear+.026,1.051,1.405,electricAd)
 }else if(catering){
  if(j%2===0){
   const drop=.437+.16*(j%3)
   b(x,top-drop*.5,rear-.108,W-.021,drop,.051,0x78503d,patinated,1)
   for(let k=0;k<8;k++)panel(L+.017,top-(k+1)*drop/8,rear-.071,W-.034,.018,0x42322b,office)
  }
  for(let i of [-1,0,1]){
   let u=x+i*W*.32
   b(u,1.041,rear-.611,W*.237,.953,.145,j%2===0?0x5c3632:0x42332c,patinated,1)
   b(u,1.039,rear-.308,W*.254,.064,.466,0x795138,mat,1)
   b(u,.761,rear-.331,.067,.516,.068,0x343133,metal,1)
   bar(p(u,rear-.39,2.881),p(u,rear-.39,2.104),.016,0x252323,metal,1)
   b(u,2.066,rear-.39,.244,.135,.237,0x694337,metal,1)
   b(u,1.982,rear-.39,.22,.035,.198,0xffd7a1,light,1)
  }
 }
}
// Small takeaway stall placed at the mapped point beside the plaza rather
// than renting a whole storefront in the industrial wing.
function testoBooth(){
 const A=[9.65,-135.142],B=[10.17,-131.713]
 const e=side(A,B),{b,p,pane,panel,a,block,decal,len}=e,x=len/2,W=len-.351
 const board=identity('tt')
 if(typeof diningViews!=='undefined'){
  let eye=p(x,4.25)
  diningViews.push([eye.x,eye.z,a,-.026,1.5,'tt'])
 }
 b(x,1.649,-1.741,len,3.049,.698,0x47443d,patinated)
 b(x,.636,-1.129,len,1.064,.677,0x4c4741,metal)
 b(x,.636,-.437,len,1.064,1.029,0x8e292a,metal)
 b(x,.202,-1.034,len+.114,.199,2.206,0x353532,metal)
 b(x,2.871,-.896,len+.204,.666,2.592,0x6a2423,metal)
 b(x,3.251,-.931,len+.288,.132,2.641,0x443c38,metal)
 b(x,2.534,.165,len+.21,.055,.617,0x313534,metal)
 decal(x,2.863,.411,len+.138,.626,board.board)
 for(let s of [-1,1]){
  b(x+s*(len*.5-.087),1.816,-.473,.182,1.469,1.128,0x4b4341,metal)
  b(x+s*W*.21,1.814,.031,.058,1.423,.075,0x4a4444,metal)
  b(x+s*.809,2.481,.219,1.302,.033,.123,0xffeaaf,light,1)
 }
 // Physical stainless-steel cabinet and pastry rack. Nothing behind
 // the display is projected beyond the back of the stall.
 b(x,1.835,-1.226,W,1.476,.164,0xa8a6a0,metal)
 b(x,1.116,-.584,W,.149,1.088,0x787b7a,metal)
 for(let j=-2;j<=2;j++){
  const mid=x+j*.587
  b(mid,1.853,-1.113,.569,1.275,.078,j%2?0x727574:0x8d8c88,patinated)
  b(mid,2.129,-1.066,.569,.349,.027,0xa7a5a1,metal)
  b(mid,2.018,-1.012,.187,.023,.047,0x3e3f41,metal)
 }
 const pastry=new T.SphereGeometry(1,10,6)
 for(let j=0;j<3;j++){
  const y=1.337+j*.234,m=x+.446
  b(m,y,-.809,1.582,.034,.456,0xb3b2a4,metal)
  b(m,y+.027,-.591,1.596,.058,.034,0x756c60,metal)
  for(let k=0;k<7;k++)for(let s=0;s<2;s++){
   const u=m+(k-3)*.21+.011*sin(17*k+j),z=-.705-s*.162
   const v=p(u,z,y+.087)
   instance(pastry,mat,v.x,v.y,v.z,.092,.062,.071,[0xd59642,0xdfac65,0xb86a31,0xc77c32][(3*j+k+s)%4],a,1)
   for(let t of [-1,1])b(u+.022*t,y+.144,z,.009,.009,.062,0xf3d59a,mat,2)
  }
 }
 for(let s of [-1,1])b(x+.446+s*.805,1.626,-.692,.034,.939,.037,0x55504b,metal)
 b(x+.446,2.041,-.741,1.651,.082,.534,0x585454,metal)
 b(x+.446,1.992,-.578,1.513,.026,.07,0xffedb6,light,1)
 b(x-.797,1.61,-.795,.635,.862,.503,0x393838,metal)
 b(x-.797,1.796,-.53,.606,.336,.074,0x928f86,metal)
 b(x-.797,1.793,-.486,.276,.13,.021,0x263438,metal)
 b(x-.797,1.524,-.525,.15,.155,.074,0x202425,metal)
 b(x-.797,1.272,-.453,.546,.067,.207,0x777872,metal)
 panel(x-W*.5,1.122,-.034,W,1.391,0xb7c6d4,tintedRibbon)
 b(x,1.158,.122,W+.084,.061,.519,0xb6b5ae,metal)
 b(x,2.006,.032,W,.062,.068,0x524948,metal)
 b(x+.96,1.476,-.202,.766,.594,.232,0x842528,mat)
 for(let j=0;j<4;j++)b(x+.96,1.27+j*.122,-.114,.646,.025,.217,0xd5ba90,mat,1)
 decal(x-W*.365,1.601,.094,.523,.709,board.ad)
 const hours=plaque(153,198,(g,w,h)=>{
  g.fillStyle='#f2ecde';g.fillRect(0,0,w,h)
  g.fillStyle='#99372e';g.fillRect(0,0,w,53)
  typeLine(g,'Тесто-ресто',76,26,22,138,'white')
  typeLine(g,'РЕЖИМ РАБОТЫ',76,83,15,135,'#432824')
  typeLine(g,'07:00 – 20:00',76,123,22,133,'#39231e')
  typeLine(g,'ЕЖЕДНЕВНО',76,165,15,133,'#63463c')
 })
 decal(x+.99,1.672,.096,.407,.541,hours)
 b(x-.375,1.242,-.326,.422,.086,.338,0x363434,metal,1)
 b(x-.375,1.408,-.346,.318,.247,.157,0x454548,metal,1)
 b(x-.375,1.426,-.258,.257,.143,.014,0x1a2427,metal,1)
 for(let i=0;i<3;i++){
  let v=p(x+.242+i*.118,-.24,1.281)
  instance(rod,mat,v.x,v.y,v.z,.052,.168,.052,i===2?0xb9342c:0xe3d1b9,0,1)
  instance(rod,mat,v.x,v.y+.089,v.z,.055,.021,.055,0x414243,0,1)
 }
 const words=plaque(498,123,(g,w,h)=>{
  g.fillStyle='#af292a';g.fillRect(0,0,w,h)
  typeLine(g,'СВЕЖАЯ ВЫПЕЧКА',249,44,39,462,'#f9eee2')
  typeLine(g,'ПИРОГИ    •    ЧАЙ    •    КОФЕ',249,88,25,455,'#ffe0be')
 })
 decal(x,.724,.092,2.854,.707,words)
 for(let s of [-1,1]){
  let u=x+s*(len*.5+.012)
  b(u,1.418,-1.024,.029,2.252,2.146,0xb6503d,patinated)
  for(let j=0;j<11;j++)b(u,1.411,-1.987+j*.197,.057,2.221,.036,0x542d2a,metal,1)
 }
 block(x,-.996,len+.139,2.19)
}
function plantShops(e,id,base){
 if([15,17,19,21].includes(id))return
 const {b,p,panel,pane,recess,len,decal}=e
 const n=({14:12,16:4,18:12,20:3,22:4,23:5})[id]
 const span=len/n
 function fascia(c,sign,width,height,depth=.329,y=4.041){
  b(c,y,depth-.1,width+.058,height+.051,.171,0x474747,metal)
  decal(c,y,depth,width,height,sign)
 }
 for(let j=0;j<n;j++){
  const x=span*(j+.5),u=j*span
  // Ресторан and takeaway outlets are integrated into the shorter wing.
  if(id===23&&j===3)testoBooth()
  const retail=id===23?[null,'rp',null,null,null][j]:id===22&&j===1?'cm':null
  if(retail){
   e.bay=[13,id,j,[]]
   shop(e,x,span,retail,base,false,0,true)
   continue
  }
  let kind=''
  if(id===18){
   if(j===3)kind='entry'
   else if(j>=1&&j<=6)kind='el'
   else if(j===10||j===11)kind='office'
  }else if(id===20)kind=j===1?'dns':'office'
  else if(id===23)kind=j<3?'bar':'office'
  else if(id===22)kind=j===0?'office':'bar'
  else if(id===16)kind=j===1?'office':''
  else if(id===14)kind=j%5<2?'office':''
  const red=id===18&&j>=1&&j<=6
  const color=red?0x992033:id===20?0x434549:id===23?0x573f34:0x74736c
  const gap=kind==='dns'?.878:kind==='office'?.881:.464,W=span-gap
  if(kind){
   for(let side of [-1,1]){
    let a=x+side*(span*.5-gap*.25)
    b(a,1.731,-.071,gap*.5,3.49,.298,color,patinated)
    for(let k=0;k<4;k++)panel(a-gap*.25+.004,k*.858+.032,.089,gap*.5-.008,.842,color,officeEnamel,[.77,.94,.96,.82])
   }
   plantDisplay(e,x,W,kind,j)
  }else{
   // Solid portions of the base, with a recessed panel joint and a
   // ventilated plinth instead of residential basement lights.
   const S=span/4
   for(let t=0;t<4;t++){
    let L=u+S*t
    panel(L,0,0,S,3.54,0x514f49,render)
    for(let m=0;m<4;m++)panel(L+.012,.315+m*.797,.026,S-.024,.775,C(0x938a7f).multiplyScalar(.77+.041*((m+t+j)%7)),render,[.81,.87,.955,.965])
   }
   b(x,.247,.061,span,.219,.149,0x464340,patinated,1)
   if((j+id)%4===0){
    const width=span*.563
    b(x,1.631,.097,width,1.535,.119,0x444c50,metal,1)
    for(let i=0;i<16;i++)b(x,.938+i*.092,.16,width-.083,.032,.098,0x757878,metal,1)
    b(x,1.662,.186,.061,1.56,.058,0x474b4d,metal,1)
   }else if((j+id)%3===0){
    b(x,1.496,.036,2.56,2.62,.224,0x393b3c,metal,1)
    for(let s of [-1,1]){
     b(x+s*.616,1.502,.163,1.193,2.514,.059,0x666664,patinated,1)
     b(x+s*.122,1.241,.223,.046,.392,.069,0x41403c,metal,1)
    }
    b(x,2.883,.171,2.965,.068,.611,0x424344,metal,1)
   }else if(id===18&&j===7){
    b(x,1.734,.146,2.066,2.592,.113,0x474746,metal,1)
    decal(x,1.737,.209,1.902,2.447,electricAd)
   }
  }
  b(x,4.047,-.011,span,1.226,.264,color,patinated)
  panel(u+.009,3.534,.134,span-.018,1.053,color,officeEnamel,[.853,.912,.951,.903])
  b(x,3.531,.112,span,.082,.301,0x404242,metal,1)
  b(x,4.599,.136,span,.099,.361,0x888b8b,metal)
 }
 if(id===20){
  fascia(len*.58,zoomNames.dns,7.452,1.268,.45,4.002)
  fascia(len*.216,zoomNames.mall,3.891,1.216,.45,4.002)
  decal(span*2,1.891,.132,.678,.425,zoomAd)
  // Direction board for the upper-floor electronics shop.
  b(len*.424,8.972,.934,4.874,5.38,.313,0x31383f,metal)
  for(let s of [-1,1])b(len*.424+s*1.68,8.97,.652,.15,5.265,.633,0x41464c,metal)
  decal(len*.424,10.114,1.109,4.702,1.737,zoomNames.mall)
  decal(len*.424,7.985,1.111,4.704,2.391,zoomAd)
 }
 if(id===18){
  fascia(span*3.819,zoomNames.el,9.714,1.344,.566,4.057)
  b(span*3.817,9.642,.382,15.491,1.868,.302,0x56282c,metal)
  for(let k=-3;k<=3;k++){
   let a=span*3.817+2.08*k
   b(a,9.632,.133,.077,1.723,.352,0x494a49,metal)
  }
  const appliances=plaque(926,108,(g,w,h)=>{
   g.fillStyle='#b90e21';g.fillRect(0,0,w,h)
   typeLine(g,'БЫТОВАЯ ТЕХНИКА И ЭЛЕКТРОНИКА',w*.5,59,43,873,'#fff4ef')
  })
  decal(span*3.817,9.645,.567,15.338,1.762,appliances)
 }
}
// Two of the western walk-ups belong to different construction series.
// The brickwork is coursed in wall metres, independent of window layout.
const bond447=(()=>{
 let seed=3141592,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const map=textureCanvas(768,768,(g,W,H)=>{
  g.fillStyle='#908e80';g.fillRect(0,0,W,H)
  const paint=['#dad0b8','#e8e1ca','#e6dac1','#d9cbb2','#c3b59e','#eee5cd','#d6c5aa']
  const h=H/54,w=W/16
  for(let row=0;row<54;row++)for(let j=-1;j<16;j++){
   let v=row*h,l=(j+row%2*.5)*w
   g.fillStyle=paint[floor(rand()*7)];g.fillRect(l+.76,v+1.34,w-1.21,h-1.66)
   g.fillStyle='#69574484';g.fillRect(l,v+.2,w-.57,.85)
   g.fillStyle='#fdf3d8cd';g.fillRect(l+.63,v+1.59,w-1.472,.71)
   for(let k=0;k<11;k++){
    g.fillStyle=k%2?'#705f4c33':'#fffdeb4a'
    g.fillRect(l+rand()*(w-3),v+rand()*(h-5)+2,rand()*3+.44,rand()*1.15+.52)
   }
  }
 })
 map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=8
 return standard(0xffffff,.891,.035,{map,vertexColors:true})
})()
const courtyardNumber=Array.from({length:4},(_,i)=>plaque(190,86,(g,w,h)=>{
 g.fillStyle='#153c64';g.fillRect(0,0,w,h);g.strokeStyle='#dedbcc';g.lineWidth=3;g.strokeRect(4,4,182,78)
 typeLine(g,'ПОДЪЕЗД',72,46,23,115,'white')
 typeLine(g,String(i+1),158,46,53,44,'white')
}))
function panelSeries(e,id,levels,ground,h,step){
 const {b,panel,len}=e
 const count=max(1,Math.round(len/3.05)),w=len/count,end=id===1||id===3
 for(let k=0;k<levels;k++){
  let Y=k===0?0:ground+(k-1)*step,H=k===0?ground:step
  const joint=(u,y,W,T)=>panel(u,y,.017,W,T,0x6b6861,office,[.61,.84,.71,.67])
  joint(.017,Y+.038,len-.034,.051)
  joint(.017,Y+.091,len-.034,.02)
  if(end)joint(.017,Y+.482,len-.034,.042)
  // The 1-468 side units span two windows. Repaired joints are much lighter.
  for(let j=end?1:2;j<count;j+=end?1:2){
   const u=j*w
   joint(u-.034,Y,.068,H)
   panel(u-.012,Y,.023,.031,H,(k*7+j)%5===3?0xcfcabf:0x97958f,office)
  }
 }
 b(len*.5,h-.471,.039,len,.084,.137,0xb6ada0,patinated,1)
}
function rearStreet(e,i,id,h,ground,step){
 const {len,p,b,face,panel,decal}=e
 const n=max(1,Math.round(len/4.86)),w=len/n,brick=i===37,slab=i===48
 const period=i===7||i===5,paint=period?0xb1a38d:brick?0xd0c8ae:0xa9b0af
 const main=(i===5&&[3,5].includes(id))||(i===7&&id===4)||(id===4&&(brick||slab))
 if(main&&(brick||slab)){
  decal(len-1.33,2.926,.109,1.602,.399,westPlaques[i])
 }
 if(len<5)return
 // Deep rusticated base on the two classic buildings. The sill and canopy
 // joints follow the actual window / door openings and the corner returns.
 if(period){
  const courses=8
  for(let j=0;j<courses;j++){
   const Y=.73+j*.444
   for(let k=0;k<n;k++){
    const x=(k+.5)*w,high=Y>(k%4===1?2.83:2.492)
    for(let s of [-1,1]){
     let edge=x+s*(high?0:1.416),U=x+s*w*.5,width=abs(U-edge)
     if(width<.027)continue
     panel(min(edge,U),Y,.013,width,.023,0x71665b,office)
     panel(min(edge,U),Y+.019,.016,width,.017,0xc8b59c,office)
    }
    if(j>4)panel(x+(j%2?.51:-.35),Y,.011,.017,.438,0x786e61,office)
   }
  }
  b(len*.5,ground-.565,.056,len,.098,.184,0xb7a689,patinated,1)
  b(len*.5,ground-.66,.089,len,.045,.249,0x786c5f,patinated,1)
  for(let u of [.218,len-.218]){
   for(let k=0;k<7;k++){
    b(u,.869+k*.454,.041,.391,.427,.089,paint,patinated,1)
    b(u,1.061+k*.454,.093,.414,.023,.063,0xc0b097,patinated,1)
   }
  }
 }else{
  b(len*.5,.385,.023,len,.473,.083,0x72695d,patinated,1)
  b(len*.5,.665,.061,len,.069,.169,0x948c7b,patinated,1)
 }
 for(let j=0;j<n;j++){
  const door=j%4===1,u=(j+.5)*w,t=(37*j+17*i+id*3)%19
  if(door){
   const hue=[0x39564f,0x685242,0x484856,0x415665,0x5e594c][(i+id+j)%5]
   // Later steel replacements, two leaves with different inset panels.
   for(let sign of [-1,1]){
    const x=u+sign*.564
    if(!(sign===1&&period))b(x,1.367,-.137,.995,1.873,.074,hue,patinated,1)
    for(let y of [.533,1.513,2.183])panel(x-.457,y,-.087,.89,.039,0x7f837a,office)
    b(x,.451,-.065,.923,.14,.048,0x636962,metal,1)
    for(let z of [-.432,.432])panel(x+z, .562,-.078,.034,1.508,0x343836,office)
   }
   if(!period)decal(u-.603,2.031,-.052,.441,.204,courtyardNumber[floor(j/4)%4])
   if((i===7||j%3===1)&&w>4.46){
    const x=u-1.611
    // A shallow housing and folded hood for the shared entry intercom.
    b(x,1.67,.103,.237,.476,.173,0x363b3e,metal,1)
    b(x,1.672,.205,.202,.441,.04,0xa6a79e,metal,1)
    b(x,1.928,.141,.27,.043,.296,0x56534d,metal,1)
    b(x,1.784,.228,.11,.053,.011,0x16211c,mat,1)
    for(let k=0;k<4;k++)for(let v=-1;v<=1;v++)panel(x+v*.041-.013,1.518+k*.043,.23,.024,.023,0x313336,office)
    bar(p(x,.079,1.929),p(x,.079,ground-.79),.014,0x555348)
   }
   b(u,2.977,1.213,2.971,.082,.069,0xb7aa92,patinated,1)
   for(let v of [-1,1]){
    const x=u+v*1.265
    b(x,2.614,.048,.074,.474,.113,0x383c3d,metal,1)
    bar(p(x,.114,2.378),p(x,.907,2.834),.031,0x3b4041)
   }
  }else{
   const tint=t%3===0?0xa9a99e:t%3===1?0xc3bda9:0x7d7168
   for(let s of [-1,1])b(u+1.178*s,1.505,-.098,.069,1.562,.173,tint,metal,1)
   b(u,2.241,-.095,2.445,.084,.134,tint,metal,1)
   const legacy=t%4!==2
   if(legacy){
    b(u+.584,1.511,-.068,.062,1.536,.102,tint,metal,1)
    b(u,1.899,-.072,2.37,.065,.097,tint,metal,1)
   }
   if(t%4<2){
    const left=u+(t%2?-.571:.623),Z=-.177
    let shade=.373+.159*(t%6)
    panel(left-.526,2.21-shade,Z,1.044,shade,0x9c998d,office,[.57,.63,.92,.86])
    for(let y=2.138;y>2.22-shade;y-=.079)panel(left-.53,y,Z+.006,1.044,.011,0x4d473d,office)
    b(left,2.211-shade,Z+.018,1.045,.041,.022,0xeee5ca,metal,1)
   }
   if(!period&&j%2===0){
    b(u,.421,.104,.916,.354,.115,0x353431,metal,1)
    for(let v=0;v<4;v++)panel(u-.435,.28+v*.079,.163,.869,.039,0x857f72,office)
   }
  }
  if(j>0&&j%2===0){
   // Small changes of plaster tone and downpipes at party-wall seams.
   const U=j*w-.222
   if(main&&(j===2||j===6||j===10)){
    const top=ground+step*min(2,j/2)-.429
    bar(p(U,.127,.546),p(U,.127,top),.053,0x77716a,metal)
    bar(p(U,.127,top),p(U+.429,.127,top+.34),.049,0x776e60,metal)
    bar(p(U+.429,.127,top+.34),p(U+.743,.017,top+.34),.054,0x776e60,metal)
    for(let y=.606;y<top-.2;y+=1.75){
     b(U,y,.082,.172,.043,.137,0x5d5752,metal,1)
     bar(p(U,.127,y),p(U,.127,y+.092),.068,0x565552,metal)
    }
    if(!slab)decal(U-.033,1.144,.023,.791,1.399,fractures[t%4],0x92887c)
   }
  }
 }
 if(!main)return
 // Split-system condensers attached just below the second-floor lintels.
 // Local tint selection leaves the existing seeded window order intact.
 for(let j=1;j<n;j+=4){
  const x=(j+1.215)*w,y=ground+step*(j%3)+.161
  if(x>len-.755)continue
  const saved=archSeed
  aircon(e,x,y,.019)
  archSeed=saved
  b(x+.51,y-.754,.066,.041,.624,.058,0xb6b09f,metal,1)
 }
}
function building(B,i){
 let pts=B.p.slice(),heightOverride={38:3,61:12,65:4,66:9}
 let levels=Number(B.levels)||heightOverride[i]||1
 let area=pts.reduce((sum,[x,z],j,p)=>sum+(j?z*p[j-1][0]-x*p[j-1][1]:0),0)
 if(abs(area)<75||i===1||i===11)return
 if(area>0)pts.reverse()
 const startPattern=archSeed
 const classic=[4,5,7].includes(i),core=[4,5,6,7,8,12,13,15,17].includes(i),officeB=[8,12,13,15,17,23,44,45,50,55,61,65].includes(i)
 const step=classic?3.39:i===6?3.025:officeB?3.59:3.007
 const ground=core?4.64:fronts[i]?4.48:3.43,h=ground+(levels-1)*step
 const clr=({4:0xe2d9c6,5:0xd6d4ce,6:0xc1b5a1,7:0xdad5c7,8:0x957666,12:0xbcafa6,13:0xb9b9b0,15:0x966356,17:0xe3ccc2})[i]||get([0xd3c7b1,0xd5d4cb,0xc5b8a6,0xe1ddd0,0xb5afa9])
 poly(pts,h,roofSkin)
 if(i===6&&pts.length===17)roof188(pts,h)
 let plate=B.num&&(core||B.d<213)&&['Красный проспект','улица Дуси Ковальчук'].includes(B.street)?blueNumber(B.street,B.num):null
 for(let id=1;id<pts.length;id++){
  const e=side(pts[id-1],pts[id]),{len,p,b,a,decal,panel,pane,recess}=e,mid=p(len/2,0)
  const front=mid.dot(p(0,1).sub(p(0,0)))<9,detail=(core||B.d<217||[30,35,37,54].includes(i))&&mid.length()<249,near=B.d<232
  if(len<.005)continue
  if(i===37||i===48){
   e.skin=i===37?bond447:instituteStone
   e.wallColor=i===37?0xfff8e6:0xe9e8df
   if(i===48)panelSeries(e,id,levels,ground,h,step)
  }
  if(i===13&&id>=14&&id<=23){
   roofDetail(e,h,false,false)
   plantUpper(e,id,ground,h)
   plantShops(e,id,ground)
   if(id===20&&plate){
    decal(.651,2.852,.128,1.22,.325,plate)
    plate=null
   }
   continue
  }
  roofDetail(e,h,classic,detail)
  if(i===12&&(id===14||id===16))northRetail12(e,id,ground)
  if(i===12&&id>=15&&id<=17)monroReturn12(e,id,ground)
  let ads=fronts[i]?.[id]?.split(' ')
  if((i===30&&id===4)||(i===35&&id===1)||(i===45&&id===1))e.gallery=i
  if([18,22,27,43].includes(i)){e.utility=i;e.section=id}
  if(ads){
   const width=len/ads.length
   if(i===12&&id===13)timberRestaurant(e,ground)
   for(let [j,k] of ads.entries()){
    if(i===12&&id===13)continue
    let u=(j+.5)*width
    if(data.metro.some(([x,z])=>p(u,0).distanceTo(V(x,0,z))<4.6+width*.5)){
     panel(j*width,0,0,width,ground,0x80796e)
     continue
    }
    e.bay=[i,id,j,ads]
    if(k==='-'&&((i===30&&j>=12)||(i===35&&j>=5)||(i===54&&j<5)))entrance(e,u,width,ground,clr,j,false)
    else shop(e,u,width,k==='-'?null:k,ground,classic)
   }
   if(classic){
    for(let j=0;j<=ads.length;j++){
     let u=j*width,size=min(width*.12,.435)
     if(j===0)u+=size/2
     if(j===ads.length)u-=size/2
     for(let k=0;k<10;k++)panel(u-size*.5,.407+k*.417,.016,size,.402,0xaba397,render,[.89,.86,.94,.91])
     b(u,.315,.03,size+.043,.258,.124,0x625b52,mat,1)
    }
   }
  }else if(len>3.42&&near){
   let n=max(1,Math.round(len/(officeB?3.67:4.86))),w=len/n
   for(let j=0;j<n;j++)entrance(e,(j+.5)*w,w,ground,classic?0xaaa297:clr,j,officeB&&front&&j%3===1)
   if(!officeB&&levels>1&&mid.length()<225&&len>4.8){
    const old=archSeed
    yardFittings(e,i,id,ground,h,clr)
    archSeed=old
   }
  }else panel(0,0,0,len,ground,clr,render,[.61,.69,.97,.95])
  if(!ads&&len>5&&((i===5&&[3,4,5].includes(id))||(i===7&&id===4)||(i===37&&id===4)||(i===48&&id===4)))
   rearStreet(e,i,id,h,ground,step)
  if(plate&&len>21&&(front||!core)){
   const slot=ads?.findIndex(k=>k==='-')
   let position=slot>0?(slot+.5)*len/ads.length:1.51
   decal(position,ground-.51,.333,1.78,.457,plate)
   plate=null
  }
  if(detail&&len>5){
   if(levels>1&&!officeB)for(let j=.31;j<len;j+=19.62)drain(e,j,h,front)
   if(!officeB&&len>9&&R()<.75)wires(e,ground+.51)
   if(!officeB&&levels>2){
    if(classic){
     for(let [y,d,c] of [[ground,.179,0xafa698],[ground+.167,.074,0x79766e],[ground+step,.121,0xc3baaa],[h-step*2,.133,0xa89e91],[h-step*2-.094,.049,0x706b62]])b(len*.5,y,.096,len+.16,d,d*2.25,c)
     if(len>19.3){
      for(let t=3.57+(id%4);t<len-3;t+=11.422){
       const y=h+1.032+.29*sin(t)
       b(t,y-.559,-3.43,.825,1.367,.617,0x866052,patinated)
       b(t,y+.182,-3.43,1.056,.166,.811,0x544b44,metal)
       b(t,y+.384,-3.43,.613,.271,.479,0x685850,patinated)
       b(t,y+.56,-3.43,.742,.063,.563,0x514940,metal)
      }
      if(i===7||i===5){
       for(let y of [h+.31,h+.703])b(len*.5,y,-.207,len,.033,.038,0x514d46,metal,1)
       for(let u=.325;u<len;u+=2.653)b(u,h+.488,-.211,.032,.526,.036,0x494744,metal,1)
      }
     }
    }
    for(let x=.63;x<len-1;x+=7.4+R()*6){
     decal(x,ground+R()*(h-ground)+.1,.012,.58,1.15,get(fractures))
     if(R()<.54)panel(x-.355,ground+1.08+R()*(h-ground-2.3),.011,.27+R()*.41,.21+R()*.42,C(clr).multiplyScalar(.84+R()*.31))
    }
   }
  }
  if(levels<2)continue
  if(i===17&&id>=5&&id<=9){
   const old=archSeed
   institute(e,id,ground,step,h)
   archSeed=old
   continue
  }
  if(len<2.5){panel(0,ground,0,len,h-ground,clr);continue}
  let n=max(1,Math.round(len/(officeB?2.14:classic?3.48:i===6?3.12:3.05))),w=len/n
  for(let j=0;j<n;j++){
   let x=w*(j+.5)
   let accent=detail&&classic&&front&&(j===1||j===n-2||n>12&&abs(j-n*.5+.5)<1.1)
   let z=accent?.203:0
   if(accent)for(let s of [-1,1])b(x+s*(w/2-.098),.5*(ground+h),.123,.214,h-ground,.293,0xb5ac99,mat,1)
   let hasBalcony=!officeB&&detail&&len>8&&(classic?accent||(!front&&j%4===1):i===6?[1,4,5].includes(j%7):j%5===1)
   let patina=C(clr).multiplyScalar(.926+.112*R())
   for(let k=0;k<levels-1;k++){
    let y=ground+step*k,open=hasBalcony&&k>0&&(classic?k<5||accent:true)
    let ww=officeB?w*.872:open?w*.63:min(w*(i===6?.589:.484),1.87)
    let wh=officeB?2.071:open?2.246:classic?1.87:1.56
    let bottom=open?.197:officeB?.625:classic?.804:.76
    let Y=y+bottom+wh*.5,wd=(w-ww)*.5
    let d=detail?(officeB?.13:classic?.228:.155):.037
    let tone=C(patina).multiplyScalar(.965+R()*.064)
    if(officeB&&i===15&&(k===1||k===2))tone=C(0x334043)
    panel(x-w/2,y,z,wd,step,tone,render,[.94,.79,.85,.96])
    panel(x+ww/2,y,z,wd,step,tone,render,[.82,.97,.98,.85])
    panel(x-ww/2,y,z,ww,bottom,tone,render,[.96,.98,.68,.73])
    panel(x-ww/2,Y+wh/2,z,ww,step-bottom-wh,tone,render,[.84,.82,.96,.98])
    if(near||detail)recess(x,Y,z,ww,wh,z-d,tone)
    const trim=officeB?0x7a7771:get([0xc5c1b6,0xb6b2a3,0x726b5e,0xe5e3db,0xa8a9a2,0xebe5d8])
    let g=z-d+.008
    if(i===13&&front&&detail){
     // The older adjoining block has projecting fins and narrower, paired
     // lights. Partitions align the ceiling and shades across each office.
     let zone=(floor(j/3)*17+k*13+id*7)%11,on=zone===2||zone===7
     const glassColor=C(on?zone===2?0xffedcc:0xc5e0f1:0x6d8796).multiplyScalar((on?.79:.31)+R()*.28)
     pane(x,Y,z-d,ww,wh,28,.52,glassColor,(j%3)*.216,.53+(j%3)*.216)
     if(on)b(x,Y+wh*.393,g+.01,ww*.601,.038,.041,0xffeed5,light,1)
     if(zone===3||zone===8||zone===4){
      const depth=.409+zone*.113+.093*(j%3)
      panel(x-ww*.463,Y+wh*.485-depth,g+.005,ww*.926,depth,zone===3?0x817767:0x747e83,office,[.75,.79,.91,.91])
     }
     b(x,y+.063,z+.016,w,.094,.142,0x777973,metal,1)
     if(k===0)b(x-w/2,y+(h-y)*.5,z+.298,.072,h-y,.326,0x605f5b,metal,1)
    }else pane(x,Y,z-d,ww,wh,officeB?28:floor(R()*12),officeB?.86:.284+R()*.325,C(officeB?0x657a88:get([0x9eafb5,0xaca6a2,0xa7aeb7,0xcabda5,0xd3d8d7])).multiplyScalar(officeB?.16+R()*.26:.4+R()*.57))
    if(detail){
     for(let s of [-1,1]){
      panel(x+s*(ww-.06)*.5-.031,Y-wh*.5,g,.062,wh,trim,office)
      panel(x-ww*.5,Y+s*(wh-.069)*.5-.035,g+.006,ww,.07,trim,office)
     }
     b(x,Y-wh*.5-.039,z-.001,ww+.177,.094,d*2+.118,0x998e81,mat,1)
     if(classic&&k===3&&front){
      b(x,Y+wh/2+.142,z+.091,ww+.422,.148,.321,0xbab29f,mat,1)
      b(x,Y+wh/2+.254,z+.123,ww+.552,.061,.397,0xc8c4b4,mat,1)
     }
     if(officeB&&i===13&&front)b(x-w/2,Y,z+.23,.22,step,.533,0xc4bdae,mat,1)
     if(!officeB&&!open&&R()<(i===6?.117:.071)&&wd>.47)aircon(e,x+ww*.5+.24,Y-wh*.5-.291,z)
    }
    panel(x-.04+(R()<.32?.144:0),Y-wh*.5,g+.017,.065,wh,trim,office)
    if(classic||officeB||R()<.33)panel(x-ww*.5,Y+wh*.236,g+.021,ww,.05,trim,office)
    if(!open&&!officeB&&detail&&mid.length()<197&&ww>1.14)secondarySash(e,x,Y,g,ww,wh,(17*i+41*j+13*id+23*k+19*j*k)%197,trim)
    if(open)balcony(e,x,y+.119,z,w,classic,i===6?1:0,0xa9a293)
   }
  }
 }
 // Keep the previous random sequence for windows and shops on the
 // other streets, regardless of how many new bays the factory has.
 if(i===13){
  archSeed=startPattern
  for(let n=0;n<8995;n++)R()
 }
}
const roofSkin=standard(0x5d5a54,.76,.18,{map:tex.concrete_diff,side:T.DoubleSide})
data.buildings.forEach(building)

// The bent front follows the footprint at Дуси Ковальчук, 179/2.
// Only clock and weather occupy the central LED display.
const clockBoard=textureCanvas(512,816,()=>{})
let lastMinute=-1
clockTick=t=>{
 const minute=floor(t/60)+1196
 if(minute===lastMinute)return
 lastMinute=minute
 const date=new Date(Date.UTC(2026,7,25,0,minute)),g=clockBoard.image.getContext('2d')
 const gradient=g.createLinearGradient(0,0,512,816)
 gradient.addColorStop(0,'#514c4f');gradient.addColorStop(.64,'#464042');gradient.addColorStop(1,'#4e4949')
 g.fillStyle=gradient;g.fillRect(0,0,512,816)
 const cyan='#9cc7fa',digits='#a6ceff'
 const months=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря']
 g.shadowColor='#87bdff';g.shadowBlur=2
 typeLine(g,['Воскресенье','Понедельник','Вторник','Среда','Четверг','Пятница','Суббота'][date.getUTCDay()],256,72,49,446,cyan)
 typeLine(g,date.getUTCDate()+' '+months[date.getUTCMonth()],256,156,52,442,cyan)
 typeLine(g,String(floor(minute/60)%24).padStart(2,'0')+':'+String(minute%60).padStart(2,'0'),256,307,157,447,digits)
 typeLine(g,'+19°',344,499,109,222,digits,'normal','Segoe UI Light')
 g.strokeStyle=cyan;g.lineWidth=6;g.beginPath()
 g.moveTo(99,507);g.bezierCurveTo(47,503,62,441,99,452)
 g.bezierCurveTo(111,408,169,424,166,461);g.bezierCurveTo(207,453,207,509,175,507)
 g.closePath();g.stroke()
 for(let i=0;i<3;i++){g.beginPath();g.moveTo(100+i*37,525);g.lineTo(89+i*37,554);g.stroke()}
 typeLine(g,'81%',256,655,113,405,cyan,'normal','Segoe UI Light')
 typeLine(g,'Влажность воздуха',256,738,29,388,cyan,'normal')
 g.shadowBlur=0;g.fillStyle='#100e2235'
 for(let y=0;y<816;y+=4)g.fillRect(0,y,512,1)
 for(let x=0;x<512;x+=4)g.fillRect(x,0,1,816)
 // Faint differences between the individual outdoor LED modules.
 for(let i=0;i<8;i++)for(let j=0;j<13;j++){
  g.fillStyle=(i*5+j*3)%7===3?'#f8faec05':'#01010a04'
  g.fillRect(i*64,j*64,63,63)
 }
 clockBoard.needsUpdate=true
}
clockTick(0)
// Four deep bays per wing, two rows of porcelain panels between floors.
const bookSkin=standard(0xf4f3f0,.43,.18,{vertexColors:true})
const bookSpine=standard(0xc2d7f3,.21,.56,{vertexColors:true,envMapIntensity:1.25,transparent:true,opacity:.34,depthWrite:false})
// The upper glazing is recessed behind two rows of ceramic cladding per
// storey. The rail tops, sill flashings and vertical joints have separate
// profiles. Their small shadow lines survive the approach across the square.
function bookWindows(e,k,spine,idx){
 const {b,pane,panel,face,len}=e
 const step=3.459,y=5.06+k*step,wh=spine?2.69:2.17,height=step-wh
 const group=len/(spine?1:4),clear=group-(spine?.08:.565)
 const n=spine?5:6,upper=y+wh
 const aluminum=0xbfc3c3,darkSeal=0x3a424b
 for(let j=0;j<(spine?1:4);j++){
  const x=(j+.5)*group,L=x-clear*.5
  const lit=!spine&&((k*43+j*19+idx*23+k*j*5)%17<4)&&!(k===0&&idx===0&&j===1)
  const cold=(k+idx+j)%3===2
  const index=idx*173+j*149+k*59+j*k*43+631
  const count=spine?1:2
  const pitch=group/n
  panel(j*group,upper,.147,group,height,spine?0x828a90:0xb4b4b1,bookSkin)
  for(let r=0;r<count;r++){
   const base=upper+r*height/count,H=height/count
   for(let v=0;v<n;v++){
    const left=group*j+v*pitch,gap=spine?.007:.008
    const faceColor=spine?0xd4dce0:[0xf6f5f0,0xf3f3ef,0xf5f5f2,0xf3f2ed,0xf4f2ef][(index+v*7+3*r+v*r)%5]
    const scale=spine?.95:r===0?.939:.969
    panel(left+gap,base+.007,.155,pitch-2*gap,H-.014,faceColor,bookSkin,[scale,scale+.012,.994,.986])
   }
  }
  if(!spine){
   // The narrow piers have slightly inset aluminium cheeks and very dark
   // returns. The top spandrel projects beyond them.
   for(let side of [-1,1]){
    const u=x+side*clear*.5,left=u+(side===1?0:-(group-clear)*.5),W=(group-clear)*.5
    panel(left,y,.103,W,wh,0x737677,bookSkin)
    panel(left+.008,y+.012,.118,W-.017,wh-.025,0xbbb8b0,bookSkin,[.85,.87,.919,.825])
    for(let z of [.362,1.81])panel(left+.015,y+z,.122,W-.028,.021,0x726f6d,bookSkin)
    const s0=side===1?-.314:.119,s1=side===1?.119:-.314
    face(bookSkin,[[u,y,s0],[u,y,s1],[u,upper,s1],[u,upper,s0]],0xb7b4ae,null,side<0?[.85,.38,.326,.75]:[.38,.85,.75,.326])
   }
   face(bookSkin,[[L,upper,-.307],[L+clear,upper,-.307],[L+clear,upper,.149],[L,upper,.149]],0x5b5b5a,null,[.21,.22,.69,.71])
   face(bookSkin,[[L,y,.197],[L+clear,y,.197],[L+clear,y,-.314],[L,y,-.314]],0x969795)
  }else{
   for(let s of [-1,1])b(x+s*clear*.5,y+wh*.5,-.008,.073,wh,.297,0x919ba4,metal,1)
  }
  // The simulation keeps its existing draw order for neighbouring rooms.
  let tint=lit?(cold?0xd8f5ff:0xfff1c7):get([0x728092,0x9aaac2,0x788fa6,0x72899c])
  let amount=spine?.157:lit?.74+.067*(index%5):.21+R()*.32
  const cut=(j*13+k*5+idx*7)%4
  const atlas=spine?27:lit&&index%4===2?27:28
  const lower=.021+cut*.089,high=min(.979,lower+.458+(index%5)*.052)
  pane(x,y+wh/2,-.306,clear,wh,atlas,.85,C(tint).multiplyScalar(amount),lower,high)
  if(lit){
   for(let r=0;r<2;r++){
    const u=x+clear*(r-.5)*.51
    b(u,upper-.233,-.264,clear*.322,.052,.061,cold?0xd9f1ff:0xffebb9,light,1)
   }
  }
  let drop=R()<.43?(.34+R()*1.31):0
  for(let v=0;v<n;v++){
   const W=clear/n,u=L+W*v,edged=!spine&&(v===1||v===4)
   const seed=index+v*83+v*k*9
   const wide=lit&&index%3===1
   if(!spine&&drop&&R()<.79){
    const D=min(wh-.13,drop+.21*R())
    const shade=lit?0xc7c7a8:get([0x8897a0,0x77828e,0x617380])
    panel(u+.019,upper-D,-.222,W-.038,D-.01,shade,bookSkin,[.62,.65,.947,.929])
    panel(u+.024,upper-D,-.214,W-.048,.024,lit?0xe2d8bb:0x96a1a2,bookSkin)
   }else if(!spine&&(wide||index%9===3||seed%13===5)){
    // Pleated vertical office blinds sit inside the curtain wall. A few
    // occupied rooms have thin, backlit blinds across several panes.
    const N=6,delta=W/N
    for(let d=0;d<N;d++){
     const left=u+d*delta,partial=d===N-1
     if(partial&&!wide)continue
     const finish=lit?cold?0xafcccd:0xd5cfa0:index%2?0x7f8d99:0x889797
     panel(left,y+.088,-.224,delta,wh-.19,finish,bookSkin,[.648,.707,.852,.762])
    }
   }
   const tint=spine?0x445d77:lit?(cold?0xa2b3b9:0xaeb5aa):[0x798e9e,0x8599ae,0x778591,0x85929e][seed%4]
   panel(u+.006,y+.013,-.19,W-.012,wh-.026,tint,bookSpine,[.79,.87,1,.99])
   // Thin outer gaskets remain behind the metal cap strips.
   panel(u-.041,y,-.165,.083,wh,darkSeal,bookSkin)
   b(u,y+wh/2,-.094,.057,wh,.125,aluminum,metal,1)
   if(!spine){
    panel(u+.042,y+.098,-.14,W-.084,.176,0x586471,bookSkin,[.81,.88,.78,.68])
    panel(u+.039,y+.264,-.13,W-.078,.037,0x9caaaf,bookSkin)
    panel(u+.028,upper-.148,-.128,W-.056,.108,0x454d52,bookSkin,[.88,.81,.61,.63])
   }
   if(edged){
    // Large white operable sashes in bays 2 and 5. A minority tip inward,
    // leaving the seal and jamb returns visible in the dark opening.
    const a=u+.038,bx=u+W-.038,t=upper-.386,f=y+.394
    const tip=(seed%11===2||seed%19===4)&&!lit
    const back=tip?-.168:-.013
    const c=seed%7===0?0xc7c8c2:0xe6e6e1
    if(tip)panel(a,t-.177,-.173,bx-a,.178,0x222b31,bookSkin)
    const top=tip?t-.143:t
    for(let left of [a,bx-.067]){
     face(bookSkin,[[left,f,-.013],[left+.067,f,-.013],[left+.067,top,back],[left,top,back]],c)
    }
    panel(a,top-.074,back,bx-a,.074,c,bookSkin)
    panel(a,f,-.012,bx-a,.064,c,bookSkin)
    panel(a+.067,f+.069,-.044,bx-a-.134,.026,darkSeal,bookSkin)
    panel(v===1?a+.089:bx-.113,f+.592,-.009,.023,.154,0x626865,bookSkin)
   }
  }
  b(L+clear,y+wh/2,-.094,.058,wh,.128,0xa6abb4,metal,1)
  for(let a of (spine?[.68]:[.365,wh-.36])){
   panel(L,y+a-.049,-.117,clear,.097,0x4a5259,bookSkin)
   b(x,y+a,-.058,clear,.052,.089,0xb7bfc2,metal,1)
  }
  b(x,y+.016,-.012,clear+.062,.066,.414,0x757f84,metal)
  b(x,upper-.039,.042,clear,.084,.166,0x44494e,metal)
  if(!spine){
   panel(L-.014,y-.053,.185,clear+.028,.061,0x424950,bookSkin)
   panel(L,upper-.012,.169,clear,.034,0x6b7378,bookSkin)
  }
 }
}
function bookCladding(e){
 // Diagonal seams in the matte end panels, following the stair glazing.
 const {face,len,panel}=e,N=Math.ceil(len/1.74),W=len/N,H=2.08
 panel(0,4.665,.018,len,34.911,0xa4a7a8,bookSkin)
 for(let j=0;j<17;j++){
  const base=4.67+j*H,top=min(base+H,39.56)
  if(top<=base+.03)break
  for(let i=0;i<N;i++){
   let x=i*W+.009,w=W-.018,h=top-base-.019
   let corners=[[x,base,.027],[x+w,base,.027],[x+w,base+h,.027],[x,base+h,.027]]
   if((i+j)%2)corners.push(corners.shift())
   const [a,b,c,d]=corners
   const shade=[0xd5d3d0,0xd9d8d4,0xd3d4d2,0xd6d5d1][(i*7+j*13)%4]
   face(bookSkin,[a,b,c,c],shade,null,[.92,.955,.977,.977])
   face(bookSkin,[a,c,d,d],shade,null,[.82,.899,.931,.931])
   const sign=(i+j)%2?-1:1
   let c0=[a[0],a[1]+.019*sign,.035],c1=[c[0],c[1]+.019*sign,.035]
   face(bookSkin,[[a[0],a[1],.035],[c[0],c[1],.035],c1,c0],0x8e8987)
  }
 }
}
const vestibulePlate=plaque(448,150,(g,w,h)=>{
 g.fillStyle='#173b64';g.fillRect(0,0,w,h)
 g.strokeStyle='#cfdee8';g.lineWidth=2;g.strokeRect(6,6,w-12,h-12)
 typeLine(g,'НОВОСИБИРСКИЙ',224,44,29,386,'#efefef')
 typeLine(g,'ПРИБОРОСТРОИТЕЛЬНЫЙ',224,77,28,392,'#efefef')
 typeLine(g,'ЗАВОД',224,109,28,386,'#efefef')
})
function bookVestibule(e,x,w){
 const {panel,pane,decal,p,b,recess}=e
 const L=x-w/2
 recess(x,2.28,.096,w,4.36,-1.16,0x53565a)
 pane(x,2.28,-1.15,w,4.36,27,1.22,0xbac4c7)
 // Recessed foyer with a dark granite surround and external canopy.
 for(let s of [-1,1]){
  b(x+s*(w*.5-.351),2.21,-.162,.702,4.34,.553,0x515a61,metal)
  for(let j=0;j<6;j++)panel(x+s*(w*.5-.352)-.344,.121+j*.692,.124,.688,.676,0x657077,office,[.84,.83,.93,.99])
 }
 decal(x+w*.5-.356,1.764,.132,.641,.238,vestibulePlate)
 b(x,3.137,.681,w+.236,.228,2.15,0x484d51,metal)
 b(x,3.128,1.776,w+.254,.174,.068,0x939795,metal)
 b(x,3.034,1.802,w+.258,.038,.053,0x393d3d,metal,1)
 for(let k=0;k<6;k++){
  const u=x+(k-2.5)*(w+.233)/6
  b(u,3.007,.827,(w+.233)/6-.011,.029,1.814,0x777977,patinated,1)
  if(k<5)b(u+(w+.233)/12,3.132,1.812,.015,.165,.008,0x424446,metal,1)
 }
 for(let s of [-1,1]){
  bar(p(x+s*w*.411,.197,4.3),p(x+s*w*.411,1.684,3.197),.026,0x616970,metal)
  b(x+s*1.21,2.979,.764,1.68,.029,.154,0xffefdb,light)
 }
 for(let j=-2;j<=2;j++)b(x+j*.916,1.682,-.151,.069,2.686,.156,0x8d9ca1,metal)
 for(let y of [.447,2.661,2.917])b(x,y,-.149,3.72,.079,.138,0x8a9395,metal)
 for(let s of [-1,1]){
  for(let y of [1.022,1.885])b(x+s*.126,y,-.023,.033,.033,.2,silver,metal)
  bar(p(x+s*.126,.068,.917),p(x+s*.126,.068,1.971),.022,silver,metal,1)
  b(x+s*1.367,1.216,-.061,.858,.068,.019,0xb4c4c8,metal,1)
  for(let k=0;k<2;k++){
   let u=x+s*(.46+k*.917)
   bar(p(u,-.081,1.579),p(u,-.067,1.579),.061,0xe7bf41,mat,1)
   b(u,.477,-.066,.842,.128,.045,0x808789,metal,1)
   for(let v of [-.401,.401])b(u+v,1.536,-.093,.027,2.157,.037,0x303b3f,metal,1)
   b(u,2.602,-.084,.831,.033,.049,0x383c3d,metal,1)
   b(u+s*.156,2.573,-.023,.341,.086,.113,0x909890,metal,1)
  }
 }
 panel(x-1.862,.471,-.192,3.724,2.53,0x95aac2,bookSpine)
 for(let j=0;j<3;j++){
  let z=.868-.161*j
  b(x,.195+j*.081,z,w+.154,.115,2.352-.316*j,0x797870,patinated)
  b(x,.251+j*.081,z+1.126-.158*j,w+.161,.016,.08,0x363936,metal,1)
 }
 b(x,.419,.385,2.461,.018,.873,0x282927,mat,1)
 for(let i=-15;i<=15;i++)b(x+.078*i,.432,.382,.012,.009,.844,0x505151,metal,2)
}
function bookSupport(e,u,s){
 const {b,face}=e
 const lower=u+.434*s,upper=u-.368*s
 // Clad, splayed piers below each wing. Return the reveals into the plinth.
 for(let j=0;j<6;j++){
  let y=.339+j*.683
  function ring(t){
   let x=lower+(upper-lower)*t,d=.289+.094*t
   return [[x-d,.833],[x+d,.833],[x+d,.135],[x-d,.135]]
  }
  const lo=ring(j/6),hi=ring((j+1)/6)
  for(let k=0;k<4;k++){
   const v=(k+1)%4,P=(r,Y)=>[r[0],Y,r[1]]
   face(bookSkin,[P(lo[k],y),P(lo[v],y),P(hi[v],y+.683),P(hi[k],y+.683)],0xa19d97,null,[.83,.78,.938,.925])
  }
  b(lo[0][0]+.296+.094*j/6,y,.485,.593+.188*j/6,.013,.715,0x6f6c69,metal,1)
 }
 b(lower,.26,.49,.773,.261,.827,0x595959,patinated)
 b(upper,4.413,.49,.925,.139,.853,0x616466,metal)
 e.block(lower,.49,.68,.8)
}
function knizhka(){
 const pts=data.buildings[11].p.slice().reverse(),h=39.65
 poly(pts,h,roofSkin)
 // Rear shaft and vertical service cores. End bays have a continuous dark strip.
 for(let id=1;id<pts.length;id++){
  if(id>=4&&id<=7||id>=8&&id<=11)continue
  const e=side(pts[id-1],pts[id]),{panel,pane,b,len,p}=e
  panel(0,0,0,len,h,0xbfc3c4,office,[.62,.69,.95,1])
  b(len/2,h,.018,len+.048,.231,.254,0xb4b7b6,metal)
  if(id===3||id===12)bookCladding(e)
  else for(let j=1.305;j<len;j+=1.305)b(j,21.89,.005,.021,35.3,.017,0x666b70,mat,1)
  if(id!==3&&id!==12)for(let y=4.67;y<h;y+=1.734)b(len/2,y,.012,len,.017,.021,0x797e80,mat,1)
  if(id===3||id===12||id===14){
   let W=1.73
   if(id===3)shop(e,len*.25,5.48,'nk',4.67,false,.88,true)
   for(let k=0;k<10;k++){
    let y=6.41+k*3.468
    pane(len*.5,y,.072,W,3.375,28,.51,0x42505a)
    b(len*.5,y+.513,.095,W,.068,.079,0x51585e,metal,1)
    for(let s of [-1,1])b(len*.5+s*W*.5,y,.086,.091,3.468,.142,0x82888c,metal)
   }
  }
 }
 let sides=[[[22.9,-111.4],[48.9,-113.2]],[[48.9,-113.2],[54,-112.2]],[[54,-112.2],[66.7,-91.6]],[[66.7,-91.6],[87,-106.1]]]
 for(let [idx,[A,B]] of sides.entries()){
  let e=side(A,B),{len,b,p,a,panel,pane,label,recess}=e,spine=idx===1,flank=idx===3
  b(len*.5,4.665,0,len+.096,.398,.952,0xadafaf,metal)
  b(len*.5,4.435,.046,len+.086,.067,.919,0x4e5557,metal)
  b(len*.5,h-.018,.02,len+.127,.231,.256,0x9d9fa0,metal)
  if(flank){
   panel(0,4.47,0,len,h-4.47,0x838589,office)
   bookCladding(e)
   for(let k=0;k<10;k++){
    const y=6.481+k*3.459
    pane(len*.47,y,.064,1.949,3.458,28,.652,0x465c74)
    for(let s of [-1,1])b(len*.47+s*.982,y,.076,.13,3.46,.118,0xbdc1c5,metal)
    b(len*.47,y,.094,.058,3.46,.069,0x747f89,metal)
    b(len*.47,y+.746,.093,1.95,.055,.091,0x9da9b0,metal)
   }
   for(let k=0;k<4;k++)shop(e,(k+.5)*len/4,len/4,[null,'gr','ab',null][k],4.47,false,0,true)
   continue
  }
  for(let k=0;k<10;k++)bookWindows(e,k,spine,idx)
  b(len*.5,4.934,.029,len,.295,.336,0xb9bbbf,metal)
  b(len*.5,4.617,.497,len,.326,.113,0x444b53,metal)
  if(!spine){
   const outer=idx===0?.206:len-.206
   b(outer,22.18,.093,.492,34.51,.481,0x979fa5,metal)
   for(let k=0;k<10;k++)for(let j=0;j<4;j++){
    const base=5.06+k*3.459+[0,1.085,2.17,2.8145][j],h=j<2?1.085:.6445
    panel(outer-.236,base+.007,.341,.471,h-.016,0xe0e0dc,bookSkin,[.953,.97,.974,.989])
   }
   const corner=idx===0?outer+.244:outer-.244
   b(corner,22.18,.227,.051,34.51,.217,0x869094,metal,1)
  }
  if(spine){
   // The screen begins above two exposed office bands. The mounting
   // frame projects from the glass and wraps the electronics at each side.
   const y=16.08,H=8.16,W=len-.086
   b(len*.5,y,.296,W+.136,H+.15,.589,0x15191e,metal)
   label(len*.5,y,.603,W,H,clockBoard,undefined,undefined,undefined,.71)
   for(let s of [-1,1]){
    b(len*.5+s*(W*.5+.047),y,.51,.074,H+.154,.216,0x323538,metal)
    b(len*.5,y+s*(H*.5+.055),.49,W+.24,.093,.294,0x2d3033,metal)
    b(len*.5+s*(W*.5+.023),y,.623,.033,H+.026,.036,0x484b4c,metal,1)
    b(len*.5,y+s*(H*.5+.017),.617,W+.057,.034,.038,0x515353,metal,1)
    for(let j=-4;j<=4;j++)b(len*.5+s*(W*.5+.103),y+j*.927,.261,.107,.134,.517,0x45494c,metal,1)
   }
   bookVestibule(e,len*.5,len)
   continue
  }
  // Entry bays sit behind the perimeter colonnade. The industrial lobby has its own furnishings.
  let count=5,span=len/count
  for(let j=0;j<count;j++){
   let x=(j+.5)*span,isCafe=idx===2&&j===2
   if(isCafe){shop(e,x,span,'ac',4.432,false,0,true);continue}
   if(idx===2&&j===1){shop(e,x,span,'gp',4.432,false,0,true);continue}
   let lobby=idx===0&&j===2
   let foyer=idx===2&&j===3
   const reception=idx===0&&(j===1||j===3)
   const rear=lobby?1.67:reception?1.248:.661
   pane(x,2.28,-rear,span,4.36,foyer?22:lobby||reception?27:28,.748,C(foyer?0xffe9d5:0xb3c7d6).multiplyScalar(foyer?1.03:lobby?.565:.33+R()*.18),j%2?.04:.236,j%2?.782:.982)
   panel(x-span*.5,.1,-.199,span,4.36,0x81919d,bookSpine)
   recess(x,2.28,.057,span,4.36,-rear-.004,0x636a6e)
   b(x,.332,-rear*.5,span-.023,.155,rear,0x636768,patinated,1)
   b(x,.251,-.092,span,.336,.559,0x575d60)
   b(x,2.997,-.052,span,.116,.19,0x747d82,metal)
   for(let k=0;k<4;k++){
    b(x+(k-2)*span*.25,2.291,-.064,.093,4.23,.23,0x7a858b,metal)
    b(x+(k-1.5)*span*.25,.56,-.058,span*.25,.193,.126,0x697176,metal)
   }
   if(lobby){
    for(let s of [-1,1]){
     const u=x+s*span*.125
     b(u,2.713,-.033,span*.25,.086,.124,0x9ca6a8,metal,1)
     b(u,1.546,-.115,span*.21,.05,.017,0xaaa795,metal,1)
     b(x+s*.938,2.587,.055,.414,.105,.095,0x636c72,metal,1)
     b(u,1.523,-.109,.093,.107,.016,0xc4ac5d,mat,1)
     b(x+s*1.319,1.638,-.043,.048,2.282,.115,0xb6b8b4,metal,1)
    }
    b(x,3.692,-1.197,span-.441,.048,.092,0xe8e5d9,light,1)
    b(x,3.146,1.981,span-.202,.051,.079,0x383d41,metal,1)
    for(let s of [-1,1])b(x+s*.136,1.496,.099,.057,.852,.133,silver,metal)
    b(x,3.183,.897,span-.26,.14,2.228,0x6f777a,metal)
    for(let s of [-1,1])bar(p(x+s*(span*.4),0,4.341),p(x+s*(span*.4),1.884,3.18),.03,0x606968,metal,1)
    b(x,3.094,1.02,2.01,.038,.154,0xffe6bf,light,1)
    for(let s=0;s<2;s++)b(x,.189+s*.086,.561-s*.178,span,.161,1.79-s*.391,0x8e8a83)
   }else{
    if(foyer){
     b(x,1.08,-.419,span-.263,.069,.421,0x825f46,mat,1)
     b(x,3.674,-.414,span-.412,.044,.067,0xffe5bd,light,1)
     for(let s of [-1,0,1]){
      let u=x+s*1.537
      b(u,.749,-.472,.125,.681,.176,0x363638,metal,1)
      bar(p(u,-.39,3.906),p(u,-.39,2.676),.012,0x332f30,metal,1)
      b(u,2.621,-.39,.326,.157,.31,0x483f37,metal,1)
      b(u,2.531,-.39,.27,.041,.266,0xffdeb4,light,1)
     }
     continue
    }
    let depth=.45+R()*1.68
    for(let k=0;k<17;k++)panel(x-span*.5+span*k/17,4.36-depth,-.233,span*.055,depth,C(0x48555e).multiplyScalar(.55+R()*.48),office,[.72,.43,.54,.78])
    if(reception){
     // A shallow counter sits behind the uninterrupted glazed return.
     const u=x+(j===1?.316:-.216)
     b(u,.853,-.851,span-.962,.895,.497,0x534c42,patinated,1)
     b(u,1.319,-.857,span-.835,.076,.612,0xb7afa0,patinated,1)
     for(let n=-1;n<=1;n++){
      const t=u+n*(span-.94)*.25
      b(t,.882,-.586,.025,.786,.045,0x84827d,metal,1)
      if((j===3&&n!==-1)||(j===1&&n===0)){
       b(t,1.637,-.932,.57,.322,.057,0x2b3238,metal,1)
       b(t,1.427,-.939,.067,.186,.062,0x4a5053,metal,1)
       b(t,1.378,-.912,.27,.023,.205,0x454645,metal,1)
      }
     }
     b(u,3.284,-1.11,span-.721,.041,.124,0xd9dedc,light,1)
    }
    for(let s of [-1,1])b(x,1.613+s*.084,-.169,span,.044,.021,0x8b9493,metal,1)
   }
  }
  for(let j=0;j<4;j++){
   let u=len*(j+.5)/4
   bookSupport(e,u,j<2?1:-1)
  }
 }
 for(let j=0;j<4;j++){
  let x=34+7*j
  box(x,h+.46,-119,2.8,.96,2.75,0xb1b4b1)
  box(x,h+1.02,-119,2.986,.144,2.873,0x5c5f5d)
  bar(V(x,h,-119),V(x,h+2.38+R(),-119),.038,silver)
 }
}
knizhka()
finish()
}

