    if(coatValid13>.5&&length(vViewPosition)<23.){
     vec3 eye13=normalize(vViewPosition);
     float fade13=1.-smoothstep(12.,23.,length(vViewPosition));
     float grazing13=1.-saturate(dot(eye13,normal));
     if(vTire.y>.421&&vAxle.x>.178){
      // Satin spoke recesses and the brighter machined perimeter.
      float bright13=smoothstep(.21,.34,vAxle.x);
      vec3 reflection13=sharpCoat13(normal,eye13,.67+.86*(1.-bright13));
      float amount13=(.099+.203*bright13+.136*grazing13)*fade13;
      outgoingLight=mix(outgoingLight,reflection13*(.386+1.317*diffuseColor.rgb),amount13);
     }else if(vTire.y<.01&&rimR>.727){
      float shoulder13=smoothstep(.886,.982,rimR);
      float edge13=1.-smoothstep(.006,.018,abs(rimR-.912));
      float sheen13=(.021+.049*grazing13*grazing13)*shoulder13+.014*edge13;
      float road13=smoothstep(-.937,-.61,rimHeight);
      // Damp tread blocks remain dark inside the grooves.
      float damp13=smoothstep(.007,.026,diffuseColor.g);
      outgoingLight+=sharpCoat13(normal,eye13,1.93)*fade13*sheen13*road13*damp13;
      outgoingLight*=.91+.113*road13;
     }
    }
