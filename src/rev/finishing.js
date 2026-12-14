// Contact darkening at fixed ground attachments. Scaled to the casting object, faded in the outer district.
{
 let saved=seed;seed=8654
 const shadow=flat(0xffffff,{map:contact,transparent:true,depthWrite:false,opacity:.68})
 let floorRot=a=>new T.Quaternion().setFromEuler(new T.Euler(-PI/2,a,0,'YXZ'))
 for(let [x,z,c,s,w,d] of solids){
 if(hypot(x,z)>220||w*d>9||max(w,d)>4.25)continue
 let y=walks.some(P=>inside(x,z,P))?.177:hypot(x-.6,z+1.1)<46?.15:.013
 instance(pl,shadow,x,y,z,.61+3.29*w,.61+3.28*d,1,0x39332b, floorRot(atan2(-s,c)),1)
 }
 let tyre=new T.TorusGeometry(.323,.023,7,40),hoop=new T.TorusGeometry(.305,.009,6,40),chainring=new T.TorusGeometry(.079,.007,5,23),saddle=new RoundedBoxGeometry(.228,.063,.135,2,.027)
 function cycle(x,z,a,tone){
 let {p,block}=wall(x,z,a)
 block(0,0,1.747,.396)
 let pt=(u,h,w=0)=>p(u,w,.171+h),stick=(A,B,r,c=tone,m=metal)=>bar(pt(...A),pt(...B),r,c,m,2)
 for(let h of [-.521,.521]){
 let v=pt(h,.35)
 instance(tyre,mat,...v.toArray(),1,1,1,0x1b1c1b,a,1);instance(hoop,metal,...v.toArray(),1,1,1,0xababa7,a,1)
 for(let j=0;j<22;j++){let r=TAU*j/22;stick([h,.35,j%2?.023:-.023],[h+.302*cos(r),.35+.302*sin(r)],.0021,0xaaa7a2)}
 stick([h,.35,-.07],[h,.35,.07],.025,0x635e54)
 }
 for(let s of [-1,1]){
 stick([-.521,.35,.061*s],[-.058,.297,.032*s],.012)
 stick([-.521,.35,.061*s],[-.19,.77,.038*s],.011)
 stick([.521,.35,.062*s],[.376,.732,.038*s],.017)
 stick([-.058,.297,.086*s],[-.058+.16*s,.297,.086*s],.013,silver)
 stick([-.058+.16*s,.297,.083*s],[-.058+.16*s,.297,.181*s],.023,dark)
 stick([.34,.978,s*.172],[.274,1.002,s*.28],.019,0x17191a)
 }
 stick([-.06,.3],[.355,.745],.034)
 stick([-.066,.303],[-.19,.78],.028)
 stick([-.19,.77],[.345,.825],.029)
 stick([-.19,.77],[-.251,.927],.018,0xa3a3a4)
 stick([.376,.707],[.30,.943],.025)
 stick([.30,.943],[.348,.978],.021,0x9d9e9d)
 stick([.341,.977,-.173],[.341,.977,.173],.015,dark)
 stick([-.12,.96,.07],[-.45,.395,.07],.008,dark)
 stick([-.521,.314,.055],[-.06,.222,.07],.005,0x464338)
 stick([-.521,.383,.055],[-.06,.377,.07],.005,0x464338)
 instance(saddle,mat,...pt(-.234,.946).toArray(),1,1,1,0x151416,a,1)
 instance(chainring,metal,...pt(-.058,.297,.061).toArray(),1,1,1,silver,a,1)
 let v=pt(.34,.93,0)
 instance(pl,shadow,v.x,.182,v.z,1.83,.63,1,0x454137,floorRot(a),1)
 }
 for(let [x,z,a,slots] of [[87.7,25.6,-1.591,[1,3]],[-26.4,84.1,-1.16,[0]], [48.9,88.22,.88,[1,3]], [103.7,-44,.95,[0,2]]]){
 for(let k of slots){let v=wall(x,z,a).p(.112,.74*k+.124);cycle(v.x,v.z,a+range(-.051,.051),pick([0x71342c,0x31627c,0x31383c,0xc5c4b8]))}
 }
 let skin=standard(0x999387,.73,0,{map:tex.concrete_diff,normalMap:tex.concrete_nor})
 let smears=textureCanvas(512,512,(g,w,h)=>{
 for(let j=0;j<7400;j++){let a=rnd()*TAU,r=rnd()**.58*.49
 g.fillStyle=pick(['#433e3073','#3b2b1b55','#46403a56','#17140f32','#83796334'])
 g.fillRect(w*(.5+cos(a)*r),h*(.5+sin(a)*r),range(.9,12),range(1,19))
 }
 })
 const sediment=flat(0xffffff,{map:smears,opacity:.68,transparent:true,depthWrite:false})
 for(let [A,B] of [[[43,80],[75,55]],[[-77,-49],[-46,-74]],[[104,-54],[179,-105.1]],[[34,95],[55,227]],[[83,-27],[86,36]],[[-68,61],[-10,87]],[[7,-96],[-9,-203]],[[-37,-89],[-61,-217]],[[-81,29],[-82,-32]]]){
 let {p,b,len,a}=edge(A,B)
 for(let u=1;u<len-2;u+=range(.7,2.4)){
 let v=p(u,.156),s=walks.some(P=>inside(v.x,v.z,P))?1:-1
 for(let j=0;j<2;j++){
 let t=p(u+range(-.3,.3),s*(j?.214:-.29))
 instance(pl,sediment,t.x,j?.179:.009,t.z,range(.76,3.4),range(.44,1.05),1,0xffffff,floorRot(a),1)
 }
 if(rnd()<.23){
 let side=p(u,s*.38)
 for(let j=0;j<7;j++){
 let v=p(u+range(-.7,.81),s*range(.22,.61))
 instance(gritGeo,skin,v.x,.181,v.z,.036,.019,.017,0x96866f,rnd()*PI,2)
 }}
 }}
 seed=saved
}
