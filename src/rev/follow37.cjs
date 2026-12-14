{
 sub('     g.red=false','     g.red=false;g.waiting=false')
 sub('if(back>1.15||front>38)continue','if(back>1.15||front>49)continue;g.waiting=true')
 sub('if(gate.holder===v&&front<14)arrival-=alreadyIn?2:4','if(gate.holder===v&&front<max(17,v.speed*(.88+v.speed/4.7)))arrival-=alreadyIn?2:15')
 sub('if(chosen)for(let g of gate)g.red=chosen!==g','for(let g of gate){g.red=!!chosen&&chosen!==g;g.yieldTo=chosen===g&&gate.some(o=>o!==g&&o.waiting)?gate.holder:null}')
 sub('g.yieldTo=chosen===g&&gate.some(o=>o!==g&&o.waiting)?gate.holder:null',`const contested=chosen===g&&gate.some(o=>o!==g&&o.waiting)
      if(!contested)g.committed=null
      else if(!g.committed){
       // A second driver already crossing the point of no return
       // clears the intersection before the queue yields.
       g.committed=new Set()
       for(const u of g.path.users){
        let gap=g.start-u.at-u.bound.l
        if(u.at-u.bound.l<g.end&&gap<2.2+u.speed*(.86+u.speed/4.35))g.committed.add(u)
       }
      }
      g.yieldTo=contested?gate.holder:null`)
 sub('gate.holder===v&&front<max','(gate.holder===v||g.committed?.has(v))&&front<max')
 sub(' function tick(dt,t,walker){',` // A vehicle initially spawned in a queue should already be braking.
 arbitrate()
 for(let v of moving)for(let g of v.path.gates){
   const d=g.start-v.at-v.bound.l
   if(d>=0&&d<34&&g.red){
     v.speed=min(v.speed,sqrt(3.3*max(0,d-2)))
     if(!v.speed)v.braking=true
   }
 }
 function tick(dt,t,walker){`)
 sub('let target=cap,free=200,hard=200','let target=cap,free=200,hard=200')
 sub('target=min(target,sqrt(s2*s2+5.22*ds),s2+ds*.78)',`const decel=v.bus?1.84:2.32,lead=decel*.64
     target=min(target,sqrt((s2+lead)**2+2*decel*ds)-lead,s2+ds*.93)`)
 sub('if(d>-.08&&d<52){','if(d>-.08&&d<66){')
 sub('if(blocked||h>=30&&!(h<32&&d<s*.61+s*s/8))slow(d,0,.85)',`// Choose once during flashing green. Re-evaluating a braking
      // driver's shrinking distance on amber causes an unsafe restart.
      if(h<27)v.stop37=null
      if(h>=27&&h<32&&v.stop37!==stop){
        let speed=min(s,r.cruise(v.at+s*1.35,v.bus))
        if(d>max(0,31.38-h)*speed&&d>s*.47+s*s/7.28)v.stop37=stop
      }
      if(blocked||h>=32||v.stop37===stop)slow(d,0,1.17)`)
 sub('for(let gate of r.gates)if(gate.red){','for(let gate of r.gates)if(gate.red||gate.yieldTo&&gate.yieldTo!==v&&gate.yieldTo.at>v.at&&!gate.committed.has(v)){')
 sub('let wanted=clamp((target-s)*2.1,-4.33,v.bus?1.66:2.35)',`let wanted=clamp((target-s)*2.1,-4.33,v.bus?1.51:1.97+.32*sin(v.serial*4.6))
   if(s<.06&&target<.075){v.acc=0;wanted=0}`)
 sub('v.vel=max(0,min(s+dt*v.acc,dt&&hard<10?max(0,hard/dt):100))','v.vel=s<.06&&target<.075?0:max(0,min(s+dt*v.acc,dt&&hard<10?max(0,hard/dt):100))')
 sub('j===on?3.5:1','j===on?(h>=27&&h<30&&h%1>.56?.085:3.5):1')
}
