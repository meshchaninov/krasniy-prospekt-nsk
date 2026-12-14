    if(coatValid13>.5&&serial>3.5&&length(vViewPosition)<33.){
     float d13=length(vViewPosition);
     float near13=1.-smoothstep(14.,33.,d13);
     vec3 eye13=normalize(vViewPosition);
     float f13=1.-saturate(dot(normal,eye13));
     float edge13=f13*f13*f13;
     if(role==1){
      // The pigmented base and the polished clear layer have separate
      // colour response. Dust and spray scatter and dim the clear layer.
      vec3 W13=(vec4(normal,0.)*viewMatrix).xyz;
      vec3 ray13=sharpCoat13(normal,eye13,.112+.673*grit+.84*(1.-near13));
      float pearl13=dot(vPaint,vec3(.27,.62,.11));
      float varnish13=near13*(1.-.923*grit);
      float sparkle13=(.085+.044*pearl13+.231*edge13)*varnish13;
      vec3 substrate13=outgoingLight*(1.-near13*(.084+.036*pearl13));
      outgoingLight=mix(substrate13,ray13*(.898+.23*vPaint),sparkle13);
      float hood13=smoothstep(.678,.961,W13.y)*smoothstep(.966,1.4,vBodyCoord.z);
      outgoingLight*=1.-.137*hood13;
      if(vSurface.z>1.002){
       float hem13=(1.-vDecal.y)*(gl_FrontFacing?.75:1.35);
       float line13=1.-smoothstep(.0003,.0037,hem13);
       float lip13=1.-smoothstep(.0,.007,abs(hem13-.006));
       outgoingLight*=1.+(.083*lip13-.644*line13)*near13*smoothstep(1.004,1.117,vSurface.z);
      }
      float return13=1.-smoothstep(.18,.47,vBodyCoord.y);
      outgoingLight*=1.-.30*return13;
      if(d13<12.){
       // Water collects at the foot of the side windows, on the hood
       // and on the boot. Die-pressed flanks stay cleaner near the crown.
       float crown13=smoothstep(.47,.91,W13.y);
       vec2 lateral13=vec2(vBodyCoord.z+vBodyCoord.x,vBodyCoord.y);
       vec2 panel13=W13.y>.707?vBodyCoord.xz:lateral13;
       vec2 wet13=beads13(panel13*74.+serial*.491);
       float droplets13=(.122+.537*crown13)*(1.-smoothstep(1.3,6.1,d13));
       outgoingLight+=droplets13*(wet13.y*vec3(.374,.388,.426)-wet13.x*min(outgoingLight,vec3(.751))*.474);
       float grain13=texture2D(autoNoise,panel13*5.17).a-.49;
       outgoingLight*=1.+grain13*(.055+.079*edge13);
       // The stamped edge adjacent to the hood seam catches skylight.
       if(crown13>.8&&vBodyCoord.z>1.02&&vBodyCoord.y<1.21){
        float crease13=abs(vDecal.x-.5)-.375;
        float ridge13=1.-smoothstep(.0,.008,abs(crease13+.007));
        float heel13=1.-smoothstep(.0,.014,abs(crease13-.008));
        float end13=smoothstep(.01,.135,vDecal.y)*(1.-smoothstep(.897,.997,vDecal.y));
        outgoingLight*=1.+end13*(.146*ridge13-.154*heel13);
       }
      }
     }else if(role==0&&vSurface.y>.62&&vSurface.x<.36){
      vec3 chrome13=sharpCoat13(normal,eye13,.28+2.16*vSurface.x);
      float weight13=(.164+.31*edge13+.166*smoothstep(.63,.91,vSurface.y))*near13;
      outgoingLight=mix(outgoingLight,chrome13*(.576+diffuseColor.rgb)*1.238,weight13);
     }else if(role==2||role==3||role==4||role==7){
      float flashes13=.07+.306*edge13;
      vec3 cover13=sharpCoat13(normal,eye13,.291);
      outgoingLight+=near13*flashes13*(cover13*.744+.119*diffuseColor.rgb);
     }else if(role==5){
      // Recessed plate frame and embossed reflective foil.
      vec2 inset13=min(vDecal,1.-vDecal)*vec2(4.31,1.);
      outgoingLight*=.717+.283*smoothstep(.02,.10,min(inset13.x,inset13.y));
     }
    }
