 // vMapUv is local metres / 2, with -Z as the second component.
 // The sward and its individual stems read the same damp and fallow patches.
 vec2 field=vMapUv*2.;
 float radField=length(field);
 vec2 site62=vec2(field.x,-field.y);
 float outer62=step(25.,radField);
 float side62=abs(dot(field,vec2(.989506,.144492)))/radField;
 float run62=mix(.139543,.488177,outer62);
 // Signed distance to the *side* of the nearest flight, excluding the
 // paved sector and retaining a thin bare strip under the outer riser.
 float stair62=radField*(side62*sqrt(1.-run62*run62)-run62*sqrt(max(0.,1.-side62*side62)));
 float border62=mix(min(radField-12.6,24.3-radField),min(radField-26.,36.-radField),outer62)-.095;
 float lamp62=8.;
 if(outer62>.5 && side62>.51){
   // Nearest occupied spoke. Only the even positions of 38 are populated.
   float theta62=atan(site62.x,site62.y)-.145;
   float angle62=(floor(theta62*3.0239439+.5))*.33069396;
   float da62=theta62-angle62;
   float along62=radField*cos(da62)-27.1;
   along62-=clamp(floor(along62/1.91+.5),0.,3.)*1.91;
   vec2 out62=abs(vec2(radField*sin(da62),along62))-vec2(.39,.145);
   lamp62=length(max(out62,0.))+min(max(out62.x,out62.y),0.);
 }
 float edgeField=min(stair62,min(lamp62,border62));
 vec3 weather=texture2D(fieldTex,field*.0331).rgb;
 vec3 fineField=texture2D(fieldTex,field*.2343).rgb;
 vec3 tufts=texture2D(fieldTex,field*1.7381).rgb;
 // A windrow of cut stems and matted, damp soil in the trimmer margin.
 float drain62=dot(field/radField,weather.xy-.5);
 float swale62=.53*weather.b+.26*fineField.g+.21*tufts.r;
 float fleck62=tufts.g-.5;
 float wash62=(fineField.r-.48)*.38+fleck62*.25;
 float wear=1.-smoothstep(-.045,.14+.15*weather.b,edgeField+wash62);
 float thin62=.64*weather.r+.27*fineField.b+.09*tufts.g;
 float bleached=smoothstep(.50,.669,thin62);
 // Preserve the native blade scale of the scan. Break up repeated clumps
 // using rotated samples and a gently advected sample of dry thatch.
 vec2 lay62=mat2(.73,.68,-.68,.73)*field;
 vec3 weeds=texture2D(map,lay62*.91).rgb;
 vec3 mat62=texture2D(map,mat2(.35,-.94,.94,.35)*field*.435+.36*weather.gb).rgb;
 float patch32=smoothstep(.35,.613,swale62);
 float shade62=clamp(.936+1.17*(swale62-.48)+.29*drain62+.58*(tufts.b-.49),.51,1.44);
 diffuseColor.rgb*=vec3(.842,1.032,.98)*(vec3(.58)+1.30*weeds+1.15*mat62)*shade62;
 diffuseColor.rgb*=mix(vec3(.912,1.,1.14),vec3(1.69,1.023,.89),bleached);
 vec3 stained=texture2D(dirt,field*.61).rgb*vec3(.62,.595,.52);
 float bare62=smoothstep(.617,.727,thin62+.22*(tufts.b-.5));
 diffuseColor.rgb=mix(diffuseColor.rgb,stained,max(.65*bare62,.78*wear));
 float contact62=(1.-smoothstep(-.012,.107,edgeField))*.42+
   (1.-smoothstep(.0,.26,lamp62))*.3+(1.-smoothstep(.0,.23,stair62))*.15;
 diffuseColor.rgb*=1.-min(.76,contact62);
 float channel32=dot(diffuseColor.rgb,vec3(.23,.67,.10));
 vec3 wet32=mix(vec3(.351,.466,.655),vec3(.589,.793,.88),patch32);
 vec3 grass32=mix(diffuseColor.rgb,vec3(channel32),.143)*wet32;
 diffuseColor.rgb=mix(diffuseColor.rgb,grass32,bounceTime32*(1.-wear*.48));
