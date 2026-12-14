// Two sewn compartments, each with its own piping, zipper and grab.
 const pack61=fittings8(add=>{
   const curve=(pts,color,r,loops=false)=>{
     const path=new T.CatmullRomCurve3(pts.map(q=>V(...q)),loops)
     add(new T.TubeGeometry(path,Math.max(24,pts.length*3),r,6,loops),color,0,0,0,1,1,1)
   }
   const part=(pocket)=>{
     const W=pocket?.121:.152,H=pocket?.098:.197,Y=pocket?.135:.214,Z=pocket?-.243:-.165,D=pocket?.052:.093
     // Horizontal sections follow the loaded lower half, pinching in at the zip.
     const shell=(a,t,lift=0)=>{
       const signed=(v,e)=>Math.sign(v)*Math.pow(abs(v),e)
       const f=sin(a),g=cos(a),rise=signed(sin(t),.61)
       const width=W*(1-.052*rise-.021*cos(6*t))+.0025*sin(12*t+2.1*a)
       const radius=cos(t)>0?Math.pow(cos(t),.57):0
       const wrinkle=.0017*sin(a*9+t*3.1)+.0014*sin(15*t-5*a)+.0011*cos(19*t+a*1.1)
       const press=.009*Math.pow(abs(f),6)*sin(8*t+2.7*a)
       const m=radius*(width+press+lift+wrinkle)
       return [m*signed(f,.61),Y+(H+lift)*rise+.0022*cos(5*a+t)*radius,Z-(D+lift+wrinkle-.006*rise)*signed(g,.53)*radius]
     }
     const xyz=[],colors=[],idx=[]
     for(let j=0;j<=52;j++)for(let i=0;i<=68;i++){
       const a=i/68*TAU,t=PI*(j/52-.5)
       const pt=shell(a,t),k=xyz.length/3
       xyz.push(...pt)
       const shade=(.92+.12*sin(11*t+a*5)+.068*cos(19*t-a*.9))*
         (1-.49*(1-step61(pt[1],.03,.076)))*(pocket?1:1-.6*step61(cos(a),.03,.34)*(1-step61(pt[1],.212,.259)))
       const color=C(pocket?0x27272a:0x232326).multiplyScalar(shade)
       colors.push(color.r,color.g,color.b)
       if(i&&j)idx.push(k-70,k,k-69,k-70,k-1,k)
     }
     const g=new T.BufferGeometry()
     g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setIndex(idx);g.computeVertexNormals()
     const mesh61=g
     // Place this panel directly into the merged fitting, with vertex tint.
     add(mesh61,0xffffff,0,0,0,1,1,1,0,0,colors)
     for(let side of [-1,1]){
       const line=[]
       for(let i=0;i<=22;i++)line.push(shell(side*.931,-1.26+2.52*i/22,.0018))
       curve(line,0x363638,.0021)
     }
     const path=(u,d=0)=>{
       const a=(u-.5)*3.04,t=.58-.65*Math.pow(2*u-1,4)
       return shell(a,t,.003+d)
     }
     for(let k of [-1,0,1]){
       const pts=[]
       for(let i=0;i<=36;i++){
         const p=path(i/36);p[1]+=k*.005;pts.push(p)
       }
       curve(pts,k?0x343435:0x111114,k?.0037:.0028)
     }
     for(let i=0;i<88;i++){
       const [x,y,z]=path(i/87,.0024)
       add(unit,0x444244,x,y,z,.0022,.003,.0023)
     }
     const [x,y,z]=path(pocket?.31:.65,.005)
     add(new RoundedBoxGeometry(.013,.009,.005,2,.0018),0x716b62,x,y,z,1,1,1)
     curve([[x,y,z],[x+.001,y-.012,z-.006],[x+.006,y-.038,z-.011],[x+.011,y-.041,z-.012],[x+.011,y-.034,z-.01],[x+.004,y,z]],0x514e47,.00165)
     add(new RoundedBoxGeometry(.01,.018,.004,1,.0018),0x19181a,x+.008,y-.034,z-.012,1,1,1)
   }
   const step61=T.MathUtils.smoothstep
   part(false);part(true)
   curve([[-.053,.391,-.143],[-.043,.427,-.159],[-.009,.438,-.166],[.036,.432,-.163],[.052,.388,-.147]],0x222225,.0068)
 })

