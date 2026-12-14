// Steel faces taper sharply. Narrow opal faces carry the civic dedication.
const spireAzimuth=-.86
const steelInk=textureCanvas(512,4096,(g,w,h)=>{
 g.fillStyle='#d4d8da';g.fillRect(0,0,w,h)
 function beam(x,y,X,Y,l,c){
 g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=c;g.lineWidth=l;g.stroke()
 }
 for(let j=0;j<4;j++)for(let sign of [-1,1]){
 let y=1930-j*282+(sign===1?124:0)
 let line=(off,thick,col)=>beam(256-sign*295,y+off,256+sign*295,y-653+off,thick,col)
 line(1,j===1?44:21,'#171819');line(-58,9,'#171819');line(26,7,'#171819')
 }
 // Vary print pitch with taper so the workers retain natural proportions.
 const ink=tex.etch.image
 for(let row=1490;row<h;row++){
 let k=(row-1490)/(h-1490),v=Math.log(1+1.585*k)/Math.log(2.585)*2
 let along=v<1?1:0
 let coord=v<1?(v*.91+.086):v-1
 g.drawImage(ink,along*512+4,Math.min(1530,1534*coord),504,1.5,0,row,512,1)
 }
 beam(-10,1587,535,1381,29,'#141516');beam(-10,1618,535,1412,11,'#e1e0dd')
 let a=g.getImageData(0,0,w,h)
 for(let i=0;i<a.data.length;i+=4){
 let lum=a.data[i]/255,code=32+lum*189
 a.data[i]=code;a.data[i+1]=code+2;a.data[i+2]=code+3
 }
 g.putImageData(a,0,0)
})
const opalInk=textureCanvas(384,4096,(g,w,h)=>{
 g.fillStyle='#e1e5e4';g.fillRect(0,0,w,h)
 g.fillStyle='#485157';g.strokeStyle='#444d51';g.textAlign='center'
 function crest(x,y,z){
 g.save();g.translate(x,y);g.scale(z,z)
 function path(s,weight=3,fill=false){
 let p=new Path2D(s);g.lineWidth=weight;if(fill)g.fill(p);else g.stroke(p)
 }
 path('M-72 -72L72 -72L70 20Q69 58 0 88Q-69 58 -70 20Z',6)
 path('M-66 24L48 -69L69 -69L69 -48L-51 51Z',1,true)
 path('M-71 -6L72 -6M-63 11Q0 -3 63 11',6)
 path('M-76 -85L-83 -117L-53 -101L-40 -123L-23 -104L0 -131L23 -104L40 -123L53 -101L83 -117L76 -85Z',1,true)
 for(let side of [-1,1]){
 g.save();g.scale(side,1)
 path('M72 -41Q92 -79 122 -58C113 -69 113 -78 129 -74Q146 -63 138 -41Q126 -25 145 16C152 48 122 60 138 76Q178 89 180 43C201 107 143 108 118 80L96 105L79 103L108 68Q102 46 116 32L98 -1L72 19L71 6L94 -15L109 -10L104 -40L88 -32Z',1,true)
 path('M0 118L168 109M9 120L113 94',6)
 g.restore()}
 g.restore()
 }
 crest(192,265,.69);crest(192,1772,.81)
 function legend(t,y,n,wt='bold'){g.font=wt+' '+n+'px Georgia';g.fillText(t,192,y,320)}
 legend('НОВОСИБИРСК',2012,39);legend('ГОРОД',2124,43);legend('ТРУДОВОЙ',2192,43);legend('ДОБЛЕСТИ',2260,43)
 legend('УКАЗ',2662,49)
 ;['ПРЕЗИДЕНТА','РОССИЙСКОЙ','ФЕДЕРАЦИИ','','О ПРИСВОЕНИИ','ПОЧЁТНОГО ЗВАНИЯ','РОССИЙСКОЙ ФЕДЕРАЦИИ','«ГОРОД ТРУДОВОЙ','ДОБЛЕСТИ»'].forEach((t,k)=>legend(t,2734+54*k,26))
 legend('2 ИЮЛЯ 2020 ГОДА',3485,26);legend('№ 444',3546,27)
})
const edges=standard(0xc3c6c5,.264,.79),glazing=standard(0xffffff,.34,.13,{map:opalInk,emissiveMap:opalInk,emissive:0xfefeff,emissiveIntensity:.223})
const engraved=standard(0xe5e9ea,.41,.57,{map:steelInk,bumpMap:steelInk,bumpScale:.0017})
engraved.onBeforeCompile=s=>s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 float brush=fract(sin(dot(floor(vMapUv*vec2(806.,23642.)),vec2(31.6,17.61)))*1576.29);
 roughnessFactor+=.27*(1.-smoothstep(.10,.48,diffuseColor.r))+.037*(brush-.5);
 `).replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
 metalnessFactor*=smoothstep(.02,.4,diffuseColor.r);
 `)
{
 const thickness=.578,W=t=>1.405-1.36*t
 for(let i=0;i<4;i++){
 let angle=spireAzimuth+PI/2*i,{p}=wall(.6,-1.1,angle),glassSide=i%2===1
 function pos(s,t,depth=0){return p(s*(glassSide?thickness:W(t)),(glassSide?W(t):thickness)+depth,8.497+26*t)}
 for(let j=0;j<16;j++){
 let lo=j/16,hi=(j+1)/16-.00023
 let g=new T.BufferGeometry().setFromPoints([pos(-1,lo),pos(1,lo),pos(1,hi),pos(-1,hi)])
 g.setIndex([0,1,2,0,2,3]);g.setAttribute('uv',new T.Float32BufferAttribute([0,lo,1,lo,1,hi,0,hi],2));g.computeVertexNormals()
 mesh(g,glassSide?glazing:engraved)
 bar(pos(-1,lo,.001),pos(1,lo,.001),glassSide?.009:.006,0x4f5255,metal,1)
 if(glassSide)for(let k of [-.83,.83])for(let t of [lo+.003,hi-.003])bar(pos(k,t,.001),pos(k,t,.026),.026,0x65666b,metal,1)
 }
 bar(pos(-1,0),pos(-1,1),.046,0xc9c8c1,edges)
 if(!glassSide)for(let j of [-1,1]){
 bar(pos(.966*j,0,.009),pos(.966*j,.95,.009),.014,0x717473,metal,1)
 }
 }
 box(.6,34.5,-1.1,.13,.05,1.18,silver,spireAzimuth,metal)
}

