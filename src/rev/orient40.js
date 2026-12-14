function orient32(){
 const lat=55.06*PI/180,decl=10.75*PI/180,hour=(minute40-815)*TAU/1440
 const y=altitude40.value=sin(lat)*sin(decl)+cos(lat)*cos(decl)*cos(hour)
 const day=daylight40.value=smooth40(.094,.50,y)
 daylight32.value=+(day>=.5)
 dawn40.value=smooth40(-.05,.05,-sin(hour))
 const night=night40.value=1-smooth40(-.12,.035,y)
 const visible=sunFade40.value=smooth40(-.009,.035,y)
 ambient40=.16+.305*smooth40(-.135,.032,y)+.535*smooth40(-.015,.094,y)
 sky=photo32.value=dome40.texture
 skyDirty40=true
 sunDir.set(-sin(hour)*cos(decl),max(.004,y),sin(lat)*cos(decl)*cos(hour)-cos(lat)*sin(decl)).normalize()
 azimuth40=-atan2(sunDir.z,sunDir.x)
 right19.set(0,1,0).cross(sunDir).normalize()
 up19.copy(sunDir).cross(right19).normalize()
 sunlight.position.copy(sunDir).multiplyScalar(691)
 sunlight.color.setHex(0xff874b).lerp(C(0xffca91),smooth40(0,.093,y)).lerp(C(0xffedd4),day)
 closeSun.color.copy(sunlight.color)
 sunlight.intensity=visible*(.67+.33*smooth40(.025,.093,y))*(7.18-2.1*day)
 hemi.color.setHex(0xb2ccff).lerp(C(0xc1d9ff),day).lerp(C(0x749afa),night)
 hemi.groundColor.setHex(0xe9c5a7).lerp(C(0xeee1ce),day).lerp(C(0x737797),night)
 scene.fog.color.setHex(0xa8b4c1).lerp(C(0x676d94),1-smooth40(-.06,.085,y)).lerp(C(0x203152),night)
 scene.environmentIntensity=.65*ambient40
 hemi.intensity=(1.54+.28*day)*ambient40
 const w=395-57*day, extent=52+max(0,y-.093)*267
 Object.assign(sunlight.shadow.camera,{left:-w,right:w,top:extent+40,bottom:-extent})
 Object.assign(closeSun.shadow.camera,{left:-39,right:39,top:21+7*day,bottom:-18-8*day})
 for(const light of [sunlight,closeSun]){
  light.shadow.needsUpdate=true
  light.shadow.camera.updateProjectionMatrix()
 }
}
orient32()
