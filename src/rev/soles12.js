 // Fitted footwear. The local frame is the ankle at (0,34,0), in avatar units.
 // A swept asymmetric last widens at the ball, then rolls over the toe box.
 {
  const model12=identity, formal=[0,2,4,5,10,12].includes(model12), runner=[3,7,9,14].includes(model12)
  const leather=[0x252423,0xa89f90,0x302a26,0x8c7969,0x242a2d,0x4a352b,0xc7c2b6,0x584241,0x413831,0x394253,0x211f1e,0xe0dbcf,0x493833,0x38414c,0x4e525a,0x85776c][model12]
  const lace=runner||[1,6,11,15].includes(model12)?0xb5aca3:0x302c2c
  const sole=formal?0x26201c:runner||[1,6,11].includes(model12)?0xbebbb1:0x514e49
  const trim=runner?0x877f79:formal?0x654b3e:0x9d9484
  const toe=girl?-.7:1.26
  function vertex12(x,y,z,col,val,rough=.635,part=-2.04){
    const j=Vtx.length/3,c=C(col)
    Vtx.push((39*side+x)*k,y*k,z*k);uv.push(z*.019,y*.026)
    colors.push(val,val,val);ids.push(n+2,0,0,0);weights.push(1,0,0,0)
    profileUV.push(x,y,-rough);photoUV.push(c.r,c.g,part,c.b)
    return j
  }
  // Side-by-side sections, including raised modelled welt, heel tab and padded cuff.
  const rings=[
   [0,.04,.04,13],[0,16,38,13],[.65,18.6,41,14],[2.7,20.4,45.6,15],
   [3.55,20.6,46,15],[6.3,20.73,46,15],[7.18,20.9,46,15],[7.52,20.4,45.8,15],[8.17,20.8,46,15],[8.71,19.43,45,15],
   [10.12,19.72,45.4,15],[11.51,19.43,45,15],[15,19.6,44.4,14.38],[17.1,19.16,42.52,13.93],
   [19,19.11,39.3,11.88],[22.05,18.97,33.22,7.57],[27.54,18.56,29.09,3.74],[33.7,18.65,25.01,1.52],
   [38.51,18.56,21.71,.84],[41.61,18.02,20.09,.01],[42.05,15.13,17.22,-.45],[35,12,14,-.91],[34,.04,.04,0]]
  const N=20
  const curve12=(j,a)=>{
   let [y,rx,rz,off]=rings[j],f=cos(a),d=sin(a),z=off+rz*f
   let toeLift=3.38*((max(0,z-37)/25)**2),arch=(formal?2.7:1.69)*exp(-((z-9)**2)/48)
   let cuff=clamp((y-25)/14,0,1),bottom=clamp(1-y*.045,0,1)
   let v=(1-cuff)*(.129*exp(-((z-35)**2)/251)-.103*exp(-((z-11)**2)/90))
   let u=rx*d*(1+v+.159*abs(f)**2*(1-cuff))+(z>22?toe*max(0,f):0)*d
   u+=side*(.91*sin(z*.058)-2.3*max(0,f)**4)*(1-cuff)
   y+=toeLift+bottom*(arch+.73*max(0,-f)**5)+cuff*(2.6*max(f,0)**2+5*max(0,-f)**4)
   return [u,y,z]
  }
  let start=Vtx.length/3,initial=index.length
  for(let j=0;j<rings.length;j++)for(let h=0;h<=N;h++){
   let a=h*TAU/N,[u,y,z]=curve12(j,a)
   let color=j<4?0x2e2a28:j===7||j===9?0x514539:j<10?sole:j>=20?0x242226:leather
   let level=j===0?.233:j<4?.36+.117*j:j<10?.76+.119*(j%2):j>18?.54:j>15?.79:1
   const edge=(j===10?.54:j===13?.78:1)*(1-.133*max(0,-u*side/19))
   let toeSkin=runner&&j>11&&j<16&&z>39
   const v=vertex12(u,y,z,toeSkin?trim:color,edge*level*(.98+.071*sin(a*7+j*2)),j<10?.687:formal?.39:.616)
   if(j&&h)index.push(v-N-2,v-N-1,v,v,v-1,v-N-2)
  }
  simpler8(initial,start,N,rings.length)
  let detail=index.length
  // Raised facing strips with punched eyes. Each cross runs over the instep.
  const width=j=>.355+.039*j
  for(let s of [-1,1]){
    for(let j=0;j<=5;j++){
     for(let t=0;t<3;t++){
      let [u,y,z]=curve12(14+j,s*(width(j)+t*.135))
      let v=vertex12(u+s*.44,y+.57,z+.79,leather,[.57,1.21,.64][t])
      if(j&&t){
       if(s===1)index.push(v-4,v-3,v,v,v-1,v-4)
       else index.push(v-4,v,v-3,v,v-4,v-1)
      }
     }
    }
    // Dark recessed metal eyes along the facing.
    for(let j=0;j<5;j++){
     let [x,y,z]=curve12(j+14,s*(width(j)+.121))
     let c0=vertex12(x+.6*s,y+.93,z+1.21,0x241c18,.52)
     for(let l=0;l<7;l++){
      let ang=l*TAU/6,r=1.59,du=r*cos(ang),dv=r*sin(ang)
      let v=vertex12(x+.68*s+du,y+1.15+.747*dv-s*du*.18,z+1.35-.593*dv-s*du*.18,formal?0x725639:0x766d5d,.953,.231)
      if(l)index.push(c0,v-1,v)
     }
    }
    // Flat laces, each with a raised rolled centre. Kept only at near LOD.
    for(let j=0;j<4;j++){
     let r=14+j
     for(let h=0;h<=8;h++){
      let t=h/8,a=(1-2*t)*s*(width(j)+.088)
      let a0=curve12(r,a),a1=curve12(r+1,a)
      for(let m=-1;m<=1;m++){
       let dx=.008*m,up=.554*m,depth=-.479*m
       let u=a0[0]*(1-t)+t*a1[0]+dx,y=a0[1]*(1-t)+t*a1[1]+up,z=a0[2]*(1-t)+t*a1[2]+depth
       let v=vertex12(u,y+.88+.212*s+.164*(m===0),z+1.088+.287*s,lace,m===0?1.13:.623,.752)
       if(h&&m>-1){
        if(s===-1)index.push(v-4,v-1,v,v,v-3,v-4)
        else index.push(v-4,v,v-1,v,v-4,v-3)
       }
      }
     }
    }
   }
   // Embossed bands on the sole.
   for(let j=0;j<9;j++){
    let z=-21+j*8.1,rad=15*max(.14,1-((z-15)/42)**2)**.451
    let y=.13+2.02*exp(-((z-10)**2)/46)+2.4*(max(0,z-38)/24)**2
    let v=vertex12(-rad,y,z,0x292725,.68)
    vertex12(rad,y,z,0x292725,.68);vertex12(rad,y-.21,z+3,0x151515,.4);vertex12(-rad,y-.21,z+3,0x151515,.4)
    index.push(v,v+1,v+2,v+2,v+3,v)
   }
   simpler8(detail,0,0,0,true)
 }

