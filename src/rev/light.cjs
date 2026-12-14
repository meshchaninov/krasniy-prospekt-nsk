sub("scene.add(sunlight,hemi,sunlight.target,cam)",read("cascades.js"))
sub('sunlight.shadow.normalBias=.065','sunlight.shadow.normalBias=.036;sunlight.shadow.bias=-.000021')
sub('0xffc47e,6.5','0xffca91,7.18')
sub('0xc6ddff,0xc3a48c','0xb2ccff,0xe9c5a7')
sub('0xbac6d5,.00177','0xabb7c7,.00234')
sub("const screenScene=",read("probe.js")+"\nconst screenScene=")
sub("time.value=now;water", "updateProbe();time.value=now;water")
sub("scene.environmentIntensity=opts.gi?.62:.125;hemi.intensity=opts.gi?1.17:.55","scene.environmentIntensity=opts.gi?.85:.125;hemi.intensity=opts.gi?1.54:.55")
sub("renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=frameNo++%(opts.quality===0?6:2)===0",`renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=frameNo++%(opts.quality===0?5:1)===0
 sunlight.shadow.needsUpdate=frameNo%[6,3,2][opts.quality]===1;sunlight.shadow.autoUpdate=false
 if(renderer.shadowMap.needsUpdate){
 let u=closeSun.target.position
 u.set(Math.round(cam.position.x*4)*.25,Math.round(cam.position.y*4)*.25,Math.round(cam.position.z*4)*.25)
 closeSun.position.copy(u).addScaledVector(sunDir,288)
 }`)
sub('renderer.setSize(w,h,false);',`const qsize=[1024,2048,4096][opts.quality];if(closeSun.shadow.mapSize.width!==qsize){closeSun.shadow.mapSize.set(qsize,qsize/2);closeSun.shadow.map?.dispose();closeSun.shadow.map=null}
 renderer.setSize(w,h,false);`)
sub('0x9ba1ab,1','0xbfc3ca,1')
sub('occ+=smoothstep(.015,.075,dz)*(1.-smoothstep(.125,1.42,dz));}',`float opposite=z-distAt(uv-ofs);
 float gap=min(dz,opposite);
 float edge=max(0.,dz+min(opposite,0.));
 occ+=smoothstep(.011,.065,edge)*(1.-smoothstep(.22,1.48,abs(dz)))*(.8+.4*smoothstep(.01,.12,gap));}`)
sub('min(.44,occ*.051)','min(.54,occ*.083)')
sub('glow*.014','glow*.009')
sub('1.02-.31*dir.y-.13','1.015-.29*dir.y-.09')
sub('(.6+f*f*2.)','(.69+f*f*1.26)')
sub('shafts*.0061','shafts*.0049')
sub('(.076*exp(-l*2.)+.71*exp(-l*9.))','(.055*exp(-l*2.)+.48*exp(-l*9.))')
