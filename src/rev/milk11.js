  if(mode==='milk'){
   const N=max(2,floor(inner/.115))
   for(let i=0;i<N;i++){
    let cx=u+(i+.5-N*.5)*.108,z=-.178+.012*sin(i*9),col=side<0?0x2363ae:0x34865c
    imprint(cx,caseY,z,.119,.132,0x987452,oak)
    turned(cx,caseY,z,[[.036,0,.47],[.044,.012],[.044,.17],[.043,.199],[.038,.212],[.021,.226],[.019,.238]],13,0xefece2,plain)
    turned(cx,caseY,z,[[.02,.231],[.02,.247],[.018,.249],[0,.249]],13,col,metallic)
    turned(cx,caseY,z,[[.0445,.046],[.0445,.089]],14,col,plain)
    turned(cx,caseY,z,[[.0445,.148],[.0445,.158]],14,col,plain)
    turned(cx,caseY,z,[[.045,.087],[.045,.147]],12,0xffffff,ink,-1.34,1.34,side<0?[2,780,211,30]:[222,780,211,30])
    box9(cx,caseY+.116,-.335,.09,.232,.088,0xece5da)
    front(cx,caseY+.096,-.289,.089,.118,col)
   }
   return
  }
