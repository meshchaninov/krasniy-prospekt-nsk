{
 const portrait=read('resident57.js').replace('PORTRAIT57','data:image/png;base64,'+fs.readFileSync('portrait57.png').toString('base64'))
 sub('const cityLife=(()=>{',portrait+'\nlet resident57\nconst cityLife=(()=>{')
 sub('const activity=mode==="vendor"?0:', 'const activity=mode==="resident57"||mode==="vendor"?0:')
 sub('const restPack=!activity&&index%4===1','const restPack=mode==="resident57"?1:!activity&&index%4===1')
 sub('const alt=casting50?casting50[1]>=8:', 'const alt=mode==="resident57"?false:casting50?casting50[1]>=8:')
 sub('if(mode!=="vendor"&&!activity&&(idx%4===1||idx%11===0)){','if(mode==="resident57"||mode!=="vendor"&&!activity&&(idx%4===1||idx%11===0)){')
 sub('let c=idx%11===0?0x483426:', 'let c=mode==="resident57"?0x242326:idx%11===0?0x483426:')
 sub('const outfit50=roster50[actor]', 'const outfit50=actor===residentIndex57?[0,0,0,0x1e2023,0x2b2a2b,0]:roster50[actor]')
 sub('const count17=new Uint16Array(16)','let residentIndex57=-1\n const count17=new Uint16Array(16)')
 sub(' const bodies35=new Map(outfits30)',` // Keep the other residents' identities and phase offsets stable.
 {
   const p=data.buildings[7].p.slice().reverse(),e=edge(p[5],p[6])
   const route=[[5.9,2.14],[13.45,2.36],[18.82,2.18],[24.94,2.11],[32.4,2.15],[38.07,2.4]].map(([u,d])=>{
     const q=e.p(u,d)
     return [q.x,q.z]
   })
   residentIndex57=citizens.length
   add(0,route,.237,1.268,0,'resident57')
   resident57=citizens.at(-1)
 }
 const bodies35=new Map(outfits30)`)
 sub(' const outfits30=new Map()', ' const lapel57=[]\n const outfits30=new Map()')
 sub(' let up=hoody?5:0',' if(identity===0)lapel57.push(Vtx.length/3)\n let up=hoody?5:0')
 sub(' surface([[383,54,26]', ' if(identity===0)lapel57.push(Vtx.length/3)\n surface([[383,54,26]')
 sub('compactCrowd35(citizens,bodies35)\n','compactCrowd35(citizens,bodies35)\n fitResident57(resident57,lapel57)\n')
 sub('pole.set(s*(.534+.039*relax+.059*tug+.036*lean),-1,-.17+.088*twist+.09*walk)',`if(c.update57)pole.set(s*(.239+.027*relax),-1,-.394+.045*twist+.046*walk)
     else pole.set(s*(.534+.039*relax+.059*tug+.036*lean),-1,-.17+.088*twist+.09*walk)`)
 sub('target.z+=.024\n     axis.set(.005*s','target.z+=c.update57?.029:.024\n     axis.set(.005*s')
 sub('const search=sin(v*.243+index','if(c.update57)c.update57(distance)\n const search=sin(v*.243+index')
 sub('return53?(return53.press?', 'return53?(return53.resident?min(72,max(32,2*Math.atan(.255/aspect)*180/PI)):return53.press?')
 sub('function visit53(coffee=false,press=false){',`function observer58(m){
 // Test the line of sight at eye height as well as the camera position.
 for(const r of [1.96,1.54,1.19,1.02])for(const delta of [-.12,.15,-.39,.43,-.74,.83,-1.08,1.16]){
   const a=m.angle+delta,s=sin(a),c=cos(a)
   const X=m.x+r*s,Z=m.z+r*c
   if(!clear(X,Z)||!clear(m.x+.63*r*s,m.z+.63*r*c))continue
   if(walkerBounds10.some(other=>{
     if(other===resident57||other.motion.hidden)return false
     const u=other.motion.x-m.x,v=other.motion.z-m.z
     const t=clamp(u*s+v*c,0,r)
     return (u-s*t)**2+(v-c*t)**2<.358
   }))continue
   return [a,r]
 }
 return [m.angle,1]
}
function visit53(coffee=false,press=false,resident=false){`)
 sub('return53={state,x,z,yaw,pitch,fly,coffee,press}','return53={state,x,z,yaw,pitch,fly,coffee,press,resident}')
 sub("  menu('photo');cut53()",`  if(resident){
    const m=resident57.motion
    const [angle,dist]=observer58(m)
    yaw=angle
    x=m.x+dist*sin(yaw);z=m.z+dist*cos(yaw)
    fly=m.y+1.639-level(x,z)-1.7
    pitch=-.13
  }
  menu('photo');cut53()`)
 sub("c==='KeyJ'||c==='KeyK'", "c==='KeyH'||c==='KeyJ'||c==='KeyK'")
 sub("visit53(c==='KeyK',c==='KeyJ');return","visit53(c==='KeyK',c==='KeyJ',c==='KeyH');return")
 sub("if(location.hash==='#press'&&state==='menu')visit53(false,true)","if(location.hash==='#press'&&state==='menu')visit53(false,true)\n  if(location.hash==='#resident'&&state==='menu')visit53(false,false,true)")
}
