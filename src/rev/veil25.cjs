// Near the sun, use two normalized Henyey-Greenstein lobes with
// different widths. Fade out of the sampled light volume continuously.
// Keep light shafts coupled to the shadow integrator instead of painting
// them into the sky. The sun disc and its visibility drive lens glare.
sub('float forward19=.008*phase19+.148*pow(phase19,7.)+.351*pow(phase19,56.);',`
   float mu25=clamp(phase19,0.,1.);
   vec2 phaseG25=vec2(.659,.867);
   vec2 atten25=inversesqrt(1.+phaseG25*(phaseG25-2.*mu25));
   vec2 phase25=(1.-phaseG25*phaseG25)*atten25*atten25*atten25;
   float forward19=dot(vec2(.0089,.00289),phase25)*smoothstep(.25,.495,mu25);
`)
sub('(.032*exp(-radius*2.13)+.367*exp(-radius*10.6))','(.023*exp(-radius*2.83)+.338*exp(-radius*10.1))')
sub('strength+=visibility*(1.-.52*t*span/244.);',`vec3 sample25=observer+D*t;
      float density25=.58+.42*exp(-max(sample25.y,0.)*.079);
      float weight25=density25*exp(-.00157*t*span);
      strength+=visibility*weight25;`)
sub('vec3(.267,.136,-.072)*weight19','vec3(.381,.159,-.133)*weight19')
// Cloud contrast in scene radiance. Unlit clouds become cooler and
// darker, light sources and the direct sun remain independent.
sub(' c*=1.-.37*pow(g,18.)*smoothstep(.14,.72,dot(c,vec3(.28,.64,.08)));',`
 float L25=max(.001,dot(c,vec3(.243,.66,.097)));
 float shoulder25=smoothstep(.26,2.5,L25);
 float skyEV25=clamp(log2(L25/.635),-2.6,1.7);
 float rel25=.387*skyEV25-.348-.253*pow(g,7.);
 float gray25=smoothstep(.61,.96,min(c.r,c.g)/max(.01,c.b));
 c*=exp2(rel25*mix(.32,1.,gray25)*(1.-.72*shoulder25));
 c*=1.-.37*pow(g,18.)*smoothstep(.14,.72,L25);`)
sub('pow(g,55.)*.292','pow(g,55.)*.166')
sub('.292*pow(glint10,55.)','.166*pow(glint10,55.)')

