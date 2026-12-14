{
 // Blend a closed-lid detail from the same face into each portrait.
 // Use the existing registration so the cheeks never slide with the eyelids.
 sub('function shade(s){\n  s.vertexShader=', 'function shade(s){\n  s.uniforms.cabTime41=time\n  s.vertexShader=')
 sub("s.fragmentShader=describe+'uniform sampler2D decalSheet,autoNoise;", "s.fragmentShader=describe+'uniform float cabTime41;varying vec3 headLocal41;uniform sampler2D decalSheet,autoNoise;")
 sub("attribute vec3 finishData;attribute vec3 vehicleRGB;attribute vec4 vehicleData;", "attribute vec3 finishData;attribute vec3 vehicleRGB;attribute vec4 vehicleData;varying vec3 headLocal41;")
 sub("transformed=pilot41;vBodyCoord=position;",`transformed=pilot41;vBodyCoord=position;
    float eye41=abs(drivePose41.w);
    headLocal41=position-vec3(eye41>1.52?.655:drivePose41.w>0.?.395:-.394,eye41,eye41>1.52?4.61:.123);`)
 sub('float temple=smoothstep(.337,.408,abs(vDecal.x-.5));',`if(role<20){
        float when=fract((cabTime41+serial*1.57)/(3.22+fract(serial*.381)*2.25));
        float blink=smoothstep(.948,.974,when)*(1.-smoothstep(.974,1.,when));
        vec2 pt=(vDecal-vec2(.5,.501));
        vec2 opening=vec2((abs(pt.x)-.164)/.096,pt.y/.041);
        float mask=1.-smoothstep(.69,1.21,length(opening));
        if(mask*blink>.0){
         vec2 lid=fp-vec2(0.,9.-3.*opening.y);
         vec3 shut=texture2D(decalSheet,vec2(lid.x,2048.-lid.y)/2048.).rgb;
         shut*=.67+.36*smoothstep(.0,.51,abs(opening.y+.27-.16*opening.x*opening.x));
         cut=mix(cut,shut,mask*blink);
        }
        cut*=.79+.21*smoothstep(-.112,-.074,headLocal41.y);
      }
      float temple=smoothstep(.337,.408,abs(vDecal.x-.5));`)
 sub('vec2 strand41=vDecal*vec2(17.,.74)+.12*sin(vDecal.yx*13.);',`vec3 local41=headLocal41*vec3(11.9,8.74,10.);
       float az41=atan(local41.x,local41.z);
       float sweep41=az41+.43*local41.y+.07*sin(7.*az41+4.*local41.y);
       vec2 strand41=vec2(sweep41*.71,local41.y*.18);
       float wisp41=.5+.5*sin(sweep41*123.+sin(4.*az41+local41.y*15.)*3.);

       diffuseColor.rgb*=vec3(.79,.78,.77)+vec3(.37,.32,.31)*wisp41;
       if(portrait==3.)diffuseColor.rgb=mix(vec3(.028,.024,.022),vec3(.108,.092,.078),wisp41*wisp41*.34);
       if(portrait==2.)diffuseColor.rgb*=.61+.52*smoothstep(.09,.26,local41.y);
       if(portrait==1.){
        float crown=smoothstep(.05,.71,local41.z+.26*local41.y)*smoothstep(.26,.69,local41.y);
        diffuseColor.rgb=mix(vec3(.048,.033,.027),vec3(.138,.101,.081),crown);
       }`)
 sub('if(portrait==1.)diffuseColor.rgb=vec3(.077,.044,.023);','')
 sub('float size=.053+.208*seed.b*seed.b;',`q.y+=.073*(seed.g-.5)*q.x;
     q.y*=1.-.22*seed.r;
     float size=.029+.164*seed.b*seed.b*seed.b;
     q.x+=.17*q.y*q.y*(seed.r-.5);`)
 sub('vec2 beads=beads13(chartW13*vec2(63.,61.))*wet13;',`vec2 patch41=texture2D(sealRain,chartW13*vec2(1.83,.59)).rg;
     float still41=smoothstep(.29,.66,patch41.g);
     vec2 beads=beads13(chartW13*vec2(67.,64.)+.36*patch41)*wet13*(.36+.73*still41);
     beads+=beads13(chartW13*vec2(132.,113.)+vec2(1.65,4.71))*wet13*still41*.39;`)
}
