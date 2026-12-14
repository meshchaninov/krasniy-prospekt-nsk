// Krasny Prospekt 159, built against the street panorama supplied by the player.
// Four three-sided oriels. Indices are read from the square, left to right.
function prospect53(e,ground,step,h){
 const {len,b,p,panel}=e
 const bays=[.126,.414,.586,.874],ash=0xb3aca0,ochre=0xa39b89,base=0xada9a6,iron=0x585653
 const belt=ground+step*4,ceiling=ground+step*5
 const old=archSeed
 function section(a,z,u,v){
   const A=p(a,z),B=p(u,v)
   return Object.assign(side([A.x,A.z],[B.x,B.z]),{west30:6})
 }
 function relief(f,x,y,w,s){
   // Cast swags suspended from two round bosses
   const {b,p}=f
   b(x,y,.042,w,.52,.11,0x625e57)
   b(x,y,.099,w-.08,.448,.038,0x827c70)
   for(const i of [-1,1]){
     b(x+i*(w/2-.043),y,.13,.069,.491,.09,ash)
     b(x,y+i*.237,.131,w,.046,.08,ash)
     bar(p(x+i*.375*w,.135,y+.106),p(x+i*.375*w,.226,y+.106),.068,ochre,mat,1)
   }
   for(let k=0;k<10;k++){
    function q(j){return p(x+w*.075*(j-5),.156,y+.104-.216*sin(PI*j/10))}
    bar(q(k),q(k+1),.048+.023*sin(PI*k/10),0x928b7b,mat,1)
   }
 }
 function sash(f,x,w,k,key,bay=false,door=false){
   const {panel,face,recess,pane,b}=f
   const y=ground+k*step,arch=bay&&k===4,rise=arch?.545:0
   const a=door?.11:k===0?.689:.698,top=k===5?2.352:k===3?2.515:2.637
   const W=door?1.36:bay?min(w-.38,1.126):k===0?1.443:1.282
   const l=x-W/2,r=l+W,L=x-w/2,margin=(w-W)/2
   const t=y+top,B=y+a,H=t-B,g=bay?-.17:-.221
   const tint=C(k===0?base:0xfffaee).multiplyScalar(k===0?1.33:1.25+.039*sin(1.23*key))
   const frame=[0xe4e3d9,0xcdcfc7,0xe5ded2,0xb0aea1,0xc9c8c1,0x9b9280,0xedeee7][key%7]
   const shade=k===5?.39:k===0||k===3?.49:.91
   for(let sign of [-1,1]){
    const X=sign<0?L:r
    panel(X,y,0,margin,step,tint,render,[.8,.8,shade,shade])
    panel(sign<0?l-.063:r,B,.008,.063,H-rise,0x857d6c,office,[.75,.85,.92,.88])
    const u=sign<0?l:r
    face(render,[[u,sign<0?B:t-rise,0],[u,sign<0?B:t-rise,g],[u,sign<0?t-rise:B,g],[u,sign<0?t-rise:B,0]],tint,null,[.79,.29,.31,.87])
    panel(u-(sign>0?.062:0),B,g+.009,.062,H-rise,frame,office)
   }
   panel(l,y,0,W,a,tint,render,[.79,.77,.56,.55])
   panel(l,t,0,W,step-top,tint,render,[.79,.8,shade,shade])
   pane(x,(B+t)/2,g,W,H,(key*31+7)%12,.28+.055*(key%5),C(key%3===1?0xbac4c4:0xcdd1c9).multiplyScalar(.54+(key%7)*.063))
   const n=arch?18:1
   for(let i=0;i<n;i++){
     function point(j,z,d=0){return [x-(W*.5+d)*cos(PI*j/n),t-rise+(rise+d)*sin(PI*j/n),z]}
     const P=point(i,0),Q=point(i+1,0)
     if(arch){
       face(render,[P,Q,[Q[0],t+.002,.001],[P[0],t+.002,.001]],tint,null,[.75,.75,.94,.94])
       face(office,[point(i,.041),point(i+1,.041),point(i+1,.041,.093),point(i,.041,.093)],ash)
       face(office,[point(i,.041,.093),point(i+1,.041,.093),point(i+1,0,.093),point(i,0,.093)],ochre)
     }
     face(render,[point(i,g),point(i+1,g),point(i+1,.042),point(i,.042)],0x938b80,null,[.35,.31,.79,.84])
     face(office,[point(i,g+.012,-.066),point(i+1,g+.012,-.066),point(i+1,g+.012),point(i,g+.012)],frame)
   }
   if(!arch)b(x,t+.044,.005,W+.216,.074,.183,k?0x948d7b:0x706e6b,mat,1)
   const m=arch?t-rise:t-.44
   panel(x-.035+(door?-.082:key%4===0?.095:0),B,g+.019,.07,m-B,frame,office)
   if(arch||key%5!==3||door)panel(l,m-.027,g+.016,W,.062,frame,office)
   else panel(x-.035,B,g+.021,.07,H,frame,office)
   if(door){
     panel(l,B,g+.033,W,.395,frame,office)
     b(x+.018,B+1.042,g+.064,.039,.178,.08,iron,metal,1)
   }
   b(x,B+.014,g/2+.046,W+.152,.062,.204-g,key%3?0xafa89d:0x918e88,metal,1)
   if(k===0){
    for(let j=0;j<8;j++){
     const Y=y+.059+j*.451
     const seam=(u,v)=>{panel(u,Y,.008,v,.034,0x69645f,office);panel(u,Y+.034,.008,v,.012,0x8d8982,office)}
     if(Y<B-.065||Y>t+.111)seam(L,w)
     else {seam(L,margin);seam(r,margin)}
    }
   }
 }
 function mould(f,x,w,y,z=.17){
   for(const [dy,H,D,c] of [[-.217,.094,.68,0x696560],[-.124,.11,.82,ochre],[.014,.156,1,0x928f86],[.113,.049,1.21,iron]]){
    f.b(x,y+dy,z*D*.49,w+.074,H,z*D+.024,c)
   }
 }
 // Raised courses, upper frieze and finials.
 for(const y of [ground+step,belt])mould(e,len/2,len,y,.356)
 for(const s of [-1,1]){
   const x=len/2+s*(len/2-1.79)
   b(x,h+.65,-.265,2.43,1.108,.57,ochre)
   b(x,h+1.204,-.212,2.56,.092,.74,iron,metal,1)
 }
 b(len/2,h+.623,-.22,13.74,1.27,.485,ochre)
 for(let j=-1;j<=1;j++)relief(e,len/2+j*1.795,h+.799,1.79)
 for(let s of [-1,1]){
   let x=len/2+4.763*s
   b(x,h+.737,.03,3.59,1.02,.16,ash)
   b(x,h+.743,.12,2.51,.749,.071,0x807965)
   b(x,h+.7,.166,2.438,.66,.051,0xa8a190)
 }
 b(len/2,h+1.286,-.154,13.927,.119,.787,iron,metal)
 b(len/2,h+1.159,.133,13.75,.119,.214,ash)
 const half=2.209
 for(let j=0;j<=4;j++){
   let X=j?len*bays[j-1]+half:0,R=j<4?len*bays[j]-half:len
   let count=[1,4,2,4,1][j],width=(R-X)/count
   for(let i=0;i<count;i++){
     const x=X+width*(i+.5)+(j===0?.76:j===4?-.76:0),key=23*j+7*i
     for(let k=0;k<6;k++){
       if(j===0||j===4){
         panel(j===0?0:len-1.52,ground+k*step,0,1.52,step,k?0xfff6e8:base)
       }
       sash(e,x,width-(j===0||j===4?1.52:0),k,31+key*11+k*13)
       if(k&&[5,9,17,24,30,31,34].includes((key*37+k*5)%48))aircon(e,x+.967,ground+k*step+.518,0)
     }
     relief(e,x,belt-.514,1.484)
     for(const s of [-1,1]){
      b(x+s*1.486,(h+ground+step)*.5,.036,.102,h-ground-step-.84,.096,0x948f83,mat,1)
      b(x+s*1.486,h-.914,.068,.231,.176,.172,ash,mat,1)
     }
   }
 }
 for(let [idx,a] of bays.entries()){
   const x=a*len,left=x-half,right=x+half,D=1.398,F=1.036
   const pts=[[left,0],[x-F,D],[x+F,D],[right,0]]
   sash(e,x,half*2,0,11+idx)
   sash(e,x,half*2,5,79+idx,false,true)
   const facets=pts.slice(1).map(([u,v],j)=>section(...pts[j],u,v))
   for(let j=0;j<3;j++){
     const f=facets[j],w=f.len,l=w*.5
     for(let k=1;k<=4;k++)sash(f,l,w,k,idx*37+j*11+k*7,true)
     for(const y of [ground+step,belt,ceiling-.06])mould(f,l,w,y)
     for(const y of [ground+step*2,ground+step*3]){
      f.b(l,y,.038,w+.07,.135,.15,0x7a776f)
      f.b(l,y+.098,.069,w+.085,.077,.221,0xa8a6a1)
     }
     relief(f,l,belt-.514,1.394)
     for(let i=-3;i<=3;i++)f.b(l+i*.172,ground+step*3+.343,.038,.074,.322,.105,ash,mat,1)
     // Matching solid corner piers, folded zinc coping and mint painted pickets.
     const mint=idx===2?0x8d9c86:0x747565
     const Y=ceiling+.073
     f.b(l,Y+.117,0,w+.027,.224,.17,0xb3aa95)
     f.b(l,Y+.995,0,w+.044,.139,.182,mint,metal)
     // Split highlights from the rolled edge and dark gasket beneath the handrail.
     f.b(l,Y+1.064,0,w+.045,.014,.193,idx===2?0x82917b:iron,metal)
     f.panel(.29,Y+.93,.094,w-.58,.079,idx===2?0x9eae9a:0x888a7d,office,[.52,.6,1,.96])
     for(let i=0;i<8;i++){
       const x=.34+(w-.68)*(.5+.5*cos(i*41.61+j*9.577)), tall=.018+.033*cos(7*i)**2
       f.panel(x,Y+.936,.097,.01+.004*(i%4),tall,0x626255,office,[.68,.71,.97,1])
     }
     f.b(l,Y+.934,0,w,.029,.196,0x75756a,metal)
     for(const s of [-1,1]){
       f.b(l+s*(l-.143),Y+.555,0,.305,1.083,.27,0x898474)
       f.panel(s<0?0:w-.305,Y+.039,.136,.305,1.051,0xe4dcca,render,[.53,.58,.77,.73])
       f.b(l+s*(l-.143),Y+1.124,0,.357,.069,.318,0x716c64,metal)
     }
     let n=Math.ceil((w-.61)/.147)
     for(let i=1;i<n;i++)f.b(.305+i*(w-.61)/n,Y+.553,0,.034,.754,.044,mint,metal)
     if(!idx){
       f.pane(l,ceiling+1.844,0,w,1.682,4,.312,0x939d9e)
       f.b(l,ceiling+2.682,0,w+.1,.107,.284,iron,metal)
       for(let i=0;i<=2;i++)f.b(i*l,ceiling+1.844,.036,.062,1.68,.103,0xd5d6d2)
     }
   }
   const cover=(y,top)=>{
     const q=[[left, y,0],[x-F,y,D],[x+F,y,D],[right,y,0]]
     e.face(office,top?q:q.reverse(),top?0x858278:0x635f59)
   }
   cover(ground+step-.247,false);cover(ceiling+.074,true)
   if(!idx)cover(ceiling+2.701,true)
   if(idx===2)guest53(e,x,ceiling+.076)
 }
 archSeed=old
 // Consume exactly the original upper facade's random draws, keeping every
 // other elevation, pedestrian and traffic choice stable after this edit.
 for(let j=0;j<18;j++){
   R()
   for(let k=0;k<6;k++){
     let open=k>0&&[1,8,9,16].includes(j)
     for(let q=0;q<6;q++)R()
     if(!open&&R()<.071)R()
     R()
     if(open){
       const glass=R()<.29
       R();R();if(glass)R()
     }
   }
 }
}

