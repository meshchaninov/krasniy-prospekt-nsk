{
 sub(' const safe=(x,z,r)=>walks.some(P=>inside(x,z,P))&&!data.buildings',read('gutter36.js')+'\n const safe=(x,z,r)=>walks.some(P=>inside(x,z,P))&&!data.buildings')
 sub('    b(u,.179+range(-.004,.004),at,.941,.035,.142,pick([0xb1ada6,0xc3bcb1,0xa39d95,0x9a9590]),rim,1)',`    const off36=range(-.004,.004),tone36=pick([0xb1ada6,0xc3bcb1,0xa39d95,0x9a9590])
    if(id==='66985226'&&index===1)gutter36(p,a,i,u,at,off36,tone36,side)
    else b(u,.179+off36,at,.941,.035,.142,tone36,rim,1)`)
 sub('   b(n,.174,v,.87,.008,.357,0x201d1b,mat,1)',`   b(n,.171,v,.87,.005,.357,0x17171a,mat,1)
   for(let s of [-1,1]){
     b(n,.175,v+s*.195,.926,.015,.026,0x39332f,rim,1)
     b(n+s*.446,.175,v,.025,.014,.408,0x483e32,rim,1)
     for(let dir of [-1,1]){
       const q=p(n+s*.414,v+dir*.119,.19)
       instance(rod,metal,q.x,q.y,q.z,.012,.007,.012,0x3a3733,a,2)
     }
   }`)
 sub('   for(let j=-9;j<=9;j++)b(n+j*.042,.181,v,.023,.013,.309,0x696663,drainMetal,1)',`   for(let j=-9;j<=9;j++){
     const q=p(n+j*.042,v,.18+.00058*sin(j*3.74))
     instance(strap36,drainMetal,q.x,q.y,q.z,1,1,1,j%3?0x635a4d:0x776554,a,1)
   }`)
 sub(' if(abs(plaza.x)<10.&&abs(plaza.y)<23.){',read('seam36.glsl')+'\n if(abs(plaza.x)<10.&&abs(plaza.y)<23.){')
}
