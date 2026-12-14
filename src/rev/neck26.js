   sewing15=true
   // Follow the vertical seam in the fitted jacket. Extra loops near the
   // collar let the tape bend where the upper panel flares toward the jaw.
   const anchor=identity===5?140:identity===2?153:zip
   const route=t=>xa+(xb-xa)*t
   const head=anchor-(identity===5?6:4)
   const stop=belt-5
   const cover=identity===1?3.7:identity===3?4.4:5.44
   const course=v=>{
    let p=1-v
    return p<.33334?head+90*p:head+30+1.5*(p-1/3)*(stop-head-30)
   }
   sew(8,24,(u,v)=>{
    let t=course(v),l=Math.round(8*u),fade=1-step(t,anchor+13,anchor+33)
    let dx=(u-.5)*2*cover*(.741+.259*fade)
    let light=[.73,.971,1.059,.68,.393,.703,1.08,1.12,.69][l]
    let depth=[.23,1.1,1.69,1.47,1.14,1.37,1.68,1.11,.24][l]
    let clean=(abs(dx)<.001?1:Math.sign(dx))*(1.15+fade*4.31)*(1-abs(2*u-1))
    return [route((t-head)/(stop-head))+dx,t,depth,light,undefined,clean]
   })
   const enamel=identity===1?0xb7b5ae:identity===3?0x6f4952:identity===5?0x49494a:0x656164
   sew(4,22,(u,v)=>{
    let t=anchor+2+(1-v)*(stop-anchor-2)
    let l=Math.round(4*u)
    return [route((t-head)/(stop-head))+(u-.5)*2.03,t,[1.43,1.986,1.646,1.92,1.53][l],
       [.6,.91,.47,1.29,.64][l],enamel]
   })
   // Projecting slider, hinge and folded tab with a punched opening.
   const finish=identity===5?0x989387:0xada8a1
   sew(6,4,(u,v)=>{
    let b=sin(v*PI),h=sin(u*PI)
    return [xa+(u-.5)*(4.66+.68*b-.3*v),anchor+4.63-5.12*v,1.9+1.08*h+.42*b,.798+.35*h+.162*v,finish]
   },true)
   sew(4,3,(u,v)=>[xa+1.96*(u-.5),anchor+5.43-4.32*v,3.15+.886*sin(PI*v)+.365*sin(PI*u),.77+.43*u,0x706d67],true)
   const lean=.072*sin(3.9*identity)
   sew(16,2,(u,v)=>{
    const arc=TAU*u,shape=x=>Math.sign(x)*abs(x)**.51
    const height=8.58+(4.57-1.31*v)*shape(sin(arc))
    return [xa+lean*height+(1.864-1.027*v)*shape(cos(arc)),anchor+height,3.97+.105*(height-9)+.374*sin(PI*v),.84+.23*cos(arc)+.26*sin(PI*v),finish]
   },true)
   sewing15=false
  }
  if([0,1,2,5,8,9,10,11].includes(identity)){
   // Rounded stitching across the front yoke. The darker channel below
   // the fold follows the same garment, including the actor's colour.
   sewing15=true
   for(let side of [-1,1]){
    let y=[168,172,167,0,0,173,0,0,171,161,168,171][identity]
    let inset=[0,8,9].includes(identity)?30:12
    sew(9,4,(u,v)=>{
     let t=side<0?1-u:u,j=Math.round(v*4)
     let x=inset+(57-inset)*t
     let fade=step(t,0,.14)*(1-step(t,.84,1))
     return [side*x,y+(2.1*cos(t*2.97)+1.12*sin(identity+t*5.8))+(2-j)*.756,
       .18+fade*[.178,.445,.897,.54,.129][j],1+fade*[.026,-.229,.134,.019,-.13][j]]
    })
   }
   sewing15=false
  }

