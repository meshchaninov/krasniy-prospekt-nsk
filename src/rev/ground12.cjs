swap(' const groundShade=blob.clone();groundShade.opacity=.355',' // Small personal effects attached',read('occlusion12.js'))
sub(' let shadow=mesh(pl,groundShade,0,.009,0,e,false);shadow.rotation.x=-PI/2;shadow.scale.set(1.02,.85,1)','')
swap(' for(let c of citizens){if(!c.e.visible||cam.position.distanceToSquared(c.e.position)>36**2)continue', ' shoeMarks.instanceMatrix.needsUpdate=true\n }\n})()', ' contacts12()')
sub(' contacts12()\n shoeMarks.instanceMatrix.needsUpdate=true\n }',' contacts12()\n }')
swap(' surface([[691,18,42,40,15,.39]', ' surface([[356,6,7,86,0,.39]',read("soles12.js"))
sub("if(photo.z < -2.5){\n   // Gentle value",`if(photo.z< -2.02 && photo.z> -2.06){
   vec2 fibers=vec2(vMapUv.x+.42*portraitSide.x,portraitSide.y)*vec2(1.36,2.1);
   float detail=1.-smoothstep(.7,4.7,length(fwidth(fibers)));
   float grain=fract(52.982*fract(dot(floor(fibers),vec2(.06711056,.00583715))));
   float welt=smoothstep(5.02,5.31,portraitSide.y)*(1.-smoothstep(5.94,6.09,portraitSide.y));
   float dash=smoothstep(-.3,.07,sin((vMapUv.x*52.6+.245*portraitSide.x)*2.08));
   diffuseColor.rgb*=1.+(grain-.5)*.284*detail;
   diffuseColor.rgb+=vec3(.15,.132,.112)*welt*dash*detail;
 }
 if(photo.z < -2.5){
   // Gentle value`)

// Reserve a clean part of the lower trouser atlas for skinned cuffs.
sub("if(region==='leg')tx=sign*(py<450?34:39)+off*.675","if(region==='leg'){tx=sign*(py<450?34:39)+off*.599;ty=py-.581*max(0,py-552)}")
sub("if(region==='leg')w=sign*[32,27,28,29,33,30,26,30][i]+off*.441","if(region==='leg')w=sign*[32,27,28,29,33,30,26,30][i]+off*.362")
sub("const foot=c.feet[j]\n foot.z=k*",`// Centre the small remaining IK error at the hip under the hem.
 // Use actual post-rotation ankle space. Fade out of support continuously.
 const link=b[n],foot=c.feet[j]
 link.position.y=2*k
 if(distance<47&&lift<.152){
   let heel=heel12.set(0,-34*k,-23*k),toe=toe12.set(0,-34*k,53*k)
   for(let t=0;t<4;t++){
    const q=b[t===3?0:n+2-t]
    heel.applyQuaternion(q.quaternion).add(q.position)
    toe.applyQuaternion(q.quaternion).add(q.position)
   }
   const residual=min(heel.y,toe.y)-offsetY+.003
   const factor=(1-T.MathUtils.smoothstep(lift,0,.152))*(1-T.MathUtils.smoothstep(distance,37,47))
   link.position.y-=factor*clamp(residual,-.009,.013)
 }
 foot.z=k*`)

sub('const kerbFace11=new T.Shape()',read('kerbs12.js')+'\nconst kerbFace11=new T.Shape()')
sub('  instance(kerbGeo11,kerbMaterial11,o.x','  addEdge12(o.x,o.z,a,len/n-.011,.18+.005*sin(i*95.67))\n  instance(kerbGeo11,kerbMaterial11,o.x')

