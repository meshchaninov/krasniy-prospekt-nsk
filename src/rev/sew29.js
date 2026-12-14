 // Trace the armhole over the actual front and back triangles of the
 // garment. Each angular sample keeps the same attachment through motion.
 function setIn29(sign,d,f,back,t,hem,light){
   const side=d*sign,inner=(1-side)*.5,round=abs(f)
   const shirt=identity===4,loose=[1,3,5,8,11,13].includes(identity)
   const origin=136+69*inner
   const cut=(shirt?5.54:loose?5.16:5.34)*round**.83
   let row=1
   while(coat8[row][0]>origin)row++
   const low=coat8[row-1][0],high=coat8[row][0]
   const v=clamp((low-origin)/(low-high),0,1)
   const section=sign===(back?-1:1)?26-cut:cut
   const col=min(25,floor(section)),u=section-col
   const j=(back*coat8.length+row-1)*27+col
   function base(chn){
     const a=j*3+chn
     const x=Vtx[a],y=Vtx[a+84]
     return (x*(1-max(u,v))+y*min(u,v)+Vtx[a+(u>=v?3:81)]*abs(u-v))/k
   }
   const x=base(0)*sign,y=691-base(1),z=base(2)
   const x3=Vtx[hem]*sign/k,z3=Vtx[hem+2]/k
   // The highest point follows the clavicle. At the front and back
   // the seam turns down the chest, then fades into the armpit.
   const outer=max(0,side),under=max(0,-side)
   const ease=shirt?.82:loose?1.18:1
   const reach=(x3-x)*(1-.78*under)
   const x1=x+reach*(.563-.14*round)+4.6*round*ease
   const x2=x3-2.6*side-1.8+1.4*round
   const y1=y+outer*(7.2-3.*inner)+inner*3.9
   const y2=216-(216-y)*(.746+.037*outer-.18*under)
   const z1=z+f*(3.59*ease+2.82*outer)
   const z2=z3+f*(2.34*ease+1.4*outer)
   const bend=(a,b,c,e)=>a*(1-t)**3+3*b*(1-t)**2*t+3*c*(1-t)*t*t+e*t*t*t
   const b=1-t
   const fold=sin(19.21*t+f*3.81+sign*.73+identity*1.71)+.4*sin(31.*t-2.*side-identity)
   const pressure=step(t,.025,.22)*(1-step(t,.67,1))
   const crease=exp(-(((t-.47+.13*f+.094*side)*13)**2))
   const crease2=exp(-(((t-.57+.13*f+.094*side)*21)**2))
   const drape=ease*pressure*((.38+.32*round)*fold+round*(.64*crease2-1.44*crease))
   const lip=t<.068?(.76*exp(-(((t-.044)*68)**2))-.23*exp(-(((t-.016)*117)**2))):0
   const tuck=1-step(t,0,.016)
   const bias=drape+lip
   return {
    x:sign*(bend(x,x1,x2,x3)+bias*side*(.36+.64*t)-tuck*.7),
    y:bend(y,y1,y2,216)-outer*b*b*bias+tuck*.52,
    z:bend(z,z1,z2,z3)+f*(bias-tuck*1.1),
    light:light*(1-.137*pressure*crease*round)*(1-.05*under),
    weight:step(t,.075,.88-.21*inner)
   }
 }

