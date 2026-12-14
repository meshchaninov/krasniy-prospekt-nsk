   const D=z-1.81
   // Separate optician at the corner of #159. Teal display, eye chart and
   // desk below a recessed cabinet. Aisle kept open to the rear till.
   small(x,1.486,D-.503,w-.09,2.33,.066,0x749895)
   optics54(e,x-.322,1.123,D-.007,1.697,1.421,2)
   small(x+.882,1.778,D-.298,.561,1.174,.348,0x164447)
   const chart=plaque(381,728,(g,W,H)=>{
      g.fillStyle='#f4f6e9';g.fillRect(0,0,W,H)
      ;['Ш Б','М Н К','Ы М Б Ш','Б Ы Н К М','И Н Ш М К','Н Ш Ы И К Б','Ш И Б Ы Н К','К Н Ш М Ы Б И','Б К Ш М И Ы Н','Н К И Б М Ш Ы Б'].forEach((line,j)=>{
        const y=78+622*(1-Math.pow(1-j/9,1.68))
        typeLine(g,line,190,y,119*Math.pow(.789,j),304,'#282928','600')
        if(j===8){g.fillStyle='#449b77';g.fillRect(12,y+15,356,2)}
      })
    })
   decal(x+.882,1.778,D-.115,.501,1.021,chart)
   strip(x+.881,2.391,D-.089,.562)
   small(x,.697,D+.099,1.849,.799,.508,0x13575f)
   for(const s of [-1,1])small(x+s*.457,.757,D+.36,.901,.581,.021,0xb3c7c0)
   small(x,1.122,D+.122,1.947,.062,.62,0xc3cec3)
   till(x-.332,1.154,D+.143)
   sticker(x+.373,.793,D+.379,'ОЗЕРКИ','#176469',.616,.15)
   // Tiltable tabletop fitting mirror and fitted cases.
   object(rod,x+.594,1.166,D+.183,.112,.021,.082,0x688687)
   object(rod,x+.594,1.293,D+.183,.011,.239,.011,0x8a9384)
   small(x+.594,1.464,D+.18,.215,.268,.019,0xb9aa91)
   small(x+.594,1.464,D+.192,.2,.253,.009,0x7f9599)
   for(let s of [-1,1]){
     const a=x+s*(w/2-.236)
     small(a,1.398,z-.629,.428,1.91,.394,0x275059)
     for(let j=0;j<6;j++){
       const y=.744+j*.224
       small(a,y,z-.371,.418,.017,.193,0xd3c9b5)
       strip(a,y-.018,z-.335,.391)
       for(let k of [-1,1]){
         if(j===3&&k===s)continue
         const u=a+k*.096
         if((j+s+3)%3===1){
           const col=[0x6c5049,0x463d3e,0x566674][(j+2+s)%3]
           small(u,y+.023,z-.365,.162,.027,.068,col)
           object(lampGlobe,u,y+.041,z-.365,.082,.021,.036,col)
         }else{
           const col=(j+k)%2===0?0x302e31:0x854f38
           for(let h of [-1,1]){
             const X=u+h*.0355
             for(let n=0;n<14;n++){
               const v=t=>p(X+.03*cos(TAU*t/14),z-.343,y+.032+.021*sin(TAU*t/14))
               bar(v(n),v(n+1),.0024,col,stock54.fill,2)
             }
             bar(p(X+h*.03,z-.343,y+.038),p(X+h*.026,z-.473,y+.027),.002,col,stock54.fill,2)
           }
           small(u,y+.035,z-.343,.015,.004,.007,col)
         }
       }
     }
     sticker(a,2.14,z-.424,s<0?'ОПРАВЫ':'ФУТЛЯРЫ','#125862',.398,.092)
   }

