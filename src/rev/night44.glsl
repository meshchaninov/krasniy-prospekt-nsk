  // Night transmission. The shade of the window frame is independent
  // of the light source. Use the same room and drape coordinates as in
  // daylight so changing the clock does not change the furniture.
  if(afternoon32>0. && pixelWorld.y>4. && (tileId<12. || tileId==27. || tileId==28.)){
    bool office44=tileId>=12.;
    vec3 seed44=fract(sheetKey.zxy*vec3(5.13,7.32,9.73)+tileId*.221);
    float occupied44=office44 ? max(step(.82,sheetKey.y),smoothstep(.27,.52,vColor.g)) : step(.64,sheetKey.y);
    float power44=occupied44*smoothstep(.0,.68+.29*seed44.y,afternoon32)*smoothstep(4.,6.4,pixelWorld.y);
    // Compute derivatives in uniform control flow over a window. Fade
    // small objects toward the room average before they become subpixel.
    vec2 footprint44=fwidth(pane);
    float texel44=clamp(max(footprint44.x,footprint44.y),.002,.38);
    float fine44=1.-smoothstep(.032,.157,texel44);
    if(power44>0.){
      vec3 warm44=office44?vec3(1.05,.81,.56):vec3(1.40,.688,.30);
      vec3 cool44=office44?vec3(.61,.80,1.):vec3(.86,.85,.89);
      vec3 source44=mix(warm44,cool44,smoothstep(.18,.91,sheetKey.x));
      float watt44=.43+.74*seed44.z+.18*sheetKey.z;
      // Locate the first intersection behind the reveal. The glazed
      // aperture is a crop of the room, with the ceiling above its head.
      vec2 roomSlope44=offset*desc.zw;
      vec2 lo44=vec2(-.62,-.86);
      vec2 hi44=desc.zw+vec2(.53,.24);
      vec2 origin44=pane*desc.zw;
      vec2 size44=hi44-lo44;
      vec2 bound44=mix(lo44,hi44,step(vec2(0.),roomSlope44));
      vec2 t44=abs(bound44-origin44)/max(abs(roomSlope44),vec2(.0001));
      float depth44=(office44?4.5:2.63)+1.13*seed44.x;
      float first44=min(depth44,min(t44.x,t44.y));
      vec2 at44=(origin44+roomSlope44*first44-lo44)/size44;
      float rear44=smoothstep(depth44-.06,depth44,first44);
      float ceiling44=smoothstep(.986,1.,at44.y);
      float side44=1.-smoothstep(.002,.03,min(at44.x,1.-at44.x));
      vec2 lamp44=vec2(.31+.37*seed44.y,.37+.19*seed44.z);
      vec2 uv44=vec2(at44.x,first44/depth44);
      vec2 spot44=(uv44-lamp44)*vec2(size44.x,depth44);
      float fall44=1./(1.+.54*dot(spot44,spot44));
      float ambient44=(.39+.47*at44.y)*(.56+.52*fall44);
      ambient44*=1.-.33*side44-.16*rear44;
      // Retain real colour variation in the underlying room atlas.
      vec3 fabric44=clamp(insideLight,vec3(.0),vec3(1.));
      vec3 radiance44=(vec3(.36)+1.12*fabric44)*ambient44;
      radiance44=mix(radiance44,vec3(.24+.77*fall44),.82*ceiling44);
      if(fine44>0.){
        float aa44=.009+.84*texel44;
        // A tall cabinet seen at an intermediate depth occludes the
        // back wall, but never the ceiling in front of it.
        float z44=depth44*(.56+.23*seed44.y);
        vec2 cab44=(origin44+z44*roomSlope44-lo44)/size44;
        if(seed44.x>.5)cab44.x=1.-cab44.x;
        float width44=.21+.19*seed44.z;
        float height44=.64+.19*seed44.y;
        float hull44=max(cab44.x-width44,cab44.y-height44);
        float cabinet44=(1.-smoothstep(-aa44,aa44,hull44))*smoothstep(z44,z44+.1,first44);
        float divider44=1.-smoothstep(.003,.009+aa44,abs(cab44.x-.5*width44));
        radiance44*=1.-cabinet44*(.67+.15*divider44)*fine44;
        if(office44){
          // Ceiling-mounted rectangular luminaires in deeper bays.
          vec2 rect44=abs(spot44)-vec2(.48,.122);
          float panel44=1.-smoothstep(-aa44*2.,aa44*2.,max(rect44.x,rect44.y));
          radiance44+=vec3(2.18*panel44*ceiling44*fine44);
        }else{
          // The lamp and cord sit on a different plane from the wall.
          float zLamp44=depth44*lamp44.y;
          vec2 fixture44=origin44+roomSlope44*zLamp44-lo44-size44*vec2(lamp44.x,.84);
          float cord44=1.-smoothstep(.007,.016+aa44*2.,abs(fixture44.x));
          float shade44=max(abs(fixture44.x)+.37*fixture44.y-.173,abs(fixture44.y)-.103);
          float seen44=smoothstep(zLamp44-.03,zLamp44+.03,first44)*fine44;
          radiance44*=1.-.35*cord44*step(.10,fixture44.y)*seen44;
          radiance44+=vec3(1.7*(1.-smoothstep(-aa44,aa44,shade44))*seen44);
        }
      }
      // The same curtains as the daytime interior, now transmitting
      // light. edgeF accounts for the loss at grazing incidence.
      if(!office44){
        vec2 drape44=pane+offset*(.075+.081*sheetKey.y);
        float retreat44=.032*sin(3.142*drape44.y)+.012*sin(7.*drape44.y);
        float left44=.045+.347*sheetKey.y*sheetKey.y-retreat44;
        float right44=.974-.318*sheetKey.z+retreat44;
        float open44=min(drape44.x-left44,right44-drape44.x);
        float covered44=sheetKey.y>.84?.947:1.-smoothstep(-texel44,texel44,open44);
        float phase44=drape44.x*(65.+sheetKey.z*64.)+sheetKey.y*4.+2.2*retreat44;
        float folds44=sin(phase44)*(1.-smoothstep(.012,.065,texel44));
        float cotton44=(.27+.17*sheetKey.z)*(.91+.23*folds44)*(.76+.37*pane.y);
        radiance44=mix(radiance44,vec3(cotton44)+.19*radiance44,covered44*step(.18,sheetKey.x));
      }
      float reveal44=.29+.71*smoothstep(0.,.14,reach);
      float transmission44=gasket*(1.-.86*edgeF)*reveal44*smudge;
      outgoingLight+=source44*radiance44*(watt44*power44*transmission44);
    }
  }
