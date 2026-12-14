 const all=new T.BufferGeometry()
 for(const [key,array,num] of [['position',xyz,3],['normal',nrm,3],['color',rgb,3],['axis27',wireAxis27,3],['diam27',wireSide27,1]])
   all.setAttribute(key,new T.Float32BufferAttribute(array,num))
 all.setIndex(ix);all.computeBoundingSphere()
 const alloy=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false})
 alloy.forceSinglePass=true
 const dims27=new T.Vector4(),viewport27={value:new T.Vector2(1,1)}
 alloy.onBeforeCompile=s=>{
   s.uniforms.viewSize27=viewport27
   const crossSpan='varying vec2 band27;\n'
   s.vertexShader=crossSpan+'attribute vec3 axis27;attribute float diam27;uniform vec2 viewSize27;\n'+s.vertexShader.replace('#include <beginnormal_vertex>',`
     #include <beginnormal_vertex>
     vec3 lampView27=cameraPosition-position;
     vec3 face27=lampView27-axis27*dot(axis27,lampView27);
     objectNormal=normalize(face27+vec3(0.,-.0001,0.));
   `).replace('#include <project_vertex>',`
     #include <project_vertex>
     vec3 axisView27=mat3(modelViewMatrix)*axis27;
     // Plane containing the camera and tangent. Its intersection with
     // the sensor gives the line direction even for steep foreshortening.
     vec3 lateral27=cross(axisView27,mvPosition.xyz);
     float inPlane27=max(.00005,length(lateral27.xy));
     float correction27=clamp(length(lateral27)/inPlane27,1.,2.6);
     float focal27=.5*viewSize27.y*abs(projectionMatrix[1][1]);
     float half27=min(12.,abs(diam27)*focal27*correction27/max(.05,gl_Position.w));
     // The padded part is transparent. Weight by clip w so the fragment
     // shader can undo perspective correction on pixel distances alone.
     float extent27=sign(diam27)*(half27+1.18);
     band27=vec2(extent27,half27)*gl_Position.w;
     gl_Position.xy+=2.*extent27*gl_Position.w*(lateral27.xy/inPlane27)/viewSize27;
   `)
   s.fragmentShader=crossSpan+s.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     vec2 d27=abs(band27*gl_FragCoord.w);
     float r27=d27.y;
     // The HDR sky is brightest at grazing angles to the evening sun.
     // Compensate modestly for contrast lost during highlight roll-off.
     float width27=max(r27,min(.40,.64*sqrt(r27)));
     float c27=clamp(.5+(width27-d27.x)/1.16,0.,1.)
              -clamp(.5+(-width27-d27.x)/1.16,0.,1.);
     if(c27<.002)discard;
     diffuseColor.a*=c27;
   `)
 }
 alloy.customProgramCacheKey=()=>'conductor27'
 const network=mesh(all,alloy,0,0,0,scene,false)
 network.onBeforeRender=renderer=>{
    renderer.getCurrentViewport(dims27)
    viewport27.value.set(max(1,dims27.z),max(1,dims27.w))
 }
 network.renderOrder=-1

