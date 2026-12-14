// Real book edges, jacket folds and changing spine widths. Only the
// featured covers face the street. No invented shop names or adverts.
function library54(e,i,x,z,w,B,small,strip){
 const titles=[
 ['А. С. Пушкин','Евгений Онегин',0x6d3339],['А. П. Чехов','Рассказы',0x315451],
 ['И. С. Тургенев','Отцы и дети',0x404459],['Ф. М. Достоевский','Идиот',0x262631],
 ['Н. В. Гоголь','Мёртвые души',0x963a28],['Л. Н. Толстой','Война и мир',0x7e6432],
 ['Жюль Верн','Таинственный остров',0x164666],['П. П. Бажов','Малахитовая шкатулка',0x284937]]
 const covers=library54.covers??=titles.map(([author,title,tint],k)=>plaque(168,242,(g,W,H)=>{
    g.fillStyle='#'+tint.toString(16);g.fillRect(0,0,W,H)
    g.strokeStyle='#d6b97e';g.lineWidth=2;g.strokeRect(7,7,W-14,H-14);g.strokeRect(10,10,W-20,H-20)
    typeLine(g,author,84,41,14,137,'#f2deb2','normal','Georgia')
    let words=title.split(' ')
    if(words.length>2)words=[words[0],words.slice(1).join(' ')]
    words.forEach((s,j)=>typeLine(g,s,84,99+24*j,21,129,'#faf3d6','bold','Georgia'))
    g.save();g.translate(84,181);g.rotate(k*.582)
    for(let t=0;t<8;t++){g.rotate(.785);g.beginPath();g.ellipse(0,-10,4+k%3,15,0,0,TAU);g.stroke()}g.restore()
 }))
 const d=z-.421,entry=i===10,u=entry?x-.832:x,W=entry?.387:w-.194
 if(i===12){
   const poster=print22('ct')
   small(x,1.941,z-.112,.911,1.284,.027,0x514a3d)
   e.decal(x,1.941,z-.096,.884,1.243,poster)
   for(const s of [-1,1])bar(e.p(x+s*.379,z-.107,2.565),e.p(x+s*.379,z-.107,2.976),.008,0x685c4a,metal,2)
 }
 const top=i===11?2.323:entry?1.558:i===12?1.231:1.831,base=entry?.627:.71
 for(const sign of [-1,1])small(u+sign*(W-.038)/2,(top+base)*.5,d,.034,top-base,.312,0x563925)
 const count=Math.floor((top-base)/.308),dy=(top-base)/count
 for(let j=0;j<count;j++){
   const y=base+dy*j,walnut=0x88552f
   small(u,y,d,W,.032,.348,walnut)
   small(u,y-.025,d+.156,W,.031,.047,0xc3925f)
   if(j%2===0&&!entry)strip(u,y-.052,d+.099,W-.12)
   let left=u-W/2+.043,k=0
   while(left<u+W/2-.175){
     const seed=i*73+j*7+k*31,cover=(seed%6===1||seed%6===2||entry)
     const H=.218+.052*cos(seed)**2,span=cover?.165:.037+.029*sin(seed*3.45)**2
     const X=left+span/2,F=d+.1-.034*cos(seed*1.24)
     const key=(seed+Math.floor(seed/15))%8,tint=titles[key][2]
     small(X,y+.017+H*.5,F-.071,span,H,.155,tint)
     if(cover){
       small(X,y+.017+H*.5,F+.019,span-.01,H-.013,.024,0xe9d6aa)
       e.decal(X,y+.017+H*.5,F+.032,span,H,covers[key])
     }else{
       e.panel(left+.003,y+.038,F+.009,span-.006,.008,0xe4bd76,office)
       e.panel(left+.006,y+.153,F+.009,span-.012,.032,0xd4b882,office)
       small(X,y+.019+H,F-.069,span-.008,.003,.135,0xe6d8b1)
     }
     left+=span+.004;k++
   }
 }
 small(u,top,d,W,.058,.333,0x855939)
 if(i===11||i===13)strip(u,top-.04,d+.162,W-.061)
}
function textile54(e,i,x,z,w,B,small,object,strip){
 const fabric=[0x565f6b,0x9d4c53,0x6d867e,0xdeb890,0xb39c90,0x7f656c,0x817475,0xf1ebde,0x81928e]
 const bolts=i===14?8:12,d=z-(i===14?1.85:1.13),W=(w-.167)/bolts
 for(let j=0;j<bolts;j++){
   const X=x+(j+.5-bolts*.5)*W,H=1.55+.795*sin(j*41.97)**2
   object(rod,X,B+H*.5,d,.492*W,H,.492*W,fabric[(i+j*5)%9])
   object(rod,X,B+H,d,W*.27,.052,W*.27,0xb9a784)
   object(rod,X,B+H,d,W*.123,.057,W*.123,0x5a4d40)
   object(rod,X,B+H*.82,d,.504*W,.093,.504*W,0xe2dace)
 }
 strip(x,2.74,d+.146,w-.198)
 if(i===14)return
 const table=z-.453
 small(x,B+.244,table,w-.224,.479,.521,0x825f47)
 small(x,B+.493,table,w-.204,.035,.541,0xa7845e)
 for(let j=0;j<4;j++){
   let u=x+(j-1.5)*.537
   for(let k=0;k<5+(j*3%4);k++){
      const Y=B+.546+.058*k,D=table+.018*cos(j*5+k)
      const color=fabric[(k*2+j*7)%9]
      small(u,Y,D,.424,.056,.357,color)
      bar(e.p(u-.212,D+.18,Y),e.p(u+.212,D+.18,Y),.028,color,stock54.fill,1)
      if(k%3===2)small(u+.126,Y,D+.199,.035,.058,.058,0xc8b39b)
   }
 }
}
