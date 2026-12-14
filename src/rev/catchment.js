{
 // Rasterize once, in metres, from the same surfaces and solids as the walk test.
 const preserveSeed=seed;seed=833029
 const m=textureCanvas(3072,3072,(g,w)=>{
 g.fillStyle='#000';g.fillRect(0,0,w,w)
 g.translate(w/2,w/2);g.scale(w/456,w/456)
 g.lineJoin='round';g.lineCap='round';g.globalCompositeOperation='lighter'
 function border(x,z,dx,dz,u,v,gain=1){
 if(max(abs(x),abs(z))>232||max(u,v)>90)return
 g.save();g.translate(x,z);g.rotate(atan2(dz,dx))
 let radius=min(1.48,.23+.84*min(u,v))
 for(let [width,c] of [[1.54,'#200009'],[.744,'#38000c'],[.351,'#46000c'],[.148,'#590000']]){
 g.fillStyle=c;g.globalAlpha=gain
 let e=width*radius;g.fillRect(-u-e,-v-e,2*(u+e),2*(v+e))
 }
 g.restore()
 }
 for(let s of solids)border(...s.slice(0,6))
 for(let {p} of data.buildings){
 g.beginPath();for(let [x,z] of p)g.lineTo(x,z);g.closePath()
 for(let [w,c] of [[3.8,'#170009'],[1.78,'#25000c'],[.78,'#330009'],[.32,'#470005']]){
 g.strokeStyle=c;g.lineWidth=w;g.stroke()
 }}
 const fall=g.createRadialGradient(0,0,0,0,0,1)
 fall.addColorStop(0,'#00ff00');fall.addColorStop(.31,'#00c200');fall.addColorStop(.73,'#003800');fall.addColorStop(1,'#000000')
 for(const [x,z,a] of runoffSites){
 const {p}=wall(x,z,a),bus=x===69||x===89||x===1,d=bus?2:2.91
 border(x,z,cos(a),-sin(a),3.38,bus?.464:1.84,.68)
 function mark(u,v,s,t,rot,gain){
 const r=p(u,v);g.save();g.translate(r.x,r.z);g.rotate(rot-a);g.scale(s,t)
 g.fillStyle=fall;g.globalAlpha=gain;g.fillRect(-1,-1,2,2);g.restore()
 }
 for(let j=0;j<6;j++){
 let pos=3.4*sin(j*19.3)
 mark(pos,d,.734,.427,0,.88)
 mark(pos+range(-.27,.27),d+.159,range(.69,1.82),range(.25,.89),range(-1.38,1.38),.515)
 }
 for(let j=0;j<7;j++)mark(range(-4,4),d+range(0,4.14),range(.39,1.53),range(.21,.75),range(0,PI),range(.29,.58))
 }
 })
 m.flipY=false;m.colorSpace=T.NoColorSpace;m.anisotropy=4
 edgeMoisture.value=m;seed=preserveSeed
}
