 // Enamelled plant cabinets on aggregate bases. All display graphics are fictitious.
 const oldPaint=standard(0xffffff,.611,.386,{normalMap:tex.concrete_nor,normalScale:new T.Vector2(.134,.134)})
 oldPaint.onBeforeCompile=s=>{
  s.uniforms.mottle={value:noise}
  s.vertexShader='varying vec3 serviceP;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n serviceP=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;')
  s.fragmentShader='varying vec3 serviceP;uniform sampler2D mottle;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   vec2 p=vec2(dot(serviceP.xz,vec2(1.17,.825)),serviceP.y);
   vec3 grain=texture2D(mottle,p*vec2(.54,.413)).rgb;
   vec3 wash=texture2D(mottle,p*vec2(1.976,.072)).rgb;
   float abrasion=texture2D(mottle,p*3.66).a;
   float bottom=1.-smoothstep(.44,.98,serviceP.y+.17*(grain.r-.5));
   float lip=smoothstep(2.03,2.43,p.y-.345*(wash.g-.55));
   float oxidation=grain.g*.45+wash.b*.25+abrasion*.3+.126*bottom+.045*lip;
   float exposed=smoothstep(.683,.717,oxidation);
   diffuseColor.rgb*=.62+.66*grain.b+.284*wash.g-.29*bottom-.43*lip;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.134,.065,.035)*(.41+abrasion),exposed);
  `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor+=.234*exposed-.121*grain.r;')
 }
 const tags9=textureCanvas(768,512,(g,w,h)=>{
  g.clearRect(0,0,w,h)
  function sign(x,y,a,W,H,ink,word,background){
    g.save();g.translate(x,y);g.rotate(a)
    g.fillStyle=background;g.beginPath();g.moveTo(0,0);g.lineTo(W,0)
    for(let i=0;i<=47;i++)g.lineTo(W-i*W/47,H-range(.0,.1)*H)
    g.fill()
    g.fillStyle=ink;g.font='bold '+Math.floor(H*.284)+'px Arial'
    g.fillText(word,4,H*.295,W-8)
    for(let i=0;i<5;i++)g.fillRect(6,H*(.36+i*.071),W*range(.52,.9),2)
    g.fillRect(6,H*.728,W-13,H*.054)
    for(let j=1;j<9;j++)g.fillRect(j*.11*W,H*.79,1.6,H*.1)
    g.restore()
  }
  sign(124,79,.032,136,161,'#54585c','РЕМОНТ','#dacfb3')
  sign(233,165,-.093,117,84,'#703725','ПЕРЕЕЗД','#dadaca')
  sign(309,217,.034,59,49,'#d9d1c7','СЕРВИС','#354f73')
  sign(439,170,-.08,113,128,'#32415d','СДАЮ','#e4e2d9')
  sign(533,211,.15,78,96,'#5a2825','ОКНА','#eece82')
  for(let i=0;i<114;i++){
    let x=range(48,707),y=range(58,395)
    if(i%3===0)g.clearRect(x,y,range(3,32),range(2,13))
    else{g.fillStyle=pick(['#f2e0bb73','#eae6d8a0','#45382c62']);g.fillRect(x,y,range(2,16),range(1,6))}
  }
 })
 const remnants=standard(0xefede3,.94,0,{map:tags9,alphaTest:.24})
 const sign9=textureCanvas(256,224,g=>{
  g.fillStyle='#1e1d18'
  g.beginPath();g.moveTo(128,0);g.lineTo(255,223);g.lineTo(1,223);g.closePath();g.fill()
  g.fillStyle='#eac130'
  g.beginPath();g.moveTo(128,18);g.lineTo(239,214);g.lineTo(17,214);g.closePath();g.fill()
  g.fillStyle='#201f19';g.beginPath()
  for(let [x,y] of [[130,50],[142,51],[118,123],[161,96],[122,185],[136,174],[111,202],[111,163],[116,180],[136,128],[96,150]])g.lineTo(x,y)
  g.fill()
 })
 const caution=standard(0xffffff,.456,.21,{map:sign9,alphaTest:.54})
 const standardNotice9=standard(0xdedcc9,.86,0,{map:posted})
 const footing=standard(0xe9e2d8,.88,.03,{map:tex.concrete_diff,normalMap:tex.concrete_nor,normalScale:new T.Vector2(.6,.6)})
 footing.onBeforeCompile=s=>{
   s.uniforms.pores9={value:noise}
   s.fragmentShader='uniform sampler2D pores9;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    vec3 grit=texture2D(pores9,vMapUv*vec2(4.7,.78)).rgb;
    float dry=smoothstep(.02,.413,vMapUv.y+.24*(grit.b-.53)-.16*(grit.g-.5));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.27,.224,.189),.37)*(.52+.31*grit.b+.22*grit.r)*(.38+.72*dry);
    diffuseColor.rgb*=1.-.32*smoothstep(.942,.999,vMapUv.y)-.18*smoothstep(.574,.711,grit.r);
   `)
 }
 const panels9=[[120,87,.8],[-61,120,.3],[51.42,-162,-2],[153,84.49,-.9],[-164.69,10.57,1.37],[-173.41,130.48,.59]]
 for(let [i,[x,z,a]] of panels9.entries()){
  if(!walks.some(p=>inside(x,z,p))||data.buildings.some(b=>inside(x,z,b.p)))continue
  const e=wall(x,z,a),{b,block,p}=e
  const tint=[0x68776e,0x748187,0x758583,0x777764,0x6a7268,0x738586][i]
  const panel=(u,y,v,w,h,d,col=tint,level=1)=>b(u,y,v,w,h,d,col,oldPaint,level)
  const flap=(u,y,v,w,h,turn,tx)=>{
   const q=p(u,v,y);instance(pl,tx,q.x,q.y,q.z,w,h,1,0xffffff,a+turn,1)
  }
  b(0,.352,0,2.839,.378,1.716,0xb7ac99,footing,1)
  b(0,.207,0,2.94,.074,1.83,0x716a60,concrete,1)
  b(0,.536,0,2.85,.039,1.729,0xbab09d,bush,1)
  panel(0,.581,0,2.783,.084,1.665,0x42473f)
  panel(0,1.453,0,2.696,1.66,1.53,0x40423f)
  block(0,0,2.85,1.73)
  panel(0,2.324,0,2.791,.14,1.677)
  panel(0,2.401,0,2.898,.042,1.817,0x767970)
  panel(0,2.363,0,2.879,.038,1.78,0x383c37)
  for(let side of [-1,1]){
   let sign=side===1
   for(let k=-1;k<=1;k++){
    let u=k*.89
    panel(u,1.441,.789*side,.875,1.617,.052,tint)
    for(let j=0;j<2;j++){
     let y=j?1.94:.735
     if(!sign&&j===1&&i%2===0&&k!==0)continue
     panel(u,y+.094,.82*side,.606,.207,.014,0x262927,2)
     for(let row=0;row<6;row++)panel(u,y+.027*row+.033,.835*side,.595,.018,.038,tint,2)
    }
    for(let j=0;j<3;j++){
     let v=p(u-.388,.829*side,.85+.557*j)
     instance(rod,metal,v.x,v.y,v.z,.021,.104,.02,0x828177,0,2)
    }
    if(sign||k===0){
     b(u+.315,1.419,.824*side,.067,.193,.042,0x2c302f,mat,2)
     panel(u+.314,1.46,.853*side,.036,.098,.047,0xb1b0a2,2)
     b(u+.316,1.378,.852*side,.009,.025,.021,black,mat,2)
    }
   }
   for(let front of [-1,1]){
    panel(1.33*side,1.45,.794*front,.065,1.718,.072)
   }
   // Short side returns. Folded channels are proud of the sheet.
   panel(1.366*side,1.456,0,.061,1.657,1.537)
   for(let k of [-1,1]){
    for(let j=0;j<6;j++){
     let y=1.975+j*.034
     b(1.401*side,y,k*.36,.021,.026,.53,0x282c29,mat,2)
     panel(1.419*side,y+.014,k*.36,.034,.015,.544,tint,2)
    }
    panel(1.408*side,.932,k*.36,.027,.039,.63,tint,2)
   }
   for(let d of [-.744,0,.744])panel(1.401*side,1.45,d,.047,1.604,.044,tint,2)
   for(let d of [-.753,.753])panel(1.322*side,2.416,d,.092,.062,.081,0x63665e,2)
  }
  flap(0,1.62,.819,.263,.232,0,caution)
  flap(-.867,1.433,.821,.306,.406,0,standardNotice9)
  flap(.316,1.51,-.819,1.85,1.26,PI,remnants)
  flap(1.436,1.463,0,1.346,.965,PI*.5,remnants)
  if(i%2===1)flap(-1.434,1.334,.174,.192,.172,-PI*.5,caution)
  // Windblown grit, remnants of old leaflets and discoloured gravel.
  for(let j=0;j<51;j++){
   let f=p(range(-1.63,1.63),(j%2?1:-1)*.92+range(-.04,.04))
   let size=range(.008,.038)
   instance(gritGeo,mat,f.x,.17,f.z,size*.93,size*.413,size*.79,pick([0x685953,0x998568,0xafa692]),j,2)
  }
 }

