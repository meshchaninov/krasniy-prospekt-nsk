 // Lighter chips in the splash zone. Leave the main line of foot traffic clear.
 for(const [x,z,a] of runoffSites){
 let bus=x===69||x===89||x===1,d=bus?2:2.91,{p}=wall(x,z,a)
 for(let j of [-1,1]){
 const focus=range(2.79,4.63)*j
 for(let k=0;k<47;k++){
 const pt=p(focus+range(-1.36,1.24),d+.1+range(-.67,1.82)*rnd())
 if(!walks.some(P=>inside(pt.x,pt.z,P))) continue
 const r=.003+.014*rnd()**3.74
 instance(gritGeo,mat,pt.x,.1714,pt.z,r,.001+r*.27,r*range(.45,1.54),pick([0x786252,0x544c3d,0x9f947e,0x463e37,0xc8b99c]),range(0,TAU),2)
 }
 if(j===1&&bus){
 const o=p(focus+.215,d-.11)
 discarded(o.x,o.z,range(0,PI),range(.55,.88))
 }
 }
 }

