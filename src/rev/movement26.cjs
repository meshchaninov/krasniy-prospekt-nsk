swap('function freePath10(X,Z){','function move(dt){',read('glide26.js'))
swap(' let n=Math.ceil(dt*speed/.12)',' let s=hypot(vx,vz),old=step;',`
 const n=Math.ceil(dt*max(speed,hypot(vx,vz))/.12),x0=x,z0=z
 for(let i=0;i<n;i++)step26(dt/n)
 if(dt>0){vx=(x-x0)/dt;vz=(z-z0)/dt}`)
sub(' m.gx=ox;m.gz=oz',` m.guidex26=init?m.vx:(ox-m.gx)/dt
 m.guidez26=init?m.vz:(oz-m.gz)/dt
 m.gx=ox;m.gz=oz`)
sub('const player={free:false,vx:0,vz:0}',read('dodge26.js')+'\nconst player={free:false,vx:0,vz:0}')
sub(' player.x=cam.position.x;player.z=cam.position.z',` player.x=cam.position.x;player.z=cam.position.z
 player.vx=state==='walk'?vx:0;player.vz=state==='walk'?vz:0`)
sub("if(m.free&&state==='walk'&&abs(m.x-player.x)<2.5&&abs(m.z-player.z)<2.5)pairs.push(m,player,.86)",`if(m.free&&(state==='walk'||state==='menu')){
    yield26(c,dt,reset)
    if(abs(m.x-player.x)<1.6&&abs(m.z-player.z)<1.6)pairs.push(m,player,1.096-.41*m.lock)
  }else m.pass26=0`)
sub('pairs[a+2],dt,j===0&&!reset)','pairs[a+2],dt,j===0&&!reset&&pairs[a+1]!==player)')
