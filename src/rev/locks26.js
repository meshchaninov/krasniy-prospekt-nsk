 // Ear-to-ear band. Length is measured along the actual skull rings so
 // the lower cut can run higher behind the pinna than at the nape.
 function crop26(u,v){
  const a=1.07+u*(TAU-2.14),d=sin(a),f=cos(a)
  const t=step(min(u,1-u),0,.19),rear=step(-f,.18,.89)
  const top=5+28*(1-t)+2.4*sin(7*a)
  const fleck=1.34*sin(13*a)+.79*sin(23*a+.46)+.92*sin(8*a)
  const cut=41+18*t+10*rear+fleck*(.31+.69*t)
  const y=top+(cut-top)*v
  const j=skull.findIndex(p=>p[0]<=y),p=skull[j-1],b=skull[j]
  const q=(p[0]-y)/(p[0]-b[0])
  const w=p[1]+(b[1]-p[1])*q,h=p[2]+(b[2]-p[2])*q
  const z=(p[4]||0)*(1-q)+(b[4]||0)*q
  const flow=a+.102*sin(3.2*v+.87*a)+.043*sin(7*a-4*v)
  const bend=.54*sin(12*flow)+.37*sin(19*flow+v)+.19*cos(26*flow)
  const high=sin(v*PI)
  const thin=step(v,.61,1)
  const thick=.29+high*(.994+.449*bend)-.49*thin-.181*(1-t)
  const gloss=1.52+.327*high*bend+.19*cos(8*a+v*2.43)+.57*(1-high)
  const nape=max(0,y-59)*.4*(1-step(f,-.59,.074))
  return [(w+thick)*d,y,z+(h+thick)*f+nape,gloss,u*.55,v]
 }
 // Short overlapping bundles grow out of the base shell and taper to a
 // narrow point. Only the foreground index buffer retains these patches.
 function locks26(){
  const count=receding?64:48
  for(let j=0;j<count;j++){
   const r=j%2,k=floor(j/2)
   const seed=j*2.3999632+look
   const root=(k+.49+.172*sin(seed*4.38))*2/count
   const width=(receding?.017:.021)*(.83+.36*sin(seed))
   const early=(receding?r?.56:.105:r?.418:.131)+.069*cos(2.13*seed)
   const last=(receding?r?1.036:.634:r?.887:.596)+.049*sin(1.91*seed)
   const twist=(receding?.021:.046)*(.46*sin(seed*3.68)+sin(7*root+.58*r))
   const lift=(receding?.55:1.05)*(.97+.24*cos(seed*4))
   patchHair(2,5,(u,v)=>{
    const t=early+(last-early)*v,lobe=sin(v*PI),tip=step(v,.41,1)
    const edge=u*2-1,rib=1-edge*edge
    const sweep=twist*(v+.28*lobe)
    let side=root+sweep+width*edge*(.64+.34*lobe-.58*tip)
    if(receding)side=clamp(side,.002,.998)
    const a=receding?1.07+side*(TAU-2.14):side*TAU
    const p=receding?crop26(side,t):tuft(side,t)
    const radius=lift*lobe*(.38+.62*rib)-.147*(1-v)-.14*abs(edge)+tip*.169
    p[0]+=sin(a)*radius
    p[2]+=cos(a)*radius
    p[1]-=radius*(1-t)*1.61
    p[3]*=.819+.205*rib+.105*sin(seed*7)
    return p
   },1,true)
  }
 }
