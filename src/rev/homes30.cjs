{
 sub('function building(B,i){',read('homes30.js')+'\nfunction building(B,i){')
 sub('  if(i===15&&id>=3&&id<=5){',`  if(i===7&&id>=5&&id<=7){
    e.west30=id
    westEaves30(e,h,ground,step)
  }
  if(i===15&&id>=3&&id<=5){`)
 sub(' bar(pt(h-.61),pt(h-.3,.408),.085,0x807c74,metal,1)',` if(e.west30){
  bar(pt(h-.61),pt(h-.21,.663),.089,0x8b8983,metal,1)
  bar(pt(h-.21,.663),pt(h+.055,.717),.103,0x777b7c,metal,1)
  bar(pt(h-.107,.682),pt(h+.078,.717),.127,0x545558,metal,1)
 }else bar(pt(h-.61),pt(h-.3,.408),.085,0x807c74,metal,1)`)
 sub('b(j,h-.557,.245,.151,.235,.309,0xb5ac9e,mat,1)',`if(e.west30)b(j,h-.508,.296,.21,.318,.37,0xc7bfae,mat,1)
  else b(j,h-.557,.245,.151,.235,.309,0xb5ac9e,mat,1)`)
 sub('   let patina=C(clr).multiplyScalar(.926+.112*R())',`   let patina=C(clr).multiplyScalar(.926+.112*R())
   if(e.west30){
    // The grouped tint belongs to the stack of rooms and the uneven
    // patches to each storey. Do not advance the city random stream.
    const t=(floor(j/3)*5+id*7)%9
    patina=C(id===5?0xffead5:id===6?0xfff2de:0xf5ecd8).multiplyScalar((accent?1.06:1.19)+.023*t)
   }`)
 sub('    panel(x-w/2,y,z,wd,step,tone,render,[.94,.79,.85,.96])',`    const lot30=e.west30?(Math.imul((id*113+j*29+k*997),0x45d9f3b)>>>10)%997:0
    if(e.west30){
     // Integrate the broad shadow of the eaves, recessed piers and
     // overhanging balcony decks into the coarse mineral finish.
     tone.multiplyScalar(.94+.012*(lot30%11))
     if(lot30%17===0)tone.lerp(C(0xddddcf),.4)
     const shade=k===5?.394:k===3?.562:accent?.735:.865
     const lower=k===0?.73:k===4?.84:.931
     panel(x-w/2,y,z,wd,step,tone,render,[lower,.69,.711*shade,shade])
     panel(x+ww/2,y,z,wd,step,tone,render,[.681,lower,shade,shade*.697])
     panel(x-ww/2,y,z,ww,bottom,tone,render,[lower,lower,.512,.548])
     panel(x-ww/2,Y+wh/2,z,ww,step-bottom-wh,tone,render,[.847,.86,shade*.903,shade*.918])
    }else{
    panel(x-w/2,y,z,wd,step,tone,render,[.94,.79,.85,.96])`)
 sub('    if(near||detail)recess(x,Y,z,ww,wh,z-d,tone)',`    }
    if(near||detail)recess(x,Y,z,ww,wh,z-d,tone)`)
 sub('    panel(x-.04+(R()<.32?.144:0),Y-wh*.5,g+.017,.065,wh,trim,office)',`    if(e.west30){
     R()
     westBay30(e,k,x,y,w,z,ww,wh,Y,g,accent,open,trim,lot30)
    }else{
    panel(x-.04+(R()<.32?.144:0),Y-wh*.5,g+.017,.065,wh,trim,office)`)
 sub('    if(i===17&&id<=4)officeRear18',`    }
    if(i===17&&id<=4)officeRear18`)
 sub('    if(!open&&!officeB&&detail&&mid.length()<197&&ww>1.14)secondarySash',`    if(!open&&!officeB&&detail&&mid.length()<197&&ww>1.14&&(!e.west30||lot30%5===0))secondarySash`)
 // Use the second UV interval as a tag. The reflected image, room index
 // and metric depth are untouched. A blind is placed inside the panes.
 sub('  quad(x,y,z,w,h,windowGlass,tint,[lo,inset,hi,1-inset]',`  const tag30=e.west30&&id<12&&y>4.65?2:0
  quad(x,y,z,w,h,windowGlass,tint,[lo+tag30,inset,hi+tag30,1-inset]`)
 sub('const vary=\'varying vec2 pane; varying vec4 desc;',`const vary='varying float bay30; varying vec2 pane; varying vec4 desc;`)
 sub(' pane=uv;desc=opening;',` bay30=step(1.5,uv.x);
 pane=uv-vec2(2.*bay30,0.);desc=opening;`)
 sub('  float seal16=min(pane16.x,1.-pane16.x);',`  if(bay30>.5){
   vec2 q30=pane+offset*(.067+.055*sheetKey.x);
   float t30=sheetKey.z;
   vec3 ash30=mix(vec3(.78,.882,1.11),vec3(1.09,.945,.73),sheetKey.y);
   float level30=.32+1.65*sheetKey.x;
   insideLight*=ash30*level30;
   if(t30>.645){
    float edge30=q30.y-.85+1.87*(t30-.645)+.009*q30.x;
    float width30=max(.003,.53*fwidth(q30.y));
    float shade30=smoothstep(-width30,width30,edge30);
    float pleat30=.109*sin(257.*q30.y)*(1.-smoothstep(.003,.015,width30));
    float seam30=1.-smoothstep(.009,.017+width30,abs(edge30));
    insideLight=mix(insideLight,ash30*(.299+.23*sheetKey.y+pleat30-.118*seam30),shade30);
   }
  }
  float seal16=min(pane16.x,1.-pane16.x);`)
}
