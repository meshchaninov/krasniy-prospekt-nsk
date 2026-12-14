   // Resting cascade. The outer two fingers fold more than the index. The
   // three phalanges flex independently toward the palm, preserving length.
   const hand=rows=>rows.map(([x,y,z,r,h])=>[side*x,y,z,r,h])
   const bias=.65+.31*sin(identity*3.79+side*1.93)
   digit(hand([[0,16,0,22,26],[0,0,0,22,27],[0,-17,2,20,27],[1,-31,5,19,30],[2,-48,9,18.9,33],[3,-64,9,17.6,36],[3,-76,9,15.9,35],[2,-84,9,12.7,32],[-1,-90,10,7,25],[-3,-94,10,2,16]]),true)
   for(let j=0;j<4;j++){
    const z=32.3-15.69*j,r=[.978,1.043,.967,.835][j]
    const base=[-86,-88,-86,-81][j],a=.142+.084*j+.306*bias
    const b=a+.311+.304*bias+.088*j,d=b+.361+.11*bias
    const segment=(p,m,t,h)=>[p[0]-sin(t)*m,p[1]-cos(t)*m,p[2]+(.13-j*.164)*m*.048,h*r]
    let proximal=[4,base,z,9.81*r],l=[33,37,34,27][j],m=[21,23,21,17][j],n=[15.6,17,16,13][j]
    let knuckle=segment(proximal,l,a,8.49)
    let bend=segment(knuckle,m,b,7.33)
    digit(hand([[4,-71,z*.88+1,10.04*r],proximal,segment(proximal,l*.27,a*.83,9.43),segment(proximal,l*.75,a,8.46),knuckle,
     segment(knuckle,m*.54,b,7.68),bend,segment(bend,n*.44,d,6.81),segment(bend,n*.84,d,4.78),segment(bend,n,d,.71)]))
   }
   digit(hand([[-4,-28,12,13],[-7,-46,22,16],[-12,-57,31,15],[-18,-67,38,12.23],[-24,-76,41,10.74],[-28,-86,41,9.41],[-30,-92,39,8.04],[-31,-97,36,6.1],[-31,-100,34,.81]]),false,true,true)
