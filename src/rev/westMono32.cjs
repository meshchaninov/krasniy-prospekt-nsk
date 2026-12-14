{
 // Optional follow-up to west32.cjs. Keep baseline quadratic attenuation
 // along all rays, thinning only the extra distant contribution. This
 // prevents the transition from bringing a farther surface into focus.
 swap('   float mid32=smoothstep(142.,350.,range25)*','   vec3 ext25=',`   float mid32=smoothstep(142.,228.,range25)*(1.-smoothstep(565.,783.,range25));
   float low32=layer25*layer25*(.773-.274*layer25);
   float clear32=mid32*(1.-low32)*max(0.,distant25-.008);
   air25+=tail25*tail25*(.091+.921*(distant25-clear32));`)
}
