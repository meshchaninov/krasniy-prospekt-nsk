// Runtime skeletal meshes. Cross sections are measured in the coordinates of the two matching wardrobe plates.
const cityLife=(()=>{
 const wardrobe=textureCanvas(2172,1448,(g,w,h)=>{g.drawImage(tex.commuters0.image,0,0,w,h/2);g.drawImage(tex.commuters1.image,0,h/2,w,h/2)})
 const skin=standard(0xffffff,.825,.01,{map:wardrobe,side:T.DoubleSide,vertexColors:true})
 const avatars=new Map(),citizens=[],boneOffsets=[[0,350,0],[0,317,0],[0,116,0]]
 for(const s of [-1,1])boneOffsets.push([s*36,348,0],[s*38,506,0],[s*39,657,0],[s*74,155,0],[s*89,243,0],[s*86,354,0])
 const dimensions=[[139,14,1.83,1.02,355],[409,23,1.69,.92,336],[679,13,1.79,1.07,334],[950,28,1.66,.94,341],[1221,27,1.76,1,304],[1495,16,1.85,1.04,348],[1766,49,1.586,.94,376],[2036,27,1.697,.93,382]]
 function makeCitizen(i){
 const [cx,top,H,width,belt]=dimensions[i],Vtx=[],uv=[],colors=[],ids=[],weights=[],index=[],girl=[1,3,6,7].includes(i),k=H/(691-top)
 const bPos=boneOffsets.map(([x,y,z])=>V(x*k,(691-y)*k,z*k))
 const skeleton=()=>{let b=bPos.map(()=>new T.Bone())
 b.forEach((a,j)=>{a.position.copy(bPos[j]);if(j){let parent=j===1?0:j===2?1:(j-3)%6===0?0:(j-3)%6===3?1:j-1;b[parent].add(a);a.position.sub(bPos[parent])}})
 return b}
 // Independent front and back shells share the same seam. Each band blends over the neighbouring joint.
 function surface(rows,bone,region='body',sign=1,steps=10){
 for(let back=0;back<2;back++){
 let start=Vtx.length/3
 for(let row=0;row<rows.length;row++){
 let [py,rx,rz,ox=0,oz=0,shade=1]=rows[row]
 for(let j=0;j<=steps;j++){
 let a=(j/steps-.5)*PI+back*PI,d=sin(a),f=cos(a)
 let off=d*rx,xx=ox*sign+off,zz=oz+rz*f
 if(region==='face'){
 let v=py-top
 zz+=max(0,f)**5*(9*exp(-((v-61)**2)/89-off*off/38)+3*exp(-((v-80)**2)/50-off*off/155)-3.3*exp(-((abs(off)-13)**2)/42-((v-47)**2)/36))
 }
 if(region==='leg'||region==='arm'||region==='body'){
 let fold=sin(py*.5+d*3+sign*1.59)*.7+1.13*sin(py*.2-f*4)
 xx+=d*fold;zz+=f*fold
 }
 let tx=xx*.91,ty=py
 if(region==='face'){tx=xx*.938;ty=min(top+88,py+2)}
 if(region==='neck'){tx*=.73;ty=106+(py-102)*.41+(i===6?22:0)}
 if(region==='leg')tx=sign*(py<450?34:39)+off*.74
 if(region==='shoe')tx=sign*42+off*.76
 if(region==='arm')tx=sign*(py<200?79:85)+off*.59
 if(region==='hand'){tx=sign*85+off*.46;ty=(i===6?377:364)+.56*(py-354)}
 if(region==='body')tx=xx*.845
 if(region==='hair'){tx=xx*.70;ty=top+17+min(25,abs(py-top)*.2)}
 uv.push((cx+(back?-1:1)*tx)/2172,1-(ty+back*724)/1448)
 Vtx.push(xx*k,(691-py)*k,zz*k)
 let shadow=shade*(.94+.06*abs(f))
 colors.push(shadow,shadow,shadow)
 let m=bone,t=0
 if(region==='body'){m=0;t=clamp((348-py)/92,0,1)}
 if(region==='leg'||region==='arm'){let mid=region==='leg'?506:243;t=clamp((py-mid+29)/58,0,1)
 if(region==='leg'&&py>611){m++;t=clamp((py-620)/51,0,1)}}
 ids.push(m,t?m+1:0,0,0);weights.push(1-t,t,0,0)
 if(row&&j){let n=start+row*(steps+1)+j;index.push(n-steps-2,n-steps-1,n,n-steps-2,n,n-1)}
 }
 }}
 }
 let w=width
 surface([[belt+6,63*w,38,0,-2,.62],[belt,71*w,47],[belt-9,73*w,48],[belt-27,71*w,46],[277,64*w,44],[256,64*w,43],[237,67*w,43],[205,71*w,49,0,2],[178,72*w,46],[151,78*w,38],[138,69*w,34],[120,39,31],[110,20,22]],1,'body',1,18)
 surface([[383,54,26],[366,68,42,0,-3],[327,63,40,0,0,.72],[307,49,33]],0,'body')
 surface([[147,26,24],[120,22,23],[88,20,19]],2,'neck')
 let s=i===6? .88:1
 let skull=[[92,8,8,0,19],[89,15,18,0,12],[84,22,26,0,5],[79,24,31,0,2],[72,26,34],[66,28,35],[62,29,35],[57,30,35],[50,30,36],[46,30,36],[41,31,37],[33,32,38,0,-2],[23,31,36,0,-3],[14,28,32,0,-4],[8,23,27,0,-4],[3,14,17,0,-5],[0,1,1]]
 surface(skull.map(([y,a,b,x,z])=>[top+y*s,a,b,x,z]),2,'face',1,20)
 if([3,7].includes(i))surface([[i===3?170:119,36,13,0,-26],[98,42,24,0,-20],[68,37,29,0,-14],[43,31,27,0,-9],[33,13,19]],2,'hair')
 if(i===5)surface([[51,29,22,0,33],[48,32,22,0,33],[45,26,11,0,29]],2,'hair')
 for(let side of [-1,1]){
 let n=side<0?3:9
 surface([[top+70,2,3,31],[top+61,5,6,31],[top+50,4,4,31],[top+46,1,1,31]],2,'face',side,5)
 surface([[663,21,24,40],[652,24,23,40],[646,25,26,40],[633,23,25,40],[592,24,26,39,-4],[551,25,28,38,-4],[530,27,26,38,-1],[522,25,27,38],[510,27,28,38],[501,25,28,38],[490,27,29,38],[462,28,33,38],[426,30,37,37],[391,33,39,36],[369,34,39,35],[344,34,34,34]],n,'leg',side,10)
 surface([[691,18,42,40,15,.39],[688,22,48,40,16,.77],[682,23,49,40,16],[678,23,49,40,16],[672,22,44,40,13],[668,21,34,40,7],[658,21,27,40,1],[649,19,21,40]],n+2,'shoe',side,12)
 surface([[359,14,13,86],[353,16,18,86],[341,17,20,87],[334,20,23,88],[324,19,23,88],[300,19,24,89],[265,19,24,90],[254,21,24,90],[245,21,24,89],[236,21,22,88],[216,21,25,86],[187,21,27,82],[157,22,27,76],[144,18,20,70],[136,10,15,62],[133,5,8,57]],n+3,'arm',side)
 surface([[403,4,5,81,9],[398,10,9,83,6],[377,12,14,86,4],[367,13,13,86,3],[352,11,10,86]],n+5,'hand',side,8)
 surface([[392,4,3,76,14],[381,5,6,76,15],[367,6,7,79,9]],n+5,'hand',side,5)
 }
 let g=new T.BufferGeometry()
 for(const [name,values,d] of [['position',Vtx,3],['color',colors,3],['uv',uv,2],['skinWeight',weights,4]])g.setAttribute(name,new T.Float32BufferAttribute(values,d))
 g.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4));g.setIndex(index);g.computeVertexNormals()
 return {g,skeleton,k}
 }
 function add(i,points,start=0,speed=1.3,angle=0,mode='regular'){
 if(!avatars.has(i))avatars.set(i,makeCitizen(i))
 let {g,skeleton,k}=avatars.get(i),b=skeleton(),o=new T.SkinnedMesh(g,skin)
 o.add(b[0]);o.bind(new T.Skeleton(b));o.castShadow=o.receiveShadow=true
 let e=new T.Group();e.add(o);scene.add(e)
 let shadow=mesh(pl,blob,0,.015,0,e,false);shadow.rotation.x=-PI/2;shadow.scale.set(1.28,.92,1)
 let path=points.length>1?new T.CatmullRomCurve3(points.map(([x,z])=>V(x,0,z))):null
 let len=path?.getLength()||0
 citizens.push({e,b,o,k,points,len,path,start,speed,angle,mode,offset:citizens.length*3.171})
 }
 // Sidewalks, the bus platforms, transfer paths to the station and two short pairs.
 for(const [x,z,a] of [[89,7,-1.65],[88,33,-1.65],[69,61.5,-2.25],[1,120,1.735],[-111,48,.6],[1,-146,-1.42]]){
 let {p}=wall(x,z,a),j=citizens.length
 for(let i=0;i<3;i++){
 let v=p([-2.7,.48,1.86][i],[1.53,1.59,1.42][i])
 add((j+i)%8,[[v.x,v.z]],0,0,a+[.44,-.42,.21][i])
 }}
 for(let [i,x,z,a] of [[2,54.2,77,-.94],[1,53.5,77.46,2.22],[7,44,86.5,-1.2],[3,-54.3,-74.56,.94],[0,-53.4,-74.2,-2.3],[4,10,-121,1.55],[7,-7,103,.88],[0,81,56,-1.7],[2,97,-23,1.6],[4,92,-33,.13],[7,-44,81,2.5],[5,-86,-20,-.69],[2,44,-105,-2.8]])add(i,[[x,z]],0,0,a)
 const routes=[[[38,89],[51,78.8],[62,70],[74,60],[85,50]],[[40,91],[52,81],[68,68],[84,55]],[[37,91],[40,113],[47,153]],[[-67,69],[-43,80],[-24,89],[-6,98]],[[95,-33],[96,-10],[98,13],[98,27]],[[93,-35],[91,-27],[92,-3],[94,26]],[[8,-110],[28,-95],[51,-84],[66,-80]],[[11,-163],[15,-133],[18,-116]],[[116,-46],[98,-35],[94,-28]],[[87,40],[90,29],[91,18]], [[-46,-79],[-58,-69],[-81,-53],[-117,-63]],[[-87,33],[-88,6],[-87,-25]],[[-4,109],[0,140],[3,163]],[[-50,-142],[-46,-113],[-44,-94]],[[35,-108],[49,-108],[59,-94]],[[38,92],[50,83],[58,77.6]]]
 routes.forEach((p,i)=>{for(let j=0;j<(i<6?4:2);j++)add((i*3+j*5)%8,p,(.12+.267*j+i*.391)%1+(j%2),1.07+((i+j)%5)*.106)})
 add(1,[[94,-24],[96,-20],[99.4,-18]],.6,1.12,0,'shop')
 add(5,[[41,110],[41,103],[45.1,101]],.17,1.23,0,'shop')
 add(4,[[-100,-48.3],[-103.3,-38.2]],0,1.44,0,'cross')
 function animate(c,t){
 const {b,e,k,o,path,speed,start,points,len,mode,offset}=c
 let walk=0,angle=c.angle,x=points[0][0],z=points[0][1],v=t*1.4+offset,dist=0
 if(path){
 let wait=mode==='shop'?5:1.44,trip=len/speed,part=t+start*(trip+wait),t0=part%(2*(trip+wait)),rev=t0>trip+wait,ts=t0%(trip+wait)
 if(mode==='cross'){rev=t%64>32;ts=clamp(t%32-1.9,0,trip+wait-.001)}
 let u=clamp(ts/trip,0,1);if(rev)u=1-u
 let p=path.getPointAt(u),f=path.getTangentAt(u)
 x=p.x;z=p.z;dist=t*speed+offset
 let r=clamp((ts-trip)/wait,0,1)
 angle=atan2(f.x,f.z)+(rev?PI:0)+PI*r*r*(3-2*r)
 walk=clamp(min(ts,trip-ts)*3,0,1)
 }
 e.position.set(x,level(x,z)+.006,z)
 let distance=e.position.distanceTo(cam.position)
 e.visible=distance<[76,136,205][opts.quality]
 if(!e.visible)return
 o.castShadow=distance<104
 e.rotation.y=angle
 let phase=dist/(k*526),pulse=TAU*phase
 let bob=walk*(6*cos(2*pulse+PI)-10)
 b[0].position.y=(341+bob+sin(v)*1.3)*k
 b[0].position.x=k*(walk*14*sin(pulse)+sin(v*.41)*6)
 b[0].rotation.y=walk*.11*cos(pulse)
 b[1].rotation.set(.047+walk*.04,-walk*.23*cos(pulse),.026*sin(v)+.037*walk*sin(pulse))
 b[2].rotation.set(-.056+.082*sin(v*.37),.28*sin(v*.45)+walk*.1*cos(pulse),.052*sin(v*.29))
 for(let j of [0,1]){
 let n=j*6+3,f=(phase+j*.5)%1,side=j?1:-1,lift=f<.5?0:sin(TAU*(f-.5))
 let stride=f<.5?131.5-f*526:-131.5*cos((f-.5)*TAU)
 let targetZ=stride*walk+(1-walk)*side*13,targetY=307+bob-49*lift*walk
 let knee=2*Math.acos(clamp(hypot(targetZ,targetY)/309,0,1))
 let hip=-atan2(targetZ,targetY)-knee*.5
 b[n].rotation.set(hip,-b[0].rotation.y,.018*side);b[n+1].rotation.x=knee
 b[n+2].rotation.x=-hip-knee+.35*lift*walk
 b[n+3].rotation.set(.29*cos(f*TAU)*walk+.086+.04*sin(v),0,side*(.028+.015*sin(v)))
 b[n+4].rotation.x=-.21-.20*walk+.115*walk*cos(f*TAU)
 }
 }
 return t=>{for(const c of citizens)animate(c,t)}
})()

