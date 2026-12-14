// The court between the long sides of OSM ways 51814030 and 159977903.
// The footprints leave this strip open behind the low timber fascia.
// Positions and heights are estimates from two oblique photographs.
{
 const restore=seq
 const habit={grain:.687,bark:color(.82,.79,.725),phase:.59}
 const Ht=18.72
 const axis=y=>V(.024*sin(y*1.13)+.009*y,y,-.012*y+.04*sin(y*.81))
 // A persistent whorled trunk and hanging sprays. The large boughs keep
 // their attachment and bend as the grove changes crown detail levels.
 function evergreen(lod){
   const wood=new Shape(),fans=new Shape(),trunk=[],rad=[]
   for(let j=0;j<=24;j++){
     const t=j/24,y=j?Ht*t:-.087
     trunk.push(axis(y));rad.push(.012+.244*(1-t)**.91+.131*exp(-3*max(0,y)))
   }
   limb(wood,trunk,rad,0,lod,false,habit)
   for(let tier=0;tier<29;tier++){
     const y=2.93+tier*.551
     const t=(y-2.93)/(Ht-2.93),count=6-(tier%3===0?1:0)-(tier>24?1:0)
     for(let j=0;j<count;j++){
       // Independent per-branch sequence keeps the coarse and fine shapes aligned.
       seq=(375817+tier*135413+j*15485863)>>>0
       const a=tier*2.399+TAU*j/count+R(-.203,.203),h=y+R(-.124,.124)
       const root=axis(h),span=R(.77,1.13)*(.24+2.59*(1-t)**.771)
       const sag=R(.16,.391)*(1-t)-.19*t,tip=R(.107,.239)
       const at=u=>root.clone().add(H(a+.051*sin(u*5+tier),span*(tip*u*u*u-sag*u),span*u))
       if(lod<2||j%2===0){
         const thick=.013+.034*(1-t)
         limb(wood,[root,at(.43),at(.793),at(1)],[thick,.74*thick,.39*thick,.006],2,lod,false,habit)
       }
       const n=[9,5,3][lod]
       for(let k=0;k<n;k++){
         const u=(k+.81)/n
         const location=at(u)
         for(let side of [-1,1]){
           const b=a+side*R(.35,1.43),sky=.69+.21*t+.13*u
           const L=(.3+.39*(1-u)+.087*span)*(.54+.46*(1-t)**.41)*[1,1.19,1.52][lod]
           const needle=H(b,R(-1.28,-.31)+.76*u+.31*t).normalize()
           const tint=color(.45*sky,.684*sky,.81*sky).multiplyScalar(R(.71,1.17))
           stem(fans,lod===2?8:lod?4:k%2?4:0,location,needle,H(b+PI*.5),L,L*(.61+.115*lod),
             V(0,-L*.319,0),tint,.68,H(b,.39).normalize(),.176,lod?1:2)
         }
         if(k%2===0||u>.8){
           const L=(.32+.17*span)*[1,1.25,1.56][lod]
           stem(fans,lod===2?8:4,location,H(a,.4+.57*t).normalize(),H(a+PI*.5),L,L*.61,
             V(0,-L*.153,0),color(.55,.73,.86),.59,H(a,.69).normalize(),.17)
         }
       }
     }
   }
   return [wood.geo(),fans.geo()]
 }
 const spruce=species.length
 species.push([0,1,2].map(evergreen))
 seq=restore
 function courtTree(x,z,h,family,angle,sx,sy,sz,tint,r){
   const matrix=new T.Matrix4().makeRotationY(angle).scale(V(sx,sy,sz)).setPosition(x,.18,z)
   trees.push({x,z,h,family,age:.9,lod:-1,matrix,color:tint,sphere:new T.Sphere(V(x,h*.52,z),h*.73)})
   solids.push([x,z,1,0,r,r])
   instance(pl,contactMat,x,.177,z,3.4,3.15,1,0xffffff,horizontal,1)
 }
 courtTree(-139.9,16.43,Ht,spruce,.22,1,1,1,color(.95,.96,1),.346)
 courtTree(-137.81,-4.52,19.6,2,.89,1.56,1.872,1.66,color(.764,.773,.713),.33)
}
