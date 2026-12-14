   // All normals are in metres in world axes. Lambert term toward the
   // front overhead strip plus a softer return from the opposite shelf.
   vec3 P60=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
   vec3 N60=normalize((vec4(normal,0.)*viewMatrix).xyz);
   vec2 bay60=frontage60(P60.xz);
   float lit60=shop60(bay60.x);
   float facing60=dot(N60.xz,vec2(-arcBasis60.w,arcBasis60.z));
   float lux60=clamp(.68*N60.y+.44*facing60+.22,.0,1.);
   float height60=smoothstep(.26,1.41,P60.y);
   float warm60=(bay60.x>5.36&&bay60.x<16.88||bay60.x>23.84)?1.:0.;
   vec3 lamp60=mix(vec3(.89,1.,1.12),vec3(1.16,.976,.807),warm60);
   outgoingLight+=lamp60*diffuseColor.rgb*lit60*(.143+.274*lux60)*(.58+.42*height60);
   #include <opaque_fragment>
