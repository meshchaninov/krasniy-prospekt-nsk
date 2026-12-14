// Heights and mowing follow the same two terrace profiles as the walking surface.
function sodHeight(x,z,r){
 const edge=r>25?min(36-r,r-26):min(r-12.6,24.3-r)
 const fade=clamp(edge*2,0,1)
 return fade*(.009*sin(3.1*x+.78*z)*cos(2.1*z-2.91*x)+.014*cos(x*1.73+z*.68)*sin(1.31*z-.52*x)+.004*sin(x*7.21-8.13*z))
}
grass.color.setHex(0xc3de89)
grass.normalScale.set(.72,.72)
grass.aoMapIntensity=.61
grass.roughness=.99
grass.customProgramCacheKey=()=>'terraced-sward'
grass.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{fieldTex:{value:noise},dirt:{value:tex.earth_diff}})
 s.fragmentShader='uniform sampler2D fieldTex,dirt;\n'+s.fragmentShader.replace('#include <map_fragment>',`
 #include <map_fragment>
 vec2 field=vMapUv*2.;
 float radField=length(field);
 float sideDist=abs(dot(field,vec2(.9895,.14449)));
 float edgeField=min(abs(sideDist-radField*mix(.13954,.48818,step(25.,radField))),min(min(abs(radField-26.),abs(radField-36.)),min(abs(radField-12.6),abs(radField-24.3))));
 vec3 weather=texture2D(fieldTex,field*.0331).rgb;
 vec3 fineField=texture2D(fieldTex,field*.2343).rgb;
 vec3 tufts=texture2D(fieldTex,field*1.7381).rgb;
 float wear=1.-smoothstep(.085,.29+.24*fineField.r,edgeField+.38*(tufts.r-.5));
 float bleached=smoothstep(.525,.665,.67*weather.r+.26*fineField.b+.07*tufts.g);
 float mowing=.5+.5*sin(radField*3.63+weather.b*.6+.97*fineField.g);
 vec3 weeds=texture2D(map,mat2(.73,.68,-.68,.73)*field*.91).rgb;
 diffuseColor.rgb*=vec3(.83,1.13,.91)*(vec3(.67)+2.01*weeds)*(.69+.58*tufts.b)*(.84+.34*weather.g)*(.92+.16*mowing);
 diffuseColor.rgb*=mix(vec3(1.),vec3(1.88,1.08,.94),bleached);
 vec3 stained=texture2D(dirt,field*.61).rgb;
 diffuseColor.rgb=mix(diffuseColor.rgb,stained,wear*.73);
 diffuseColor.rgb*=.64+.36*smoothstep(.1,.27,edgeField);
 `)
}
function ring(radius,y,material,slope=0,inner=0){
 const turf=material===grass
 const segments=turf?384:288,count=turf?38:1
 const g=new T.RingGeometry(inner,radius,segments,count).rotateX(-PI/2),p=g.attributes.position,uv=g.attributes.uv
 for(let i=0;i<p.count;i++){
   const x=p.getX(i),z=p.getZ(i),r=hypot(x,z)
   uv.setXY(i,x,-z)
   p.setY(i,turf?slope*(radius-r)/(radius-inner)+sodHeight(x,z,r):0)
 }
 g.computeVertexNormals()
 mesh(g,material,center[0],y,center[1],turf?scene:grounds,false)
}
