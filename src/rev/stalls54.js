// The photograph resolves the two parasols and counters, not their stock.
// Use produce, jars and cut garden flowers as small, unbranded set dressing.
// Group the canvas and stock into one indexed mesh in shop-local coordinates.
function stalls54(e){
 const P=[],I=[],RGB=[],{p,b}=e
 let state=5461
 const random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 function vertex(pt,col,d=1){
   let c=C(col),i=P.length/3
   P.push(...pt);RGB.push(c.r*d,c.g*d,c.b*d)
   return i
 }
 function patch(M,N,fn,col){
   for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
     const [X,Y,Z,L=1,tint=col]=fn(i/N,j/M)
     const k=vertex([X,Y,Z],tint,L)
     if(i&&j)I.push(k-N-2,k-N-1,k,k-N-2,k,k-1)
   }
 }
 const world=([x,y,z])=>p(x,z,y)
 function leg(A,B,r,col,detail=1){bar(world(A),world(B),r,col,metal,detail)}
 // Smooth normal turned profiles, used for the ballast, the hub and each
 // individually scaled piece of fruit. The rings share the seam vertex.
 function spin(u,Y,z,n,profile,color,flute=0){
   for(let j=0;j<profile.length;j++){
     const [radius,v,l=1,c=color]=profile[j]
     for(let i=0;i<n;i++){
       const a=TAU*i/n,r=radius*(1+flute*sin(3*a+u*21))
       const k=vertex([u+r*sin(a),Y+v,z+r*cos(a)],c,l*(.96+.04*sin(a+u*7)))
       if(j){
         const q=(i===n-1?k+1-n:k+1)
         I.push(k-n,q-n,q,k-n,q,k)
       }
     }
   }
 }
 function umbrella(u,D,Y,second){
   const H=Y+(second?2.476:2.569),R=second?.94:1.053,phase=second?-.13:-.424
   const palette=second?[0x243f72,0x2b5482,0xd19458,0x315888,0x244072,0x244d79,0x325a87,0xdb9456]:
     [0xba332e,0x38674a,0xd7a752,0x2e5681,0xb93e32,0x357852,0xce9f4f,0x335e8b]
   const post=0x87857b
   spin(u,Y,D,16,[[.205,0,.34],[.205,.041,.65],[.173,.086,.94],[.049,.106],[.036,.132],[.036,.264],[.018,.268]],second?0x44494b:0x70675b)
   leg([u,Y+.258,D],[u,H,D],.0165,post,0)
   leg([u,Y+.958,D],[u,Y+1.076,D],.024,0x3e3f41)
   leg([u,Y+1.038,D],[u+.059,Y+1.038,D],.011,0x373733)
   spin(u,H,D,10,[[.014,-.008],[.061,.003],[.057,.021],[.016,.037],[.011,.063],[.001,.067]],0x4b4741)
   spin(u,H-.455,D,10,[[.019,-.028],[.035,-.015],[.042,.023],[.028,.039],[.017,.052]],0x48443f)
   for(let k=0;k<8;k++){
     const a=phase+PI*k/4,A=a+PI*.25,cloth=palette[k]
     // Interpolate between taut ribs. A slight catenary between ribs, ripples
     // near the scallops and a varying bias in the weave keep the edge uneven.
     function sail(s,t){
       const x=sin(a)*(1-s)+sin(A)*s,z=cos(a)*(1-s)+cos(A)*s
       const bow=sin(PI*s),r=R*t*(1-.022*bow*t)
       let y=H-.127*t-.207*t*t-.04*t*bow+.014*t*x
       y+=.006*t*t*sin(19*s+7*t+k)*bow
       return [u+x*r,y,D+z*r,.92+.044*cos(3*PI*s-5*t)+.034*sin(37*s+3*k)]
     }
     patch(7,10,(s,t)=>sail(s,.017+.983*t),cloth)
     patch(7,1,(s,t)=>{
       let [x,y,z]=sail(.013*s,.028+.972*t)
       return [x,y+.002,z,.57]
     },cloth)
     function lip(s,t){
       const [x,y,z]=sail(s,1)
       const wave=1+.007*sin(11*s+k)*t
       return [u+(x-u)*wave,y-t*(.066+.037*sin(PI*s)),D+(z-D)*wave,.72+.149*sin(15*s)]
     }
     patch(2,12,lip,cloth)
     patch(1,12,(s,t)=>{
       const [x,y,z]=lip(s,.894+.097*t)
       return [u+(x-u)*1.002,y,D+(z-D)*1.002,.84]
     },second?0xcbaf8c:0xdacaab)
     function rib(t){
       const [x,y,z]=sail(0,t)
       return [x,y-.011,z]
     }
     for(let i=0;i<4;i++)leg(rib(i/4),rib((i+1)/4),.006,0x9a9486)
     leg([u,H-.441,D],rib(.464),.0064,0xa59b86)
     leg(rib(.969),rib(1.012),.012,0x4d443e)
   }
 }
 for(const [u,second] of [[21.45,false],[31.36,true]]){
   const D=4.38,pos=p(u,D),Y=level(pos.x,pos.z),top=Y+(second?.786:.758)
   const pole=u+(second?.62:-.62),poleZ=4.045,width=second?1.47:1.586
   // Also supplies the game's existing soft contact footprint on the pavers.
   e.block(u,4.31,width+.034,.926)
   umbrella(pole,poleZ,Y,second)
   const steel=second?0x63625e:0x908f89
   for(const s of [-1,1]){
     let x=u+s*width*.364
     for(const side of [-1,1]){
       let a=x+side*.018,t=D+side*.304
       leg([a,Y+.027,t],[a,top-.039,D-side*.274],.016,steel,0)
       leg([a,Y,t],[a,Y+.054,t],.022,0x25292c)
       b(a,Y+.011,t,.059,.021,.073,0x252627)
       b(a,top-.059,D-side*.274,.061,.049,.067,0x444347,metal,1)
     }
     leg([x-.047,Y+.397,D],[x+.047,Y+.397,D],.023,0x383637)
     leg([x,top-.061,D-.307],[x,top-.061,D+.307],.019,steel)
   }
   leg([u-width*.364,Y+.397,D],[u+width*.364,Y+.397,D],.017,steel)
   // A joining line, a turned aluminium edge, and a cloth bunched under clips.
   const linen=second?0x978372:0xcdc5b7
   b(u,top-.019,D,width,.034,.616,linen)
   b(u,top-.022,D+.302,width+.011,.039,.027,0x827d75,metal)
   b(u,top-.019,D-.304,width+.011,.037,.021,0xaaa9a1,metal)
   patch(9,45,(s,t)=>{
     const a=s*51+t*.58,fold=.018*sin(a)+.009*sin(2.83*a)
     const y=top-t*(second?.176+.028*sin(8*s):.44+.041*sin(3*a*.09)+.113*(1-s))
     return [u+width*(s-.5),y,D+.321+fold*t,.95-.27*t+.112*cos(a)]
   },linen)
   for(let i=0;i<3;i++){
     const x=u+(i-1)*width*.429
     b(x,top-.014,D+.325,.031,.066,.016,0x76746f,metal,1)
     b(x,top+.003,D+.284,.031,.008,.094,0x898780,metal,1)
   }
   function crate(x,Y,d,w,depth,H,tone){
     b(x,Y+.01,d,w,.02,depth,tone)
     for(const a of [-1,1]){
       for(const j of [0,1])b(x,Y+H*(.273+.498*j),d+a*(depth*.5-.009),w,.409*H,.018,tone)
       b(x+a*(w*.5-.014),Y+.48*H,d,.021,H,depth-.024,tone)
       for(const l of [-1,1])b(x+l*(w*.5-.03),Y+.52*H,d+a*(depth*.5-.023),.026,H*1.04,.029,0x826042)
     }
   }
   crate(u+.106,Y,D+.016,.537,.361,.197,second?0x3d4e5b:0x626048)
   if(!second){
     // Loose apples, pears and tomatoes in shallow slatted trays. Vary the
     // tapered neck, sun-blushed skin and leaf direction on the upper layer.
     for(let j=-1;j<=1;j++){
       const X=u+j*.486,tone=[0xa73922,0x95a13e,0xbf7426][j+1]
       crate(X,top,D+.036,.455,.427,.098,j?0xbf9c69:0x7e6749)
       function fruit(x,y,z,upper){
         let r=.039+.005*random(),H=r*(j===0?2.72:1.97),v=upper?1.11:.84
         const c=C(tone).multiplyScalar(.8+.32*random())
         spin(x,y,z,7,[[.36*r,0,.38],[r,H*.334,.71],[.96*r,H*.66,v],[r*(j===0?.376:.648),H,v*1.1],[.001,H*.957,.66]],c,.045)
         if(upper||random()>.52){
           const a=TAU*random()
           patch(1,2,(s,t)=>[x+.044*s*cos(a)+.012*sin(a)*(2*t-1)*(.058+sin(s*PI)),y+H-.005+.016*sin(s*PI)+.011*s,z+.044*s*sin(a)-.012*cos(a)*(2*t-1)*(.058+sin(s*PI)),.74+.4*s],0x576129)
         }
       }
       for(let i=-2;i<=2;i++)for(let k=-1;k<=2;k++)
         fruit(X+.083*i+.004*random(),top+.02,D+.089*k-.011,false)
       for(let i=-1;i<=1;i++)for(let k=-1;k<=0;k++)
         fruit(X+.086*i+.043,top+.093,D+.089*k+.031,true)
     }
   }else{
     for(let k=0;k<2;k++)for(let j=-2;j<3;j++){
       const x=u+.291+j*.126,z=D+.138-k*.184
       const H=.143+.028*(j%2===0)+.055*k,c=j===1||j===0?0x833622:0xb97625
       spin(x,top,z,10,[[.046,.001,.43],[.051,.009,.72],[.051,.322*H,.79],[.052,.329*H,1,0xe8d8ba],[.052,.62*H,1,0xe8d8ba],[.051,.628*H,.82],[.051,.801*H],[.039,H-.013]],c)
       leg([x,top+H-.015,z],[x,top+H,z],.044,j%3===1?0x91422c:0x96875b)
       spin(x,top+H,z,10,[[.044,-.001],[.038,.002],[.001,.002]],0xa28a50)
     }
     for(let j=0;j<2;j++){
       const X=u-.543+j*.264,Z=D+.095-j*.147
       spin(X,top,Z,12,[[.07,0,.55],[.087,.18],[.091,.197],[.087,.201],[.076,.176,.48]],j?0x7d7b6a:0x526270)
       for(let i=0;i<16;i++){
         const a=i*2.4+j,r=.102*sqrt(i/16),x=X+r*cos(a),z=Z+r*sin(a),H=top+.437-.92*r+.034*random()
         const stem=s=>[X+s*r*cos(a),top+.159+s*(H-top-.159),Z+s*r*sin(a)]
         bar(world(stem(0)),world(stem(1)),.003,0x485c23,mat,1)
         for(let s of [-1,1])patch(2,1,(t,q)=>{
           let [u,v,d]=stem(.39+.176*s+.31*q)
           return [u+q*s*.064*cos(a)+.021*(2*t-1)*(.044+sin(PI*q))*sin(a),v+.023*sin(q*PI),d+q*s*.064*sin(a)-.021*(2*t-1)*(.044+sin(PI*q))*cos(a)]
         },i%2?0x526335:0x3a5331)
         const hue=j?0xcf7c76:i%4===1?0xc6b8e5:0xf6e6ca
         spin(x,H,z,8,[[.009,-.012,.64],[.029,.003],[.022,.016],[.004,.011,.84,0xe2a33d]],hue,.19)
       }
     }
   }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(P,3))
 g.setAttribute('color',new T.Float32BufferAttribute(RGB,3))
 g.setIndex(I);g.computeVertexNormals();g.computeBoundingSphere()
 const cloth=standard(0xffffff,.763,.034,{vertexColors:true,side:T.DoubleSide})
 const o=p(0,0)
 const stock=mesh(g,cloth,o.x,0,o.z,scene,true)
 stock.rotation.y=e.a
}
