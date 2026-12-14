// Interior details are inferred from each shop type. Depths in metres
// from the door, leaving room for customers on both sides of the entrance.
function counter58(e,i,x,z,w,B,small,strip,object){
 const {p,b,decal}=e
 const shelf=(u,y,d,W,color)=>small(u,y,d,W,.031,.312,color)
 const sticker=(x,y,z,title,ink,span,h)=>{
   const art=print46(472,112,(g,W,H)=>{
     g.fillStyle=ink;g.fillRect(0,0,W,H)
     g.strokeStyle='#fff9e2';g.lineWidth=2;g.strokeRect(8,8,W-16,H-16)
     typeLine(g,title,236,57,51,410,'#fff8e5')
   })
   decal(x,y,z,span,h,art)
 }
 function till(u,y,d){
   small(u,y+.016,d,.43,.031,.183,0x424342)
   small(u,y+.146,d,.068,.268,.077,0x262725)
   small(u,y+.235,d,.36,.232,.076,0x343333)
   small(u,y+.238,d+.044,.208,.109,.018,0x212224)
   small(u+.239,y+.04,d+.148,.087,.078,.181,0x37454c)
   small(u+.239,y+.047,d+.243,.069,.054,.006,0x232c37)
   small(u+.239,y+.028,d+.247,.042,.006,.005,0x9baf7e)
 }
 if(i===0){
   const D=z-1.81
   small(x,1.466,D-.493,w-.12,2.304,.071,0xcbc7b4)
   for(let j=0;j<5;j++){
     const y=1.154+j*.245
     shelf(x,y,D-.374,w-.196,0xb7c2b6)
     for(let k=0;k<19;k++){
       const X=x+(k-9)*.116,H=.121+.074*cos(j*4+Math.floor(k*.42)*17)**2
       if((j*7+k)%17===0)continue
       const tint=[0x1f797f,0xc0563c,0x93a6bb,0xbda366,0x608698,0x389879][(Math.floor(k*.443)+j*3)%6]
       small(X,y+.016+H/2,D-.298,.109,H,.097,0xeee9d8)
       small(X,y+.051+H*.22,D-.247,.108,.039,.005,tint)
       small(X-.024,y+H-.014,D-.247,.048,.013,.005,0x585c5a)
       if(k%3===1)small(X,y,D-.212,.083,.047,.007,0xe6d895)
     }
   }
   small(x,2.443,D-.342,2.163,.247,.161,0x13565d)
   sticker(x,2.442,D-.251,'ВЫДАЧА ЗАКАЗОВ','#13565d',.937,.209)
   strip(x,2.293,D-.194,2.019)
   small(x,.697,D+.099,1.849,.799,.508,0x19747c)
   for(const s of [-1,1])small(x+s*.457,.757,D+.36,.901,.581,.021,0xb3c7c0)
   small(x,1.122,D+.122,1.947,.062,.62,0xc3cec3)
   till(x-.332,1.154,D+.143)
   sticker(x+.373,.793,D+.379,'ОЗЕРКИ','#176469',.616,.15)
   sticker(x-.936,1.771,z+.016,'АПТЕКА','#145b62',.432,.108)
 }
 if(i===1){
   // Opaque closed cabinet with a low service counter.
   const d=z-1.942
   small(x,1.557,d,w-.044,2.576,.13,0x38302e)
   for(let j=0;j<4;j++){
     const u=x+(j-1.5)*.467
     small(u,1.831,d+.08,.46,1.322,.053,0x60615f)
     for(let k=0;k<15;k++)small(u,1.214+k*.088,d+.116,.444,.079,.032,0x60575a)
     for(let y of [1.35,1.784,2.225])small(u+.107,y,d+.143,.083,.014,.026,0xada7a1)
   }
   strip(x,2.6,d+.23,w-.151)
   small(x,.705,d+.535,w-.044,.848,.531,0x473739)
   for(let k=0;k<23;k++)small(x+(k-11)*.082,.728,d+.804,.074,.714,.041,0x574541)
   small(x,1.14,d+.556,w-.018,.053,.639,0xa28367)
   till(x-.342,1.169,d+.598)
   small(x+.467,1.262,d+.765,.133,.184,.069,0x342f31)
   sticker(x+.461,1.271,d+.803,'18+','#8d3029',.119,.077)
   sticker(x+.048,1.531,z+.023,'18+','#8a2924',.19,.102)
 }
 if(i===6){
   const d=z-1.769,L=1.838
   // Refrigerated counter, three shallow trays, front glazing and ticket rail.
   small(x,.607,d,L,.593,.697,0x732b26)
   small(x,.37,d+.358,L,.082,.032,0x4d4643)
   small(x,.882,d,L,.043,.748,0xb2b3a9)
   for(let j=0;j<3;j++){
     const u=x+(j-1)*.577
     small(u,.928,d,.548,.067,.551,0xdacdb3)
     for(let k=0;k<5;k++){
       const tone=[0xad6343,0x893f35,0xc77f67][j]
       const xc=u+.098*(k-2),A=p(xc,d+.22,1.007),Q=p(xc+.006,d-.214,1.039)
       bar(A,Q,.045,tone,stock54.fill,1)
       object(lampGlobe,xc,1.007,d+.219,.045,.047,.042,tone)
       bar(p(xc,d+.04,1.023),p(xc,d-.043,1.027),.046,0xe3bf87,stock54.fill,1)
     }
     small(u,1.04,d+.317,.208,.127,.016,0xe1d6bb)
     small(u,1.077,d+.327,.186,.026,.003,0xa34231)
     for(let h=0;h<3;h++)small(u-.033,1.039-h*.018,d+.327,.108,.006,.003,0x71685a)
   }
   for(const s of [-1,1])small(x+s*.897,1.154,d+.282,.036,.496,.044,0x91918c)
   b(x,1.154,d+.288,L,.498,.011,0xacc4bf,shopGlass,1)
   small(x,1.392,d+.066,L,.042,.494,0xc8c2b2)
   strip(x,1.351,d+.224,L-.091)
   till(x-.424,1.414,d+.061)
   for(let j=0;j<15;j++){
     const u=x+(j-7)*.119,h=.25+.19*cos(j*51.7)**2
     object(rod,u,2.436-h/2,d-.311,.047,h,.047,[0xa0593b,0x753828,0xac654d][j%3])
     object(lampGlobe,u,2.435-h,d-.311,.047,.055,.047,0x783b29)
     object(rod,u,2.371,d-.311,.048,.056,.048,0xc49462)
     small(u,2.472,d-.311,.009,.079,.009,0x716358)
   }
   small(x,2.509,d-.31,w-.049,.028,.043,0xb1a598)
   strip(x,2.613,d+.167,w-.112)
 }
}
