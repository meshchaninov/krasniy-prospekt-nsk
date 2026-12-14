sub('obj.customDepthMaterial=m===leaf?', 'obj.userData.trim10=m===leaf||cast||m===bark;obj.customDepthMaterial=m===leaf?')
sub('obj.castShadow=!glass&&id<10','obj.userData.trim10=true;obj.castShadow=!glass&&id<10')
sub('let frameNo=0,clock=0,count=0', read("trim10.js")+'\nlet frameNo=0,clock=0,count=0')
sub('renderer.render(scene,reflected)','viewTrim10(reflected)')
sub('renderer.render(scene,cam);streetMirror.stop()', 'viewTrim10(cam);streetMirror.stop()')
sub('facing<-.13','facing<-.69')
sub('if(cache.some(c=>same(c.face,f)))score*=1.19','score*=T.MathUtils.smoothstep(facing,-.69,-.30);if(cache.some(c=>same(c.face,f)))score*=1.19')
// A reflected camera looks up to 90 degrees off the normal. Rays pointing
// behind that wall cannot hit the glass. Crop the projection at the horizon.
sub('plane.setFromNormalAndCoplanarPoint(n,point.copy(p)',`eyeDir.copy(n).transformDirection(reflected.matrixWorldInverse)
     const k=reflected.projectionMatrix.elements
     const ca=eyeDir.x/k[0], margin=Math.abs(eyeDir.y/k[5])-eyeDir.z
     if(Math.abs(ca)>.04&&margin<abs(ca)){
       const fraction=clamp(.572+.5*margin/abs(ca),.19,1.)
       k[0]/=fraction;k[8]+=Math.sign(ca)*(1.-fraction)/fraction
     }
     plane.setFromNormalAndCoplanarPoint(n,point.copy(p)`)

