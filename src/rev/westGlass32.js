  // Four rows of individual floors. Preserve the broad glazing groups
  // and contrasting sashes as the wall recedes to a few pixels per bay.
  // The two families are colour estimates, not surveyed paint samples.
  for(let j=0;j<4;j++)for(let i=0;i<32;i++){
   const glazed=(i&8)!==0,brick=i<16
   g.save()
   g.translate(48*i,1536+48*j)
   rect(0,0,48,48,choose(brick?['#b17158','#aa6850','#b26c51','#b3735a']:['#e7ddcb','#e7ddcd','#ddd3be','#e2dbc9']))
   if(brick){
    for(let line=1;line<16;line++){
     rect(0,3*line,48,.57,'#47271c59')
     for(let c=0;c<4;c++)rect((line%2)*6+c*12,3*line,.8,3,'#432f2051')
    }
   }
   rect(0,0,48,glazed?4:2,'#36170d58')
   rect(0,46,48,2,'#fce8c140')
   const wide=i%4===2
   const x=glazed?1:wide?6:10,y=glazed?4:9,W=48-x*2,H=glazed?29:24,n=glazed?4:wide?3:2
   rect(x-2,y-1,W+4,H+4,'#421f19')
   rect(x,y,W,H+1,rnd()>.18?'#f8f4ed':'#d9d9d7')
   const glass=['#2d3946','#435870','#576e85','#34434f','#202c39','#333842','#536171']
   const day=choose(glass),lit=rnd()<.044
   for(let b=0;b<n;b++){
    const a=x+1.6+(W-1.55)*b/n,span=(W-1.55)/n-1.55
    rect(a,y+1.7,span,H-3.45,lit?'#ffd38b':day)
    rect(a,y+1.7,span,3,'#040f2473')
    if(rnd()<.58){
     const blind=choose(['#e3dbc597','#ffead38d','#9ca6bc91','#0c13235b'])
     const w=span*(.4+.6*rnd())
     rect(a+(rnd()<.5?0:span-w),y+3.6,w,(H-5.5)*(.32+rnd()*.68),blind)
    }
    if(!glazed&&b===n-1)rect(a,y+7,span,1.35,'#deded3')
   }
   rect(x-2,y+H+1,W+4,1.6,'#faf8ee')
   if(glazed){
    rect(0,34,48,12,choose(['#909594','#cbc4ae','#c4c4bb','#d5d1c3','#9da3aa']))
    rect(0,33,48,2.5,'#404245')
    for(let k=0;k<=4;k++)rect(k*12,35,1.2,11,'#494444a1')
    rect(0,45,48,1.5,'#e6e9e6')
    rect(0,46.5,48,1.5,'#3f302c')
   }
   g.restore()
  }
