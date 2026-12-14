   // Bus glazing shares its reflection probe with the painted panels.
   // Keep the seat rows visible through the main belt of glass. The darker
   // band above it is bonded to the header. Door leaves use local UVs.
   if(paneKind13<.5){
    vec3 eye38=normalize(vViewPosition);
    float dist38=length(vViewPosition);
    float end38=smoothstep(4.86,5.48,abs(paneLocal.z));
    float head38=smoothstep(2.245,2.518,paneLocal.y);
    float door38=1.-smoothstep(.48,1.24,abs(paneLocal.x));
    float belt38=smoothstep(.97,1.44,paneLocal.y);
    vec2 edge38=min(sealUV,1.-sealUV);
    vec2 chart38=vec2(mix(paneLocal.z,paneLocal.x,end38),paneLocal.y);
    float width38=mix(1.53,2.3,end38);
    float distEdge38=min(edge38.x*mix(width38,.51,door38),edge38.y*1.342);
    float aa38=max(fwidth(distEdge38)*.61,.004);
    float print38=1.-smoothstep(.022-aa38,.029+aa38,distEdge38);
    vec3 light38=outgoingLight;
    if(coatValid13>.5){
     float lean38=.0038*(.5-sealUV.y);
     vec3 n38=normalize(normal+vec3(0.,lean38,0.));
     vec3 probe38=sharpCoat13(n38,eye38,.67+1.23*smoothstep(16.,112.,dist38));
     float blend38=(.131+.258*fresnel)*mix(1.,.79,end38)*(1.-smoothstep(62.,141.,dist38));
     light38=mix(light38,probe38*vec3(.813,.938,.95),blend38);
    }
    light38*=mix(vec3(.844,.929,.943),vec3(.591,.714,.765),head38);
    if(dist38<10.){
     vec2 bead38=beads13(chart38*vec2(58.,56.));
     float remain38=(1.-smoothstep(3.,9.,dist38))*(.31+.67*max(head38,print38));
     light38+=remain38*(bead38.g*vec3(.22,.24,.26)-bead38.r*min(light38,vec3(.31))*.55);
    }
    outgoingLight=mix(light38,vec3(.005,.007,.009)+.062*light38,.91*print38);
    float opacity38=.509+.034*belt38+.215*head38+.303*fresnel-.061*end38;
    diffuseColor.a=mix(clamp(opacity38,.443,.963),.977,print38);
   }

