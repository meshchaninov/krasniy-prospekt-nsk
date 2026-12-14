// A lens warp moves scene positions off depth texel centers. Symmetric neighbours
// must be paired around a single integer pixel even on steeply sloping planes.
// Reciprocal view distance is affine on such planes; only curvature occludes.
sub('float jitter=rand(gl_FragCoord.xy);',`vec2 depthSize=vec2(textureSize(depth,0));
 vec2 anchor=(floor(uv*depthSize)+.5)/depthSize;
 float jitter=rand(floor(uv*depthSize));`)
swap(' vec2 ofs=dir*texel*(1.+min(34.,145./max(.5,z))*t);',' }\n c*=1.-min(.54,occ',` vec2 ofs=round(dir*(1.+min(34.,145./max(.5,z))*t))/depthSize;
 vec2 lowBound=.5/depthSize;
 vec2 extent=min(anchor,1.-anchor)-lowBound;
 ofs=sign(ofs)*min(abs(ofs),max(extent,vec2(0.)));
 float forwardZ=distAt(anchor+ofs);
 float backZ=distAt(anchor-ofs);
 float centerZ=distAt(anchor);
 vec2 raw=centerZ-vec2(forwardZ,backZ);
 vec2 dif=raw*centerZ/max(vec2(.05),vec2(forwardZ,backZ));
 float gap=min(dif.x,dif.y);
 float edge=max(0.,dif.x+min(dif.y,0.));
 float eps=.009+.000019*centerZ*centerZ;
 occ+=smoothstep(eps,eps+.049,edge)*(1.-smoothstep(.22,1.48,abs(raw.x)))*(.8+.4*smoothstep(.01,.12,gap));}`)
sub('function knizhka(){',read('plinth.js')+'\nfunction knizhka(){')
sub('if(id===3||id===12)bookCladding(e)','if(id===3||id===12){bookCladding(e);flankBase(e,id)}')

