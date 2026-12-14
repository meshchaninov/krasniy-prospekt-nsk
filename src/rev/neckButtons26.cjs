{
// Opaque shirt with an overlapped front, thread holes and a subtle
// shell edge. All dimensions follow this shirt's portrait scale.
sub("    seam(x0,x0,identity===6?222:154,belt-7,9,1.42)",`    if(identity!==4)seam(x0,x0,identity===6?222:154,belt-7,9,1.42)
    else {
     sewing15=true
     const placket26=y=>4.85-.012*(y-155)+.217*sin(y*.094)
     sew(7,24,(u,v)=>{
       const row=Math.round(7*u),y=141+(1-v)*(belt-148)
       const fading=step(y,141,154)
       let x=placket26(y)+(u-.5)*11.66
       let depth=[.21,.53,1.24,1.34,1.28,1.12,.89,.21][row]
       let light=[.82,.74,1.057,1.027,1,.914,1.037,.891][row]
       return [x,y,depth*fading+.14,1+(light-1)*fading]
     })
     for(const y of [151,172,205,236,266]){
      const x=placket26(y)
      // These discs close inward. A recessed centre leaves a raised
      // highlight around the outer edge of each shell button.
      sew(12,5,(u,v)=>{
       let j=Math.round(v*5),angle=u*TAU
       let rad=[2.78,2.16,2.05,1.79,1.41,.022][j]
       let depth=[1.36,1.59,2.24,2.59,2.31,2.29][j]
       let glow=[.38,.48,.83,1.13,.84,.98][j]
       return [x+cos(angle)*rad,y+sin(angle)*rad,depth,glow,0xc1bdb3]
      })
      for(let side of [-1,1]){
       sew(6,1,(u,v)=>{
        let a=u*TAU,r=.452*(1-v)
        return [x+.683*side+r*cos(a),y+.17*side+r*sin(a),2.425,1,0x504d48]
       })
      }
      sew(3,2,(u,v)=>[x+(2*u-1)*.718,y+.26*(u-v),2.467+.171*sin(u*PI),.98,0xebe9de])
     }
     sewing15=false
    }`)
}
