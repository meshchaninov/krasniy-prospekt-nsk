   if(tower32){
    // Stepped brick sections share several complete edges. Render only
    // the exposed difference, including beneath the level-three link.
    const stone=C(step32?0xb59577:dacha32?0xaf7059:0x91887b)
    if(step32){
     const peers=westPlans32.filter(b=>b.id!==id&&b.id.startsWith('570836'))
     const other=peers.find(b=>b.p.some(([a,bx],k,pts)=>{
      if(!k)return false
      const [c,cz]=pts[k-1]
      return a===X&&bx===Z&&c===x&&cz===z||a===x&&bx===z&&c===X&&cz===Z
     }))
     if(other){
      if(other.minimum)sheet(0,0,len,other.minimum*step,0,stone,0,0,cols,other.minimum)
      if(other.levels<floors)sheet(0,other.levels*step+.717,len,H+.717,0,stone,0,0,cols,floors-other.levels)
      return
     }
    }
    const chalk=C(0xfbfaf8)
    const panel=C(id==925598223||id==925598224?0xd3dfed:id==1076278065?0xf0e7e2:0xfffdf8)
    const cheek=C(dacha32?0x874432:step32?0xad7953:0x727882)
    const foot=step*minimum
    const edge32=len<2.32
    const curtain=dacha32?8:10
    // Vents and opaque returns are attached to changes of plan.
    if(edge32){
     for(let k=minimum;k<floors;k+=4){
      const n=min(4,floors-k)
      sheet(0,k*step,len,(k+n)*step,0,cheek,0,0,1,n,.93)
     }
    }else{
     // Stack the glazed bays consistently across all floors. Smaller
     // setbacks already in the plan do not need a second projection.
     const stride=dacha32?5:step32?6:4
     const stack32=c=>visible&&cols>=3&&((c+1)%stride===2||cols>8&&dacha32&&(c+1)%stride===3)
     for(let q=0;q<cols;){
      const glass=stack32(q)
      let n=1
      while(n<8&&q+n<cols&&stack32(q+n)===glass)n++
      const u=q*w,U=(q+n)*w,D=glass?(step32?.45:.89):0
      const sill=max(1,minimum)*step
      const tone32=glass?chalk:panel
      if(!minimum)sheet(u,foot,U,step,curtain,tone32,0,0,n,1,.79)
      for(let k=max(1,minimum);k<floors;k+=4){
       const rows=min(4,floors-k)
       sheet(u,k*step,U,(k+rows)*step,curtain+Number(glass),tone32,D,D,n,rows)
      }
      if(glass){
       sheet(u,sill,u,H,0,cheek,0,D,1,4,.68)
       sheet(U,sill,U,H,0,cheek,D,0,1,4,.77)
       sheet(u,H,U,H+.23,0,chalk,D,D,n,1)
       sheet(u,H,u,H+.23,0,stone,0,D)
       sheet(U,H,U,H+.23,0,stone,D,0)
      }
      q+=n
     }
    }
    sheet(0,H,len,H+.561,0,stone,0,0,min(28,cols),1,.86)
    sheet(0,H+.561,len,H+.717,0,cheek,0,0,min(28,cols),1,.8)
    // The photographed terracotta roofline has taller service bays.
    // Reuse the original allowance for plant and keep it behind the coping.
    if(dacha32&&visible&&len>15){
     const count=max(1,Math.round(len/28))
     for(let r=0;r<count;r++){
      const c=len*(r+.5)/count,a=c-2.48,b=c+2.48,Y=H+1.83
      sheet(a,H,b,Y,0,stone,-1.66)
      sheet(a,H,a,Y,0,cheek,-3.84,-1.66)
      sheet(b,H,b,Y,0,cheek,-1.66,-3.84)
      sheet(a-.09,Y,b+.09,Y+.17,0,cheek,-1.66)
     }
    }
    return
   }
