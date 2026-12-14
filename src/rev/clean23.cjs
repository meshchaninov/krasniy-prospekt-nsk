{
 // A dark starter jacket has tie ends on both the original cloth and
 // the raised drawstrings. Blend through to the unprinted reverse swatch
 // under the cords. Avoid the grey atlas border at the sleeve head.
 sub(' let mx=alt?lineup[i][0]/1536:cx/2172',` if(identity===5&&!back&&region==='body'&&bone===1){
   let large23=step(abs(tx),17,24)*(1-step(abs(tx),44,54))*step(ty,137,149)*(1-step(ty,189,207))
   seam=max(seam,2*large23)
 }
 let mx=alt?lineup[i][0]/1536:cx/2172`)
 sub('ty=min(ty,[349,352,352,357,349,344,367,363][i])',`ty=min(ty,[349,352,352,357,349,344,367,363][i])
  if(identity===5)ty+=29*(1.-step(py,144,211))`)
 sub(' if(region===\'body\'&&py<171)',` if(region==='body'&&bone===0){
   // A long coat encloses the high waistband. Taper the hidden portion
   // only, leaving the actual seat width intact below the jacket.
   const hide23=1.-step(py,belt-26,belt+3)
   xx*=1.-.164*hide23;zz*=1.-.161*hide23
 }
 if(region==='body'&&py<171)`)
 sub('xx-=2.83*d*tuck23;zz-=f*3.68*tuck23','xx-=(3.22*d+1.37*sign)*tuck23;zz-=f*4.71*tuck23')
}
