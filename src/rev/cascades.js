const closeSun=new T.DirectionalLight(0xffca91,0)
scene.add(sunlight,hemi,sunlight.target,cam,closeSun,closeSun.target)
closeSun.castShadow=true
Object.assign(closeSun.shadow.camera,{left:-39,right:39,top:21,bottom:-18,near:1,far:435})
closeSun.shadow.camera.updateProjectionMatrix()
closeSun.shadow.normalBias=.018;closeSun.shadow.bias=-.000013;closeSun.shadow.mapSize.set(2048,1024)
T.ShaderChunk.lights_fragment_begin=T.ShaderChunk.lights_fragment_begin.replace(/directLight.color \*= .*directionalShadowMap\[ i \].*;/,`
 #if NUM_DIR_LIGHT_SHADOWS == 2
 #if UNROLLED_LOOP_INDEX == 0
 if(directLight.visible && receiveShadow){
 vec2 cs=abs(vDirectionalShadowCoord[1].xy-.5);
 float fade=smoothstep(.41,.493,max(cs.x,cs.y));
 float lit=1.;
 if(fade>.0)lit=getShadow(directionalShadowMap[0],directionalLightShadow.shadowMapSize,1.,directionalLightShadow.shadowBias,1.,vDirectionalShadowCoord[0]);
 if(fade<1.)lit=mix(getShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,1.,directionalLightShadows[1].shadowBias,1.,vDirectionalShadowCoord[1]),lit,fade);
 directLight.color*=lit;
 }
 #endif
 #else
 directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
 #endif
`)
