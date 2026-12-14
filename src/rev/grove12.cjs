// Isolated cohorts for the two trees in the paved frontage of Krasny 188.
// Replace the specimens only after their regular pits and positions exist.
{
 const at='   const wood=new Shape(),sprays=cellAt(V(91,0,-17))'
 sub(at,read('avenue12.js')+'\n'+at)
 sub('const a=i<7?R(1.36,2.56):R(2.56,4.63),y=i<7?R(.94,2.24):R(.81,2.63)',
     'const a=i<7?R(1.66,2.67):R(2.72,4.53),y=i<7?R(1.23,2.42):R(.71,2.53)')
 sub('let r=t.family===6?t.h*1.65:clamp(.25*t.h,1.53,3.43)',
     'let r=t.family===6?t.h*1.65:t.family===7?5.45:t.family===8?4.91:clamp(.25*t.h,1.53,3.43)')
}

// The northern beds share a continuous surface. Match the endpoints of
// neighbouring patches while preserving the random sequence of later trees.
sub('bed(r.x,r.z,a,14.48,5.46,true)','bed(r.x,r.z,a,14.48,5.46,true,n)')
sub('function bed(x,z,a,width,depth,turf=false)','function bed(x,z,a,width,depth,turf=false,strip=-1)')
sub('let u=(i/tu-.5)*(width-.064),v=(j/tv-.5)*(depth-.064),pt=p(u,v,zGrass+R(-.003,.004))',`let u=(i/tu-.5)*(strip<0?width-.064:14.5),v=(j/tv-.5)*(depth-.064),rise=R(-.003,.004)
       const join=strip>=0&&((i===0&&strip>0)||(i===tu&&strip<4))
       let pt=p(u,v,zGrass+(join?.003*sin(5.97*v):rise))`)
sub('const edgeFade=clamp(min(i,j,tu-i,tv-j)/2,0,1)',`const edgeFade=clamp(Math.min(strip>0?tu:i,j,strip>=0&&strip<4?tu:tu-i,tv-j)/2,0,1)
       if(join)c=.798+.1*sin(4.11*pt.x+.84*pt.z)`)
