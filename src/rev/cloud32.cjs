{
// Shoulder on the overcast forward hemisphere. Apply the same mapping to
// clear panes so that the reflected sky stays colour matched to the dome.
const colour32=`float lightCloud32=dot(raw32,vec3(.213,.715,.072));
 vec3 hCloud32=max(vec3(.0),mix(vec3(lightCloud32),raw32,1.23));
 vec3 light32=hCloud32*vec3(1.74,1.89,2.16)*(1.-.28*pow(alignment32,6.));
 light32*=mix(.87,1.045,smoothstep(.19,.599,lightCloud32));`
sub('c*=vec3(2.69,2.80,2.93);',`vec3 raw32=c;float alignment32=g;
 `+colour32+`
 c=light32;`)
sub('if(afternoon32>.5)heavens=raw32*vec3(2.69,2.8,2.93)+vec3(1.,.91,.78)*(.17*pow(glint10,55.)+1.06*pow(glint10,1200.));',`if(afternoon32>.5){
 float alignment32=glint10;
 `+colour32+`
 heavens=light32+vec3(1.,.91,.78)*(.17*pow(glint10,55.)+1.06*pow(glint10,1200.));
}`)
// Use a spectrum closer to wet turf, with dark hollows at the base of
// sparse blade clumps. Taper the sampled grass response near worn edges.
sub("diffuseColor.rgb*=.64+.36*smoothstep(.1,.27,edgeField);",`diffuseColor.rgb*=.64+.36*smoothstep(.1,.27,edgeField);
 float channel32=dot(diffuseColor.rgb,vec3(.23,.67,.10));
 float patch32=smoothstep(.364,.591, .51*weather.b+.29*fineField.g+.20*tufts.r);
 vec3 wet32=mix(vec3(.322,.444,.672),vec3(.547,.712,.719),patch32);
 vec3 grass32=mix(diffuseColor.rgb,vec3(channel32),.108)*wet32;
 diffuseColor.rgb=mix(diffuseColor.rgb,grass32,bounceTime32*(1.-wear*.72));`)
sub("cutTime:time,fadeBand,meadowBand", "cutTime:time,fadeBand,meadowBand,bladeSun32:daylight32")
sub("s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',`\n #include <normal_fragment_begin>\n if(!gl_FrontFacing)normal=-normal;",`s.fragmentShader='uniform float bladeSun32;\\n'+s.fragmentShader.replace('#include <normal_fragment_begin>',\`
 #include <normal_fragment_begin>
 diffuseColor.rgb*=mix(vec3(1.),vec3(.54,.735,.91),bladeSun32);
 if(!gl_FrontFacing)normal=-normal;`)
}

