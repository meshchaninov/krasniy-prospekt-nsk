// East walk at Krasny 188. The field photograph shows a pair of X's
// between posts and a separate handrail. The endpoints are estimates.
// Keep both legs 56 cm inside the actual curb, meeting on its bisector.
{
 const street=[[-7/13,-27],[1/21,-27]]
 const [north,south]=street.map(([s,z])=>[s,83-s*z+.56*hypot(1,s)])
 const bendZ=(south[1]-north[1])/(north[0]-south[0])
 const point=([s,b],z)=>[b+s*z,z],bend=point(north,bendZ)
 const pieces=[[point(north,-36.3),bend,5],[bend,point(south,-4.8),11]]
 // Rounded galvanized stock, stamped clips and worn joint faces on the
// east walk. Units are metres. All bays share one indexed mesh and map.
const wire24={p:[],n:[],c:[],t:[],i:[]}
let seed24=1554488
const grain24=()=>((seed24=Math.imul(seed24,1664525)+1013904223>>>0)/4294967296)
const oxide24=textureCanvas(512,512,(g,w,h)=>{
 const pixels=g.createImageData(w,h)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const j=4*(x+y*w)
   const mottling=sin(17*x*.049+sin(.267*y)*2)+sin(.088*x+.51*y+sin(.101*x))
   const v=clamp(229+6*mottling+31*(grain24()-.5),133,255)
   pixels.data.set([v,v,v-1,255],j)
 }
 g.putImageData(pixels,0,0)
 // Galvanizing crystals and runnels stretched in the rolling direction.
 for(let i=0;i<3740;i++){
   const w=grain24(),x=grain24()*512,y=grain24()*512
   g.fillStyle=i%3?'#55524a20':'#ffffff67'
   g.beginPath()
   for(let j=0;j<6;j++){let t=j*TAU/6,r=w*(1+grain24()*4);g.lineTo(x+r*cos(t),y+r*sin(t))}
   g.fill()
 }
 for(let i=0;i<360;i++){
   let x=grain24()*w,y=grain24()*h
   g.fillStyle=i%4?'#33251839':'#fffbe676'
   g.fillRect(x,y,grain24()*33,.28+grain24()*.76)
   if(i%5)continue
   for(let j=0;j<26;j++){
     const t=grain24()*TAU,s=grain24()**2*10
     g.fillStyle=j%2?'#994a2169':'#562f1c85'
     g.fillRect(x+cos(t)*s*1.8,y+sin(t)*s,grain24()*2,grain24()*1.8)
   }
 }
})
oxide24.wrapS=oxide24.wrapT=T.RepeatWrapping;oxide24.anisotropy=4
const zinc24=standard(0xffffff,.522,.345,{map:oxide24,roughnessMap:oxide24,vertexColors:true,envMapIntensity:.76})
function steel24(center,rot,L,Y,Z,hex,isPost=false,bolt=false){
 const m=wire24,halfy=Y*.5,halfz=Z*.5
 const a=V(1,0,0).applyQuaternion(rot)
 const b=V(0,1,0).applyQuaternion(rot)
 const d=V(0,0,1).applyQuaternion(rot)
 const r=bolt?halfy:min(.00338,Y*.128,Z*.128)
 const v0=grain24(),u0=grain24(),patina=C(hex)
 const ring=bolt?8:12
 const tints=[.49,.79,.99,1.026,.794,.598]
 const foot=clamp(.026/L,.002,.138)
 const steps=bolt||L<.105?[0,1]:[0,foot*.38,foot,.5,1-foot,1]
 let first=m.p.length/3
 for(let i=0;i<steps.length;i++){
   const s=steps[i]
   let root=center.clone().addScaledVector(a,L*(s-.5))
   let bottom=isPost?clamp((.23-s)*3.45,0,.88):0
   for(let j=0;j<ring;j++){
     const f=bolt?j*TAU/8:floor(j/3)*PI/2+(j%3)*PI/4
     let v=cos(f),w=sin(f)
     let q=bolt?f:floor(j/3)*PI/2+PI*.25
     const y=bolt?v*halfy:Math.sign(cos(q))*(halfy-r)+v*r
     const z=bolt?w*halfz:Math.sign(sin(q))*(halfz-r)+w*r
     let point=root.clone().addScaledVector(b,y).addScaledVector(d,z)
     const normal=b.clone().multiplyScalar(v).addScaledVector(d,w).normalize()
     const tone=(steps.length===2?1:tints[i])*(.934+.086*grain24())*(1+normal.y*.122)
     let dye=patina.clone().multiplyScalar(tone)
     dye.lerp(C(0x554537),bottom*(.48+.46*grain24()))
     m.p.push(point.x,point.y,point.z);m.c.push(dye.r,dye.g,dye.b);m.n.push(normal.x,normal.y,normal.z)
     m.t.push(u0+s*L*1.67,v0+1.77*y+1.63*z)
     if(i){
       let k=first+i*ring+j,l=first+i*ring+(j+1)%ring
       m.i.push(k-ring,l-ring,l,l,k,k-ring)
     }
   }
 }
 const last=first+ring*(steps.length-1)
 for(let j=1;j<ring-1;j++)m.i.push(first,first+j+1,first+j,last,last+j,last+j+1)
}

 for(const [A,B,count] of pieces){
   const {p,b,block,a,len}=edge(A,B),step=len/count
   const frame24=new T.Quaternion().setFromAxisAngle(V(0,1,0),a)
   const upright24=frame24.clone().multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),PI/2))
   const pin24=frame24.clone().multiply(new T.Quaternion().setFromAxisAngle(V(0,1,0),PI/2))
   function b24(u,y,s,w,h,d,c){
     if(h>w&&h>.053)steel24(p(u,s,y),upright24,h,w,d,c,h>1)
     else steel24(p(u,s,y),frame24,w,h,d,c)
   }
   const braceAngle=atan2(.807,step*.5-.043)
   const run=hypot(step*.5-.043,.807)
   const turns=[-1,1].map(sign=>new T.Quaternion().setFromEuler(new T.Euler(0,a,sign*braceAngle,'YXZ')))
   block(len*.5,0,len+.059,.074)
   // Narrow upper slot, structural rail and low tie. Stop each
   // piece at the common corner post, without overlapping its cap.
   b24(len*.5,1.235,0,len,.033,.05,0xa7aaa6)
   b24(len*.5,1.103,0,len,.026,.033,0x999d9b)
   b24(len*.5,.296,0,len,.026,.033,0x838784)
   for(let j=0;j<=count;j++){
     const u=step*j
     if(j||A!==bend){
       const patina=[0x939895,0xa1a3a0,0x939590,0x989e9d][j%4]
       b24(u,.705,0,.061,1.081,.062,patina)
       b24(u,1.253,0,.067,.017,.067,0xa3a6a1)
       b24(u,.182,0,.123,.027,.113,0x686967)
       b24(u,.218,0,.066,.057,.067,0x747670)
       for(let dh of [.342,1.068])steel24(p(u,0,dh),pin24,.077,.019,.019,0x53504b,false,true)
       for(let sign of [-1,1])for(let dz of [-1,1])steel24(p(u+sign*.045,dz*.042,.199),upright24,.016,.014,.014,0x655c51,false,true)
       const base=p(u,0)
       instance(pl,shadow,base.x,.177,base.z,.38,.33,1,0x433b33,floorRot(a),1)
     }
     if(j===count)break
     b24(u+step*.5,.756,0,.026,.931,.031,0x949795)
     for(let half=0;half<2;half++){
       const mid=u+step*(.25+half*.5)+(half?-.0085:.0085)
       for(let n=0;n<2;n++){
         // Flat straps pass one another at the riveted centre.
         const q=p(mid,n?.008:-.008,.6995)
         steel24(q,turns[n],run,.025,.016,n?0x969b97:0x898f8a)
       }
       b24(mid,.6995,0,.053,.057,.039,0x787976)
       steel24(p(mid,0,.6995),pin24,.052,.018,.018,0x676967,false,true)
     }
   }
 }
 const geom=new T.BufferGeometry()
 for(let [attr,k,n] of [['position','p',3],['normal','n',3],['color','c',3],['uv','t',2]])geom.setAttribute(attr,new T.Float32BufferAttribute(wire24[k],n))
 geom.setIndex(wire24.i)
 geom.computeBoundingSphere()
 instance(geom,zinc24,0,0,0,1,1,1,0xffffff)
}
