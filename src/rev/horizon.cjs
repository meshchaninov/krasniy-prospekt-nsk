// The former world-fixed shadow ended across the middle of the north boulevard.
// Extend the orthographic depth range to keep mapped buildings between the sun and the camera.
sub("sunlight.position.copy(sunDir).multiplyScalar(360)", "sunlight.position.copy(sunDir).multiplyScalar(691)")
sub("near:1,far:730,left:-182,right:182,top:68,bottom:-38","near:1,far:1310,left:-395,right:395,top:92,bottom:-52")
sub("sunlight.shadow.mapSize.set(3072,1536);sunlight.shadow.bias=-.00006;sunlight.shadow.normalBias=.036;sunlight.shadow.bias=-.000021","sunlight.shadow.mapSize.set(4096,1536);sunlight.shadow.normalBias=.041;sunlight.shadow.bias=-.000012")
sub("const qsize=[1024,2048,4096][opts.quality]",`const farSize=min(renderer.capabilities.maxTextureSize,[2048,4096,6656][opts.quality])
 if(sunlight.shadow.mapSize.width!==farSize){
    sunlight.shadow.mapSize.set(farSize,min([768,1280,2048][opts.quality],renderer.capabilities.maxTextureSize))
    sunlight.shadow.map?.dispose();sunlight.shadow.map=null;sunlight.shadow.needsUpdate=true
 }
 const qsize=[1024,2048,4096][opts.quality]`)
sub("g.setIndex(ix);g.computeVertexNormals();mesh(g,m,0,0,0,scene,false)","g.setIndex(ix);g.computeVertexNormals();mesh(g,m,0,0,0,scene,true)")
sub("if(fade<1.)lit=mix",`vec2 outerBound=abs(vDirectionalShadowCoord[0].xy-.5);
 float horizonFade=smoothstep(.412,.499,max(outerBound.x,outerBound.y));
 lit=mix(lit,.48,horizonFade);
 if(fade<1.)lit=mix`)
sub("closeSun.position.copy(u).addScaledVector(sunDir,288)","closeSun.position.copy(u).addScaledVector(sunDir,690)")
sub("top:21,bottom:-18,near:1,far:435","top:21,bottom:-18,near:1,far:1290")
sub("closeSun.shadow.bias=-.000013","closeSun.shadow.bias=-.0000045")

