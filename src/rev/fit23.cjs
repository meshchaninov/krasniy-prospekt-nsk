{
 // Fit the jacket over the pelvis and let the sleeves blend into the
 // armholes. Keep the lower rings on the same curve as pocket hardware.
 sub('  xx+=d*(fold-taper*',`  let fall23=step(py,belt-74,belt-21)
  let over23=clamp((belt-326)/40,0,1)
  let ease23=fall23*(max(0,73.-72.*width)+over23*4.12)
  xx+=d*ease23
  zz+=f*fall23*(3.1+over23*6.37)
  xx+=d*(fold-taper*`)
 sub('   rz*=1.-.056*q',`   rz*=1.+.103*q
   ox-=1.65*q
   py-=1.62*q`)
 sub('  xx+=d*fold\n  zz+=f*fold\n }\n if(region===\'hood8\')',`  let shoulder23=step(py,146,161)*(1-step(py,172,219))
  let diagonal23=.13*py+2.53*f-.976*sign*d
  let cap23=shoulder23*(1.38*sin(diagonal23)+.8*cos(diagonal23*2.13))
  xx+=d*(fold+cap23)
  zz+=f*(fold+cap23+1.753*shoulder23)
 }
 if(region==='hood8')`)
 sub('    shadow*=.97-.268*max(0,-sign*d)',`    shadow*=1.-.27*step(py,159,190)*(1-step(py,202,246))*step(-sign*d,.06,.77)
    shadow*=.97-.268*max(0,-sign*d)`)
 // Give the short shirt a belt rather than stretching the shirttail
 // across the hip. Sample each leg within the fabric, even beneath hems.
 sub(" if(region==='hair'){tx=xx*.70;",` if(region==='leg'){
   let tuck23=1.-step(py,belt-10,belt+18)
   xx-=2.83*d*tuck23;zz-=f*3.68*tuck23
   let y0=max(belt+19,377)
   ty+=max(0,y0-344)*(1-step(py,344,502))
 }
 if(region==='body'&&bone===0){
   tx=xx*.57
   ty=max(py,belt+21)+(py-310)*.23
 }
 if(region==='hair'){tx=xx*.70;`)
 sub(' surface([[383,54,26],[366,68,42,0,-3],[327,63,40,0,0,.72],[307,49,33]],0,\'body\')',` surface([[383,54,26],[366,66,42,0,-3],[347,65,42,0,-2],[331,64,41,0,0,.82],[316,64,40,0,0,.77],[308,62,39,0,0,.66],[295,51,34]],0,'body',1,18)
 if(identity===4)surface([[325,63,40],[324,67,43],[321,67,43],[312,67,43],[310,63,40]],0,'strap23',1,23)`)
 sub(" }else if(region==='hand')photoUV.push",` }else if(region==='strap23'){
   let buckle=!back&&abs(xx)<13
   let c=buckle?.205:.024
   photoUV.push(c*1.08,c*.91,-1,c*.843)
 }else if(region==='hand')photoUV.push`)
 sub('profileUV.push(ink23,fade23,material)',"profileUV.push(ink23,fade23,region==='strap23'?-.44:material)")
 swap('   seam((x0-5)*s,(x0+3)*s,151,y,','  // Pattern positions use the same fitted',`
   // Turn the tie through a metal eye and let the tail follow the
   // shoulder. Use the panel triangle beneath each strand to prevent
   // straight segments cutting through the fold as it animates.
   sewing15=true
   const tip23=y+4*s+4*sin(2*identity)
   const lace23=t=>s*(x0-7+6*t+2.65*sin(4*t+.35*s)+1.8*sin(t*2.23))
   button(lace23(0),151,2.61,0x666358)
   button(lace23(0),151,1.32,0x282728)
   const core23=identity===3?0x675659:identity===1?0xa39f91:0x373539
   sew(5,15,(u,v)=>{
     let t=1.-v,a=u*PI
     let lit=.47+.56*sin(a)+.4*cos(a)+.09*cos(t*44)
     return [lace23(t)+1.11*cos(a),151+t*(tip23-151),2.25+1.15*sin(a)+.65*sin(PI*t),lit,core23]
   })
   sew(6,4,(u,v)=>{
     let a=u*PI
     return [lace23(1)+1.36*cos(a),tip23+5.29*(1.-v),2.41+1.43*sin(a),.58+.48*cos(a)+.65*sin(a),0x8d857d]
   },true)
   sewing15=false
  }
`)
 // Reduce baked shading from a plate's thin cuff line on lighter dyes.
 sub('ty=min(ty,[349,352,352,357,349,351,367,363][i])','ty=min(ty,[349,352,352,357,349,344,367,363][i])')
}
