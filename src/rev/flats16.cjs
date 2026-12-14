sub(' vec2 drops=pane*desc.zw;',read('venetian16.glsl.js')+'\n vec2 drops=pane*desc.zw;')
sub('width,h,floor(12*R()),.247,0xacaeaa','width,h,floor(12*R()),sash16===3?.248:.247,0xacaeaa')
sub('const office=standard(0xd1d8db,.29,.38,{vertexColors:true})',`const office=standard(0xd1d8db,.39,.28,{vertexColors:true})
office.onBeforeCompile=s=>{
  // Fitted joinery and faded enamel have broader, dimmer highlights than the panes.
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',\`
    vec3 glint16=reflectedLight.directSpecular;
    outgoingLight-=glint16*(1.-1./(1.+glint16.r*1.18));
    #include <opaque_fragment>\`)
}`)
sub(' b(x,y+.98,lip,width+.081',` // A separate hash preserves the order of the building and traffic generators.
 const tag16=p(x,lip,y)
 const h16=abs(Math.trunc(sin(tag16.x*98.071+y*139.311+tag16.z*107.212)*1498051))
 if(model===1&&!closed&&h16%7===1)fill=false
 if(fill&&h16%6===2)panel=[0x81898c,0x69635e,0x837461,0x6c7673][Math.floor(h16/6)%4]
 const sash16=closed&&h16%10<3?3:4
 const timber16=closed&&h16%6===0
 if(timber16)raf=h16%4===0?0x705243:0x897665
 if(closed&&h16%3===2)raf=0xd5d6d4
 b(x,y+.98,lip,width+.081`)
sub('  for(let j=0;j<18;j++)e.panel(x+(j-8.5)*width/18,y+.112,lip+.021,.019,.8,C(panel).multiplyScalar(.77),office)',`  if(h16%9===0||h16%9===1){
    // Painted lap joints and returned sill flashings
    for(let j=1;j<7;j++)e.panel(x-width*.499,y+.117+.119*j,lip+.012,width*.998,.015,C(panel).multiplyScalar(.49),office)
  }else{
    const n=12+(h16%5)*2
    for(let j=0;j<n;j++)e.panel(x+(j+.5-n/2)*width/n,y+.112,lip+.014,.016,.819,C(panel).multiplyScalar(.54),office)
  }
  b(x,y+.111,lip+.006,width+.033,.047,.073,0x635d54,mat,1)
  if(h16%4===3)for(let s of [-1,1])e.panel(x+s*(width*.5-.088),y+.144,lip+.021,.036,.821,0x6f6d69,office)
  // A few runs of fabric over an open rail
  if(!closed&&h16%7===0){
   const u=x+width*(h16%3-1)*.172
   const fabric=[0x806155,0x687882,0xb1a295,0x605c65][h16%4]
   b(u,y+.831,lip+.069,.647,.38,.033,fabric,mat,1)
   b(u,y+1.016,lip,.649,.032,.162,fabric,mat,1)
   for(let j=0;j<2;j++)e.panel(u-.321,y+.67+.046*j,lip+.088,.642,.019,0xc9c5b4,office)
  }`)
sub('for(let j=0;j<=4;j++)b(x+(j-2)*width*.25,y+1+h*.5,lip,.053,h,.103,raf,metal,1)',`for(let j=0;j<=sash16;j++)b(x+(j/sash16-.5)*width,y+1+h*.5,lip,timber16?.073:.056,h,.103,raf,metal,1)
  b(x,y+1.027,lip+.011,width+.082,.065,.143,raf,metal,1)
  for(let side of [-1,1]){
    b(x+side*.51*width,y+1+h*.5,z+D*.49,.032,h,.046,raf,metal,1)
    b(x+side*.504*width,y+H-.35,z+D*.5,.047,.045,D,raf,metal,1)
  }`)
sub('b(x,y+H-.39,lip,width,.038,.076,raf,metal,1)','if(h16%4!==0)b(x,y+H-(timber16?.51:.39),lip,width,.044,.076,raf,metal,1)')

