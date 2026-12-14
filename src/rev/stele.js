let granite=standard(0x63584e,.47,.18,{map:tex.concrete_diff}),rim=standard(0xc0bfc0,.23,.74)
drum(5.35,5.48,4.065,.14,granite);drum(1.41,1.47,4.79,1.32,rim)
drum(5.19,1.41,5.52,.14,granite)
for(let i=0;i<56;i++){
 let {b}=wall(.6,-1.1,i*TAU/56)
 b(0,4.83,1.446,.157,1.36,.061,i%4?0x8d8275:0x968b80,granite)
 b(0,5.53,3.27,.035,.059,3.68,0x666461,metal,1)
 b(0,5.647,5.202,.015,.105,.018,black,metal,1)
}
for(let y of [5.61,5.71,8.33,8.4])drum(5.221,5.221,y,.076,rim)
let memorial=textureCanvas(3072,768,(g,w,h)=>{
 g.drawImage(tex.memorial.image,0,0,w,h)
 let grad=g.createLinearGradient(0,0,w,0);for(let [o,c] of [[0,'#250707ff'],[.09,'#49040000'],[.38,'#4904001f'],[.5,'#5b1008c6'],[.65,'#49040049'],[.96,'#4904001f'],[1,'#250707ff']])grad.addColorStop(o,c)
 g.fillStyle=grad;g.fillRect(0,0,w,h);g.fillStyle='#f2deae';g.textAlign='center';g.font='bold 123px Georgia';g.fillText('1941   —   1945',w/2,270)
 g.fillRect(1040,332,990,7);g.font='bold 108px Arial';g.fillText('НОВОСИБИРСК',w/2,484);g.font='65px Arial';g.fillText('ГОРОД ТРУДОВОЙ ДОБЛЕСТИ',w/2,590)
})
for(const led of [memorial,tex.labour]){led.wrapS=T.RepeatWrapping;led.repeat.set(3,1)}
const display=standard(0x737170,.57,.05,{map:memorial,emissiveMap:memorial,emissive:0xffffff,emissiveIntensity:.55})
display.onBeforeCompile=s=>s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
 vec2 px=vMapUv*vec2(1360.,320.);
 float grid=smoothstep(.38,.49,length(fract(px)-.5))*(1.-smoothstep(.23,.95,fwidth(px.x)));
 vec2 join=abs(fract(vMapUv*vec2(20.,5.))-.5);
 outgoingLight*=1.-grid*.4-.33*smoothstep(.491,.499,max(join.x,join.y))*(1.-smoothstep(.005,.054,fwidth(join.x)));
 #include <opaque_fragment>`)
let screenSlide=false
function changeScreen(t){let next=t%38>26;if(next!==screenSlide){screenSlide=next;display.emissiveMap=display.map=next?tex.labour:memorial}}
drum(5.20,5.20,7.022,2.567,display);drum(4.89,5.19,8.468,.064,granite)
let metalArt=textureCanvas(512,3584,(g,w,h)=>{
 g.fillStyle='#a5acaf';g.fillRect(0,0,w,h)
 for(let i=0;i<3;i++){g.save();g.beginPath();g.moveTo(0,1518+i*770);g.lineTo(w,1310+i*770);g.lineTo(w,2150+i*770);g.lineTo(0,2354+i*770);g.closePath();g.clip();g.drawImage(tex.memorial.image,i===0?90:i===1?1100:405,0,440,515,0,1290+i*770,w,1100);g.restore()}
 let im=g.getImageData(0,0,w,h),a=im.data
 for(let i=0;i<a.length;i+=4){let f=Math.round((a[i+1]*.75+a[i]*.25)/41)*42;a[i]=f;a[i+1]=f+4;a[i+2]=f+10}
 g.putImageData(im,0,0)
 for(let i=-3;i<6;i++)for(let j of [-1,1]){
 g.lineWidth=15;g.strokeStyle='#22282c';g.beginPath();g.moveTo(i*147,110);g.lineTo(i*147+630*j,1600);g.stroke();g.lineWidth=4;g.strokeStyle='#b4b4b0';g.stroke()}
})
let decree=textureCanvas(512,3584,(g,w,h)=>{
 g.fillStyle='#c4c9cc';g.fillRect(0,0,w,h)
 g.fillStyle='#3d474e';g.textAlign='center';g.font='bold 52px Georgia'
 ;['НОВОСИБИРСК','ГОРОД','ТРУДОВОЙ','ДОБЛЕСТИ'].forEach((s,i)=>g.fillText(s,256,1522+i*78,432))
 g.font='29px Georgia';g.fillText('2 ИЮЛЯ 2020',256,2080)
 g.strokeStyle='#455057';g.lineWidth=8;g.beginPath();g.moveTo(155,1110);g.lineTo(357,1110);g.lineTo(357,1280);g.lineTo(256,1350);g.lineTo(155,1280);g.closePath();g.stroke()
 g.beginPath();g.moveTo(161,1290);g.lineTo(346,1118);g.moveTo(161,1220);g.lineTo(346,1220);g.stroke()
 g.font='bold 35px Georgia';g.fillText('УКАЗ',256,2400);g.font='22px Arial'
 ;['ПРЕЗИДЕНТА','РОССИЙСКОЙ ФЕДЕРАЦИИ','','О присвоении почётного звания','Российской Федерации','«Город трудовой доблести»','','НОВОСИБИРСК','2 июля 2020 года','№ 444'].forEach((s,i)=>g.fillText(s,256,2463+i*47,448))
})
for(let i=0;i<4;i++){
 let angle=.145+PI/2*i,{p}=wall(.6,-1.1,angle)
 let art=i%2?metalArt:decree,finish=standard(0xf5faff,i%2?.391:.24,i%2?.54:.18,{map:art,bumpMap:art,bumpScale:i%2?.013:.001,side:T.DoubleSide})
 let width=t=>1.41-1.093*t
 for(let j=0;j<17;j++){
 let lo=j/17,hi=(j+1)/17-.00055,w=width(lo),W=width(hi)
 let verts=[p(-w,w,8.5+26*lo),p(w,w,8.5+26*lo),p(W,W,8.5+26*hi),p(-W,W,8.5+26*hi)]
 let g=new T.BufferGeometry().setFromPoints(verts);g.setIndex([0,1,2,0,2,3]);g.setAttribute('uv',new T.Float32BufferAttribute([0,lo,1,lo,1,hi,0,hi],2));g.computeVertexNormals()
 mesh(g,finish);bar(verts[0],verts[3],.045,0xe3e9ed);bar(verts[0],verts[1],.011,0x3c3936)
 }}
box(.6,34.49,-1.1,.638,.035,.638,silver,.145,metal)
