{
 sub("function instance(geo,m,x,y,z,w,h,d,c,a=0,lod=0){", read("index36.js")+"\nfunction instance(geo,m,x,y,z,w,h,d,c,a=0,lod=0){")
 for(const [name,w,h,d,r] of [['nosing36','.89','.031','.327','.0058'],['socket36','.111','.119','.034','.009'],['cast36','.941','.09','.154','.009'],['strap36','.023','.021','.302','.003']]){
   sub(name+'=new RoundedBoxGeometry('+[w,h,d,'1',r]+')',name+'=profile36('+[w,h,d,r]+')')
 }
}
