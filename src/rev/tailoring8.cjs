// Add tailored layers and rigged hands without changing action selection, routes or bone names.
{
sub('function makeCitizen(i,alt=false,gripping=false)','function makeCitizen(i,alt=false,gripping=false,carrying=false)')
sub('const key=i+(alt?8:0)+(activity===1?16:0)','const key=i+(alt?8:0)+(activity===1?16:activity===2?32:0)')
sub('makeCitizen(i,alt,activity===1)','makeCitizen(i,alt,activity===1,activity===2)')
swap(" if(gripping&&side===-1){"," }\n let g=new T.BufferGeometry()",read("hand8.js"))
swap(' surface([[belt+6,63*w,38',' const hoody=[',read("body8.js"))
sub("if(region==='leg'||region==='arm'||region==='body'){\n let fold",`
 if(region==='body'&&bone===1){
  // Hems, armholes and shoulder seams. Vary the drape by fabric and build.
  let pull=exp(-(((abs(xx)-53)*.122)**2))
  let waist=step(py,211,278)*(1-step(py,belt-15,belt))
  let shoulder=step(py,136,155)*(1-step(py,180,222))
  let tension=sin(py*.267+.14*xx+identity)*1.286+.796*sin(.483*py-.113*xx)
  let taper=girl?3.34:.64
  let fold=waist*(tension*(.43+.86*pull)+.66*sin(3*f+py*.14))
  fold+=shoulder*pull*1.216*sin(.203*py-.118*xx+identity)
  fold+=step(py,belt-14,belt-4)*.74*cos(23*a+identity)
  xx+=d*(fold-taper*exp(-(((py-252)*.023)**2)))
  zz+=f*fold
  if(!back&&[0,7,8,9].includes(identity)){
   let x0=identity===7?21:identity===8?24:18
   zz+=step(abs(xx),x0-4,x0+4)*step(py,141,163)*2.25
  }
 }
 if(region==='arm'){
  let elbow=1-step(abs(py-247),4,44)
  let cuff=step(py,274,319)*(1-step(py,338,349))
  let front=max(f,0)
  let fold=(elbow*(.37+.86*front)+cuff)*(.87*sin(py*.465+d*2.92*sign)+.72*sin(py*.242+f*4.95))
  xx+=d*fold
  zz+=f*fold
 }
 if(region==='hood8'){
  let b=step(py,158,191)
  zz+=f*(1.78*sin(4*a+py*.081)+.928*cos(9*a+py*.3))
  xx+=d*1.28*sin(a*4+py*.09)
  zz-=3.57*(1.-b)
 }
 if(region==='leg'||region==='arm'||region==='body'){
 let fold`)
sub("if(region==='collar'){tx=","if(region==='hood8'){tx=xx*.69;ty=152+(py-120)*.68}\n if(region==='collar'){tx=")
sub("if(region!=='neck'&&region!=='face')profileUV.push(0,0,0)",`if(region!=='neck'&&region!=='face'){
  let cloth=region==='arm'||region==='body'||region==='hood8'||region==='collar'
  let material=cloth?(identity===0||identity===2||identity===8||identity===10||identity===11?-.66:identity===6||identity===13?-.934:-.823):0
  profileUV.push(0,0,material)
 }`)
sub("if(region==='arm')shadow*=.97-.28*max(0,-sign*d);",`if(region==='arm'){
    let chamber=step(py,304,330)*(1.-step(py,333,346))
    let seam=step(abs(d),.93,.999)
    shadow*=.97-.268*max(0,-sign*d)-.074*seam+chamber*.079*sin(py*.42+d*sign*3)
  }
  if(region==='body'&&bone===1){
   shadow*=1-.21*step(abs(d),.79,1.)*(1-step(py,202,278))
   shadow*=1-.15*exp(-(((py-belt+11)*.63)**2))
  }
  if(region==='hood8')shadow*=.91-.17*max(0,f);`)
sub("t=clamp((py-328)/45,0,1)","t=step(py,329,357)")
swap(" surface([[359,14,13,86]"," // The hand mesh shares",`
 surface([[356,6,7,86,0,.39],[359,10,11,86,0,.61],[359,14,16,86,0,.83],[357,15,17,86],[354,15,17,86],[346,16,19,87],[343,16,19,87,0,.83],[341,16,19,87,0,.746],[338,18,22,88],[335,20,23,88],[329,20,24,88],[324,19,23,88],[316,19,23,89],[310,20,24,89],[300,19,23,89],[281,19,23,89],[265,20,24,90],[254,21,24,90],[248,21,24,89],[243,20,23,89],[236,21,22,88],[228,21,24,87],[216,21,25,86],[187,21,27,82],[174,22,28,80],[164,22,27,77],[157,21,26,74],[150,18,23,71],[147,15,21,69],[144,10,15,64],[144,4,8,58],[146,.5,1,57]],n+3,'arm',side,12)`)
sub("cloth.customProgramCacheKey=()=>'portrait-v3'","cloth.customProgramCacheKey=()=>'tailored8'")
sub("diffuseColor.rgb*=1.+.151*wool*(1.-smoothstep(.56,3.,length(fwidth(uvFine))));",`float farThreads=1.-smoothstep(.56,3.,length(fwidth(uvFine)));
    vec2 warp=vMapUv*vec2(974.,976.);
    float weave8=cos(6.28318*warp.x+sin(6.28318*warp.y))*sin(3.14159*warp.y);
    diffuseColor.rgb*=1.+(.16*wool+.078*weave8)*farThreads;`)
sub("   }else diffuseColor.rgb=mix(diffuseColor.rgb,other,portraitSide.z);\n }`)","   }else diffuseColor.rgb=mix(diffuseColor.rgb,other,portraitSide.z);\n }`).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>\n if(portraitSide.z<-.1)roughnessFactor=-portraitSide.z;\n`).replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>\n if(portraitSide.z<-.24&&portraitSide.z>-.47)metalnessFactor=.539;\n`)")

sub(" function accessory(index,activity,b){",read("props8.js")+"\n function accessory(index,activity,b){")
swap(" let lens=mesh(rod,standard(0x44464a"," return group\n }\n if(activity===2)"," mesh(phoneParts8,phoneSkin8,0,0,0,group,false)")
swap(" for(let side of [-1,1]){\n let l=mesh(handleGeo"," return group\n }\n }\n\n function add(i,points",`
 for(let h of handles8)mesh(h,gripMat,0,0,0,group,false)
 mesh(hardware8,bagParts8,0,0,0,group,false)`)
sub(" let strap=mesh(packStrap,pack.material,.128*s,.241,.004,back,false);strap.scale.set(.114,.207,.112);strap.rotation.y=PI/2",`
 let strap=mesh(strap8,pack.material,0,0,0,back,false)
 let fit=clamp(k*387,.918,1.088)
 strap.scale.set(s*fit,fit,fit)
 strap.material.side=T.DoubleSide`)
}
// Share vertex buffers between detail levels. Beyond roughly 16 m retain the same UVs
// and bone weights, with fewer garment rings and no flaps, nails or zip pull geometry.
{
sub(" const bPos=boneOffsets.map",` const streetIndices8=[]
 let cursor8=0
 function copy8(end){
  while(cursor8<end)streetIndices8.push(index[cursor8++])
 }
 function simpler8(from,offset,segments,count,omit=false){
  copy8(from)
  cursor8=index.length
  if(omit)return
  for(let v=0;v<count-1;v+=2){
   let v2=min(count-1,v+2)
   for(let u=0;u<segments;u+=2){
    let u2=min(segments,u+2)
    let a=offset+v*(segments+1),b=offset+v2*(segments+1)
    streetIndices8.push(a+u,a+u2,b+u2,a+u,b+u2,b+u)
   }
  }
 }
 const bPos=boneOffsets.map`)
sub(" let start=Vtx.length/3\n for(let row=0;row<rows.length;row++){"," const start=Vtx.length/3,range8=index.length\n for(let row=0;row<rows.length;row++){")
sub(" }\n }}\n }\n let w=width",` }
 }
 if(region==='arm'||region==='hood8'||(region==='body'&&bone===1))simpler8(range8,start,steps,rows.length)
 }
 }
 let w=width`)
sub('   let first=Vtx.length/3\n   for(let j=0;j<=m;j++)for(let l=0;l<=n;l++){','   let first=Vtx.length/3,range8=index.length\n   for(let j=0;j<=m;j++)for(let l=0;l<=n;l++){')
sub('  }\n  // Raised panel edges',`   simpler8(range8,first,n,m+1,true)
  }
  // Raised panel edges`)
sub('   const n=isPalm?12:8,start=Vtx.length/3,count=rows.length','   const n=isPalm?12:8,start=Vtx.length/3,count=rows.length,range8=index.length')
sub("  }\n  if(phone){\n   digit(",`   simpler8(range8,start,n,count)
  }
  if(phone){
   digit(`)
sub(' return {g,skeleton,k}',` copy8(index.length)
 const street8=new T.Uint16BufferAttribute(streetIndices8,1)
 return {g,skeleton,k,street8}`)
sub(" let shadow=mesh(pl,groundShade,",` const simple8=new T.BufferGeometry(),full8=o.geometry
 for(let [name,attr] of Object.entries(full8.attributes))simple8.setAttribute(name,attr)
 simple8.setIndex(avatars.get(key).street8)
 o.userData.levels8=[full8,simple8]
 let shadow=mesh(pl,groundShade,`)
sub(" o.castShadow=distance<104"," o.castShadow=distance<104\n const level8=o.userData.levels8\n o.geometry=level8[+(distance>(o.geometry===level8[0]?18:15)*[.76,1,1.22][opts.quality])]")
}
{
 // Per-plate centre marks keep the outer sleeve on the sleeve texture at every height.
 swap(" if(region==='arm'){tx=sign*("," if(region==='hand'){tx=sign*",`
 if(region==='arm'){
  let shoulder=[74,68,77,70,77,79,68,73][i],fore=[85,77,90,80,86,88,81,81][i],wrist=[86,78,91,78,91,88,87,86][i]
  let t=step(py,154,226),r=step(py,266,344)
  tx=sign*(shoulder+(fore-shoulder)*t+(wrist-fore)*r)+off*(.301+.094*t)
  ty=[157,162,149,163,151,151,172,155][i]+(py-144)*(i===6?1.014:.922)
  ty=min(ty,[349,352,352,357,349,351,367,363][i])
 }`)
 swap(" if(region==='arm'){w=sign*("," if(region==='hand'){w=sign*",`
 if(region==='arm'){
  let shoulder=[54,47,54,49,56,50,52,48][i],fore=[59,54,63,56,65,59,58,56][i],wrist=[62,57,62,57,66,60,63,59][i]
  let t=step(py,151,219),r=step(py,264,343)
  w=sign*(shoulder+(fore-shoulder)*t+(wrist-fore)*r)+off*(.22+.043*t)
  y=[110,119,112,123,103,113,126,116][i]+(py-144)*.637
  y=min(y,[249,256,243,257,242,251,268,253][i])
 }`)
 sub("let [py,rx,rz,ox=0,oz=0,shade=1]=rows[row]",`let [py,rx,rz,ox=0,oz=0,shade=1]=rows[row]
 if(region==='arm'){
   let q=1-step(py,147,195)
   py+=q*(identity===6?10:girl?3.5:1.5)
   ox-=q*(identity===6?4:girl?2.5:1.5)
   rx*=1.-(girl?.102:.047)*q
   rz*=1.-.056*q
 }`)
 sub("ty=py+(edge-128)*(1-step(py,128,201))","ty=py+(edge-128)*(1-step(py,128,identity===6?246:212))")

}
