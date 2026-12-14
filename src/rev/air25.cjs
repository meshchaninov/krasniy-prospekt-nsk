// Integrate a shallow layer over a cleaner background. World Y is
// reconstructed at the fragment, including through the planar probes.
sub('const sunDir=V(-.976',`T.ShaderChunk.fog_fragment=\`
#ifdef USE_FOG
 #ifdef FOG_EXP2
 {
   vec3 step25=viewRange19*mat3(viewMatrix);
   float range25=length(step25);
   float nearY25=max(0.,cameraPosition.y);
   float farY25=max(0.,cameraPosition.y+step25.y);
   vec2 heights25=vec2(nearY25,farY25)*.079;
   // Integral over height of exp(-y/H). The rational limit avoids
   // cancellation for rays that stay almost parallel to the road.
   vec2 attenuation25=exp(-heights25);
   float dh25=heights25.y-heights25.x;
   float layer25=abs(dh25)<.028 ? .5*(attenuation25.x+attenuation25.y)
                  :(attenuation25.x-attenuation25.y)/dh25;
   float rangeKm25=range25*.001;
   float air25=rangeKm25*(.201+.216*layer25);
   float distant25=smoothstep(72.,590.,range25);
   float tail25=range25*fogDensity;
   air25+=tail25*tail25*(.091+.921*distant25);
   vec3 ext25=vec3(.91,.992,1.078)*air25;
   vec3 absorb25=exp(-ext25);
   vec3 fill25=fogColor*mix(vec3(.869,.866,.887),vec3(1.37,1.31,1.20),distant25);
   gl_FragColor.rgb=gl_FragColor.rgb*absorb25+fill25*(1.-absorb25);
 }
 #else
   gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(fogNear,fogFar,length(viewRange19)));
 #endif
#endif
\`
const sunDir=V(-.976`)

