sub('function lift(p,a,width,height){','function lift(p,a,width,height,rainGlass25=false){')
sub('w.area+=width*height','w.area+=width*height;if(rainGlass25)w.rainGlass25=true')
sub('streetMirror.lift(p(u+w*.5,s,v+h*.5),a,w,h)','streetMirror.lift(p(u+w*.5,s,v+h*.5),a,w,h,m.userData.tint25)')
sub('if(elevated)score*=.54*(1-T.MathUtils.smoothstep(len,46,87))',`if(f.rainGlass25)score*=1.85*(1-T.MathUtils.smoothstep(len,64,85))
     else if(elevated)score*=.54*(1-T.MathUtils.smoothstep(len,46,87))`)
sub('  vec3 knee19=max(vec3(0.),outgoingLight-1.044);',`  #ifdef SPANDREL25
  // Spectrally selective coating. Keep the view-dependent incident
  // field and warm side lighting, drop the direct view of the slab.
  vec3 enamel25=vec3(.848,1.032,.931)*mix(vec3(1.),tint10,.26);
  float w25=smoothstep(.016,.22,v10);
  vec3 sky25=heavens*enamel25*(.213+.378*w25)+vec3(.023,.038,.038);
  vec3 planar25=incident*enamel25*1.58+outgoingLight*.087;
  outgoingLight=mix(sky25,planar25,amount)*corner;
  diffuseColor.a=clamp((.563+.294*edgeF)*(.968+.062*sheetKey.z),.49,.85);
  #endif
  vec3 knee19=max(vec3(0.),outgoingLight-1.044);`)
sub('function centre25(e,id,pts,h,plate){',`const curtain25=tintedRibbon.clone()
curtain25.userData.tint25=true
curtain25.defines={...curtain25.defines,SPANDREL25:1}
streetMirror.reflectors.set(curtain25,'ribbon')
function centre25(e,id,pts,h,plate){`)
sub('W,1.441,col,tintedRibbon','W,1.441,col,curtain25')
sub('if(i%4!==3&&k===4)b(x,12.332,-.324,W*.762,.025,.115,0xd6ecf1,light,1)','if(i%4!==3&&k===4)b(x,12.332,-.324,W*.62,.024,.105,0x788381,light,1)')
sub('function centre25(e,id,pts,h,plate){',read('stalls25.js')+'\nfunction centre25(e,id,pts,h,plate){')

