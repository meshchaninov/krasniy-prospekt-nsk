{
 const poses=read('pose41.js'),gl=read('pose41.glsl')
 sub(' const describe=`varying vec3 vBodyCoord;',poses+'\n const wheelEyes41={}\n const describe=`varying vec3 vBodyCoord;')
 sub('function shade(s){\n  bindCoat13(s)',`function shade(s){
  s.vertexShader=${JSON.stringify(gl+'\n')}+s.vertexShader.replace('#include <beginnormal_vertex>',\`
    #include <beginnormal_vertex>
    vec3 pilot41=position;
    cabin41(pilot41,objectNormal);
  \`)
  bindCoat13(s)`)
 sub('    vBodyCoord=position;', '    transformed=pilot41;vBodyCoord=position;')
 sub('  for(let j=0;j<count;j++,offset+=20){',`  const rigData41=new Uint8Array(count)
  let eyeFloor41=10
  for(let j=0;j<count;j++,offset+=20){
   rigData41[j]=fields.getUint8(offset+15)
   if(fields.getUint8(offset+14)===10)eyeFloor41=min(eyeFloor41,fields.getInt16(offset+2,true)*.00025)`)
 sub("   for(let key of ['vehicleRGB','vehicleData'])",`   if(!lod&&eyeFloor41<9)wheelEyes41[id]=(id%16===3?-1:1)*(eyeFloor41+.11125)
   g.setAttribute('rig41',new T.BufferAttribute(rigData41,1))
   for(let key of ['vehicleRGB','vehicleData','drivePose41'])`)
 sub('   g.attributes.vehicleData.setXYZW(o.count,v.serial','   pose41(v,bend,now,g.attributes.drivePose41,o.count)\n   g.attributes.vehicleData.setXYZW(o.count,v.serial')
 sub('a.vehicleRGB.needsUpdate=true;a.vehicleData.needsUpdate=true','a.vehicleRGB.needsUpdate=true;a.vehicleData.needsUpdate=true;a.drivePose41.needsUpdate=true')
 sub('     }else if(part==3&&role<20&&portrait==1.){\n      diffuseColor.rgb=vec3(.098,.054,.032);',`     }else if(part==1&&role<20){
       float blotch=texture2D(autoNoise,(vBodyCoord.xy+vBodyCoord.zy)*1.65).g;
       diffuseColor.rgb*=vec3(.71,.64,.61)*(.9+.24*blotch);
     }else if(part==3&&role<20){
       vec2 strand41=vDecal*vec2(17.,.74)+.12*sin(vDecal.yx*13.);
       vec3 fleck41=texture2D(autoNoise,strand41).rgb;
       if(portrait==1.)diffuseColor.rgb=vec3(.077,.044,.023);
       diffuseColor.rgb*=(.61+.75*fleck41.rrr)*(.68+.4*smoothstep(.0,.25,vDecal.y));`)
}
