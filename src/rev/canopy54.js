// Scalloped striped canvas and three smoked polycarbonate hoods.
function canopy54(e){
 const {b,p,face,panel}=e
 for(const x of [7.76,11.77,18.54,36.57]){
   const r=x===7.76?1.199:1.32,d=x===36.57?.831:1.058,h=x===36.57?3.183:3.162
   const n=22
   function point(k,t,s=0){
     const a=PI*k/n
     return [x-r*cos(a),h+(.789+s)*sin(a)-.153*t+.019*s,t*d+.032]
   }
   for(let i=0;i<n;i++){
     const P=point(i,0),Q=point(i,1),U=point(i+1,1),V=point(i+1,0)
     face(office,[P,Q,U,V],0x6a6964)
     face(office,[V,U,Q,P],0x585853,null,[.42,.88,.87,.42])
     for(const t of [0,1]){
       const u=k=>p(point(k,t)[0],point(k,t)[2],point(k,t)[1])
       bar(u(i),u(i+1),t?.036:.025,t?0x605c55:0x464642,metal,1)
     }
     if(i%3===1)face(office,[point(i,0,.013),point(i,1,.013),point(i+.12,1,.013),point(i+.12,0,.013)],0xbab9b5)
   }
   for(const s of [-1,1]){
    const u=x+s*r
    b(u,h-.069,.5*d,.078,.128,d+.105,0x64615a,metal)
    b(u,h-.272,.066,.101,.635,.146,0x6b6760,metal,1)
    bar(p(u,.081,h-.562),p(u,d*.77,h-.112),.026,0x504c46,metal,1)
    for(let t=0;t<9;t++){
      const knot=t=>p(u,.376+.022*t+.11*cos(t*PI*.211),h-.238-.11*sin(t*PI*.211))
      bar(knot(t),knot(t+1),.011,0x504b43,metal,2)
    }
   }
 }
 const x=25.84,W=3.942,n=37
 const at=(t,v)=>{
    const q=t*n
    return [x+W*(t-.5),3.902-.786*v-.082*sin(v*PI)+.021*cos(q*PI*2)*sin(v*PI),.066+v*1.299]
 }
 const pin=at=>p(at[0],at[2],at[1])
 const bands=n*3
 for(let j=0;j<bands;j++){
   let u=j/bands,v=(j+1)/bands
   const white=floor(j/3)%2,col=white?0xede3cd:0xb51f24
   for(let t=0;t<6;t++){
     const P=at(u,t/6),Q=at(u,(t+1)/6),R=at(v,(t+1)/6),S=at(v,t/6)
     face(office,[P,Q,R,S],col,null,[.78,.94,.99,.91])
     face(office,[S,R,Q,P],col,null,[.52,.638,.62,.47])
   }
   const knot=u=>[x+W*(u-.5),2.938-.052*sin(PI*19*u)**2,1.367+.009*sin(PI*37*u)]
   const U=knot(u),V=knot(v)
   const fold=[U,V,at(v,1),at(u,1)]
   face(office,fold,col,null,[.65,.89,.9,.62]);face(office,fold.reverse(),col)
   if(j%3===0)bar(pin(U),pin(knot(min(1,u+1/n))),.006,0x591e1b,mat,2)
 }
 for(const s of [-1,1]){
   const u=x+s*(W/2-.141)
   bar(p(u,.01,3.839),p(u,1.319,3.065),.027,0x858581,metal,1)
   bar(p(u,.051,3.083),p(u,1.269,3.082),.023,0xa6a6a2,metal,1)
   b(u,3.473,.027,.092,.929,.08,0x58554e,metal,1)
   for(const y of [3.08,3.812])b(u,y,.069,.142,.132,.068,0x605d58,metal,1)
 }
 b(x,3.91,.067,W+.09,.082,.151,0x565650,metal)
 b(x,3.077,1.303,W,.067,.083,0x65645e,metal)
}

