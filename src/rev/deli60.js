   // A single local atlas and mesh for this cold case. Prices and stock are
   // illustrative. Units in the profiles are metres or fractions of a pack.
   const d=z-1.769,L=1.838
   // Name, label paper, print, packaged colour, cap, width, height, price.
   const goods=[
     ['Говядина','#f0dfb6','#782622',0x735141,0xa19b8c,.087,.093,269],
     ['Паштет','#203e38','#eee1bd',0x94836e,0xc69f50,.083,.069,129],
     ['Горчица','#f0c342','#493725',0xb77d22,0x473e2d,.065,.128,79],
     ['Аджика','#f8edd5','#9f2c25',0x91271b,0x273f27,.076,.136,159],
     ['Соус томатный','#88241e','#f9e6ae',0x74211b,0xae3527,.064,.206,139],
     ['Сервелат','#4c251f','#f3d692',0x843d30,0x965541,.083,.391,749],
     ['Салями','#6f1821','#f5dc97',0x65231c,0xa5624c,.071,.444,869],
     ['Докторская','#f5e0bd','#952a27',0xbc735e,0x994328,.094,.343,529]
   ]
   const atlas=textureCanvas(1024,512,(g,W,H)=>{
     g.fillStyle='#fff';g.fillRect(0,0,W,H)
     for(let id=0;id<goods.length;id++){
       const [name,paper,ink,,,,,price]=goods[id],u=256*(id%4),v=128*floor(id/4)
       const unit=id>=5?'кг':'шт.'
       g.save();g.translate(u,v)
       function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
       rect(0,0,256,128,paper)
       for(let y of [7,115])rect(0,y,256,5,ink)
       for(let y of [15,111])rect(0,y,256,1,ink)
       // Half-wrap with a small crest. Back of label is visible on turned bottles.
       for(let k=0;k<3;k++){
         const x=115+13*k
         rect(x-5,30-k*3,10,12+k*3,ink)
       }
       typeLine(g,name.toUpperCase(),128,63,23,114,ink)
       typeLine(g,id>=5?'КОЛБАСА':id<2?'МЯСНЫЕ КОНСЕРВЫ':'КЛАССИЧЕСКАЯ',128,86,10,106,ink,'600')
       for(let j=0;j<11;j++){
         rect(6+j*3.9,41,1+j%3,46,ink)
         rect(202,34+6*j,23+(17*j)%27,2,ink)
       }
       g.translate(0,256)
       const deal=id===1||id===5
       rect(0,0,224,126,deal?'#ffe172':'#f4eddb')
       rect(0,0,224,32,'#912021')
       typeLine(g,name.toUpperCase(),112,18,20,204,'#fff8e8')
       typeLine(g,''+price,94,75,75,138,'#231d18')
       typeLine(g,'₽',179,64,34,38,'#221c18')
       typeLine(g,'за '+unit,180,96,16,61,'#443732')
       for(let k=0;k<42;k++)rect(15+3*k,112,1+k%2,8,'#42372c')
       g.restore()
     }
   })
   const xyz=[],colors=[],tex=[],tri=[]
   const white=[1008,452]
   function vertex(X,Y,Z,c,a,uv=white){
     const color=C(c)
     const index=xyz.length/3
     xyz.push(X,Y,Z)
     colors.push(a*color.r,a*color.g,a*color.b)
     tex.push(uv[0]/1024,1-uv[1]/512)
     return index
   }
   function quad(j,n){tri.push(j-n-1,j-n,j,j-n-1,j,j-1)}
   function ticket(u,y,t,id,W,H,tilt){
     const left=256*(id%4),top=256+128*floor(id/4)
     small(u,y,t,W+.008,H+.009,.007,0x433834)
     for(let j of [0,1])for(let i of [0,1]){
       const k=vertex(u+(i-.5)*W,y+(j-.5)*H+(i-.5)*tilt,t+.0046,0xffffff,1,[left+4+i*216,top+122-j*118])
       if(j&&i)quad(k,2)
     }
     small(u,y+H*.5+.003,t+.004,W+.012,.004,.004,0xc8c4ac)
   }
   // Smooth profiles for rolled tin seams, screw lids, drawn shoulders
   // and cured meats. Y follows the axis, Z points toward the shopfront.
   function pack(X,Y,Z,id,R,H,turn,dark=1,horizontal=false){
     const [,,,body,cap]=goods[id]
     const tin=id<2,meat=id>=5,neck=id===4
     const lo=tin?.137:meat?.39:.122,hi=tin?.877:meat?.647:neck?.492:.638
     const n=dark<.69?8:12,rings=meat?
       [[0,.075,.37],[.021,.58,.75],[.053,.91,.85],[.106,1,.97],[lo,1,1],[hi,1,.94],[.928,.964,.88],[.976,.692,.71],[.993,.133,.53],[1,.055,1,0xd3bf81]]:
       tin?[[0,.92,.37],[.054,1,.84,cap],[.098,.993,1.18,cap],[lo,.956,.8],[hi,.956,.89],[.913,.964,.91,cap],[.97,1,1.11,cap],[1,.953,.98,cap],[.98,.883,.64,cap],[.977,0,1,cap]]:
       [[0,.817,.37],[.022,.959,.51],[.065,1,.88],[lo,1,.96],[hi,1,.95],
        [hi+.057,.981,1.13],[hi+.122,.867,.86],[neck?.751:.801,neck?.387:.74,.78],
        [.872,neck?.359:.764,.53],[.884,neck?.487:.882,.67,cap],[.974,neck?.487:.882,1.18,cap],[1,neck?.442:.797,.98,cap],[1,0,1,cap]]
     function circle(y,r,ao,c,label,stitch){
       if(r===0){
         const hub=vertex(X,Y+H*y,Z,c,ao*dark)
         for(let k=0;k<n;k++)tri.push(hub-n-1+k,hub-n+k,hub)
         return
       }
       for(let k=0;k<=n;k++){
         const a=turn+TAU*(k/n-.5),f=cos(a)
         const rr=R*r*(meat?1+.018*sin(5*a+7*turn)+.011*cos(3*a+11*y):1)
         const dx=rr*sin(a),dz=rr*f
         const shade=ao*dark*(.8+.115*f+.114*cos(2.7*f)+.07*sin(4*a+turn))
         const uv=label?[256*(id%4)+2+252*k/n,128*floor(id/4)+(y===lo?125:3)]:white
         const j=vertex(X+dx,horizontal?Y+dz:Y+H*y,horizontal?Z-H*y:Z+dz,c,shade,uv)
         if(stitch&&k)quad(j,n+1)
       }
     }
     for(let j=0;j<rings.length;j++){
       const [y,r,ao,c=body]=rings[j]
       if(y===hi){
         circle(lo,r,.91,0xffffff,true,false)
         circle(hi,r,1.09,0xffffff,true,true)
       }
       circle(y,r,ao,c,false,j>0&&y!==hi)
     }
   }
   // An occluded footprint at the actual shelf height. Outer rim
   // approaches the shelf colour, the core darkens at the base ring.
   function contact(X,Y,Z,R,D,paper){
     for(let i=0;i<2;i++)for(let k=0;k<=12;k++){
       const a=k*TAU/12,f=i?.66:1
       const j=vertex(X+R*sin(a)*f,Y,Z+D*cos(a)*f,paper,i?.16:.86)
       if(i&&k)quad(j,13)
     }
   }
   // Tall chilled returns, open toward the viewer. The glass door is clear.
   const shelves=[[0,2,3,4,1,0],[3,4,2,1,3,0]]
   for(const s of [-1,1]){
     const u=x+s*(w/2-.196),t=z-.795
     small(u,B+.013,t+.105,.351,.026,.896,0x2e2523)
     small(u,1.342,t,.373,2.014,.688,0x4e2928)
     small(u,1.364,t+.346,.353,1.722,.004,0x332829)
     for(const side of [-1,1])small(u+side*.174,1.344,t+.461,.014,1.94,.235,0x695550)
     small(u,.484,t+.459,.357,.317,.243,0x5f2827)
     for(let n=0;n<7;n++)small(u,.485+n*.016,t+.581,.274,.006,.005,0x2b2221)
     for(let k=0;k<6;k++){
       const y=.678+k*.261,id=shelves[+(s>0)][k],paper=0xb3aba0
       const R=goods[id][5]*.5,H=goods[id][6],count=R>.039?3:4
       small(u,y,t+.464,.338,.023,.233,paper)
       const step=.332/count
       for(let row of [0,1]){
         for(let j=0;j<count;j++){
           const seed=s*2.71+j*8.74+row*17.91+15.66*k
           if(row&&sin(seed*2.52)>.71)continue
           const X=u+(j-(count-1)/2)*step+.002*cos(seed),Z=t+.411+row*.103+.005*sin(seed)
           const stacks=id===1||(id===0&&k===0)?2:1
           contact(X,y+.012,Z,R*1.15,R*1.12,paper)
           for(let h=0;h<stacks;h++){
             const turn=.34*sin(seed*1.7+3.7*h)+(cos(seed*3.97)>.89?1.41:0)
             pack(X,y+.0115+H*h,Z,id,R,H,turn,(row?.98:.486)*(1+.064*sin(7*seed)))
           }
         }
       }
       small(u,y-.005,t+.582,.345,.026,.009,0x70645c)
       small(u,y+.01,t+.584,.346,.008,.013,0xd2cabf)
       ticket(u+.047*sin(k*5.23+s),y-.019,t+.592,id,.114,.058,.002*cos(7*k))
     }
     strip(u,2.153,t+.505,.364)
   }
   // Insulated rear panelling in front of the unrelated bottle aisle.
   small(x,2.024,z-2.358,w-.006,3.422,.021,0x66524b)
   for(let k=0;k<8;k++){
     const X=x+(k-3.5)*(w-.023)/8
     small(X,2.024,z-2.339,(w-.023)/8-.007,3.402,.015,0x86746a)
     small(X-.104,2.024,z-2.33,.006,3.401,.003,0x685851)
   }
   small(x,1.581,z-2.327,w-.043,.101,.017,0x742623)
   small(x,1.633,z-2.324,w-.044,.009,.024,0xd6b573)
   // Stainless trim, return vent and bottle-green edge of the display glass.
   small(x,.607,d,L,.593,.697,0x732b26)
   small(x,.37,d+.358,L,.082,.032,0x4d4643)
   small(x,.882,d,L,.043,.748,0xb2b3a9)
   for(let n of [-1,1]){
     small(x+.457*n,.631,d+.356,.906,.397,.012,0x853533)
     small(x+.457*n,.478,d+.364,.811,.079,.009,0x433534)
     for(let j=0;j<4;j++)small(x+.457*n,.448+.02*j,d+.37,.806,.008,.008,0x91857a)
     small(x+n*.897,1.154,d+.282,.036,.496,.044,0x91918c)
   }
   for(let j=0;j<3;j++){
     const u=x+(j-1)*.577,id=5+j
     const R=goods[id][5]/2,H=goods[id][6],count=id===6?6:5
     small(u,.928,d,.548,.067,.551,0x9b8c7f)
     for(let s of [-1,1])small(u+s*.268,.977,d,.012,.044,.551,0xc9bca6)
     for(let k=0;k<count;k++){
       const X=u+(k-(count-1)/2)*(.519/count),Z=d+H*.5+.029*sin(4.19*k)
       const turn=.24*cos(4.61*j+2.86*k)
       contact(X,.962,d+.029*sin(4.19*k),R*1.076,H*.548,0x9b8c7f)
       pack(X,.9615+R,Z,id,R,H,turn,.881,true)
     }
     small(u,.974,d+.329,.033,.133,.017,0x463936)
     ticket(u,1.04,d+.337,id,.202,.111,.003*sin(j))
   }
   b(x,1.154,d+.288,L,.498,.011,0xacc4bf,shopGlass,1)
   small(x,1.392,d+.066,L,.042,.494,0xc8c2b2)
   small(x,1.363,d+.298,L-.05,.012,.012,0x7e8a77)
   strip(x,1.351,d+.224,L-.091)
   till(x-.424,1.414,d+.061)
   // Laced shoulder loops over the smoked-meat rack. Leave a picking gap.
   for(let j=0;j<15;j++){
     if(j===6||j===11)continue
     const u=x+(j-7)*.119+.004*sin(14*j),id=j<4?5:j<9?6:7
     const h=goods[id][6]*(.9+.097*cos(5.26*j)),r=goods[id][5]/2,D=d-.31
     pack(u,2.436-h,D,id,r,h,.53*sin(31.7*j),.871)
     for(let s of [-1,1])bar(p(u,D,2.432),p(u+s*.016,D,2.501),.0028,0xb99865,stock54.fill,1)
     small(u,2.428,D,.025,.011,.016,0xb19e83)
   }
   small(x,2.509,d-.31,w-.049,.028,.043,0xb1a598)
   for(let side of [-1,1]){
     const U=x+side*.718
     small(U,2.509,d-.438,.029,.027,.259,0x6c6357)
     small(U,2.509,d-.551,.071,.122,.018,0x8c7c66)
     bar(p(U,d+.167,2.63),p(U,d+.167,3.735),.004,0x746e67,stock54.fill,1)
   }
   strip(x,2.613,d+.167,w-.112)
   const shape=new T.BufferGeometry()
   for(const [k,buf,n] of [['position',xyz,3],['uv',tex,2],['color',colors,3]])shape.setAttribute(k,new T.Float32BufferAttribute(buf,n))
   shape.setIndex(tri);shape.computeVertexNormals();shape.computeBoundingSphere()
   const wrap=stock54.fill.clone()
   wrap.vertexColors=true;wrap.map=atlas;wrap.roughness=.361;wrap.metalness=.045
   wrap.onBeforeCompile=stock54.fill.onBeforeCompile
   wrap.customProgramCacheKey=stock54.fill.customProgramCacheKey
   const base=p(0,0)
   const display=mesh(shape,wrap,base.x,0,base.z,scene,false)
   display.rotation.y=e.a
   display.name='Торговая площадь · выкладка'
