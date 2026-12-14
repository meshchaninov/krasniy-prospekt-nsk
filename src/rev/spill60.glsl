 // Occluded fluorescent spill across the reveal and paving. The sources
 // have a finite width. Retain exterior lamp light outside the doorway.
 vec2 spot60=frontage60(geomW.xz);
 if(spot60.y> -3.26&&spot60.y<7.4&&spot60.x>1.3&&spot60.x<60.51&&zHeight<4.13){
   float gain60=shop60(spot60.x);
   float nearby60=.5*(shop60(spot60.x+.88)+shop60(spot60.x-.88));
   float bleed60=mix(gain60,nearby60,.44*smoothstep(0.,2.3,spot60.y));
   float gate60=(1.-smoothstep(3.4,7.4,spot60.y))*smoothstep(1.3,2.01,spot60.x)*(1.-smoothstep(59.78,60.51,spot60.x));
   field40.b*=mix(1.,.14+.86*bleed60,gate60);
   float side60=dot(geoN.xz,vec2(-arcBasis60.w,arcBasis60.z));
   float angle60=max(0.,geoN.y*.66-side60*.61);
   float through60=1.-smoothstep(1.42,4.73,spot60.y);
   float high60=1.-smoothstep(2.48,3.96,zHeight);
   float front60=(.65+.35*lamps40)*high60*gate60*through60;
   vec3 fluorescent60=(spot60.x<5.41||spot60.x>16.88&&spot60.x<23.84)?vec3(.81,1.,1.17):vec3(1.24,.893,.573);
   irradiance+=fluorescent60*front60*bleed60*(.174+.43*angle60)*(.12+field40.b);
 }

