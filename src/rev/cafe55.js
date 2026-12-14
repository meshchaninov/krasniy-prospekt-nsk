// Through the glass, Krasny 159. The meshes use metres and local +Z faces the street.
const [guestPane55,guestFace55]=await Promise.all(['INSIDE55','OUTSIDE55'].map(async src=>{
 const tex=await new T.TextureLoader().loadAsync(src)
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 return tex
}))
function cafe55(e,x,Z,B){
 const root=new T.Group()
 root.name='Разговор у кофейни'
 root.position.copy(e.p(x,Z,0));root.rotation.y=e.a
 scene.add(root)
 const part=(parent,a,b,c)=>{
   const g=new T.Group()
   g.position.set(a,b,c);parent.add(g);return g
 }
 const behind=part(root,.103,B,-.324)
 behind.rotation.y=-.08
 const outside=part(root,.734,.32,.036-Z)
 outside.rotation.y=-2.302
 e.block(x+.734,.036,.43,.41)
 const {b}=e
 b(x+.119,B+.934,Z+.033,1.037,.092,.111,0x544f48,metal,1)
 b(x+.119,B+.975,Z+.096,1.036,.01,.022,0x817968,metal,1)
 const cloth=standard(0xffffff,.87,0,{vertexColors:true,side:T.DoubleSide})
 const skin=0xd59878,green=0x5c5947,dark=0x222121
 let pos=[],col=[],idx=[],uv=[]
 function save(parent,m=cloth){
   const geom=new T.BufferGeometry()
   for(const [name,v,d] of [['position',pos,3],['color',col,3],['uv',uv,2]])if(v.length)geom.setAttribute(name,new T.Float32BufferAttribute(v,d))
   geom.setIndex(idx);geom.computeVertexNormals()
   const obj=mesh(geom,m,0,0,0,parent)
   pos=[];col=[];idx=[];uv=[]
   return obj
 }
 function vertex(point,color,l=1,u,v){
   pos.push(point.x,point.y,point.z)
   col.push(color.r*l,color.g*l,color.b*l)
   if(u!==undefined)uv.push(u,v)
 }
 function grid(n,j,i,reverse=false){
   if(!i||!j)return
   const k=pos.length/3-1,a=k-n-2
   if(reverse)idx.push(a,k,a+1,a,k-1,k)
   else idx.push(a,a+1,k,a,k,k-1)
 }
 // Horizontal sections, or sections normal to a limb. The open arc is
 // used for the front opening of the jacket and the inside of its hood.
 function loft(rows,tint,n=20,w=0,axis=V(0,1,0)){
   const X=(abs(axis.y)>.96?V(0,0,-1):V(0,1,0)).cross(axis).normalize(),D=X.clone().cross(axis)
   const color=C(tint)
   rows.forEach(([o,r,d=r,l=1,gap=0],j)=>{
     for(let i=0;i<=n;i++){
       const a=gap+(TAU-2*gap)*i/n
       const f=1+w*(.6*sin(9*a+.23*j)+.48*sin(15*a-.34*j)+.42*sin(4*a-.8*j))
       const pt=o.clone().addScaledVector(X,r*sin(a)*f).addScaledVector(D,d*cos(a)*f)
       vertex(pt,color,l*(1+2.85*(f-1)))
       grid(n,j,i)
     }
   })
 }
 function limb(a,b,profile,c,n=16,w=0){
   loft(profile.map(([t,...row])=>[a.clone().lerp(b,t),...row]),c,n,w,b.clone().sub(a).normalize())
 }
 function link(a,b,r,s,c,n=10){
   limb(a,b,[[0,r],[1,s]],c,n)
 }
 function oval(o,r,h,d,c,n=16){
   loft(Array.from({length:11},(_,j)=>[o.clone().add(V(0,-h*cos(j*PI/10),0)),r*sin(j*PI/10),d*sin(j*PI/10)]),c,n)
 }
 function legs(parent,denim){
   for(const s of [-1,1]){
     const foot=V(s*.145,0,-s*.052),knee=V(s*.118,.489,.047),hip=V(s*.091,.938,-.009)
     const rows=[[.084,.062,.071,.56],[.099,.076,.079],[.125,.073,.078,.94],[.135,.068,.067,.67],[.164,.079,.086],[.191,.069,.068,.74],[.217,.068,.077],[.32,.068,.076],[.431,.071,.076,.9],[.464,.076,.084],[.474,.072,.079,.68],[.5,.073,.085],[.529,.077,.086,.78],[.637,.087,.101],[.781,.097,.114],[.86,.099,.122,.82],[.942,.092,.118,.56]]
     loft(rows.map(([y,...a])=>[(y<.489?foot.clone().lerp(knee,y/.489):knee.clone().lerp(hip,(y-.489)/.449)),...a]),denim,28,.044)
     const shoe=(y,f)=>foot.clone().add(V(.025*s*f,y,.061*f))
     loft([[.004,.059,.138,.41],[.01,.063,.144,.85],[.032,.064,.144],[.037,.062,.141],[.039,0,0]].map(([y,...r])=>[shoe(y,1),...r]),0xa5a096)
     loft([[.036,1,.061,.144],[.063,1,.059,.141],[.082,.95,.057,.127],[.116,.14,.055,.081],[.126,.12,.055,.074],[.127,0,0,0]].map(([y,f,...r])=>[shoe(y,f),...r]),0x27272c)
     for(let j=0;j<4;j++)link(shoe(.086+.007*j,1.99-.187*j).add(V(-.037,0,0)),shoe(.086+.007*j,1.99-.187*j).add(V(.037,0,0)),.003,.003,0x6e6966)
   }
   oval(V(0,.861,0),.182,.114,.119,denim)
   save(parent)
 }
 legs(behind,0x7d6f62)
 behind.children[0].scale.y=.937
 loft([[V(0,.809,-.038),.161,.076],[V(0,.97,-.053),.161,.08],[V(0,1.35,-.05),.167,.071],[V(0,1.478,-.043),.138,.063],[V(0,1.5,-.039),.091,.058]],0x392f32)
 oval(V(.018,1.672,.028),.073,.11,.07,0x715441)
 oval(V(-.196,1.456,.093),.033,.048,.041,0xac6e59)
 oval(V(-.182,1.39,.05),.046,.083,.047,0x482e29)
 save(behind)
 legs(outside,0x343841)
 const portrait=(map,k)=>standard(0xffffff,.94,0,{map,emissive:0xffe8d6,emissiveMap:map,emissiveIntensity:k,vertexColors:true,side:T.DoubleSide})
 // Inside visitor. Trace the two visible edges of the shirt and face
 // independently of the cup. The drink projects forward from the torso.
 const white=C(0xffffff)
 function panel(rows,depth){
   const n=32
   rows.forEach(([y,l,r],j)=>{
     for(let i=0;i<=n;i++){
       const t=i/n,u=l+(r-l)*t
       const d=depth(u,y,t)
       vertex(V((u-218)*.001074,1.809-y*.000979,d),white,1,u/478,1-y/983)
       grid(n,j,i,true)
     }
   })
 }
 panel([[10,232,248],[13,218,263],[20,205,278],[32,190,294],[46,178,307],[69,164,319],[101,154,326],[115,148,326],[134,144,324],[155,143,321],[164,139,327],[178,137,325],[196,137,314],[212,138,305],[231,141,294],[253,146,287],[272,138,283],[286,127,276],[302,100,312],[314,90,363],[339,85,388],[367,77,406],[395,51,412],[409,28,416],[428,14,421],[473,5,436],[544,6,466],[551,8,449],[563,10,432],[568,11,399],[636,21,399],[697,32,389],[750,37,376],[816,26,374],[863,17,380],[935,12,392],[980,9,395]],(u,y,t)=>{
   const face=clamp((322-y)/68,0,1)
   return (.115-.053*face)*sqrt(max(0,4*t*(1-t)))+.039*face+.013*exp(-(((u-208)/29)**2+((y-181)/35)**2))
 })
 panel([[565,370,441],[582,374,442],[635,379,450],[691,386,451],[765,384,444],[844,371,427],[880,355,425],[900,329,412],[928,343,404],[940,375,394]],(u,y,t)=>.036+.058*sin(PI*t))
 panel([[250,28,71],[254,15,94],[261,12,102],[284,16,97],[298,17,94],[310,4,93],[335,1,89],[347,1,101],[356,1,102],[366,1,89],[394,2,85],[403,3,79],[413,5,52],[443,6,19]],(u,y,t)=>.146+.041*sin(t*PI)-.092*clamp((y-390)/52,0,1))
 save(behind,portrait(guestPane55,.27))

 // Outer figure. Each joint uses a separate batch so the cuffs,
 // fingers and cup move together, including in reflections.
 const chest=part(outside,0,.903,0)
 const body=part(chest,0,-.903,0)
 const head=part(body,0,1.503,.04)
 const vertical=rows=>rows.map(([y,r,d,l,gap,z=0])=>[V(0,y,z),r,d,l,gap])
 const shirt=0x722f29
 loft(vertical([[.818,.181,.135,.65],[.826,.184,.141],[.835,.183,.142],[.869,.18,.132,.77],[.912,.179,.138],[.93,.174,.131,.73],[.953,.176,.139],[.996,.176,.134,.85],[1.048,.169,.132],[1.158,.177,.137],[1.265,.191,.14],[1.353,.209,.137],[1.42,.213,.12],[1.46,.149,.103],[1.486,.084,.089],[1.489,0,0]]),shirt,48,.035)
 loft(vertical([[1.441,.073,.079,.54,0,.012],[1.494,.069,.071,.62,0,.024],[1.555,.061,.071,.87,0,.039],[1.622,.07,.076,1,0,.042]]),skin)
 loft(vertical([[1.466,.111,.107],[1.481,.095,.099],[1.489,.083,.096],[1.49,.066,.083,.6]]),0x542526,36)
 const coat=[[.731,.23,.176,.58,.65],[.739,.233,.181,1,.65],[.758,.231,.181,1,.65],[.766,.229,.179,.72,.65],[.819,.223,.173,1,.61],[.895,.224,.18,.97,.59],[.957,.211,.176,.72,.58],[.993,.22,.181,1,.563],[1.076,.207,.165,.92,.57],[1.179,.218,.171,.93,.592],[1.28,.229,.177,1,.64],[1.357,.244,.17,.94,.691],[1.418,.249,.153,1,.764],[1.46,.212,.141,.84,.83],[1.482,.153,.123,.66,.77],[1.5,.104,.107,.54,.69]]
 loft(vertical(coat),green,60,.052)
 loft(vertical(coat.map(([y,r,d,l,g])=>[y,r-.009,d-.008,l,g-.045])),dark,48,.026)
 for(const s of [-1,1]){
   let prev
   for(const [y,r,d,l,gap] of coat){
     const edge=V(s*r*sin(gap),y,d*cos(gap))
     if(prev){
       link(prev,edge,.012,.012,0x37362f)
       const m=V(-s*.008,0,.011)
       link(prev.clone().add(m),edge.clone().add(m),.002,.002,0x988467)
     }
     prev=edge
   }
   for(const y of [.785,.92,1.063,1.192,1.328])oval(V(s*.13,y,.15),.007,.007,.004,0x302c22)
   link(V(s*.215,1.001,.063),V(s*.167,.86,.123),.009,.009,0x3b392e)
 }
 loft(vertical([[1.198,.083,.047,.54,1.32,-.141],[1.263,.148,.085,.76,1.2,-.131],[1.334,.191,.109,1,1.29,-.115],[1.417,.221,.121,.78,.96,-.084],[1.461,.199,.144,1,.77,-.046],[1.5,.155,.147,1,.636,-.021],[1.517,.138,.143,.75,.63,-.018],[1.528,.129,.137,.72,.6,-.016]]),green,48,.076)
 loft(vertical([[1.378,.205,.166,.46,.784],[1.452,.201,.157,.91,.782],[1.494,.159,.147,1,.68],[1.53,.13,.127,.94,.609],[1.54,.095,.106,.66,.591],[1.505,.071,.086,.57,.5]]),dark,40,.047)
 for(const s of [-1,1]){
   const shoulder=V(.192*s,1.377,.001),elbow=V(.282*s,1.067,.112)
   oval(shoulder,.089,.085,.102,green)
   limb(shoulder,elbow,[[-.163,.058,.071],[-.064,.083,.092],[.085,.091,.099],[.25,.087,.094],[.45,.081,.088],[.633,.075,.078,.78],[.712,.082,.085],[.758,.076,.075,.69],[.808,.087,.091],[.889,.085,.085,.83],[1.013,.093,.091],[1.136,.067,.074],[1.194,.029,.024,.64],[1.195,0,0]],green,32,.064)
 }
 save(body)
 for(const s of [-1,1]){
   const arm=part(body,.282*s,1.067,.112)
   const end=s<0?V(.166,.166,.251):V(-.122,.116,.236)
   limb(V(),end,[[-.188,.043,.052],[-.125,.076,.074],[.041,.091,.087],[.187,.092,.083],[.33,.081,.081,.94],[.47,.076,.084,.82],[.522,.086,.086],[.584,.074,.071,.64],[.636,.08,.083],[.687,.071,.067,.76],[.745,.072,.074],[.798,.063,.063,.71],[.836,.07,.072],[.928,.062,.063],[.947,.054,.053,.66],[.953,.03,.03,.49]],green,36,.052)
   limb(V(),end,[[.9,.051],[.973,.047],[.98,.033]],dark)
   link(end.clone().multiplyScalar(.905),end.clone().multiplyScalar(1.067),.031,.033,skin)
   const finger=(points,r=.0105)=>{
     for(let j=0;j<points.length;j++){
       const a=points[j],b=points[j+1],t=r*(1-.085*j)
       oval(a,t,t,t,skin,10)
       if(b)link(a,b,t,t-r*.085,skin)
     }
   }
   const hand=(x,y,z)=>end.clone().add(V(x,y,z))
   if(s>0){
     // Kraft paper, folded lip, inner wall and coffee surface
     const paper=0xe6c79d
     const cup=(y,r,l=1)=>[hand(-.034,y,.056),r,r,l]
     loft([cup(-.038,0),cup(-.038,.035,.63),cup(-.033,.036,.91),cup(.101,.046),cup(.105,.045)],paper,48)
     loft([cup(.104,.045,.9),cup(.107,.047),cup(.108,.049),cup(.106,.05),cup(.103,.049),cup(.102,.046)],0xfff3df,48)
     loft([cup(.106,.045),cup(.091,.043,.48)],0xcdad86,48)
     loft([cup(.092,.044),cup(.092,0)],0x41231a,48)
     oval(hand(.022,.014,.041),.029,.046,.036,skin)
     finger([hand(.017,.025,.011),hand(-.009,.046,.012),hand(-.044,.051,.005)],.015)
     for(let j=0;j<4;j++){
       const y=.048-j*.0195
       finger([hand(.025,y,.058),hand(.003,y+.004-j*.0006,.093),hand(-.021,y+.004-j*.001,.106),hand(-.04+j*.003,y+.004-j*.002,.098)],.0114-j*.00049)
       oval(hand(-.036+j*.003,y+.004-j*.002,.108),.007,.006,.002,0xffc9ad,10)
     }
   }else{
     oval(hand(.017,.027,.02),.041,.054,.03,skin)
     finger([hand(.045,.01,.015),hand(.071,.033,.023),hand(.073,.055,.044)],.014)
     finger([hand(.047,.059,.018),hand(.061,.101,.021),hand(.071,.128,.03),hand(.081,.147,.043)],.0116)
     for(let j=0;j<3;j++){
       const u=.025-.019*j,y=.062-.006*j
       finger([hand(u,y,.023),hand(u+.009,y+.008,.053),hand(u+.012,y-.012,.069),hand(u+.014,y-.027,.058)])
     }
   }
   save(arm)
   if(s<0)arm.name='Жест'
   else arm.name='Кофе'
 }

 // Sections follow the chin, cheeks, temples and hairline of the
 // supplied portrait. UVs on the front hemisphere use the image's X axis.
 const sections=[[18,152,184,.027],[25,137,205,.052],[36,112,235,.07],[52,85,259,.087],[77,62,286,.099],[107,35,317,.106],[139,22,330,.112],[166,19,331,.113],[193,32,320,.111],[211,45,311,.105],[230,50,306,.103],[253,51,303,.104],[277,57,300,.106],[307,63,296,.105],[334,72,290,.1],[360,83,281,.096],[385,95,269,.089],[405,117,250,.077],[422,141,235,.053],[433,169,211,.032],[437,184,197,.013]]
 const profile=y=>{
   const i=clamp(sections.findIndex(r=>r[0]>=y),1,sections.length-1),a=sections[i-1],b=sections[i]
   return a.map((v,k)=>v+(b[k]-v)*(y-a[0])/(b[0]-a[0]))
 }
 const N=84,M=82,hair=0x624330
 const headPoint=(y,a)=>{
   const [,l,r,d]=profile(y),u=(l+r+(r-l)*sin(a))/2
   const bump=(x,v,w,h)=>exp(-(((u-x)/w)**2+((y-v)/h)**2))
   const relief=.010*bump(188,261,24,56)+.010*bump(188,288,28,19)
      +.004*bump(188,285,47,19)-.008*bump(136,231,30,17)-.008*bump(241,227,29,17)
      +.006*bump(189,193,83,15)+.006*bump(190,343,55,23)+.008*bump(190,395,48,29)
   const z=d*cos(a)+.041*clamp((y-305)/128,0,1)+relief*max(0,cos(a))
   return [V((u-177)*.000625,(445-y)*.000601,z),u]
 }
 for(let j=0;j<=M;j++){
   const y=437-419*j/M
   for(let i=0;i<=N;i++){
     const a=PI*(i/N-.5),[pt,u]=headPoint(y,a)
     // Bring the gaze across to the other side of the door.
     const gaze=8*exp(-(((y-229)/11)**2+((u-(u<185?132:237))/21)**2))
     vertex(pt,white,1-.23*(sin(a)**6),(u+gaze)/347,1-y/460)
     grid(N,j,i)
   }
 }
 save(head,portrait(guestFace55,.126))
 // Back and profile, ears and layered locks over the temples
 for(let j=0;j<=M;j++){
   const y=437-419*j/M
   for(let i=0;i<=36;i++){
     const a=PI*(i/36+.5),[pt]=headPoint(y,a)
     const fringe=278-48*cos(a)+10*sin(7*a)+8*sin(23*a)
     vertex(pt,C(y<fringe?hair:skin),.71+.13*sin(14*a+j*.13))
     grid(36,j,i)
   }
 }
 for(const s of [-1,1]){
   oval(V(.081*s,.105,.004),.015,.029,.017,skin)
   oval(V(.093*s,.106,.006),.004,.018,.009,0xa5634c)
   oval(V(.094*s,.101,.013),.004,.01,.005,skin)
 }
 oval(V(0,.199,-.025),.069,.052,.067,hair,32)
 // Sweep crown fibres over the seam between front and back.
 for(let j=0;j<92;j++){
   const a=.56+j*.044
   const trace=i=>{
     const f=i/6,angle=a+.36*sin(PI*f)+.17*sin(j)
     const h=19+f*f*(81+49*sin(j*2))
     const pt=headPoint(h,angle)[0]
     pt.y+=.005*(1-f)+.002*sin(j*47)
     return pt
   }
   for(let i=0;i<6;i++)link(trace(i),trace(i+1),.003,i===5?.00019:.0035,[0x624631,0x553c2b,0x463123,0x75503c][j%4],6)
 }
 oval(V(-.005,.255,0),.022,.007,.033,hair)
 for(let j=0;j<158;j++){
   const a=1.07+4.16*j/157
   const last=256-57*cos(a)+19*sin(39*j)
   const pt=t=>{
     const angle=a+.082*sin(5*t+j*7)+.21*t
     let v=headPoint(52+t*(last-52),angle)[0]
     v.x*=1.005+.025*sin(PI*t);v.z*=1.012+.055*sin(PI*t)
     return v
   }
   const tint=[0x5b3e2b,0x73523d,0x58392e,0x775844,0x4c332b][j%5]
   for(let i=0;i<5;i++)link(pt(i/5),pt((i+1)/5),.0045-.00074*i,i===4?.00031:.00376-.00074*i,tint,6)
 }
 for(let j=0;j<53;j++){
   const u=.029*sin(j*79),h=.012+cos(j*61)*.005
   link(V(u+.008,h+.013,.086-abs(u)*.36),V(u+.009,h-.011,.079-abs(u)*.4),.0014,.00025,j%2?0x865c41:0xb58861,6)
 }
 save(head)
 const gesture=body.getObjectByName('Жест'),drink=body.getObjectByName('Кофе')
 conversation55=t=>{
   const beat=sin(t*2.03)*.5+.5,accent=beat**4
   head.rotation.set(-.047+.045*accent+.013*sin(5.3*t),.238+.045*sin(t*1.7),.028*sin(2*t),'YXZ')
   chest.rotation.set(.077+.009*sin(t*2),.041*sin(t*1.3),-.016)
   gesture.rotation.set(-.061-.184*accent,.045*sin(2.07*t),.03*beat)
   drink.rotation.set(-.048*beat,.022*sin(t*2.6),.03)
 }
 conversation55(0)
}
