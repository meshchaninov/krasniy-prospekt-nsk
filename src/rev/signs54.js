// Custom cut letter outlines. Coordinates are in cap-height tenths.
// Rounded stems share one die. End caps use a separate luminous finish.
function signs54(e){
 const {b,decal,p}=e
 const cuts={
 'Т':['0,10 8,10 8,8 5,8 5,0 3,0 3,8 0,8'],
 'К':['0,0 0,10 2,10 2,6 3,6 5.8,10 8.2,10 4.7,5.3 8.6,0 6,0 3,4.1 2,4.1 2,0'],
 'Н':['0,0 0,10 2,10 2,6.2 6,6.2 6,10 8,10 8,0 6,0 6,4.3 2,4.3 2,0'],
 'П':['0,0 0,10 8,10 8,0 6,0 6,8.2 2,8.2 2,0'],
 'А':['0,0 3.54,10 5.78,10 9.37,0 7.17,0 6.46,2.19 2.88,2.19 2.14,0','3.47,4 5.86,4 4.66,7.71'],
 'Е':['0,0 0,10 7.4,10 7.4,8.22 2,8.22 2,6.06 7.02,6.06 7.02,4.24 2,4.24 2,1.84 7.53,1.84 7.53,0'],
 'Г':['0,0 0,10 7.2,10 7.2,8.14 2,8.14 2,0'],
 'М':['0,0 0,10 3,10 5.1,3.03 7.3,10 10.2,10 10.2,0 8.32,0 8.32,7.49 6.02,0 4.14,0 1.86,7.49 1.86,0'],
 'Л':['0,0 3.3,10 5.8,10 9.11,0 6.99,0 4.52,7.64 2.21,0'],
 'Д':['0,-2.2 0,1.83 .97,1.83 1.47,3.33 1.78,5.52 1.98,10 8.8,10 8.8,1.83 9.82,1.83 9.82,-2.2 7.98,-2.2 7.98,0 1.86,0 1.86,-2.2','3,1.83 6.79,1.83 6.79,8.16 3.86,8.16 3.65,5.1 3.44,3.59'],
 'Щ':['0,0 0,10 2,10 2,1.84 4.97,1.84 4.97,10 6.97,10 6.97,1.84 9.95,1.84 9.95,10 11.95,10 11.95,1.84 13,1.84 13,-2.23 11.16,-2.23 11.16,0'],
 'Ч':['0,10 2,10 2,6.78 2.14,6.06 2.6,5.65 3.42,5.49 4.77,5.53 5.97,5.81 5.97,10 8,10 8,0 5.97,0 5.97,4.05 4.32,3.72 2.76,3.7 1.57,3.96 .65,4.49 .16,5.41 0,6.62'],
 'И':['0,0 0,10 1.93,10 1.93,3.34 6.16,10 8.26,10 8.26,0 6.33,0 6.33,6.7 2.09,0'],
 'Р':['0,0 0,10 4.2,10 5.62,9.86 6.52,9.46 7.27,8.66 7.67,7.65 7.68,6.27 7.43,5.38 6.96,4.72 6.18,4.11 5.24,3.79 4.37,3.71 2,3.7 2,0','2,5.5 4.37,5.5 5.08,5.69 5.49,6.14 5.61,6.87 5.49,7.47 5.02,8 4.36,8.18 2,8.18'],
 'Б':['0,0 0,10 7.41,10 7.41,8.2 2,8.2 2,6.23 4.54,6.23 5.69,6.14 6.65,5.81 7.51,5.07 7.95,4.12 8.05,3.17 7.88,1.99 7.32,1.07 6.41,.41 5.42,.1 4.29,0','2,1.8 4.69,1.8 5.37,2 5.77,2.43 5.94,3.11 5.75,3.86 5.28,4.24 4.71,4.41 2,4.41'],
 'В':['0,0 0,10 4.78,10 5.94,9.84 6.76,9.44 7.32,8.85 7.6,8.15 7.64,7.23 7.36,6.44 6.93,5.89 6.23,5.43 7.11,5.07 7.72,4.46 8,3.7 8.08,2.74 7.92,1.87 7.4,1.04 6.65,.46 5.69,.12 4.63,0','2,5.99 4.36,5.99 5.02,6.11 5.42,6.48 5.56,7.07 5.43,7.64 5,8.08 4.32,8.2 2,8.2','2,1.8 4.69,1.8 5.37,2 5.77,2.43 5.94,3.02 5.75,3.66 5.28,4.11 4.59,4.26 2,4.26'],
 'Я':['0,0 2.64,4.06 1.66,4.39 .81,5.09 .39,6.04 .32,7.17 .56,8.33 1.23,9.24 2.27,9.78 3.75,10 8.16,10 8.16,0 6.16,0 6.16,3.87 4.87,3.87 2.48,0','6.16,8.18 3.76,8.18 3,8.01 2.5,7.59 2.39,6.94 2.54,6.23 3.06,5.8 3.73,5.66 6.16,5.66'],
 'З':['0,2.98 2,3.23 2.38,2.36 3.18,1.87 4.1,1.76 5.18,1.98 5.74,2.62 5.79,3.37 5.38,3.98 4.6,4.26 3.28,4.26 3.28,5.92 4.51,5.97 5.2,6.32 5.5,7.1 5.27,7.8 4.7,8.17 3.76,8.28 2.95,8.12 2.43,7.7 2.11,7 .21,7.42 .56,8.52 1.34,9.37 2.4,9.92 3.85,10.12 5.12,10 6.47,9.52 7.31,8.61 7.61,7.36 7.36,6.42 6.76,5.74 6.03,5.3 7.1,4.84 7.81,3.97 7.98,2.88 7.67,1.72 6.94,.79 5.88,.14 4.06,-.18 2.54,-.04 1.38,.49 .47,1.44']
 }
 cuts['Ь']=[cuts['Б'][0].replace('7.41,10 7.41,8.2 2,8.2','2,10'),cuts['Б'][1]]
 const curve=(rx,ry,start,n)=>Array.from({length:n+1},(_,i)=>{let t=start+i*(TAU-2*start)/n;return (4.81+rx*cos(t))+','+(5+ry*sin(t))}).join(' ')
 cuts['О']=[curve(4.81,5.16,0,32),curve(2.705,3.27,0,32)]
 cuts['С']=[curve(4.81,5.16,.412,26)+' '+curve(2.705,3.27,.486,22).split(' ').reverse().join(' ')]
 function lettering(title,x,Y,w,H,tint,depth=.125){
   const outlines=[]
   let u=0
   for(const glyph of title){
     if(glyph===' '){u+=3.1;continue}
     let key=glyph==='Й'?'И':glyph==='Ы'?'Ь':glyph
     const paths=cuts[key],points=path=>path.split(' ').map(s=>{const [a,b]=s.split(',').map(Number);return new T.Vector2(u+a,b)})
     let outer=points(paths[0])
     let shape=new T.Shape(outer)
     for(let h of paths.slice(1))shape.holes.push(new T.Path(points(h)))
     outlines.push(shape)
     if(glyph==='Й')outlines.push(new T.Shape(points('1.51,12.77 2.98,12.77 3.47,12.11 4.23,11.97 5.06,12.1 5.44,12.77 6.94,12.77 6.39,11.55 5.57,10.91 4.19,10.7 2.9,10.94 2.01,11.57')))
     if(glyph==='Ы'){
       outlines.push(new T.Shape(points('9.33,0 9.33,10 11.33,10 11.33,0')))
       u+=11.33
     }else u=max(...outer.map(p=>p.x))
     u+=1.16
   }
   const geo=new T.ExtrudeGeometry(outlines,{depth:.084,steps:1,bevelEnabled:false})
   geo.scale(w/(u-1.16),H/10,1)
   const count=geo.attributes.position.count
   const colors=new Float32Array(count*3)
   for(let j=0;j<count;j++){
     const v=geo.attributes.normal.getZ(j)>.94
     const col=C(tint).multiplyScalar(v?1.06:.244)
     colors.set(col.toArray(),j*3)
   }
   geo.clearGroups();geo.setAttribute('color',new T.BufferAttribute(colors,3))
   const m=lettering.material??=standard(0xffffff,.314,.137,{vertexColors:true,emissive:0xffffff})
   if(!letters46.includes(m)){
     letters46.push(m)
     m.customProgramCacheKey=()=>'channel54'
     m.onBeforeCompile=s=>s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance*=vColor.rgb*smoothstep(.71,.99,max(vColor.r,max(vColor.g,vColor.b))*1.57);')
   }
   mesh(geo,m,...p(x-w/2,depth,Y-H*.5).toArray()).rotation.y=e.a
   for(const s of [-1,1])b(x,Y+H*.27*s,depth-.022,w-.123,.028,.051,0x464748,metal,1)
   for(let k=-2;k<=2;k++)b(x+k*(w-.22)*.21,Y,depth*.47,.031,H*.81,depth,0x585759,metal,1)
 }
 lettering('БМК МАРКЕТ',14.31,4.341,3.323,.332,0xe8e3d8)
 lettering('СЧАСТЛИВЫЙ',18.78,4.31,3.187,.293,0xeb5329)
 lettering('ВЗГЛЯД',22.113,4.31,2.078,.299,0xeb5329)
 lettering('ТОРГОВАЯ ПЛОЩАДЬ',25.84,4.32,4.02,.302,0xcd3128)
 lettering('ТКАНИ',54.55,4.219,2.72,.412,0xd3322e)
 const badge=plaque(264,264,(g,w,h)=>{
  g.save();g.translate(132,132);g.rotate(PI*.25);g.fillStyle='#ce252d';g.fillRect(-88,-88,176,176);g.restore()
  typeLine(g,'Б',132,139,116,125,'#fff9e4')
 })
 const square=plaque(233,257,(g,w,h)=>{
  g.fillStyle='#cd2e22';g.beginPath();g.moveTo(40,9);g.lineTo(193,9);g.lineTo(193,104);g.quadraticCurveTo(194,152,116,184);g.quadraticCurveTo(40,152,40,104);g.fill()
  typeLine(g,'ТП',116,82,80,147,'#fffceb','bold','Georgia')
  g.fillStyle='#292423';g.fillRect(0,186,w,71)
  typeLine(g,'ТОРГОВАЯ',116,206,24,203,'#fef6e5')
  typeLine(g,'ПЛОЩАДЬ',116,238,29,203,'#f8f0db')
 })
 decal(12.055,4.341,.173,.755,.754,badge)
 decal(10.729,4.34,.146,1.718,.29,plaque(433,78,(g,w,h)=>typeLine(g,'ГАСТРОНОМ',w/2,h*.52,56,w-6,'#fcf6e6')))
 decal(29.44,4.169,.138,.717,.79,square)
 const lens=plaque(324,197,(g,w,h)=>{
    for(let [i,c] of [[0,'#ec5723'],[1,'#71af2e']]){
      g.strokeStyle=c;g.lineWidth=26;g.beginPath();g.ellipse(99+i*126,98,83,49,i?-.78:.78,0,TAU);g.stroke()
    }
 })
 b(20.723,4.32,.239,.344,.166,.064,0x66534b)
 decal(20.723,4.32,.283,.533,.331,lens)
 for(let [x,y,z,W,H,txt,color,face] of [
   [2.86,4.03,.19,3.92,.493,'ОЗЕРКИ','#e9f6f7','Arial'],
   [7.76,3.389,-.569,1.484,.467,'ТАБАК','#f5ebb4','Arial'],
   [18.54,2.806,-.361,1.72,.248,'В Р А Ч','#fffdf2','Georgia'],
   [21.93,2.818,-.218,1.957,.244,'О П Т И К А','#fffdf2','Georgia'],
   [36.57,3.126,-.5,1.908,.333,'SKURATOV','#dfdcc3','Arial'],
   [40.47,4.345,.14,3.033,.439,'Читай-город','#e9f2fa','Arial']]){
   const plate=plaque(580,102,(g,w,h)=>{
     if(x===7.76){g.fillStyle='#893147';g.fillRect(0,0,w,h)}
     typeLine(g,txt,w/2,h*.53,91,w-12,color,'bold',face)
   })
   if(z>0)b(x,y,z-.075,W+.053,H+.061,.148,x===2.86?0x276866:0x326196,metal,1)
   else b(x,y,z-.053,W+.017,H+.019,.07,0x393a38)
   decal(x,y,z+.006,W,H,plate)
 }
}
function schedule54(e,kind,x,y,z){
 const item=({bmk:['БМК МАРКЕТ','10:00 – 21:00','#a91b26'],eye:['Счастливый взгляд','10:00 – 20:00','#db4429'],coffee:['SKURATOV','06:55 – 23:05','#322920'],book:['Читай-город','09:00 – 21:00','#1263a4'],deli:['Торговая площадь','07:30 – 21:00','#a61f1e']})[kind]
 if(!item)return
 const [name,time,ink]=item
 const card=print46(258,307,(g,w,h)=>{
   g.fillStyle='#f2f1e7';g.fillRect(0,0,w,h)
   g.fillStyle=ink;g.fillRect(0,0,w,74)
   typeLine(g,name,129,41,28,234,'#fffefd')
   typeLine(g,'Ежедневно',129,126,26,203,'#242322','normal')
   typeLine(g,time,129,167,34,222,'#282522')
   g.fillStyle=ink;g.fillRect(22,206,214,2)
   typeLine(g,'Красный проспект, 159',129,248,19,226,ink,'normal')
 })
 e.decal(x,y,z,.295,.352,card)
}

