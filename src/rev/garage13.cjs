// OSM ways 220039306 and 82514556. Both retain all existing hulls,
// landings and service apertures. The fine metalwork is observational.
sub('function utilityBay(e,x,w,H,j,entry){',read('garage13.js')+`
function utilityBay(e,x,w,H,j,entry){
 if(e.utility===22||e.utility===27)return garageBay13(e,x,w,H,j,entry)`)
sub('if([18,22,27,43].includes(i)){e.utility=i;e.section=id}',`if([18,22,27,43].includes(i)){e.utility=i;e.section=id}
  if(i===22||i===27)garageRoof13(e,ground)`)
sub('}else panel(0,0,0,len,ground,clr,render,[.61,.69,.97,.95])',`}else if(i===22)garageReturn13(e,ground)
  else panel(0,0,0,len,ground,clr,render,[.61,.69,.97,.95])`)
