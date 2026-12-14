   // Match eye span, eye line and lip line in atlas pixels. Apply the same
   // blinking and reading offsets to both samples so the eyes move together.
   float feature17=castFace17.x;
   float has17=abs(feature17);
   vec2 secondary17=vec2(0.);
   float mask17=0.;
   if(has17>.01){
    float forehead17=smoothstep(-46.,-24.,p11.y);
    float side17=1.-smoothstep(57.,79.,abs(p11.x));
    float base17=feature17<0.?1.-smoothstep(22.,43.,p11.y):1.-smoothstep(90.,113.,p11.y);
    mask17=has17*forehead17*side17*base17;
    secondary17=(atlas17.xy+p11*atlas17.zw)/1254.;
    secondary17.y=1.-secondary17.y;
    vec2 pupil17=secondary17+(pt-photo.xy);
    vec3 sample17=texture2D(features,pupil17).rgb;
    faceTex=mix(faceTex,sample17,mask17);
   }
