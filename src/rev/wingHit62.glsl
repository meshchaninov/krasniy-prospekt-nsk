// Trace a specular ray against the two converging office elevations, including
// the projected spandrels. The local planar capture still supplies the street.
// Use an analytic material at the hit so off-screen wings remain in the glass.
vec4 wingHit62(vec3 point,vec3 ray,vec2 origin,vec2 segment,float footprint){
 float len=length(segment);
 vec2 along=segment/len;
 vec2 facing=vec2(-along.y,along.x);
 float den=dot(ray.xz,facing);
 float t=(.155-dot(point.xz-origin,facing))/min(-.0001,den);
 if(den>-.015||t<.52||t>65.)return vec4(0.);
 vec3 hit=point+t*ray;
 float x=dot(hit.xz-origin,along);
 float y=hit.y-5.06;
 float blur=clamp(footprint*(1.+t/max(length(point-cameraPosition),1.))/max(.28,-den),.012,.61);
 float edge=min(min(x,len-x),min(y,34.59-y));
 if(edge< -blur)return vec4(0.);
 float base=mod(y,3.459);
 float bay=len*.25;
 float slot=mod(x,bay)-.2825;
 float W=(bay-.565)/6.;
 float a=mod(slot,W);
 float tile=min(min(base,2.17-base),min(slot,bay-.565-slot));
 float opening=smoothstep(-blur,blur,tile);
 float frame=min(min(a,W-a),min(abs(base-.365),abs(base-1.805)));
 float rail=(1.-smoothstep(.035-blur,.035+blur,frame))*min(1.,.054/blur);
 vec2 id=floor(vec2(x/bay,y/3.459));
 float seed=fract(37.31*fract(dot(id,vec2(.13327,.7435))));
 float warm=step(seed,.296);
 float wall=1.-smoothstep(.009-blur,.009+blur,min(abs(base-2.8145),abs(mod(x,bay/6.)-bay/12.)));
 vec3 cladding=vec3(.803,.791,.766)*(1.-wall*.28*min(1.,.022/blur));
 float solar=max(0.,dot(facing,solar32.xz))*.94;
 float day=.046+bounceTime32*.956;
 float shade=.42+.58*smoothstep(0.,.71,2.17-base);
 vec3 office=mix(vec3(.069,.103,.146),vec3(.29,.338,.373),seed)*shade;
 vec3 diffuse=mix(cladding,mix(office,vec3(.653,.666,.674),rail),opening);
 vec3 light=diffuse*(vec3(.236,.309,.417)+vec3(1.06,.975,.803)*solar)*day;
 light+=vec3(1.,.816,.56)*(.51*warm*opening*(1.-rail)*afternoon32);
 return vec4(light,smoothstep(-blur,blur,edge));
}
