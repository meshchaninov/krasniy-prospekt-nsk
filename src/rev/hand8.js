 // The hand mesh shares the actor's wrist in bind space. Offsets below are millimetres.
 function palm8(side,bone,phone,carry){
  const origin=bPos[bone],scale=phone||carry?1:clamp(k*385,.912,1.047)*(girl?.948:1)
  const tone=([.97,1.1,1.03,1.02,.91,.97,1.02,1,.92,1.01,.917,1,.957,.97,.916,1.031])[identity]
  const palmScale=girl?.943:1,orientation=phone?new T.Euler(.897,.008,-.09):null
  function point(x,y,z){
   const q=V(x,y,z)
   if(phone)q.applyEuler(orientation).add(V(30,-68,19))
   return q
  }
  const outer=phone?V(0,0,1):V(side,0,0)
  const axial=phone?V(1,0,0).applyEuler(orientation):V(1,0,0)
  if(phone)outer.applyEuler(orientation)
  function emit(p,lit,warm,mat=-1.14){
   const m=scale*.001
   Vtx.push(origin.x+p.x*m,origin.y+p.y*m,origin.z+p.z*m)
   uv.push(0,0);profileUV.push(0,0,mat===-1.14?-.71:-.57)
   photoUV.push(.454*tone*(1+.107*warm),.233*tone*(1-.061*warm),mat,.158*tone*(1-.08*warm))
   ids.push(bone,0,0,0);weights.push(1,0,0,0);colors.push(lit,lit,lit)
  }
  function digit(rows,isPalm=false,nails=true,thumb=false){
   const n=isPalm?12:8,start=Vtx.length/3,count=rows.length
   const path=rows.map(([x,y,z])=>point(x,y,z))
   let normal=isPalm?axial:outer.clone(),prev
   if(thumb&&phone)normal=outer.clone().negate()
   if(thumb&&!phone)normal=V(-side*.83,0,.57)
   let nailPos=[]
   for(let j=0;j<count;j++){
    const center=path[j],t=path[min(j+1,count-1)].clone().sub(path[max(j-1,0)]).normalize()
    if(prev)normal.applyQuaternion(new T.Quaternion().setFromUnitVectors(prev,t))
    else normal.addScaledVector(t,-normal.dot(t)).normalize()
    prev=t
    const bin=V().crossVectors(t,normal).normalize()
    const r=rows[j][3]*palmScale,h=(rows[j][4]||rows[j][3]*.95)*palmScale
    for(let m=0;m<=n;m++){
     let a=m*TAU/n,ac=cos(a),as=sin(a)
     if(isPalm){ac=Math.sign(ac)*Math.pow(abs(ac),.82);as=Math.sign(as)*Math.pow(abs(as),.84)}
     const p=center.clone().addScaledVector(normal,r*ac).addScaledVector(bin,h*as)
     let q=(isPalm?.92:.845)+.095*ac+.063*as
     if(!isPalm){
      q*=j===0?.61:j===3||j===5?.934:1.
      if(thumb)q*=.985
     }else q*=.807+.191*step(j,0,3)
     emit(p,q,isPalm?.07:j===3?.67:.37)
     let v=start+j*(n+1)+m
     if(m&&j)index.push(v-n-2,v-n-1,v,v-n-2,v,v-1)
    }
    if(!isPalm&&nails&&j>=count-4&&j<count-1){
     const a=j===count-3?.702:.492
     for(let i of [-1,0,1]){
      const p=center.clone().addScaledVector(normal,r*(i?.91:1)+.34).addScaledVector(bin,h*a*i)
      nailPos.push([p,j===count-3?1.27:1.13])
     }
    }
   }
   let first=Vtx.length/3
   for(let j=0;j<nailPos.length;j++){
    let [p,c]=nailPos[j];emit(p,c,-.54,-1.17)
    let v=first+j
    if(j>=3&&j%3)index.push(v-4,v-3,v,v-4,v,v-1)
   }
  }
  if(phone){
   digit([[-31,31,-72,23,28],[-32,21,-60,22,30],[-33,14,-47,22,34],[-36,7,-32,21,37],[-41,3,-22,17,36],[-48,2,-11,11,33],[-49,2,-6,7,28]],true)
   for(let j=0;j<4;j++){
    const y=[26,9,-7.7,-23.2][j],tip=[.5,5,1,-11][j],a=[4,0,-2,-5][j],r=[1,1.02,.963,.866][j]
    digit([[-46,.86*y,-17,10],[-50,.97*y,-6,9.4],[-48,y,4,9.22],[-40.6,y+a*.33,12.6,8.59],[-29,y+a*.59,14.48,8.01],[tip-13,y+a,13.4,7.54],[tip-9,y+a,13.2,7.1],[tip-4,y+a,12.5,6.12],[tip-1,y+a,12.4,4.82],[tip+1,y+a,12.3,.58]].map(([x,y,z,h])=>[x,y,z,h*r]))
   }
   digit([[-25,16,-47,17],[-19,24,-37,16],[-17,31,-25,13.4],[-15,34,-19,11],[-11,37,-16,9.97],[-7,39,-15.8,9.6],[-2,40,-15.5,7.82],[2,41,-15.7,5.6],[4,41,-16,.8]],false,true,true)
  }else if(carry){
   // Knuckles and thumb form a closed loop about the two gathered leather handles.
   digit([[0,11,0,22,28],[1,-12,2,21,28],[4,-33,5,20,31],[9,-48,10,20,34],[19,-63,13,15,35],[25,-75,14,10,29],[25,-80,14,6,23]],true)
   for(let j=0;j<4;j++){
    const z=39-j*16.9,r=[1,1,.95,.87][j]
    digit([[20,-58,z,10],[26,-72,z,9.8],[24,-84,z,9.5],[17,-94,z,9.1],[6,-97,z,8.7],[-5,-96,z,8.03],[-13,-90,z,7.84],[-16,-84,z,7.14],[-16,-78,z+1,5.77],[-13,-75,z+2,.5]].map(([x,y,z,h])=>[x,y,z,h*r]))
   }
   digit([[2,-39,17,17],[-4,-45,35,14],[-11,-57,42,11.6],[-15,-65,43,9.8],[-17,-72,41,9],[-19,-78,37,8],[-18,-82,34,6],[-17,-85,31,.6]],false,true,true)
  }else{
   // Relaxed fingers fan apart and curl toward the palm, with distinct phalange lengths.
   const hand=rows=>rows.map(([x,y,z,r,h])=>[side*x,y,z,r,h])
   digit(hand([[0,16,0,22,26],[0,0,0,22,27],[0,-17,2,19,26],[1,-31,5,18,29],[2,-48,9,18.9,33],[2,-64,9,17.6,36],[2,-78,9,15.7,35],[2,-86,9,12,32],[0,-93,10,7,24],[0,-97,10,2,15]]),true)
   for(let j=0;j<4;j++){
    let z=34-16.5*j,r=[1,1.045,.983,.858][j],h=[-153,-164,-158,-139][j],t=[.82,.907,1.083,1.16][j],tilt=(1.5-j)*2.56
    digit(hand([[4,-73,z*.88+1,10],[5,-84,z,9.76],[5,-94,z+tilt*.21,9.33],[3,-106,z+tilt*.52,8.68],[-1*t,h+33,z+tilt*.73,8.7],[-7*t,h+21,z+tilt,7.53],[-11*t,h+14,z+tilt,7.32],[-14*t,h+9,z+tilt,6.69],[-18*t,h+3,z+tilt,5.09],[-20*t,h,z+tilt,.72]].map(([x,y,z,r0])=>[x,y,z,r0*r])))
   }
   digit(hand([[-6,-35,18,12],[-10,-52,28,14],[-12,-63,35,13],[-15,-74,43,11],[-19,-84,47,9.82],[-21,-91,48,9.15],[-23,-98,49,8],[-24,-103,49,5.89],[-24,-106,49,.51]]),false,true,true)
  }
 }
 palm8(side,n+5,gripping&&side===-1,carrying&&side===1)
