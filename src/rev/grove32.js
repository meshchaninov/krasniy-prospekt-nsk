 // A curled poplar blade follows a single scanned leaflet in slot 14.
 // Six vertices keep the petiole anchored during both the wind and depth
 // pass. Hang the tip below the midrib without rotating the parent shoot.
 function buds32(leaves,root,angle,tone,count){
   const phase=2.51*root.y+5.62*root.x+4.67*root.z
   for(let i=0;i<count;i++){
     const a=angle+(i%2?-1:1)*(.563+i*.526)+.392*sin(phase+4.47*i)
     const lean=sin(phase+1.977*i)
     const d=H(a,.77*lean-.139).normalize()
     const r=across(d).applyAxisAngle(d,.79*cos(phase*2.17+i))
     const n=V().crossVectors(r,d).normalize()
     if(n.y<0)n.negate()
     const L=.164+.042*cos(phase+3.66*i),W=L*(.307+.055*lean)
     const curl=L*(.26+.264*sin(i+phase)),k=leaves.k.length
     const c=color(1.426,.997,.623).multiplyScalar(tone*(1.+.332*lean))
     for(let j=0;j<6;j++){
       const t=j===0?0:j===3?1:j===5?.512:j===1?.416:j===2?.73:.785
       const side=j===0||j===3?0:j<=2?1:-1
       const w=side*(t>.64?.611:1)
       const p=root.clone().addScaledVector(d,t*L).addScaledVector(r,w*W)
       p.addScaledVector(n,-abs(w)*W*(.339+lean*.136))
       p.y+=.129*L*sin(PI*t)-t*t*curl
       const norm=n.clone().addScaledVector(r,side*.351).addScaledVector(d,.79*t-.214).normalize()
       const lit=c.clone().multiplyScalar(j?.817+.39*t+.108*w:.35)
       leaves.pt(p,norm,lit,(622.-80.*t-2.6*w)/2048.,(311.+7.35*t-24.*w)/2048.,t*.313)
     }
     leaves.i.push(k,k+1,k+5,k+1,k+2,k+5,k+2,k+4,k+5,k+2,k+3,k+4)
   }
 }
