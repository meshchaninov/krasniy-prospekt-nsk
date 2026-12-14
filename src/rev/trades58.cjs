{
 sub('function stock54(e,i,kind,x,z,w,B,door){',read('counter58.js')+'\nfunction stock54(e,i,kind,x,z,w,B,door){')
 sub("if(i===5)optics54", "if(i===0||i===1||i===6)counter58(e,i,x,z,w,B,small,strip,object)\n if(i===5)optics54")
 sub("if(kind==='kiosk')panel(l+.07,B+.104,Z-.086,w-.14,2.098,0x5b5653,office)","")
 sub(".313,'deli',24,1", ".313,'deli',25,1")
 sub("9:[.374,.986]", "6:[.32,.891],9:[.374,.986]")
 sub("kind==='deli'?.337:.76", "kind==='deli'?.542:.76")
 // The reference shows a blue price poster under the coloured transom.
 swap('   const placard=plaque(392,470','   // Radial strips',`   const placard=print46(632,784,(g,W,H)=>{
     g.fillStyle='#59c6de';g.fillRect(0,0,W,H)
     g.fillStyle='#1690ad'
     for(let j=0;j<17;j++){
       g.beginPath();g.moveTo(317,384)
       for(let r of [j,j+.38])g.lineTo(317+692*cos(TAU*r/17),384+692*sin(TAU*r/17))
       g.fill()
     }
     g.fillStyle='#73cfe0';g.beginPath();g.arc(316,341,267,0,TAU);g.fill()
     g.fillStyle='#fff4cf';g.beginPath();g.ellipse(316,315,266,148,-.06,0,TAU);g.fill()
     typeLine(g,'БМК МАРКЕТ',316,69,52,430,'#14344d')
     g.save();g.translate(316,309);g.rotate(-.072)
     typeLine(g,'299',-25,0,254,378,'#b9192b')
     typeLine(g,'₽',194,26,84,68,'#b9192b')
     g.restore()
     tile22(g,12,0,518,632,267)
     g.fillStyle='#bc1c2a';g.fillRect(93,454,446,89)
     typeLine(g,'ЦЕНА НЕДЕЛИ',316,501,51,414,'#fff3dc')
   })
   small(x,1.914,z-.124,1.483,1.839,.016,0x41362f)
   decal(x,1.915,z-.113,1.469,1.822,placard)
   for(let s of [-1,1])bar(p(x+s*.583,z-.126,2.823),p(x+s*.583,z-.126,2.927),.006,0xb5aea1,metal,2)`)
 sub("small(x,1.941,z-.112,.911,1.284,.027", "small(x-.52,1.946,z-.112,.788,1.119,.027")
 sub("e.decal(x,1.941,z-.096,.884,1.243", "e.decal(x-.52,1.946,z-.096,.771,1.085")
 sub("bar(e.p(x+s*.379,z-.107,2.565),e.p(x+s*.379,z-.107,2.976)", "bar(e.p(x-.52+s*.301,z-.107,2.501),e.p(x-.52+s*.301,z-.107,2.976)")
 sub("const bolts=i===14?8:12,d=z-(i===14?1.85:1.13),W=(w-.167)/bolts",`const bolts=i===14?8:12,d=z-(i===14?.621:1.13),W=i===14?.206:(w-.167)/bolts`)
 sub("const X=x+(j+.5-bolts*.5)*W,H=1.55+.795*sin(j*41.97)**2",`const X=i===14?x+(j<4?-1:1)*(.794+.137*(j%2)):x+(j+.5-bolts*.5)*W,H=1.55+.715*sin(j*41.97)**2
   const Y=i===14?d-(j%4)*.25:d`)
 for(let term of ['B+H*.5','B+H','B+H','B+H*.82'])sub('object(rod,X,'+term+',d,','object(rod,X,'+term+',Y,')
 sub('if(i===14)return',`if(i===14){
   const rear=z-2.132
   small(x,1.558,rear-.192,w-.048,2.498,.039,0x805c43)
   for(let j=0;j<5;j++){
     const y=.409+j*.467
     small(x,y,rear,w-.046,.032,.384,0x936e50)
     for(let k=0;k<5;k++){
       const u=x+.406*(k-2),count=3+((k*7+j*13)%4)
       for(let m=0;m<count;m++){
         const Y=y+.048+m*.064,tone=fabric[(3*j+5*k+7*m)%9]
         const zz=rear+.015*cos(11*m+7*k)
         small(u,Y,zz,.365,.061,.283,tone)
         bar(e.p(u-.181,zz+.141,Y),e.p(u+.181,zz+.141,Y),.029,tone,stock54.fill,1)
         if((m+k)%3===0)small(u+.088,Y,zz+.164,.033,.062,.026,0xd2c7ae)
       }
     }
     if(j%2===1)strip(x,y-.037,rear+.143,w-.164)
   }
   strip(x,2.725,rear+.22,w-.127)
   return
 }`)

 // Two shop axes meet at an acute angle. Use the last grocery bay for
 // a single shallow display, leaving the pharmacy corner behind it clear.
 sub("const point=(u,y,d)=>[x+u,y,rear-d]",`const depth58=e.bay?.[0]===7&&e.bay[1]===5&&e.bay[2]===10?1.536/D:1
 const point=(u,y,d)=>[x+u,y,rear-d*depth58]`)
 sub('rear-D+.786,size,size*1.386,categorySheet17','rear-(D-.786)*depth58,size,size*1.386,categorySheet17')
 sub('for(let Y of [B+.82,B+1.564])bar(p(U,Z+.065,Y),p(U,Z+.225,Y),.016,silver,metal,1)',`for(let Y of [B+.82,B+1.564]){
       bar(p(U,Z-.038,Y),p(U,Z+.225,Y),.016,silver,metal,1)
       for(let side of [-1,1]){
         bar(p(U,Z-.012,Y),p(U,Z-.012+side*.012,Y),.043,0x282625,mat,1)
         bar(p(U,Z-.012+side*.01,Y),p(U,Z-.012+side*.026,Y),.038,silver,metal,1)
       }
     }`)
}
