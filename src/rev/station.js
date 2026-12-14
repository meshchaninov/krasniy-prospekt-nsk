const stationGlass=standard(0xb5c6ce,.108,.55,{envMapIntensity:2.1,transparent:true,opacity:.365,depthWrite:false,side:T.DoubleSide})
const archSkin=standard(0xe6e6e2,.68,0,{map:tex.concrete_diff,normalMap:tex.concrete_nor,normalScale:new T.Vector2(.245,.245)})
const subwayHeader=textureCanvas(1920,238,(g,w,h)=>{
 g.drawImage(tex.press.image,0,0,2172,288,0,0,w,h)
 let grad=g.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#1943656b');grad.addColorStop(.7,'#32597919');g.fillStyle=grad;g.fillRect(0,0,w,h)
 g.shadowColor='#082332';g.shadowBlur=5;g.font='bold 49px Arial';g.fillStyle='#f1f3f1';g.textAlign='center';g.fillText('ПРОЕХАТЬ ГОРОД ЗА 15 МИНУТ',960,67)
})
const subwayTile=textureCanvas(256,256,(g,w,h)=>{g.fillStyle='#7e7160';g.fillRect(0,0,w,h);g.fillStyle='#3e382d';for(let i=0;i<4;i++)g.fillRect(0,i*64,256,2);for(let i=0;i<4;i++)g.fillRect(i*64,0,2,256)})
const metroTile=standard(0xa0978c,.31,.1,{map:subwayTile})
function metro(x,z,a,num){
 let {p,b,label,block}=wall(x,z,a),v=num===1?5.51:num===2?4.24:4.11,stone=0xdad8d1
 block(0,.5,v*2,.83)
 if(num<=2){b(0,2.24,-2.15,v*2,4.31,4.45,0x797b78,archSkin);block(0,-2.15,v*2,4.4)}
 b(0,2.24,.385,2*v,4.22,.122,0x1d201d)
 const half=num===1?1.72:1.026,hub=v*.48
 for(let side of [-1,1]){
 let mid=side*hub
 b(mid,1.97,.452,half*2,3.35,.1,0x393633,metroTile)
 for(let q of [-1,1]){
 b(mid+q*(half-.07),1.94,.699,.072,3.17,.56,0xb7a683,metal)
 b(mid+q*half,1.925,1.036,.085,3.17,.142,silver,metal)
 b(mid+q*.73,2.9,.751,.801,.026,.065,0xfffffa,light)
 }
 for(let j=-3;j<=3;j++)b(mid+.23*j,1.667,.59,.053,2.39,.123,0x535451,metal,1)
 for(let y of [.406,2.44,2.52,3.52])b(mid,y,1.039,half*2+.066,.076,.123,0xced0cf,metal)
 let count=num===1?3:2,w=half*2/count
 for(let j=0;j<count;j++){
 let u=mid+w*(j-(count-1)*.5)
 b(u,1.45,1.024,w-.056,1.98,.023,0x9cabb8,stationGlass)
 b(u,3.01,1.02,w-.05,.94,.025,0xc8d6df,stationGlass)
 for(let s of [-1,1])b(u+w*s*.47,1.98,1.041,.045,3.084,.12,0xc3c2bb,metal)
 b(u,.52,1.067,w-.042,.21,.07,0x919188,metal)
 b(u,1.035,1.063,w-.038,.018,.035,silver,metal)
 b(u+w*.36,1.41,1.091,.094,.4,.083,0x706d62,metal)
 b(u+w*.36,1.46,1.18,.046,.68,.06,silver,metal)
 for(let y of [1.15,1.771])b(u+w*.36,y,1.145,.065,.045,.123,silver,metal)
 label(u,2.09,1.109,w*.84,.171,side>0?'Ⓜ   В Х О Д    '+num:'ПРОХОДА НЕТ',side>0?'#006f43':'#aa2323')
 b(u,1.984,1.109,w*.84,.026,.01,0xfad72b)
 const notice=textureCanvas(224,188,g=>{
 g.fillStyle=side>0?'#177895':'#ab4815';g.fillRect(0,0,224,188);g.fillStyle='#fff';g.textAlign='center';g.font='bold 23px Arial';g.fillText('МЕТРО',112,39)
 g.fillRect(12,55,200,2);g.font='bold 27px Arial';g.fillText('06:00 – 00:00',112,103);g.font='14px Arial';g.fillText('Будьте внимательны',112,147);g.fillText('у дверей',112,166)
 })
 label(u-.038,1.583,1.113,w*.45,.319,notice)
 }
 // Stone shoulders of the arch.
 let shape=new T.Shape();shape.moveTo(-half,0)
 for(let j=0;j<=36;j++){let t=j*PI/36;shape.lineTo(-half*cos(t),.784*sin(t))}
 shape.lineTo(half,.83);shape.lineTo(-half,.83);shape.closePath()
 let g=new T.ExtrudeGeometry(shape,{depth:.535,bevelEnabled:false}),loc=p(mid,.635,3.53)
 let arch=mesh(g,archSkin,loc.x,loc.y,loc.z);arch.rotation.y=a
 b(mid,3.84,.655,2*half,.7,.086,stone,archSkin)
 label(mid,3.812,.71,half*1.94,.286,side>0?'ЗАЕЛЬЦОВСКАЯ':'МЕТРОПОЛИТЕН','#969795','#323433','bold',.19)
 b(mid,4.073,.776,.18,.135,.129,0xffe6c2,light)
 }
 for(let j of [-1,0,1]){
 let width=j?v-hub-half:(hub-half)*2,u=j*(v-width/2)
 for(let k=0;k<11;k++){
 let y=.574+k*.36
 b(u,y,.883,width-.009,.355,.58,k%4?stone:0xcccac3,archSkin)
 if(k%2)b(u,y,1.174,.008,.351,.015,0x56544f)
 }
 b(u,.65,.881,width,.538,.63,0x8b8279,archSkin)
 if(j){block(u,.78,width,1);bar(p(u,1.15,2.97),p(u,2.56,4.38),.062,silver)
 label(u,1.866,1.178,.26,.37,'Ⓜ','#fafafa','#ae1f22')
 }
 }
 b(0,4.38,1.306,v*2+.38,.159,3.05,0xced1ce,metal)
 for(let i=-14;i<=14;i++)b(i*v/14,4.284,1.325,.024,.021,2.98,0x74716d,metal,1)
 b(0,4.856,1.303,v*2+.39,.848,3.04,0x627984,metal)
 label(0,4.857,2.833,2*v+.33,.835,subwayHeader,0,0,0,.15)
 for(let i of [-1,0,1]){
 let u=i*v*.748
 bar(p(u,2.72,5.23),p(u,3.06,5.4),.023,black)
 b(u,5.415,3.066,.183,.106,.14,dark,metal);b(u,5.385,2.994,.149,.072,.017,0xffedc9,light)
 }
 let logo=new T.Shape();for(let [j,[u,y]] of [[-.67,0],[-.37,.89],[0,.38],[.37,.89],[.67,0],[.426,0],[.302,.421],[0,.015],[-.302,.421],[-.426,0]].entries())j?logo.lineTo(u,y):logo.moveTo(u,y)
 logo.closePath()
 let sign=mesh(new T.ExtrudeGeometry(logo,{depth:.128,bevelEnabled:true,bevelThickness:.013,bevelSize:.01,bevelSegments:2}),standard(0xce0616,.225,.23,{emissive:0x6b0004}),...p(0,2.214,5.28).toArray());sign.rotation.y=a
 for(let k=0;k<2;k++){
 b(0,.24+k*.094,1.294-k*.219,2*v,.124,1.79-k*.438,0x948d84,archSkin)
 b(0,.294+k*.094,2.194-k*.438,2*v,.022,.041,silver,metal)
 }
 stairs.push([x,z,cos(a),-sin(a),v])
}
