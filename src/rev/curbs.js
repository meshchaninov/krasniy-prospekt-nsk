// Pavement interfaces, grates, utilities and furniture along the pedestrian desire lines.
{
 const save=seed;seed=44712
 let bush=standard(0xb7b5b1,.81,.025,{map:tex.concrete_diff,normalMap:tex.concrete_nor,normalScale:new T.Vector2(.48,.48)})
 let plate=new T.CylinderGeometry(1,1,1,16),cap=new T.SphereGeometry(1,16,9)
 let patch=textureCanvas(1024,1024,(g,w,h)=>{
 g.fillStyle='#c5bca3';g.fillRect(0,0,w,h)
 for(let i=0;i<9200;i++){
 let c=rnd();g.fillStyle=c<.35?'#575650':c<.8?'#b0a994':'#827f72'
 g.fillRect(rnd()*w,rnd()*h,range(1,14),range(1,11))
 }
 for(let i=0;i<850;i++){g.fillStyle='#fffcf3';g.fillRect(rnd()*w,rnd()*h,2,3)}
 })
 let stripe=standard(0xe1e2d1,.59,0,{map:patch,bumpMap:patch,bumpScale:.15})
 const posted=textureCanvas(512,704,(g,w,h)=>{
 g.fillStyle='#dddcd6';g.fillRect(0,0,w,h)
 g.fillStyle='#394458';g.fillRect(0,0,w,106);g.fillStyle='#fff';g.font='bold 67px Arial';g.fillText('ОБЪЯВЛЕНИЕ',22,77,w-44)
 g.fillStyle='#2d2d31';g.font='bold 45px Arial';g.fillText('УВАЖАЕМЫЕ ЖИЛЬЦЫ',25,182,w-50)
 for(let i=0;i<12;i++){g.fillStyle='#656564';g.fillRect(22,239+i*20,range(240,454),7)}
 g.font='25px Arial';g.fillText('Управляющая компания',19,570)
 g.fillStyle='#224788';g.beginPath();g.arc(406,584,62,0,TAU);g.lineWidth=3;g.stroke()
 })
 for(let [A,B] of [[[34,95],[77,54]],[[84,33],[83,-23]],[[104,-54],[162,-93]],[[36,110],[47,192]],[[-39,-81],[-77,-49]],[[-73,63],[-13,85]],[[-86,37],[-83,-32]],[[-110,86],[-177,130]],[[35,-77],[57,-68]],[[-37,-91],[-53,-195]]]){
 let {p,b,len,a,block}=edge(A,B)
 for(let j=2.9;j<len;j+=range(13,22)){
 let u=p(j,0),s=walks.some(P=>inside(u.x,u.z,P))?1:-1,pt
 let shift=0
 for(let g=-5;g<5;g+=.125){
 let v=p(j,g),next=walks.some(P=>inside(v.x,v.z,P))
 if(g>-5&&next!==pt){shift=g;s=next?1:-1;break}pt=next}
 if(!shift)continue
 let face=shift-s*.51
 // Cast-iron side inlet with exposed slots and a chipped apron.
 b(j,.013,face,.98,.019,.54,0x292925,metal,1)
 for(let k of [-1,1]){
 b(j+k*.475,.024,face,.044,.035,.574,0x635b52,metal,1)
 b(j,.024,face+k*.252,.946,.036,.042,0x69615b,metal,1)
 }
 for(let k=-9;k<=9;k++)b(j+k*.047,.025,face,.023,.022,.483,0x72716b,metal,2)
 b(j,.029,face,.942,.019,.033,0x685f59,metal,2)
 for(let i=0;i<34;i++){
 let v=p(j+range(-2.5,2.5),shift-s*range(.13,.46)),q=range(.009,.045)
 instance(gritGeo,mat,v.x,.015,v.z,q,.01,q*.67,pick([0x695e4d,0x3b3831,0x9c8b68,0xaca597,0x6b6760]),rnd()*TAU,2)
 }
 if(j%2>1){
 let v=p(j-1.2,shift+s*1.3)
 instance(pl,mat,v.x,.181,v.z,.143,.081,1,0xd7d2c2,new T.Quaternion().setFromEuler(new T.Euler(-PI/2,0,range(0,3))),2)
 }
 }
 }
 for(let [A,B] of [[[1,100],[35,95]],[[-39,-96],[7,-103]],[[-108,49],[-90,73]],[[85,-79],[103,-53]],[[-99,-49],[-102,-38]]]){
 let {p,b,len,a}=edge(A,B)
 for(let j=.8;j<len;j+=1.04){
 let pt=p(j,0)
 if(walks.some(P=>inside(pt.x,pt.z,P)))continue
 b(j,.019,0,.51,.009,3.78,0xd0cfc2,stripe,1)
 if(j%4<1.2)b(j+.526,.019,0,.496,.008,3.76,0xa89648,stripe,1)
 }
 for(let side of [-1,1]){
 let u=side>0?len:0,pt=p(u,0)
 if(!walks.some(P=>inside(pt.x,pt.z,P)))continue
 for(let row=0;row<2;row++){
 for(let i=-5;i<=5;i++){
 let off=u+side*(.29+.303*row),v=p(off,i*.302)
 if(!walks.some(P=>inside(v.x,v.z,P)))continue
 b(off,.18,i*.302,.297,.019,.297,0xeab64f,bush,1)
 for(let dx of [-.081,0,.081])for(let dz of [-.081,0,.081]){
 let h=p(off+dx,i*.302+dz)
 instance(plate,bush,h.x,.195,h.z,.018,.012,.018,0xe9c769,a,2)
 }}}
 }}
 function bins(x,z,a){
 let {p,b,block}=wall(x,z,a);block(0,0,.57,.57)
 cylinder(x,.572,z,.238,.794,0x3c4745)
 cylinder(x,.269,z,.271,.081,0x42433e)
 cylinder(x,.94,z,.262,.04,0x777874)
 cylinder(x,.965,z,.22,.024,0x121210,mat)
 for(let i=0;i<18;i++){let t=i*TAU/18;wall(x,z,t).b(0,.594,.236,.062,.656,.025,i%2?0x63584c:0x554738,mat,1)}
 for(let s of [-1,1])b(s*.232,1.03,0,.039,.363,.046,0x616563,metal,1)
 instance(cap,metal,x,1.192,z,.321,.078,.32,0x535957,0,1)
 }
 for(let pos of [[49.7,84.2,-2.43],[109.1,-43.38,-2.1],[-56,-69.2,.6],[-6.3,108,1.72],[76.1,59,-2.18],[38.3,100,.25],[13,-114,.6],[-12.2,99,.12],[97.5,16,-1.58]])bins(...pos)
 function hoop(x,z,a){
 let e=wall(x,z,a);e.block(0,0,1.11,.123)
 for(let j=0;j<5;j++){
 let last
 for(let i=0;i<=14;i++){
 let t=i*PI/14,v=e.p(.47*cos(t),j*.74,.652+.46*sin(t))
 if(last)bar(last,v,.027,0x4e5656,metal,1)
 if(i===0||i===14){bar(e.p(.47*cos(t),.74*j,.17),v,.027,0x44494a,metal,1);e.b(.47*cos(t),.19,.74*j,.135,.045,.13,dark,metal,1)}
 last=v
 }
 e.block(0,j*.74,1.035,.094)
 }}
 hoop(87.7,25.6,-1.591);hoop(-26.4,84.1,-1.16);hoop(48.9,88.22,.88);hoop(103.7,-44,.95)
 for(const [A,B] of [[[110,-55],[127,-66]],[[40.4,112],[43.4,133]],[[94,20],[95,28]],[[-55,-73],[-66,-63]],[[-13,92],[-23,87]],[[14,-114],[28,-113]]]){
 let {p,len,a}=edge(A,B)
 for(let j=0;j<len;j+=2.81){
 let v=p(j,0);if(!walks.some(P=>inside(v.x,v.z,P)))continue
 let e=wall(v.x,v.z,a);e.block(0,0,.155,.155)
 cylinder(v.x,.594,v.z,.069,.867,0x485155)
 cylinder(v.x,.211,v.z,.115,.093,0x606665)
 cylinder(v.x,.931,v.z,.072,.061,0xbcab9a,mat)
 instance(cap,metal,v.x,1.02,v.z,.07,.038,.07,0x5b5b59,0,1)
 }}
 for(let [x,z,a] of [[120,87,.8],[-61,120,.3],[42,-166,-2],[99,75,-.9],[-163,15,1.37],[-169,128,1.3]]){
 let {b,block,label}=wall(x,z,a)
 b(0,.39,0,2.85,.45,1.71,0x7d7670,bush,1);b(0,1.432,0,2.731,1.78,1.58,0x62726a,metal,1);block(0,0,2.85,1.71)
 b(0,2.38,0,2.87,.14,1.79,0x4f524e,metal,1)
 for(let k=-1;k<=1;k++){
 b(k*.865,1.47,.804,.848,1.63,.053,0x79857a,metal,1)
 b(k*.865+.28,1.43,.861,.077,.164,.052,black,metal,1)
 for(let j=0;j<5;j++)b(k*.865,1.988+j*.043,.844,.645,.018,.057,dark,metal,1)}
 label(-.927,1.575,.844,.412,.592,posted)
 }
 seed=save
}
