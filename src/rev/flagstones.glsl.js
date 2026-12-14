microTilt=.065*tint;
 // Ground-level occlusion, eave runoff and disturbed margins of planted beds.
 vec3 deposit=texture2D(edgeMoisture,(st+.074*(grainMap.rb-.5))/456.+.5).rgb;
 float wash=deposit.g*(.67+.43*flakes.b+.31*grainMap.r);
 float grime=clamp(deposit.r*.718+deposit.b*.26,0.,1.);
 float lineWear=clamp(grime*(.79+.61*edgeGrain+.65*grout),0.,.93);
 float chipSeed=smoothstep(.527,.699,grainMap.r*.45+flakes.a*.32+lot.x*.23);
 float flakeNoise=.56*texture2D(patchTex,st*3.286).r+.44*texture2D(patchTex,st*11.176).b;
 float notch=1.-smoothstep(.002,.03+.071*chipSeed, min(border.x,border.y)+.32*(flakeNoise-.501));
 float chipSide=dot(fract(slab)-.5,normalize(lot.xy-.497));
 float spalled=chipSeed*notch*detailMask*smoothstep(.11,.497,chipSide+.67*(grainMap.a-.48));
 float streak=smoothstep(.54,.664,.434*flakes.b+.35*crag.g+.216*flakeNoise);
 float darkJoint=max(spalled,.67*joint*streak);
 vec3 granules=texture2D(grit,st*1.947).rgb;
 vec3 dust=vec3(.055,.034,.018)+granules*.46;
 diffuseColor.rgb=mix(diffuseColor.rgb,dust,clamp(darkJoint*.67+lineWear*streak*.56,0.,.87));
 diffuseColor.rgb*=1.-.41*grime-.29*lineWear-.21*darkJoint-.173*streak;
 diffuseColor.rgb+=vec3(.026,.022,.013)*smoothstep(.596,.693,flakeNoise)*streak;
 gritNormal+=.58*spalled*vec2(grainMap.r-.5,flakeNoise-.5);
 // Water under eaves and in lowered corners, drier behind the reveals.
 float trough=.222*wash+.052*darkJoint+.042*streak-.073*deposit.r;
 basin+=trough;
 low+=trough*.93+.038*deposit.b;
 microTilt+=.097*wash-.108*spalled;
