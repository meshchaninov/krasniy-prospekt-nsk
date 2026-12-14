   if(identity===1&&bone===1){
    // The photographed right zip starts at x=380, then runs off the
    // projected side of the jacket. Keep both seam samples on clean
    // fabric, with the main placket at x=416 and a little ease at the side.
    let spread15=.66*d+.34*(2*j/steps-1)*(back?-1:1)
    let inset15=step(py,144,177)*(1-step(py,291,318))
    let front15=5.46+28.11*spread15
    tx+=(front15-tx)*inset15
    ty=min(ty-(back?3.25:10.4)*step(py,288,belt),back?333:326)
   }
   if(identity===10&&bone===1&&!back){
    let clear15=step(py,213,233)*(1-step(py,303,327))
    tx*=1.-.11*clear15
   }
