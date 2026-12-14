// Matte textile shells hung from individual, inward-turned wooden hangers.
// Cylindrical body rings include the back so garments work from oblique
// perspectives. Wider neck and hem rings make the seams catch the light.
function rail25(e,X,Z,width,group){
 const {b,p,face}=e
 const count=Math.round(width*1.17)
 for(let k=0;k<count;k++){
  const index=k+group*5
  let x=X+width*.779*((k+.5)/count-.5),z=Z+.113*sin(k*7.21+group)
  let y=2.087-.038*cos(k*3+group)
  const c=[0xe1c49a,0x9f4940,0xb9c1c9,0x404357,0x92877d,0x8d6862,0xdcd1c0,0x6f2933,0x314442,0x6c8194][(index+group*2)%10]
  const height=.725+.068*cos(index*.7)+((index%5===0)?.25:0),turn=.464*sin(index*17.4+.7)
  const tw=cos(turn),tx=sin(turn)
  const at=(u,v,d)=>[x+u*tw+d*tx,y-v,z+d*tw-u*tx]
  const mv=([u,v,d])=>p(u,d,v)
  const line=(u,v,r)=>bar(mv(u),mv(v),r,0x8d6c51,mat,1)
  let hook=[[0,(2.231-y)-.115,0],[0,-.066,0],[.033,-.079,0],[.048,-.104,0],[.033,-.139,0],[0,-.145,0],[-.017,-.133,0]]
  for(let i=1;i<hook.length;i++){
    let h=j=>at(hook[j][2],.115-(2.231-y)+hook[j][1],hook[j][0])
    line(h(i-1),h(i),.005)
  }
  for(let s of [-1,1])line(at(0,.002,0),at(s*.228,.11,0),.014)
  function rings(N,levels,point,tint){
   let prev
   for(let j=0;j<levels.length;j++){
    let ring=Array.from({length:N},(_,i)=>point(i*TAU/N,levels[j],j))
    if(j)for(let l=0;l<N;l++){
     let m=(l+1)%N
     let ao=.877+.062*cos(l*36.24+index),dye=tint(j,l)
     face(officeEnamel,[prev[l],ring[l],ring[m],prev[m]],dye,null,[.998*ao,.928*ao,.92,.99])
    }
    prev=ring
   }
  }
  const seam=C(c).multiplyScalar(.77),calico=C(c).multiplyScalar(1.042)
  const body=[[.063,.034,.036],[.082,.061,.055],[.205,.098,.057],[.229,.158,.062],[.216,.251,.099],[.206,.428,.122],[.209,height-.069,.105],[.212,height-.037,.113],[.212,height-.026,.109]]
  rings(22,body,(a,[w,v,d],j)=>{
   let F=cos(a),q=sin(a)
   let fluting=(.01*sin(7*a+index+v)+.012*cos(4*a+index-v*3))*min(v*3,1)
   let u=q*(w+fluting)+v*.021*sin(index)
   let down=v+(j<3?.031*max(0,F):j>=6?.012*cos(4*a+k):0)
   return at(u,down,F*(d+fluting)+.0175*sin(v*8+index))
  },(j,l)=>j===1||j===8?seam:l%4===2?calico:c)
  for(let s of [-1,1]){
   let L=index%3===1?.388:height*(.87+.144*sin(index*2.953+s))
   let sleeve=[[.126,.061],[.153,.078],[.218,.084],[L*.53+.094,.053],[L-.045,.048],[L-.033,.045],[L,.046]]
   rings(10,sleeve,(a,[v,r],j)=>{
     let f=(v-.126)/(L-.126),u=.2+.063*sin(f*1.959)+.024*f
     return at(s*u+r*sin(a),v+.021*s*sin(a),.011+r*.71*cos(a)+f*.072*sin(8*k+s))
   },j=>j===5||j===6?seam:c)
  }
  if(index%3===2){
   line(at(0,.056,.056),at(.058,.194,.118),.0019)
   const tag=[[.016,.164],[.011,.277],[.074,.284],[.084,.172]]
   face(officeEnamel,tag.map(([u,v])=>at(u,v,.136)),0xeee1cc)
  }
 }
}
