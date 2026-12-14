 function folded21(id){return id===21||id===23||id===121||id===125}
 // Rethread existing rings along a constrained phalanx chain, preserving
 // segment lengths. Nail plates follow the exact transform of the last rings.
 function shape21(o,hands,id,seat){
  const g=o.geometry,pos=g.attributes.position,normal=g.attributes.normal.clone()
  g.setAttribute('normal',normal)
  for(let h=0;h<2;h++){
   const side=h?1:-1,active=!seat&&h===1,list=hands[h]
   if(!list.length||active&&id===23)continue
   const first=list[0].start*3,last=list[list.length-1],end=3*(last.start+last.path.length*(last.n+1)+9)
   const base=pos.array.slice(first,end),norm=normal.array.slice(first,end)
   const delta=new Float32Array(base.length),tilt=new Float32Array(base.length)
   for(let f=0;f<list.length;f++){
    const {start,path,scale,origin,thumb,n}=list[f]
    const phase=sin(id*2.859+side*1.33+f*4.378)
    const count=path.length,next=[path[0].clone()]
    for(let j=1;j<count;j++){
     const seg=V().subVectors(path[j],path[j-1]),len=seg.length()
     if(thumb){
      // Spread towards the radial edge and rotate the thumb pad in opposition.
      const angle=(active?.48:seat?.286:.104)+.061*phase
      const ease=T.MathUtils.smoothstep(j,1,5)
      seg.applyAxisAngle(V(1,0,0),-angle*ease)
      seg.applyAxisAngle(V(0,0,1),side*ease*(active?.12:seat?.147:-.094))
     }else{
      // Distinct proximal, middle and distal angles in radians. Blend across
      // the joint rather than snapping the skin at a single section.
      const a=active?[.015,.116,.254,.382][f]:seat?[.583,.342,.295,.45][f]:[.31,.346,.434,.542][f]
      const b=active?[.164,.338,.577,.794][f]:seat?[.974,.847,.81,1.02][f]:[.773,.866,.972,1.1][f]
      const d=active?[.297,.525,.81,1.06][f]:seat?[1.402,1.24,1.291,1.487][f]:[1.18,1.24,1.36,1.52][f]
      const flex=(j<=4?a:j<=6?b:d)+(seat?.014:.042)*phase
      const splay=(active?[.173,.028,-.084,-.213]:seat?[.112,.026,-.066,-.164]:[.054,.017,-.021,-.083])[f]+.012*phase
      const w=T.MathUtils.smoothstep(j,1,3)
      const goal=V(-side*sin(flex)*cos(splay),-cos(flex)*cos(splay),sin(splay))
      seg.lerp(goal.multiplyScalar(len),w).setLength(len)
     }
     next.push(next[j-1].clone().add(seg))
    }
    for(let j=0;j<count;j++){
     const u=max(0,j-1),v=min(count-1,j+1)
     const q=new T.Quaternion().setFromUnitVectors(V().subVectors(path[v],path[u]).normalize(),V().subVectors(next[v],next[u]).normalize())
     const old=path[j].clone().multiplyScalar(scale*.001).add(origin)
     const to=next[j].clone().multiplyScalar(scale*.001).add(origin)
     function adjust(index){
      const slot=index*3-first
      const p=V().fromBufferAttribute(pos,index),a=V().fromBufferAttribute(normal,index)
      p.clone().sub(old).applyQuaternion(q).add(to).sub(p).toArray(delta,slot)
      a.clone().applyQuaternion(q).sub(a).toArray(tilt,slot)
     }
     for(let m=0;m<=n;m++)adjust(start+j*(n+1)+m)
     if(j>=count-4&&j<count-1)for(let m=0;m<3;m++)adjust(start+count*(n+1)+3*(j-count+4)+m)
    }
   }
   if(active){
    const offsets=new Float32Array(pos.array.length)
    offsets.set(delta,first)
    g.setAttribute('delta21',new T.BufferAttribute(offsets,3))
    pos.setUsage(T.DynamicDrawUsage);normal.setUsage(T.DynamicDrawUsage)
    o.userData.art21={pos,normal,first,base,norm,delta,tilt,weight:0}
   }else{
    for(let j=0;j<base.length;j++){
     pos.array[first+j]=base[j]+delta[j]
     normal.array[first+j]=norm[j]+tilt[j]
    }
    if(seat&&!(id===6&&!h)){
     // Let gravity settle each whole hand around its cuff pivot. Counter
     // the outward cant of the more pronated wrist to meet the knee.
     const roll=.047+.024*sin(id*1.771+side*2.1)+.207*(1-list[0].scale),origin=list[0].origin
     const axis=V(0,0,1),q=new T.Quaternion().setFromAxisAngle(axis,-side*roll),v=V()
     for(let j=list.palm;j<end/3;j++){
      v.fromBufferAttribute(pos,j).sub(origin).applyQuaternion(q).add(origin).toArray(pos.array,j*3)
      v.fromBufferAttribute(normal,j).applyQuaternion(q).toArray(normal.array,j*3)
     }
    }
   }
  }
 }
 function unfold21(key,open,stress,range2){
  // The fingers release just after the elbow and curl back before it lands.
  const amount=T.MathUtils.smoothstep(open,.123,.843)*(.923+.077*stress)*(1-T.MathUtils.smoothstep(range2,100,225))
  const {pos,normal,first,base,norm,delta,tilt}=key
  if(amount===key.weight)return
  key.weight=amount
  for(let i=0;i<base.length;i++){
   pos.array[first+i]=base[i]+amount*delta[i]
   normal.array[first+i]=norm[i]+amount*tilt[i]
  }
  pos.clearUpdateRanges();pos.addUpdateRange(first,base.length);pos.needsUpdate=true
  normal.clearUpdateRanges();normal.addUpdateRange(first,norm.length);normal.needsUpdate=true
 }
