  if(glass)for(let i=0;i<count;i++)b[i*3+2]=id<6?1+floor(i*4/count):0
  else if(id<6&&lod<2){
   // Both hood and front apron end in the same hem, but their tessellation
   // and winding differ. Roll the final strip onto a shared curved tangent.
   const end13=models[id].L*.5-.254,half13=models[id].W*.5-.132
   for(let i=0;i<count;i++){
    let q=3*i
    if(b[q+2]!==1||uv[2*i+1]!==1||p[q+2]<end13||p[q+1]<.489)continue
    let ratio13=p[q]/half13,side13=Math.sign(a[q+1])
    let w13=(1-T.MathUtils.smoothstep(abs(ratio13),.815,.991))*.873
    if(w13===0)continue
    let x13=a[q]*(1-w13)+w13*side13*(.17*ratio13+.22*ratio13**5)
    let y13=a[q+1]*(1-w13)+w13*side13*.897
    let z13=a[q+2]*(1-w13)+w13*side13*.442
    let r13=1/hypot(x13,y13,z13)
    a[q]=x13*r13;a[q+1]=y13*r13;a[q+2]=z13*r13
    // Fractional finish marks identify the seam on the two opposing faces.
    b[q+2]=1+.22*w13
   }
  }
