 // Infill where the asphalt has been cut and relaid across the service trench.
 vec2 plaza=st-vec2(-110.24,34.62);
 vec2 baseUV=st*.321+.055*crag.ra;
 vec2 ju=dFdx(baseUV),jv=dFdy(baseUV);
 if(abs(plaza.x)<10.&&abs(plaza.y)<23.){
  vec2 rp=plaza+vec2(-.053,.053)*plaza.yx;
  float h=max(abs(rp.x-.39)-5.72,abs(rp.y+5.78)-14.73);
  float brokenEdge=h+.27*(grainMap.b-.5)+.079*(flakeNoise-.49);
  float fill=1.-smoothstep(-.022,.015,brokenEdge);
  float n=.088*(grainMap.g-.49)+.072*(flakeNoise-.49);
  float scar=rp.x-.49*rp.y+.18*(flakes.b-.48)+n;
  float trench=1.-smoothstep(.354,.421,abs(scar+.12*grainMap.r));
  float crack=abs(abs(scar)-.441+.083*grainMap.a);
  float branch=abs(rp.y+.178*rp.x-.168*sin(1.44*rp.x)+.92+.58*(flakes.r-.45)+n);
  float crossCut=abs(rp.x+.353*rp.y-1.82+.172*cos(rp.y*1.8)+.92*(flakes.r-.45)+n);
  float grate=length(plaza)+n*.47;
  float fineLine=min(min(branch,crossCut),abs(grate-.464));
  float chips=1.-smoothstep(.025,.147,crack);
  float rupture=max(1.-smoothstep(.003,.012, fineLine),1.-smoothstep(.005,.031,crack+.023*(grainMap.g-.55)));
  float edgeGap=max(rupture,1.-smoothstep(.0,.028,abs(brokenEdge)));
  vec3 tar=textureGrad(repairAlbedo,baseUV,ju,jv).rgb;
  vec2 stoneN=textureGrad(repairRelief,baseUV,ju,jv).rg*2.-1.;
  vec3 wornTar=tar*vec3(1.36,1.283,1.19)+vec3(.035,.031,.026)+.304*granules;
  wornTar*=1.-.178*trench-.221*chips-.252*grime-.63*edgeGap;
  float socket=1.-smoothstep(.342,.524,grate);
  wornTar=mix(wornTar,wornTar*vec3(.60,.51,.44),socket);
  diffuseColor.rgb=mix(diffuseColor.rgb,wornTar,fill);
  gritNormal=mix(gritNormal,stoneN+vec2(grainMap.g-.5,grainMap.a-.5)*(.17+.73*chips),fill);
  grout=mix(grout,.81*edgeGap+.31*chips,fill);
  basin=mix(basin,.458*crag.a+.219*broad.g+.22*flakes.r+.097*grainMap.a+.136*wash+.107*socket+.023*trench,fill);
  low=mix(low,.46*broad.r+.38*crag.g+.129*flakes.b+.14*wash+.054*chips,fill);
  microTilt*=1.-fill;
 }
