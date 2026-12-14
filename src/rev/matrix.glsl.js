 // Treat each RGB cluster as a luminous disk with a dark backing.
 vec2 cell=st*vec2(20.,5.);
 vec2 panel=floor(cell);
 float gain=.969+.046*fract(sin(dot(panel,vec2(17.305,47.41)))*804.92);
 vec2 rate=fwidth(px);
 vec2 d=fract(px)-.5;
 float spread=clamp(max(rate.x,rate.y)*.47,.041,.41);
 float dotMask=1.-smoothstep(.397-spread,.397+spread,length(d));
 float grid=mix(dotMask,.524,smoothstep(.38,1.03,max(rate.x,rate.y)));
 vec2 div=fwidth(cell);
 vec2 joinDist=.5-abs(fract(cell)-.5);
 vec2 seam=vec2(1.)-smoothstep(.002-div*.506,.002+div*.506,joinDist);
 seam*=min(vec2(1.),.0043/max(div,vec2(.0001)));
 float gap=1.-.718*max(seam.x,seam.y);
 vec3 towardViewer=normalize(vViewPosition);
 float side=1.-max(dot(normal,towardViewer),0.);
 float falloff=1.-.41*side*side;
 totalEmissiveRadiance*=led*(.101+1.875*grid)*gain*gap*falloff;
 diffuseColor.rgb*=gap*(.78+.39*grid);

