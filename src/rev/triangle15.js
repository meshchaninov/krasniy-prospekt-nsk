   // At a fold, linear interpolation between sampled rings may cut into
   // the coat. Sample the actual triangle beneath the welt at this height.
   if(sewing15){
    const X=x*k
    for(let a=(j-1)*n;a<j*n-1;a++){
     let b=a+n
     let lo=Vtx[a*3]*(1-f)+Vtx[b*3]*f
     let hi=Vtx[a*3+3]*(1-f)+Vtx[b*3+3]*f
     if(X<lo||X>hi||hi<=lo)continue
     let diagonal=(1-f)*Vtx[a*3]+f*Vtx[b*3+3]
     let right=X>diagonal
     let t=(X-(right?diagonal:lo))/max(.0000001,right?hi-diagonal:diagonal-lo)
     // The torso index order is A,A+1,B+1 then A,B+1,B.
     function read15(field,size,channel){
      const left=field[size*a+channel],bottom=field[size*b+channel]
      const far=field[size*(b+1)+channel],near=field[size*(a+1)+channel]
      return right?(1-f)*(left+(near-left)*t)+f*far:(1-f)*left+f*(bottom+(far-bottom)*t)
     }
     return [read15(Vtx,3,1),read15(Vtx,3,2),read15(uv,2,0),read15(uv,2,1)]
    }
   }
