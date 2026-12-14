// Far buildings and trees subtend only a fraction of the solar disc at
// a shadow edge. Retain the narrow PCF contact at the base of each object.
#if NUM_DIR_LIGHT_SHADOWS == 2 && defined(DISK19)
float blocker19(sampler2D shadows,vec3 origin,vec2 uv){
 return (origin.z-unpackRGBAToDepth(texture2D(shadows,origin.xy+uv)))*1289.;
}
float sunPenumbra19(sampler2D shadows,vec2 size,float bias,vec4 position){
 if(size.x<2047.)return getShadow(shadows,size,1.,bias,1.,position);
 vec3 p=position.xyz;
 p.z+=bias;
 vec2 unit=vec2(1./78.,1./39.);
 float range=blocker19(shadows,p,vec2(0.));
 // Find a distant occluder even just outside the nominal umbra. The
 // scaled coordinates compensate the orthographic frustum's aspect.
 vec2 aggregate=vec2(0.);
 float local=0.;
 vec2 d=vec2(.8,.6);
 for(int j=0;j<9;j++){
   float limit=j<4?.158:.487;
   float b=j==8?range:blocker19(shadows,p,d*unit*limit);
   float k=smoothstep(3.8,12.,b)*(j==8?2.:1.);
   aggregate+=vec2(min(b,127.),1.)*k;
   local+=step(.01,b)*(1.-smoothstep(2.,12.,b))*(j==8?4.:1.);
   d=vec2(d.y,-d.x);
   if(j==3)d=vec2(.984,-.178);
 }
 if(aggregate.y<.14)return getShadow(shadows,size,1.,bias,1.,position);
 float distance=aggregate.x/max(.01,aggregate.y);
 float radius=min(.548,distance*.00465);
 float strength=smoothstep(.23,1.52,aggregate.y)*smoothstep(.038,.118,radius);
 strength*=1.-.89*smoothstep(1.49,4.15,local);
 float nearLight=1.;
 if(strength<.999)nearLight=getShadow(shadows,size,1.,bias,1.,position);
 if(strength<.01)return nearLight;
 // Vogel points in a disk. Anchor the small angular variation to
 // the shadow projection to avoid swimming as the camera turns.
 vec2 grid=p.xy*size;
 float twist=dot(sin(grid*.819),vec2(.24,.212));
 vec2 axis=vec2(cos(twist),sin(twist));
 float blocked=0.;
 for(int k=0;k<22;k++){
   vec2 offset=axis*sqrt((float(k)+.37)/22.);
   float b=blocker19(shadows,p,offset*unit*radius);
   blocked+=smoothstep(.25,4.,b);
   axis=mat2(-.737369,.67549,-.67549,-.737369)*axis;
 }
 return mix(nearLight,1.-blocked/22.,strength);
}
#endif
