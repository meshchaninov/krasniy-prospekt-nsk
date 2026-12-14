{
 // Give the armhole and inside of a fitted sleeve a common allowance.
 // The crease belongs to both panels. Refit in the bind mesh before
 // tracing the seam and before producing either index buffer.
 sub(" if(region==='body'&&bone===1){\n  // Hems, armholes",` if(region==='body'&&bone===1){
  const ease34=step(width,.991,1.116)
  const side34=abs(d)**5
  const axilla34=step(py,155,205)*(1-step(py,220,267))
  const waist34=step(py,belt-57,belt-23)*(1-step(py,belt-9,belt+6))
  xx-=d*side34*((.43+2.72*ease34)*axilla34+1.33*waist34*ease34)
  // Hems, armholes`)
 sub(" if(region==='arm'&&py>=215){",` if(region==='arm'&&py>=215){
   const inside31=max(0,-sign*d)
   const ease34=step(width,.991,1.116)
   const upper34=1-step(py,216,255)
   const wrist34=step(py,281,329)*(1-step(py,335,355))
   xx+=sign*inside31**1.53*((.37+1.76*ease34)*upper34+1.22*wrist34)
   zz+=f*inside31*(.55*upper34*ease34+.26*wrist34)
 }
 if(region==='arm'&&py>=215){`)
}
