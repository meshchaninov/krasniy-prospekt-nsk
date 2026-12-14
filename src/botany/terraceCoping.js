{
 const kerb=standard(0xfff7ed,.64,.013,{map:tex.concrete_diff,normalMap:tex.concrete_nor,normalScale:new T.Vector2(.36,.36)})
 polishCoping(kerb)
 const oldSeed=seed;seed=15752
 for(let [r,y] of [[46,.13],[36,.167],[26,1.945],[24.3,1.951],[12.6,4.02]]){
   const n=Math.ceil(TAU*r/.96),w=2*r*sin(PI/n)
   for(let i=0;i<n;i++){
     const a=TAU*(i+.5)/n,span=r<25?.14:.51
     if(r<46&&abs(sin(a-.145))<sin(span)-.12/r)continue
     const {b}=wall(.6,-1.1,a),s=r*cos(PI/n)+range(-.003,.003)
     const h=y+range(-.003,.003)
     const c=pick([0xc8c4bd,0xb7b5b0,0xbfbab3,0xd1cbc4,0xaaa8a7])
     b(0,h-.017,s,w-.007,.156,.19,c,kerb)
     b(0,h+.063,s,w-.012,.013,.172,c,kerb)
     b(0,h-.025,s,w+.003,.144,.158,0x555453,mat)
   }
 }
 seed=oldSeed
}
