{
 sub(' function animate(c,t){',read('gait41.js')+'\n function animate(c,t){')
 // Let the weight settle over one leg between transfers. Different
 // walkers dwell on different sides rather than swaying at one rate.
 sub(' const bounce=walk*(10.4*cos(2*pulse-PI)-18.7)',` const tempo41=t*(.516+.119*cos(index*1.57))+offset*.41+.53*sin(.723*t+index)
 const load41=2*T.MathUtils.smoothstep(sin(tempo41)+.21*sin(.173*t+offset),-.613,.613)-1
 const transfer41=1-load41*load41
 const stance41=sin(pulse-.133)
 const bounce=walk*((8.59+.82*sin(index*1.93))*cos(2*pulse-PI-.235)-16.98
              +.68*sin(4*pulse+.47)+.65*sin(pulse+index))`)
 sub(' const shift=idle*(11*lean+8*sin(index*1.3321))-walk*12.7*sin(pulse-.108)',` const shift=idle*(16.2*load41+4.1*lean+5.2*sin(index*1.3321))-
    walk*((10.93+2.25*cos(index*1.23))*stance41+.87*sin(3*pulse-.63))`)
 sub(' b[0].position.set(k*shift,(338.7+bounce+idle*.49*breathe)*k,0)',` b[0].position.set(k*shift,(338.8+bounce+idle*(.53*breathe-.99*transfer41))*k,
    k*(idle*2.44*twist+walk*1.92*sin(2*pulse-.244)))`)
 sub(' b[0].rotation.set(0,hipTurn,.028*walk*sin(pulse+.14)+idle*.024*lean,\'YXZ\')',` b[0].rotation.set(0,hipTurn,.021*walk*sin(pulse+.14)+idle*(.029*load41+.009*lean),'YXZ')`)
 sub('+.11*wait+.04*breathe*idle','+.11*wait+.016*breathe*idle')
 sub(' const search=sin(v*.243+index+.5*sin(t*.317+index))',` // Let solo walkers hold a glance before returning their gaze.
 const inspect41=(1.-attention)*(1.-readPhone)*(.087*walk+.211*idle)
   *sin(index*1.91+floor((t+offset)/5.75)*2.47)
   *T.MathUtils.smoothstep((t+offset)%5.75,.39,.88)
   *(1-T.MathUtils.smoothstep((t+offset)%5.75,1.79,2.68))
 const search=sin(v*.243+index+.5*sin(t*.317+index))`)
 sub('const glance=clamp(.191*search+', 'const glance=clamp(inspect41+.143*search+')
 swap(' for(let j=0;j<2;j++){\n const n=3+j*6,f=(gait+j*.5)%1,side=j?1:-1',' // Palm and elbow trajectories are out of phase',`
 legs41(c,gait,cycleLength,walk,idle,load41,body12)
 for(let j=0;j<2;j++){
 const n=3+j*6,f=(gait+j*.5)%1,side=j?1:-1`)
}
