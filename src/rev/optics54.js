// Local metres measured from the face of the cabinet. No global random
// numbers, and no instanced cylinders for the fine eyewires or temples.
function optics54(e,x,y,z,w,h,variant=0){
 const sun=!!variant,cols=w>=2.08?7:6,rows=6,span=w-.114,step=span/cols
 const bottom=.142*h,top=.894*h,pitch=(top-bottom)/rows
 const {p,a}=e,origin=p(x,z,y)
 const P=[],N=[],RGB=[],F=[],UV=[],I=[],lensP=[],lensN=[],lensI=[]
 const paint=[.39,.07,.26,0],steel=[.28,.62,.16,0],enamel=[.235,.17,.12,0]
 const led=[.42,.025,1.52,0],silk=[.53,.041,.4,0],smoke=[.12,.26,.16,1]
 const gloss=[.27,.37,.21,0]
 function vertex(o,n,color,finish,l=1){
   const c=C(color)
   P.push(...o);N.push(...n);RGB.push(c.r*l,c.g*l,c.b*l)
   UV.push(.986,.133);F.push(...finish)
 }
 function q(A,B,D,E,color,f=paint,levels=[1,1,1,1]){
   const norm=V(...B).sub(V(...A)).cross(V(...D).sub(V(...A))).normalize().toArray()
   const k=P.length/3
   for(const [i,o] of [A,B,D,E].entries())vertex(o,norm,color,f,levels[i])
   I.push(k,k+1,k+2,k,k+2,k+3)
 }
 function block(u,v,t,W,H,D,c,f=paint){
   const l=u-W/2,r=u+W/2,b=v-H/2,j=v+H/2,s=t-D/2,d=t+D/2
   q([l,b,d],[r,b,d],[r,j,d],[l,j,d],c,f,[.73,.73,1,1])
   q([l,j,d],[r,j,d],[r,j,s],[l,j,s],c,f,[1,1,.67,.67])
   q([l,b,s],[r,b,s],[r,b,d],[l,b,d],c,f,[.5,.5,.78,.78])
   for(const [u,A,B] of [[l,s,d],[r,d,s]])q([u,b,A],[u,b,B],[u,j,B],[u,j,A],c,f,[.65,.65,.85,.85])
 }
 function card(u,v,t,W,H,key,draw,sz=160){
   const labels=optics54.labels??=new Map()
   if(!labels.has(key))labels.set(key,plaque(sz,Math.round(H/W*sz),draw))
   e.decal(x+u,y+v,z+t,W,H,labels.get(key))
 }
 const ash=sun?0x494448:0xddd8cc,linen=sun?0xbbae97:0xe5e6df
 const band=sun?0x9f8052:0x898783
 for(const s of [-1,1]){
   block((w/2-.021)*s,h*.5,-.231,.042,h,.44,ash)
   block((w/2-.031)*s,h*.5,-.012,.011,h-.018,.012,band,steel)
   block((w/2-.047)*s,(top+bottom)*.5,-.297,.006,top-bottom,.012,0xfff0d7,led)
 }
 block(0,bottom*.5,-.238,w-.085,bottom,.419,ash)
 for(let i=0;i<3;i++){
   const u=(i-1)*span/3
   block(u,bottom*.54,-.026,span/3-.006,bottom*.79,.016,sun?0x63574b:0xc3b3a0)
   block(u,bottom*.737,-.013,.106,.008,.014,band,steel)
 }
 const cap=h-top
 block(0,top+cap*.5,-.225,w-.085,cap,.4,sun?0x473936:0x414f52)
 block(0,top+.015,-.02,w-.103,.007,.011,band,steel)
 card(0,top+cap*.531,-.021,sun?1.251:.78,sun?.117:.119,'title'+variant,(g,W,H)=>{
   typeLine(g,sun?'СОЛНЦЕЗАЩИТНЫЕ ОЧКИ':'О П Р А В Ы',W*.5,H*.525,H*.707,W*.957,'#fff6dc','500')
 },560)
 for(let row=0;row<rows;row++){
   const b=bottom+pitch*row,r=b+pitch
   const bg=sun?0xdfccb2:0xdce5e4
   // LED wash on the back of a shallow, open-sided alcove.
   for(const [A,B,d0,d1] of [[0,.15,.36,.79],[.15,.90,.79,1.11],[.90,1,1.11,.91]]){
     const left=-span*.5-.013,right=-left
     q([left,b+A*pitch,-.454],[right,b+A*pitch,-.454],[right,b+B*pitch,-.454],[left,b+B*pitch,-.454],bg,silk,[d0,d0,d1,d1])
   }
   block(0,b,-.235,w-.09,.014,.39,linen)
   block(0,b-.006,-.042,w-.094,.017,.017,band,steel)
   block(0,r-.014,-.11,w-.111,.008,.022,sun?0xffdfac:0xfafff7,led)
   block(0,b+.005,-.034,w-.104,.003,.005,0xd5e8e0,gloss)
   for(let j=0;j<cols;j++){
     const k=row*cols+j+(sun?641:3),c=(j+.5-cols*.5)*step
     const seed=(Math.imul(k,0x45d9f3b)>>>9)%11467
     const Y=b+.073+.013*((j+row)%2)+.010*sin(k*3.71)
     const Z=-.133-.036*((seed>>5)%3)-.005*sin(k)
     const a=.182*sin(4.1*k)+.089*(j/(cols-1)-.5),ca=cos(a),sa=sin(a)
     const style=seed%5,round=style===0,wire=round||style===3
     const gold=seed%3===0?0xcca26e:seed%3===1?0x989c9b:0x594949
     const frame=wire?gold:[0x291d1a,0x663129,0x28252b,0x141920,0x473641,0x6b5140,0x35505b,0x713844][(seed>>4)%8]
     const lacquer=wire?steel:enamel
     const shade=[0x28252a,0x364140,0x424560,0x44312e,0x302833,0x2f4250][(seed>>3)%6]
     const width=[48,54,56,53,51][style],gap=[21,17,16,19,18][style]
     const rx=width*.0005,ry=[.0238,.018,.0195,.022,.021][style]*(sun?1.045:1)
     const center=rx+.0005*gap,brow=wire?.00152:.0038
     const at=(s,t,d)=>[c+s*ca+d*sa,Y+t,Z-s*sa+d*ca]
     const stand=sun?0x785d41:0xa9b1b4
     block(c,b+.011,Z-.028,.086,.008,.083,stand,steel)
     block(c,(Y+b+.019)/2,Z-.026,.006,Y-b-.008,.006,stand,steel)
     block(c,Y+.002,Z-.012,.009,.006,.044,linen,gloss)
     // Satin labels show the actual model's lens and bridge dimensions.
     if((seed%9)!==0){
       const u=c+.038*sin(3.811*k),v=b+.019
       block(u,v,-.057,.081,.032,.007,linen,steel)
       card(u,v,-.052,.078,.03,'size'+style,(g,W,H)=>{
         g.fillStyle='#f6f4e9';g.fillRect(0,0,W,H)
         g.fillStyle='#405355';g.fillRect(0,0,W,.077*H)
         typeLine(g,width+' □ '+gap,W*.5,H*.43,H*.48,W*.885,'#242122')
         for(let i=0;i<37;i++)g.fillRect(20+3*i,H*.72,1+(i*width%5>2),H*.18)
       },152)
     }
     // Short bevelled structural strips for bridge, hinges and folded ear tips.
     function strip(A,B,R,D,col,f){
       const wu=abs(B[0]-A[0])>abs(B[2]-A[2])
       const pt=(o,l,v)=>at(o[0]+(wu?0:l*D),o[1]+v*R,o[2]+(wu?l*D:0))
       for(const [l,v,m,n] of [[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]]){
         q(pt(A,l,v),pt(B,l,v),pt(B,m,n),pt(A,m,n),col,f)
       }
     }
     const u=gap*.0005
     strip([-u-.002,.004,0],[0,.008,.003],.00165,.0016,frame,lacquer)
     strip([0,.008,.003],[u+.002,.004,0],.00165,.0016,frame,lacquer)
     if(style===3)strip([-u-.005,.015,-.001],[u+.005,.015,-.001],.001,.0015,gold,steel)
     for(const sign of [-1,1]){
       const n=16,side=sign*(center+rx)
       const power=[1,.64,.73,.9,.765][style]
       const curve=t=>Math.sign(t)*Math.pow(abs(t),power)
       function point(i){
         const angle=TAU*i/n,U=curve(cos(angle)),V=curve(sin(angle))
         const H=ry*V+(style===4?.006:style===3?.004:.001)*U*sign
         const W=rx*U*(1+(round?0:.09*V))
         return [W,H,-.0015-.004*U*sign-.002*U*U]
       }
       const ring=[]
       for(let i=0;i<n;i++){
         const [U,H,d]=point(i),t=brow*(1+.24*H/ry)
         const X=sign*center+U
         const outer=at(X,H,d),inner=at(X-U*t/rx,H-H*t/ry,d+.00055)
         ring.push([outer,inner,at(X,H,d-.0042)])
       }
       // A moulded two-surface rim and a curved, separately shaded lens.
       const first=sun?P.length/3:lensP.length/3
       function lens(s,t,d){
         const o=at(sign*center+s,t,d)
         let A=.182*sign+s*13,B=t*12
         const normal=V(A*ca+sa,B,-A*sa+ca).normalize().toArray()
         if(sun)vertex(o,normal,shade,smoke,.93-.48*t/ry)
         else{lensP.push(...o);lensN.push(...normal)}
       }
       lens(0,0,.002)
       for(let i=0;i<n;i++){
         const [A,B,D]=ring[i],[E,F,G]=ring[(i+1)%n]
         const c=style===2&&(i+seed)%5<2?0x8c5737:frame
         q(A,E,F,B,c,lacquer)
         q(A,D,G,E,c,lacquer,[.88,.49,.49,.88])
         if(!wire)q(B,F,G,D,c,lacquer,[.87,.85,.43,.41])
         const [u,v,d]=point(i)
         lens(u*.973,v*.973,d-.0006)
         ;(sun?I:lensI).push(first,first+1+i,first+1+(i+1)%n)
       }
       const hinge=sign*(center+rx+.005)
       strip([side-sign*.005,.009,-.006],[hinge,.009,-.008],.0023,.002,frame,lacquer)
       strip([hinge,.009,-.008],[hinge,.008,-.021],.0026,.00165,gold,steel)
       strip([hinge,.008,-.021],[hinge*1.05,.008,-.11],.002,.0017,frame,lacquer)
       strip([hinge*1.05,.008,-.11],[hinge*.94,-.016,-.143],.0025,.0022,frame,enamel)
     }
   }
 }
 function submit(coords,normals,indices,m,extra=[]){
   const g=new T.BufferGeometry()
   for(const [key,arr,k] of [['position',coords,3],['normal',normals,3],...extra])
     g.setAttribute(key,new T.Float32BufferAttribute(arr,k))
   g.setIndex(indices);g.computeBoundingSphere()
   const o=mesh(g,m,origin.x,origin.y,origin.z,scene,false)
   o.rotation.y=a
 }
 submit(P,N,I,retailSurface9,[['color',RGB,3],['uv',UV,2],['displayFinish',F,4]])
 if(lensI.length){
   const m=optics54.lenses??=standard(0xabc7d4,.172,.26,{envMapIntensity:1.62,transparent:true,opacity:.202,depthWrite:false})
   submit(lensP,lensN,lensI,m)
 }
}
