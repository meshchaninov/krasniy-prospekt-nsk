{
 // Continuous inner closure and folded pans across the compound corners.
 // The cladding previously ended at s=.147 behind the fascia, the piers at
 // .119 and the centre mullion at -.16, exposing sky at street grazing angles.
 sub('for(let k=0;k<10;k++)bookWindows(e,k,spine,idx)',`
   panel(-.52,4.635,-.45,len+1.04,35.03,0x17191d,bookSkin)
   if(spine){
     for(let side of [-1,1]){
       const x=side<0?0:len
       b(x,22.19,-.153,.14,34.91,.611,0x656a6f,metal)
       b(x+.009*side,22.19,.154,.072,34.957,.039,0xb6b6b7,metal)
     }
   }
   for(let k=0;k<10;k++)bookWindows(e,k,spine,idx)`)
 sub('  const pitch=group/n\n  panel(j*group,upper',`  const pitch=group/n
  // Continuous shadow stop behind the head trim. The narrow flashing
  // covers the gap above half-piers at both ends of a group.
  b(x,upper+.019,-.122,group+.003,.042,.548,0x4c5053,metal)
  if(spine){
    b(x,y+.019,-.128,group+.007,.061,.586,0x515762,metal)
    panel(.029,upper-.059,-.042,len-.058,.071,0x313843,bookSkin)
    b(x,upper-.057,.062,group-.072,.021,.236,0x646972,metal)
  }else{
    for(let sign of [-1,1]){
      const center=x+sign*(group+clear)*.25
      b(center,y+wh*.5,-.14,(group-clear)*.5-.003,wh+.023,.479,0x656362,metal)
      panel(center-(group-clear)*.25,upper-.039,.127,(group-clear)*.5,.038,0x535453,bookSkin)
    }
  }
  panel(j*group,upper`)
 // A second rubber stop and a head return dim the outer strip.
 sub('const aluminum=0x969da2','const aluminum=0x868e93')
 sub('panel(u+.028,upper-.148,-.128,W-.056,.108,0x454d52,bookSkin,[.88,.81,.61,.63])',`panel(u+.028,upper-.148,-.128,W-.056,.108,0x3f454a,bookSkin,[.84,.81,.51,.54])
    panel(u+.038,upper-.164,-.109,W-.076,.017,0x76777a,bookSkin)`)
}
