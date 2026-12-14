sub(" // Independent front and back shells share the same seam.",read('sew29.js')+"\n // Independent front and back shells share the same seam.")
sub("function surface(rows,bone,region='body',sign=1,steps=10){",`function surface(rows,bone,region='body',sign=1,steps=10){
 let join29=-1
 if(region==='arm'){
   join29=rows.findIndex(r=>r[0]===216)
   // Extra rings at the seam resolve both its rolled edge and inset.
   const bands=[[.898,1],[.802,1],[.71,1],[.627,1],[.55,1],[.48,1],[.414,1],[.341,1],[.258,1],[.194,1],[.126,1],[.082,1],[.058,1.011],[.044,1.094],[.029,.914],[.016,.692],[0,.68]]
   rows=rows.slice(0,join29+1).concat(bands.map(([t,g])=>[144+72*t,20,25,79,0,g,t]))
 }`)
sub(" let a=(j/steps-.5)*PI+back*PI,d=sin(a),f=cos(a)"," const py29=py;let attach29=null\n let a=(j/steps-.5)*PI+back*PI,d=sin(a),f=cos(a)")
sub(" let tx=xx*.91,ty=py",` if(join29>=0&&row>join29){
    const t=rows[row][6],ref=(start+join29*(steps+1)+j)*3
    attach29=setIn29(sign,d,f,back,t,ref,shade)
    xx=attach29.x;zz=attach29.z;py=attach29.y
    off=20*d
 }
 let tx=xx*.91,ty=py`)
sub(" let shadow=shade*(.94+.06*abs(f))"," let shadow=(attach29?attach29.light:shade)*(.94+.06*abs(f))")
sub(" if(region==='arm'&&py<185){",` if(attach29){
   const h=attach29.weight
   ids.push(1,bone,0,0);weights.push(1-h,h,0,0)
   py=py29
 }else if(region==='arm'&&py<185){`)
