// Калина Центр • Дуси Ковальчук 179/4
// Three slightly different bearings. The developed face is 63.18 m.
// Street photo https://yandex.ru/maps/org/perekrestok/1232897079/
// Tenant names and entrance positions belong to different dates.
// The shop fittings, displays and lettering are interpretive.
function centre25(e,id,pts,h,plate){
 const {len,p,panel,face,b,pane,recess,decal,a}=e
 const L=i=>hypot(pts[i-1][0]-pts[i][0],pts[i-1][1]-pts[i][1])
 const off=id===3?0:id===4?L(3):L(3)+L(4),total=L(3)+L(4)+L(5)
 const ox=off,ex=off+len
 const inside=u=>u>=ox&&u<ex
 const wine=0xc92024,edge=0x3d4042,satin=0xa3a4a0,stone=0xe7ceb3
 mallCrown25(e,id,off,total,h)
 function strip(l,r,y,t,z,d,c,m=mat,lev=0){
  l=max(l,ox);r=min(r,ex)
  if(r-l>.001)b((l+r)/2-off,(y+t)/2,z,r-l,t-y,d,c,m,lev)
 }
 // Continuous glass curtain in separate lites. Parallax floor behind the
 // tint, pressure plates and sealant in front. The ceiling returns behind
 // the projecting cornice at the top of the curtain.
 const from=id===3?1.11:0,to=id===5?len-1.11:len
 const cols=[14,14,1][id-3],W=(to-from)/cols
 b(len/2,14.553,-.327,len,.203,1.32,0x4a4540)
 b(len/2,14.576,.224,len,.134,.142,0x908880,metal)
 for(let i=0;i<cols;i++){
  let x=from+(i+.5)*W
  let tint=C(0x66828b).multiplyScalar(.27+.068*sin(13.078*i+id*.91))
  pane(x,10.156,-.421,W+.005,8.72,28,.49,tint,.066*(i%6),.607+.066*(i%6))
  for(let k=0;k<6;k++){
   let y=5.814+k*1.439
   let col=C([0x9dc2c4,0xa4c8cb,0x9ec1c2,0xa3c0c7][(i*7+k*17+id*3)%4]).multiplyScalar(.95+.074*sin(i+3*k))
   panel(x-W*.5,y,-.06,W,1.441,col,tintedRibbon)
   if(i%4!==3&&k===4)b(x,12.332,-.324,W*.762,.025,.115,0xd6ecf1,light,1)
  }
 }
 for(let j=0;j<=cols;j++){
  let x=from+j*W
  b(x,10.137,-.153,.072,8.704,.35,0x222933,metal)
  b(x,10.137,.018,.041,8.704,.044,0x97a5ad,metal,1)
 }
 for(let j=0;j<=6;j++){
  let y=5.814+1.439*j
  b((from+to)/2,y,-.094,to-from,.058,.148,0x1b2525,metal)
  b((from+to)/2,y,-.007,to-from,.021,.031,0x828b92,metal,1)
 }
 // Tan piers turn into the recessed window line and a dark stone base.
 for(const u of [.55,total-.55])if(inside(u)){
  const x=u-off
  b(x,7.361,-.252,1.108,14.459,1.067,0x776c63)
  for(let j=0;j<20;j++)for(let side of [-1,1]){
    let k=side*.276,y=.728+j*.685
    panel(x+k-.271,y,.298,.542,.673,j%3===0?0xe1c7a9:stone,officeEnamel,[.942,.94,.986,.99])
  }
  b(x,.439,-.11,1.139,.561,.873,0x77716d)
  b(x,.722,-.081,1.16,.04,.87,0x928b82,metal,1)
 }
 // Directory panels on two parallel mounting rails below the first lights.
 const tenants=[
 ['ОДЕЖДА','ДЛЯ ЖЕНЩИН',0x292c32],['ДОМ ПЛАТКА','ПАВЛОВОПОСАДСКИЕ ПЛАТКИ',0xe6dbc7],
 ['БЕЛЬЁ','КОЛЛЕКЦИИ',0xf1cb61],['Belwest','ОБУВЬ',0x71953c],['MILAVITSA','',0x9d2434],
 ['АКСЕССУАРЫ','1 ЭТАЖ',0xcd5031],['ДЕТЯМ','ОДЕЖДА',0x3579ab],['МОКРЫЙ НОС','ЗООМАГАЗИН',0xa9205c],
 ['CLASSICO','МУЖСКАЯ ОДЕЖДА',0x242329],['HAMELEONAIL','2 ЭТАЖ',0x36333d],
 ['ТЕКСТИЛЬ','ДЛЯ ДОМА',0xe6e9df],['ПОДАРКИ','',0xe9bd33],['PRIZ','МОДНАЯ ОДЕЖДА',0x2e2826],['ФИТНЕС','',0x2b543b]]
 const lo=1.18,hi=total-lo,T=(hi-lo)/tenants.length
 b(len/2,6.046,.05,len,1.723,.185,0x3a3837)
 for(let y of [5.541,6.598])b(len/2,y,.19,len,.068,.18,0x58534b,metal)
 for(let j=0;j<tenants.length;j++){
  let center=lo+(j+.5)*T
  if(!inside(center))continue
  const x=center-off,[title,sub,col]=tenants[j]
  const ink=[1,2,10,11].includes(j)?'#632e29':'#fffefa'
  let sign=plaque(310,120,(g,w,h)=>{
   typeLine(g,title,w/2,sub?45:63,j===4?43:46,291,ink,j===4?'normal':'bold',j===4?'Georgia':'Arial')
   if(sub)typeLine(g,sub,w/2,91,19,274,ink)
  })
  b(x,6.055,.287,T-.025,1.762,.179,0x832728)
  b(x,6.055,.394,T-.133,1.705,.075,col)
  decal(x,6.055,.441,T-.31,1.55,sign)
  b(x,6.925,.352,T-.049,.039,.204,0x575356,metal,1)
 }
 // White rocker band with flashing and thin, jointed red cassettes.
 b((from+to)/2,4.344,-.18,to-from,1.842,.524,0x5b3837)
 b((from+to)/2,4.892,.068,to-from,.515,.166,0xcfcbc1)
 for(let i=0;i<cols;i++){
  b(from+(i+.5)*W,4.058,.151,W-.012,1.158,.154,wine)
  b(from+(i+.5)*W,4.968,.154,W-.014,.358,.04,0xb3b2ae,metal)
 }
 b((from+to)/2,3.435,-.055,to-from,.081,.585,0x4b3333,metal)
 function letters(x,y,w,H,title,ink='#fffdfa'){
  if(!inside(x))return
  const sign=plaque(378,94,(g,w,h)=>typeLine(g,title,w*.5,h*.538,88,w-5,ink,'900'))
  decal(x-off+.021,y-.037,.253,w,H,sign,0x5e2a23)
  decal(x-off,y,.311,w,H,sign)
 }
 letters(13.67,4.07,6.44,.777,"ROSTIC’S")
 letters(27.94,3.84,2.87,.75,"ВХОД")
 letters(56.31,3.84,2.87,.75,"ВХОД")
 if(id===3&&plate)decal(.556,2.45,.333,1.05,.268,plate)
 // Set displays behind the external doors. Room tiles are specific
 // to the sections. A deeper lobby sits below the red entrance canopy.
 const doors=[3.01,27.911,56.31]
 const spans=id===3?[1.11,4.58,9.21,13.9,18.1,23.64,25.01,30.81,len]:
   id===4?[off,36.81,42.61,48.82,53.5,59.17,ex]:[off,ex-1.11]
 const hrs=plaque(139,201,(g,w,h)=>{
  g.fillStyle='#ffffff';g.fillRect(0,0,w,h)
  for(const [txt,y,sz] of [['КАЛИНА',33,26],['ЦЕНТР',58,17],['ЕЖЕДНЕВНО',105,16],['10–21',144,42],['ВХОД',181,14]])typeLine(g,txt,69,y,sz,128,'#342d29')
 })
 const arrow25=plaque(196,91,(g,w,h)=>{
    for(let s of [-1,1]){
     g.save();g.translate(98+s*51,46);g.scale(s,1)
     g.fillStyle='white';g.beginPath();g.moveTo(-24,-7);g.lineTo(7,-7);g.lineTo(7,-23);g.lineTo(31,0);g.lineTo(7,23);g.lineTo(7,7);g.lineTo(-24,7);g.fill();g.restore()
    }
 })
 const floor=0x736960
 for(let j=0;j<spans.length-1;j++){
  const l=spans[j],r=spans[j+1],w=r-l,x=(l+r)/2-ox
  const portal=doors.some(t=>l<t&&t<r),food=r<24,retail=!food&&!portal
  const rear=portal?-2.98:food?-2.67:-2.318
  const backing=portal?27:food?(j===3?37:35):x+ox<40?18:26
  recess(x,1.785,.037,w,3.278,rear,portal?0x948d7f:0x625347)
  pane(x,1.839,rear+.015,w,3.202,backing,.619,portal?0x9da6b2:food?0xd7b798:0x7c7974,(j%3)*.104,.767+(j%3)*.104)
  b(x,.225,(rear+.03)*.5,w,.16,.03-rear,floor)
  b(x,3.291,-1.375,w,.167,2.814,0x837970)
  b(x,3.16,-1.35,w*.76,.04,.18,C(food?0xffdb97:0xfffff8).multiplyScalar(1.61),light,1)
  if(portal){
    // Stone apron and the second line of glazing inside the vestibule.
    for(let ix=0;ix<6;ix++)for(let d=0;d<5;d++)b(x+(ix-2.5)*w/6,.307,-.301-.584*d,w/6-.013,.022,.573,((ix*3+d*17)%7===0)?0x625d55:0x6c6861,mat,1)
    for(let s of [-1,1]){
     b(x+s*w*.438,1.583,-2.114,.094,2.52,.105,0x575350,metal,1)
     if(s===1)b(x,2.756,-2.116,w-.181,.117,.087,0x534e46,metal,1)
    }
  }
  let count=portal?(w>4?4:2):Math.ceil(w/1.736),u=w/count
  // Brushed frames, seals and continuous kick rails. Individual leaf
  // catches, push plates and ceramic floor bands establish the scale.
  for(let i=0;i<=count;i++){
   let X=l-ox+i*u
   b(X,1.804,-.05,.094,3.16,.177,0x343433,metal)
   b(X,1.804,.048,.064,3.16,.047,0xb0b2ae,metal,1)
   if(i===count)continue
   let U=X+u/2
   const active=portal&&(count===2||i===1||i===2)
   const q=p(U,.029,1.825)
   streetMirror.register(q,a,u)
   instance(pl,shopGlass,q.x,q.y,q.z,u-.048,3.095,1,0xc5dbdf,a,1)
   if(active){
    let s=i<count*.5?1:-1
    let handle=U+s*(u/2-.221)
    for(let dir of [-1,1])b(U+dir*(u*.5-.099),1.36,.071,.078,2.113,.087,0xb5b6ad,metal,1)
    for(let y of [.413,2.407])b(U,y,.073,u-.095,.126,.082,0x898989,metal,1)
    for(let y of [.922,1.569])bar(p(handle,.094,y),p(handle,.235,y),.021,0x94918d,metal,1)
    bar(p(handle,.235,.902),p(handle,.235,1.593),.025,0xe0dcd7,metal)
    for(let k=-2;k<=2;k++)panel(U+.16*k-.053,1.249,.091,.11,.042,0xe6cf6b,office)
    if(s===1)decal(U-.096,1.657,.111,.263,.381,hrs)
   }else if(portal){
    b(U,1.325,-.397,.076,2.154,.071,0x989a9d,metal,1)
    for(let y of [.692,1.124])b(U,y,-.423,u,.033,.034,0xb3b3ae,metal,1)
   }
  }
  b(x,.291,.013,w,.178,.179,0x766d61)
  b(x,2.511,.029,w,.087,.137,0xa7a099,metal)
  if(portal){
   b(x,2.898,.075,w,.754,.449,w<4?0xc82527:0xb81d23)
   b(x,2.547,.301,w,.033,.046,0x843637,metal,1)
   if(w>4){
    decal(x,2.894,.309,1.09,.513,arrow25)
    b(x,3.596,-.319,w,1.45,.235,0xb32226)
    b(x,.253,.208,w,.151,.542,0x898782)
    b(x,.318,.23,w-.071,.031,.416,0x3c3d3e,metal,1)
    for(let k=0;k<7;k++)b(x,.337,.059+k*.058,w-.11,.009,.012,0x878683,metal,1)
    b(x,2.551,.359,.296,.081,.096,0x343232,metal,1)
   }
   for(let s of [-1,1]){
    b(x+s*(w*.5-.094),1.796,.074,.18,3.251,.29,w<4?wine:0xd2d0ce)
    b(x+s*w*.309,1.417,-1.922,.073,2.317,.106,0x938c85,metal)
   }
   continue
  }
  b(x,.497,-.331,w,.381,.536,0x524f50)
  b(x,.673,-.338,w,.037,.574,0xe2d7c5,mat,1)
  if(food){
    // Menu strips in the glass, suspended on tensioned steel cords.
    if(j===1||j===4){
     const u=x+(j===1?-.58:.42),poster=plaque(207,314,(g,W,H)=>{
      g.fillStyle='#a81424';g.fillRect(0,0,W,H)
      typeLine(g,j===1?'КОФЕ':'ОБЕД',W/2,42,52,W-20,'#fff','900')
      tile22(g,j===1?8:9,6,79,W-12,176)
      typeLine(g,j===1?'С СОБОЙ':'ГОРЯЧИЕ БЛЮДА',W/2,283,27,W-20,'#fff')
     })
     decal(u,1.756,-.287,.708,1.076,poster)
     b(u,1.756,-.309,.719,1.118,.025,0xe4ddd4,mat,1)
     for(let s of [-1,1]){
      b(u,1.756+.547*s,-.283,.742,.028,.034,0x525354,metal,1)
      bar(p(u+.29*s,-.29,2.303),p(u+.29*s,-.29,3.19),.004,0x686560,metal,1)
     }
    }
    // A continuous upholstered back line and a pair of chairs per table.
    b(x,.785,-2.306,w-.062,.555,.351,0x803c37,mat,1)
    b(x,1.129,-2.458,w-.072,.683,.125,0x9e413a,mat,1)
    for(let k=0;k<2;k++){
     let U=x+((k-.5)*w*(.429+.045*sin(4*j)))
     b(U,1.098,-1.49,.942,.049,.711,0xb17d54,mat,1)
     b(U,.69,-1.49,.078,.799,.114,0x423d31,metal,1)
     b(U,.341,-1.49,.455,.076,.442,0x382f28,metal,1)
     for(let s of [-1,1]){
      let X=U+s*.601,Z=-1.45+.17*cos(j*k+4*s)
      b(X,.782,Z,.448,.068,.496,0x925549,mat,1)
      b(X+s*.201,1.042,Z,.056,.51,.514,0x8e3931,mat,1)
      for(let a of [-1,1])for(let d of [-1,1])
       bar(p(X+a*.192,Z+d*.211,.327),p(X+a*.148,Z+d*.18,.776),.019,0x494037,metal,1)
     }
     // Rolled rim, paper cup, printed sleeve and lid.
     if((k+j)%3){
      const u=U+sin(7*k+j)*.228,z=-1.32
      for(let [height,r,w,c] of [[1.18,.046,.114,0xe7e3d6],[1.176,.047,.066,0xb62622],[1.244,.055,.017,0x352824]]){
       bar(p(u,z,height-w*.5),p(u,z,height+w*.5),r,c,mat,1)
      }
     }
     if(j!==2||k){
      const Y=2.32+.095*sin(k+j)
      b(U,(Y+3.187)/2,-1.475,.018,3.187-Y,.019,0x473b31,metal,1)
      const point=(i,r,v)=>[U+sin(i*PI/7)*r,Y+v,-1.475+cos(i*PI/7)*r]
      for(let i=0;i<14;i++)face(officeEnamel,[point(i,.067,.165),point(i,.184,0),point(i+1,.184,0),point(i+1,.067,.165)],0x533528)
      bar(p(U,-1.475,Y-.026),p(U,-1.475,Y),.169,C(0xffd689).multiplyScalar(1.91),light,1)
     }
    }
  }else if(retail&&w>2){
   // Brushed rail and hung knitwear. The sleeve tips, bent shoulders,
   // hem and narrow hook are separate parts in front of the shop interior.
   let ends=[x-w*.386,x+w*.386]
   for(let U of ends)b(U,1.268,-1.278,.033,1.91,.033,0x969695,metal,1)
   b(x,2.231,-1.278,w*.783,.04,.041,0xc7c4bf,metal)
   rail25(e,x,-1.278,w,j+id*7)
  }
 }
}
