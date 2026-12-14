 // Water runs down a displaced joint and then spreads into porous stone.
 // One-sided chips and hairline cracks are tied to the actual slab grid.
 float border11=min(border.x,border.y);
 float weather11=smoothstep(.431,.651,.48*crag.g+.32*flakes.a+.20*grainMap.r);
 float joint11=1.-smoothstep(.012,.084+.11*weather11,border11+.216*(flakeNoise-.49));
 float mortar11=joint11*detailMask*weather11;
 float mineral11=clamp(deposit.b*(.84+.68*grout+.53*edgeGrain),0.,1.);
 float damp11=smoothstep(.342,.61,flakes.a+.36*(grainMap.g-.49))*min(1.,.15+.97*deposit.g+.75*mineral11+.44*curb);
 vec2 cell11=fract(slab);
 cell11=mix(cell11,1.-cell11,step(vec2(.5),lot.xy));
 float snap11=abs(dot(cell11,vec2(.57+lot.y,.54+lot.x))-.23-.61*lot.y+
                   .236*(grainMap.r-.49)+.179*(flakeNoise-.49));
 float break11=(1.-smoothstep(.002,.013+.019*weather11,snap11))*smoothstep(.947,.988,lot.z)*detailMask;
 float crumb11=smoothstep(.107,.164,granules.r+.045*(grainMap.b-.49));
 float scale11=smoothstep(.53,.697,flakes.g+.59*(flakeNoise-.49));
 vec3 mud11=vec3(.072,.047,.029)+granules*.27;
 diffuseColor.rgb=mix(diffuseColor.rgb,mud11,clamp(.302*mortar11+mineral11*(.15+.66*scale11),0.,.82));
 diffuseColor.rgb*=1.-.666*break11-.126*damp11-.084*weather11;
 // Neighbouring slabs hold different mineral staining in worn pedestrian runs.
 float scuff11=smoothstep(.43,.592,.38*broad.g+.43*crag.b+.19*flakes.r);
 diffuseColor.rgb*=mix(vec3(.924,.946,.986),vec3(1.133,1.071,1.015),scuff11);
 microTilt+=.042*scuff11;
 diffuseColor.rgb+=vec3(.055,.046,.033)*crumb11*(.12+mineral11+.44*mortar11);
 gritNormal+=vec2(1.,-.564)*(break11*.311+.14*mortar11)*(flakeNoise-.22);
 float sill11=smoothstep(.604,.958,deposit.b);
 float trough=.168*wash+.042*darkJoint+.032*streak-.061*deposit.r+.051*damp11+.038*mortar11+.062*break11-.149*sill11;
