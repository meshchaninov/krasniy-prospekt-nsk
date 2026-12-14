 // The civic symbol combines a two-tone spire, paired wheat ears and a bent ribbon.
 g.translate(292,265)
 const paper='#fff9ec',shade='#d9cab5'
 const path=(d,c,stroke=0)=>{
 let p=new Path2D(d)
 if(stroke){g.lineWidth=stroke;g.strokeStyle=c;g.stroke(p)}else{g.fillStyle=c;g.fill(p)}
 }
 for(let d of [-1,1]){
 g.save();g.scale(d,1)
 path('M46 163 C218 100 195 -77 49 -135',paper,4)
 for(let j=0;j<17;j++){
 let a=-1.19+j*.149
 g.save();g.translate(160*cos(a),14+154*sin(a));g.rotate(a)
 for(let s of [-1,1]){
 g.save();g.rotate(s*.563)
 path('M0 3 Q-16 -13 0 -34 Q12 -18 0 3Z',j%2?paper:'#f6e8d9')
 g.restore()}
 g.restore()
 }
 g.restore()
 }
 path('M0 -222 L37 -135 L37 101 L-37 101 L-37 -135Z',paper,6)
 path('M0 -222L37 -135V101H0Z',paper)
 path('M-14 103H14V192H-14Z',shade)
 path('M-65 90H65V110H-65Z',paper,6)
 for(let j=-3;j<=3;j++){
 const y=j*11
 g.save();g.translate(0,y);path('M-301 79 C-92 4 171 -67 96 26 C39 95 67 166 272 118',Math.abs(j)==3?paper:(j%2?'#1f1d22':'#ffb548'),abs(j)==3?6:11.4);g.restore()
 }
 const star=new Path2D()
 for(let j=0;j<=10;j++){const a=j*PI/5,r=j%2?22:55;star.lineTo(r*sin(a),104-r*cos(a))}
 g.fillStyle='#aa1b26';g.fill(star);g.lineWidth=6;g.strokeStyle=paper;g.stroke(star)
})
