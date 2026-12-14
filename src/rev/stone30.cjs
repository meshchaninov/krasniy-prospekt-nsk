{
 // Reconnect shading across storeys and corners without changing the
 // room or shop sequence. General lighting has to match at every edge.
 const start=s.indexOf('    if(e.west30){\n     // Integrate')
 const end=s.indexOf('    }else{\n    panel(x-w/2,y,z,wd,step,tone',start)
 if(start<0||end<start)throw Error('west wall')
 sub(s.slice(start,end),`    if(e.west30){
     const X=x-w/2,L=x-ww/2,T=bottom+wh
     const sunken=accent?.83:1
     const c=C(id===5?0xf4e1cc:id===6?0xfff4df:0xefe9d9).multiplyScalar(1.325*sunken)
     const s1=k===5?.326:k===3?.628:k===0?.73:.955
     const s0=k===0?.719:k===4?.628:k===1?.73:.955
     // One smooth field over the entire elevation, including window corners.
     function shade(u,v){
      const H=y+v
      let a=.923+.061*sin(.434*u+.15*H)+.057*cos(.182*u-.362*H)
      if(k<2||k===4)if(v<.22)a*=1-(1-s0)*(1-v/.22)
      if(k===5)a*=1-.634*max(0,1-(step-v)/1.27)
      else if(k===3||k===0)a*=1-(1-s1)*max(0,1-(step-v)/.41)
      return a
     }
     function patch(a,v,W,H,b0=1,b1=1,t1=1,t0=1){
      const c0=shade(a,v),c1=shade(a+W,v),d1=shade(a+W,v+H),d0=shade(a,v+H)
      panel(a,y+v,z,W,H,c,render,[b0*c0,b1*c1,t1*d1,t0*d0])
     }
     const g1=open?.604:.97,g2=open?.62:.97
     for(const [a,l,r] of [[X,1,g1],[L+ww,g1,1]]){
      patch(a,0,wd,bottom,1,1,r,l)
      patch(a,bottom,wd,wh,l,r,r===1?1:g2,l===1?1:g2)
      patch(a,T,wd,step-T,l===1?1:g2,r===1?1:g2,1,1)
     }
     const runoff=.53+.055*(lot30%4)
     const depth=bottom*(.53+.045*(lot30%7))
     patch(L,0,ww,bottom-depth,1,1,.98,.98)
     patch(L,bottom-depth,ww,depth,.98,.98,runoff*.89,runoff)
     patch(L,T,ww,step-T,g2,g2,open?.745:1,open?.745:1)
     // Folded drip flashing and the return at the outside of the sill.
     if(!open){
      const end=L+ww+.09,begin=L-.09,rise=y+bottom-.054
      const zinc=lot30%4===1?0x928476:lot30%4===2?0xaba7a0:0xbdb8aa
      e.face(metal,[[begin,rise,z+.304],[end,rise,z+.304],[end,rise+.061,z+.044],[begin,rise+.061,z+.044]],zinc)
      panel(begin,rise-.047,z+.305,end-begin,.047,zinc,office,[.53,.54,1,1])
      panel(begin,rise-.066,z+.293,end-begin,.019,0x4b433c,office)
     }
`)
 sub(' bar(pt(.42),pt(h-.61),.077,0x807c74,metal,1)\n if(e.west30){',` if(!e.west30)bar(pt(.42),pt(h-.61),.077,0x807c74,metal,1)
 if(e.west30){
  // Upper pier centres and the piers between shops need not align.
  // Run the offset across the solid band above the arcades.
  const pitch=e.len/Math.round(e.len/3.48)
  const U=clamp(Math.round(u/pitch)*pitch,.187,e.len-.187)
  bar(pt(.42),pt(4.43),.077,0x807c74,metal,1)
  bar(pt(4.43),pt(4.66,.458),.083,0x7d7a72,metal,1)
  const lower=pt(4.66,.458)
  u=U;s=.321
  bar(lower,pt(5.214,.458),.081,0x77766e,metal,1)
  bar(pt(5.214,.458),pt(5.467),.081,0x736f69,metal,1)
  bar(pt(5.467),pt(h-.61),.077,0x807c74,metal,1)`)
 sub(' let s=.235\n let pt=(y,z=s)=>p(u,z,y)',' const basePier30=u\n let s=.235\n let pt=(y,z=s)=>p(u,z,y)')
 sub(' bar(pt(.42),pt(.27,.478),.084,0x79756f,metal,1)',` const upper30=u
 u=basePier30;s=.235
 bar(pt(.42),pt(.27,.478),.084,0x79756f,metal,1)`)
 sub('  b(u,y,.093,.083,.067,.231,0x484640,metal,2)',`  if(e.west30&&y>5.46){u=upper30;s=.321}
  b(u,y,e.west30?s*.44:.093,.083,.067,e.west30?s*.98:.231,0x484640,metal,2)`)
 sub('let drop=R()*.41+.086, z=.32+R()*.061','let drop=R()*(e.west30?.122:.41)+.086, z=(e.west30?.195:.32)+R()*.061')
}
