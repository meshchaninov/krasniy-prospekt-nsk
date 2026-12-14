 if(ox<27){
  // Smooth relief in atlas units. The bridge, brow and alae vary with each head.
  const rho=abs(off),fan=max(0,f)**3
  const bead=(x,y,w,h)=>exp(-(((rho-x)/w)**2)-(((v-y)/h)**2))
  xx*=1+(jowls11-1)*step(v,62,92)
  let nose=bridge11*(7.84*bead(0,60.5,5.3,4.4)+4.91*bead(0,52,3.7,9.1)+2.15*bead(4.22,62,2.31,2.28)-.81*bead(3.67,63.3,1.68,1.22))
  let mouth=1.12*bead(0,71,10.5,6.7)+.93*bead(3.5,70.23,4.81,1.63)+1.46*bead(0,75.1,7.62,2.2)-.67*bead(0,73,8.87,1.16)-.469*bead(0,67.8,1.1,1.92)
  let orbit11=1.41*bead(11.8,40.3,8.78,3.19)-3.65*bead(12.3,47.9,8.16,6.12)+1.08*bead(12.4,46.8,4.47,2.06)
  let cheek=2.41*bead(15,56,8,6.82)-.74*bead(17.5,70,5.99,8.56)
  let chin=3.44*bead(0,84.83,13.64,5.73)-.49*bead(0,78.6,10,1.3)
  zz+=fan*(orbit11+cheek+nose+mouth+chin)
 }
 }
