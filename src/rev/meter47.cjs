{
 // Preserve four more stops near black for the low-light meter. Hold
 // bright city views on the established curve. Adapt only below a deep
 // shadow threshold with highlight protection and temporal integration.
 sub('clamp(log2(max(.011,lum)),-6.,.6)+6.)/7.', 'clamp(log2(max(.0009765625,lum)),-10.,.6)+10.)/11.')
 sub('float avg=sum.x*7./max(sum.y,.001)-6.;', 'float avg=sum.x*11./max(sum.y,.001)-10.;')
 sub('float wanted=exp2(key);',`float dark47=smoothstep(5.78,8.9,-avg);
   float room47=1.-smoothstep(.013,.095,high+.76*hot);
   float wanted=exp2(key+.515*dark47*room47);`)
 sub('(avg+6.)/7.,high','(avg+10.)/11.,high')
}
