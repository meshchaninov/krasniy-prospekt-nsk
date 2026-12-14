   // Interpolate the top from the clavicle slope into the deltoid.
   // Front and back run down to the same tangent as the next sleeve
   // band. The inner curve folds into a shorter, compressed armhole.
   const reach=(x3-x)*(1-.62*under)
   const narrow=girl?.981:.793
   const x1=x+reach*(.508-.186*round)+1.22*round*ease
   const x2=x3-(3.25+2.12*narrow)*outer-.093*reach+1.02*round
   const y1=y+(216-y)*(.097+.114*inner)+2.8*outer
   const y2=y+(216-y)*(.398+.136*inner)
   const z1=z+f*(.796*ease+.74*outer)
   const z2=z3+f*(1.07*ease+.86*outer)
   const bend=(a,b,c,e)=>a*(1-t)**3+3*b*(1-t)**2*t+3*c*(1-t)*t*t+e*t*t*t
   const b=1-t
   // Bias folds follow the fabric away from the armpit rather than
   // repeating at one height around the whole sleeve.
   const slack=step(t,.036,.277)*(1-step(t,.683,1))
   const gather=round*(.5+.573*inner)
   const biasLine=t+.217*side-.093*f+.052*sin(identity*2.61+sign)
   const valley=exp(-(((biasLine-.581)*13)**2))
   const ridge=exp(-(((biasLine-.482)*12)**2))
   const fold=sin(t*14.2+f*4.2+identity+sign*.719)+.52*cos(t*24.62+side*3.82)
   const drape=ease*slack*((.19+.377*round)*fold+gather*(1.19*ridge-1.66*valley))
   const lip=t<.068?(.572*exp(-(((t-.044)*68)**2))-.161*exp(-(((t-.016)*117)**2))):0
   const tuck=1-step(t,0,.016)
   const bias=drape+lip
   const draw=slack*under*under
   return {
    x:sign*(bend(x,x1,x2,x3)+bias*side*(.45+.55*t)-tuck*.68-.96*draw),
    y:bend(y,y1,y2,216)-outer*b*b*bias+tuck*.48-.82*draw,
    z:bend(z,z1,z2,z3)+f*(bias-tuck*1.08-1.13*draw)-.86*slack*round,
    light:light*(1-.173*slack*valley*gather)*(1-.087*draw),
    weight:step(t,.087,.908-.218*inner)
   }
 }

