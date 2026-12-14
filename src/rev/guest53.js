// A posed, full-height mesh on the third bay of the seventh storey.
function guest53(e,x,h){
 const group=new T.Group(),xyz=[],rgb=[],indices=[]
 group.name='Красный проспект, 159 • Седьмой этаж'
 group.position.copy(e.p(x,1.01,h));group.rotation.y=e.a
 scene.add(group)
 const skin=0xb47c64,ink=0x14161a,denim=0x8091ab
 const loft=(rows,tint,n=18,wrinkle=0,axis=V(0,1,0))=>{
   const side=abs(axis.y)<.97?V(0,1,0).cross(axis).normalize():V(0,0,-1).cross(axis).normalize()
   const back=axis.clone().cross(side)
   for(let j=0;j<rows.length;j++){
     const [o,r,s=r,a=0,light=1]=rows[j],tone=C(tint)
     for(let i=0;i<n;i++){
       let t=i*TAU/n,w=1+wrinkle*(.53*sin(7*t+.4*j)+.43*cos(12*t-.41*j)+.36*sin(4*t+.55*j))
       const X=cos(t)*r*w,Z=sin(t)*s*w
       let u=o.clone().addScaledVector(side,X*cos(a)-Z*sin(a)).addScaledVector(back,X*sin(a)+Z*cos(a))
       let l=light*(1+.046*sin(17*t+j)+2.4*(w-1))
       const k=xyz.length/3
       xyz.push(...u.toArray());rgb.push(tone.r*l,tone.g*l,tone.b*l)
       if(j){let v=i===n-1?k-n+1:k+1;indices.push(k-n,v-n,v,k-n,v,k)}
     }
   }
 }
 function tube(a,b,rows,color,n=16,w=0){
   const axis=b.clone().sub(a).normalize()
   loft(rows.map(([t,r,d=r,l=1])=>[a.clone().lerp(b,t),r,d,0,l]),color,n,w,axis)
 }
 function link(a,b,r,s,c){
   tube(a,b,[[0,.0001],[.04,r],[.89,s],[1,.0001]],c,10)
 }
 function bead(o,r,H,d,c){
   loft(Array.from({length:11},(_,i)=>[o.clone().add(V(0,-H*cos(PI*i/10),0)),r*sin(PI*i/10),d*sin(PI*i/10)]),c)
 }
 // Faded straight jeans with turned seams, gathered hems, and two planted shoes.
 for(const s of [-1,1]){
   let foot=V(.11+s*.149,0,s*.101-.063),hip=V(.112+s*.07,.864,.057*s-.036)
   let knee=foot.clone().lerp(hip,.501).add(V(-.036,.026,.025))
   const leg=[[0,.068,.082,.56],[.11,.071,.081,.89],[.13,.081,.094,1],[.15,.085,.092,.74],[.164,.075,.083,.77],[.185,.085,.095,1.03],[.211,.079,.085,.96],[.29,.069,.08,1],[.401,.064,.075,1],[.456,.072,.084,1.1],[.481,.075,.086,.83],[.492,.069,.082,.93],[.51,.075,.089,.82],[.549,.068,.085,1],[.638,.08,.102,1.02],[.749,.091,.111,.86],[.843,.098,.115,.68],[.912,.101,.109,.77],[.952,.091,.106,.61]]
   loft(leg.map(([y,r,d,m])=>[(y<.46?foot.clone().lerp(knee,y/.46):knee.clone().lerp(hip,(y-.46)/.49)).setY(y),r,d,-.422,m]),denim,24,.042)
   const sole=foot.clone().add(V(-.05,0,.045))
   loft([[.002,.143,.054],[.01,.151,.063],[.036,.153,.062],[.041,.147,.061],[.043,0,0]].map(([y,r,d])=>[sole.clone().setY(y),r,d,.59]),0xada69b)
   loft([[.038,.147,.061],[.067,.139,.058],[.083,.129,.057],[.12,.084,.049],[.14,.067,.05]].map(([y,r,d])=>[foot.clone().lerp(sole,clamp((.13-y)*15,0,1)).setY(y),r,d,.59]),ink)
 }
 // Loose jersey twists from the hips towards the cross.
 const body=[[.815,.165,.127,.53,.5],[.83,.181,.136,.55,.92],[.846,.186,.141,.55,1],[.858,.175,.13,.55,.67],[.879,.181,.136,.55,.9],[.913,.175,.125,.55,1],[.962,.155,.119,.57,.71],[.978,.16,.136,.58,.94],[1,.153,.119,.6,.7],[1.049,.161,.116,.65,1],[1.113,.159,.111,.7,.85],[1.171,.165,.123,.76,1],[1.242,.176,.124,.84,.96],[1.309,.184,.127,.91,1],[1.36,.203,.138,.91,.9],[1.413,.223,.125,.91,1],[1.449,.18,.098,.85,.98],[1.467,.103,.084,.66,.84],[1.469,.076,.065,.55,.45]]
 loft(body.map(([y,r,d,a,s])=>[V(.121+.037*(y-1),y,-.063+.104*(y-.83)),r,d,a,s]),ink,40,.042)
 loft([[V(.147,1.456,0),.1,.088],[V(.147,1.475,0),.088,.081],[V(.147,1.477,0),.061,.055]],0x252427,28)
 const head=portrait53()
 head.position.set(.15,1.461,.012)
 head.rotation.set(.121,-.114,-.23,'YXZ')
 group.add(head)
 const cross=bronze53()
 cross.position.set(-.356,1.853,.246)
 cross.rotation.set(-.071,-.145,.59,'YXZ')
 group.add(cross)
 const local=(x,y,z)=>V(x,y,z).applyQuaternion(cross.quaternion).add(cross.position)
 for(const near of [false,true]){
   const sign=near?-1:1,H=near?-.171:-.439
   const flesh=near?0xad7967:0xa77360
   const hand=(x,y,z)=>local(sign*x,H+y,z)
   const shoulder=near?V(.171,1.394,.141):V(.025,1.396,-.132)
   const elbow=near?V(-.146,1.349,.269):V(-.123,1.179,-.039)
   const wrist=hand(near?.108:.096,-.086,near?.063:-.063)
   const axis=elbow.clone().sub(shoulder).normalize(),forward=wrist.clone().sub(elbow).normalize()
   const across=axis.clone().cross(forward).normalize()
   const rings=[
     [.25,.073],[.52,.066],[.69,.063],[.81,.054],[.89,.052],[.945,.051],[1,.05],[1.052,.05],
     [1.12,.051],[1.24,.054],[1.35,.052],[1.53,.046],[1.74,.036],[1.91,.031],[1.99,.029],[2.036,.023]
   ]
   for(let j=0;j<rings.length;j++){
    let [t,r]=rings[j]
    const k0=t<.81?0:t>1.19?1:(t-.81)/.38
    const up=axis.clone().lerp(forward,k0).normalize(),other=up.clone().cross(across)
    const centre=t<1?shoulder.clone().lerp(elbow,t):elbow.clone().lerp(wrist,t-1)
    if(t>.83&&t<1.17){
      let u=(t-.83)/.34
      centre.copy(elbow).lerp(shoulder,.17*(1-u)**2).addScaledVector(wrist.clone().sub(elbow),.17*u*u)
    }
    for(let i=0;i<24;i++){
      const a=TAU*i/24,bend=max(0,1-abs(t-1)*3)
      const R=r*(1+(.055-.092*sin(a))*bend+.017*sin(a*3+.68*j))
      const o=centre.clone().addScaledVector(across,R*cos(a)).addScaledVector(other,R*sin(a))
      const c=C(skin).multiplyScalar((near?1:.79)*(.92+.08*cos(a-.4)+.036*sin(j+i*2)-.14*bend*max(0,sin(a))))
      let k=xyz.length/3,v=i===23?k-23:k+1
      xyz.push(...o.toArray());rgb.push(c.r,c.g,c.b)
      if(j)indices.push(k-24,v-24,v,k-24,v,k)
    }
   }
   tube(shoulder,elbow,[[-.247,0],[-.198,.052],[-.1,.093],[.021,.103],[.16,.104],[.26,.099],[.305,.089],[.37,.103],[.555,.096],[.593,.1],[.611,.098],[.62,.079],[.61,0]],ink,30,.052)
   tube(shoulder,elbow,[[.556,.101],[.569,.103],[.58,.101]],0x292b2e,30,.026)
   if(near){
    const normal=V(0,1,0).cross(axis).normalize()
    const U=axis.clone().cross(normal)
    const patch=(y,t)=>shoulder.clone().lerp(elbow,t).addScaledVector(U,y).addScaledVector(normal,.101-4.3*y*y)
    for(let j=0;j<8;j++){
      const u=.443+.006*sin(3*j),d=(j-3.5)*.008
      link(patch(d,u),patch(d,u+.041+.019*cos(j)),.0019,.0015,0xb79546)
    }
   }
   if(near){
     tube(elbow,wrist,[[.794,.034,.038],[.802,.038,.042],[.883,.035,.04],[.895,.032,.037]],0x17191f,28)
     const o=elbow.clone().lerp(wrist,.845).add(V(.004,.002,.036))
     bead(o,.025,.023,.012,0x151619)
     bead(o.clone().add(V(0,0,.009)),.021,.018,.005,0x222733)
   }
   const palm=hand(.082,-.004,near?.042:-.039)
   bead(wrist,.029,.03,.029,flesh)
   tube(wrist,palm,[[0,.027],[.4,.031],[.75,.034],[1,.031]],flesh)
   bead(palm,.036,.045,.029,flesh)
   for(let j=0;j<4;j++){
     let y=(1.5-j)*.019,r=.0098-j*.0006,d=near?1:-1
     let a=hand(.087,y,.047*d),b=hand(.087,y+.008,.002*d),c=hand(.073,y+.011,-.032*d),f=hand(.044+j*.003,y+.009,-.036*d)
     for(const [u,v] of [[a,b],[b,c],[c,f]]){
       link(u,v,r,r*.92,flesh);bead(v,r,r,r,flesh)
     }
   }
   const a=hand(.098,-.036,near?.051:-.052),b=hand(.061,.006,near?.049:-.037),c=hand(.028,.042,near?.04:-.034)
   link(a,b,.019,.015,flesh);link(b,c,.015,.012,flesh);bead(c,.012,.012,.011,0xc89481)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geo.setIndex(indices);geo.computeVertexNormals()
 group.add(new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.79,side:T.DoubleSide})))
 group.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}})
}
