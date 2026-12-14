{
 sub("const pads61=[]",read("tactile61.js")+"\nconst pads61=[]")
 swap(" b(off,.181,i*.302,.294,.021,.294,"," function bins(x,z,a)", " addPad61(p,a,off,i,row)\n }}\n }}")
 sub("(.201-base)","(tip61-base)")
 sub("footprint12(x,.201,z,heading,w,h,base,end,k,fade,u,v,atan2(pad.s,pad.c),.147,pad.w)","footprint12(x,tip61,z,heading,w,h,base,end,k,fade,u,v,atan2(pad.s,pad.c),.147,pad.w)")
 sub("const gritGeo=new T.IcosahedronGeometry(1,0)",read("gravel61.js")+"\nconst gritGeo=new T.IcosahedronGeometry(1,0)")
 sub("instance(gritGeo,skin,v.x,.181,v.z,.036,.019,.017,0x96866f,rnd()*PI,2)","washed61(v,rnd()*PI)")
 sub("  m.copy(asphalt)","  m.copy(asphalt)\n  if(crossing){m.polygonOffset=true;m.polygonOffsetUnits=-1}")
}
