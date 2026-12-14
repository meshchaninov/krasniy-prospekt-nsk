{
 // Retain the same movement rig. Only the resident wears the stud-fastened coat.
 sub('  const [xa,xb,zip]=defs[identity]',`  if(identity===0){
    const begin=Vtx.length/3
    sewing15=true
    const line=y=>1.28+.73*sin(.053*y)+.112*sin(.117*y)
    // Shaped centre facing. Sew to the real triangulation so it follows creases.
    sew(10,52,(u,v)=>{
      let y=154+195*(1-v),j=Math.round(10*u)
      let shade=[.38,.61,.9,.79,1,1.08,1,.88,1.18,.92,.35][j]
      let lift=[.04,.72,.95,.89,1.47,1.5,1.6,1.42,1.77,1.32,.09][j]
      return [line(y)+(u-.5)*15,y,lift+.16,shade,0x202123]
    })
    for(let y of [162,194,226,258,290,322]){
      sew(12,5,(u,v)=>{
        const j=Math.round(5*v),a=u*TAU
        const r=[2.78,2.55,2.41,1.79,1.53,.01][j]
        return [line(y)+r*cos(a),y+r*sin(a),[1.61,1.75,2.44,2.59,2.33,2.45][j],
          [.18,.44,1.24,1.03,.57,.72][j],0x635e53]
      },true)
    }
    for(let side of [-1,1]){
      // Patch pockets, upper hem, angled flap and double topstitch.
      const a=side<0?1:0
      sew(10,8,(u,v)=>{
        const t=side<0?1-u:u,x=side*(10+t*26)
        return [x,228-45*v-3.2*t+2.5*sin(PI*t),.83+.29*sin(u*PI)+.43*sin(v*PI),.73+.32*sin(PI*u),0x1e2023]
      })
      sew(14,6,(u,v)=>{
        const t=a+side*u,x=side*(9+27*t)
        const h=3.45*(1-abs(t*2-1))*(1-v)
        return [x,190-3.2*t-12*v+h,1.88+.89*sin(PI*v)+.44*sin(u*PI),
          [.23,.81,.68,.94,1.14,.81,.74][Math.round(6*v)],0x262627]
      })
      for(let t of [10.8,35.1]){
        seam(t*side,t*side,188,226-(t-10)*.125,1.03,1.94,0x343334)
      }
      for(let d of [0,1])seam((25+d*1.45)*side,(45+d*1.45)*side,284,327,1.54,1.83,0x292827)
      sew(12,4,(u,v)=>{
        const rr=[2.14,2.09,1.98,1.58,.015][Math.round(v*4)]
        return [side*22+rr*cos(TAU*u),187+rr*sin(TAU*u),2.64+1.07*sin(v*1.98),.57+.51*sin(v*2.8),0x5a5751]
      },true)
    }
    sewing15=false
    lapel57.studs=[begin,Vtx.length/3]
  }
  const [xa,xb,zip]=defs[identity]`)
 sub(' fitResident57(resident57,lapel57)',` {
   const [lo,hi]=lapel57.studs,indices=new Map()
   for(const actor of citizens){
     if(actor===resident57||actor.o.userData.suit23[0]!==0)continue
     const geo=actor.o.userData.levels8[0],ix=geo.index
     if(!indices.has(ix)){
       let active=[]
       for(let i=0;i<ix.count;i+=3){
         const a=ix.array[i]
         if(a<lo||a>=hi)active.push(a,ix.array[i+1],ix.array[i+2])
       }
       geo.setIndex(active)
       indices.set(ix,geo.index)
     }else geo.setIndex(indices.get(ix))
   }
 }
 fitResident57(resident57,lapel57)`)
 // Align the hand with the actual padding at the current height.
 sub('target.z+=c.update57?.029:.024',`if(c.update57){
       const web=h<.282?.145+(h-.282)*.032/.076:h<.335?.145-(h-.282)*.007/.053:.138-(h-.335)*.025/.064
       target.z=web*fit+.0123+.0014*tug
       target.x+=.001
     }else target.z+=.024`)
 sub('const tone=cloth.getX(i)*(.029+.971*ease)', 'const tone=cloth.getX(i)*(.013+.987*ease)')
 sub('if((skinIndex.getX(i)===5||skinIndex.getX(i)===11)',`if((skinIndex.getX(i)===8||skinIndex.getX(i)===14)&&abs(shoes.getZ(i)+1.14)<.001){
     let tone=cloth.getX(i)*.82
     cloth.setXYZ(i,tone,tone*.95,tone*.92)
   }
   if((skinIndex.getX(i)===5||skinIndex.getX(i)===11)`)
 sub('oval(.003,.256,.001,.021,.006,.022,0x4e3829)',`// Complete the crown with a tuft across the part, tangent to the last three rings.
 surface(70,17,(u,v)=>{
   const a=TAU*u,y=8+16*v
   const p=skull(y,a)[0],c=step(v,0,.68)
   p.x=.005+(p.x-.005)*c;p.z*=c
   p.y=.2631-.0012*sin(9*a)*v+(p.y-.2631)*c+.0014*sin(PI*v)
   return [p,C(0x432e21),.72+.15*cos(31*a+.8*v)]
 })`)
 sub('const start=10+16*(.5+.5*sin(i*6.181))','const start=8+9*(.5+.5*sin(i*6.181))')

 sub('if([0,7,8,9].includes(identity)){',`if(identity===0)lapel57.open=Vtx.length/3
  if([0,7,8,9].includes(identity)){`)
 sub('if([0,4,6,7,9,12,14,15].includes(identity)){',`if(identity===0)lapel57.openEnd=Vtx.length/3
  if([0,4,6,7,9,12,14,15].includes(identity)){`)
 sub('if([0,7,9,12].includes(identity))for(let s',`if(identity===0)lapel57.flap=Vtx.length/3
  if([0,7,9,12].includes(identity))for(let s`)
 sub('if([0,6,14,15].includes(identity))for(let s',`if(identity===0)lapel57.flapEnd=Vtx.length/3
  if([0,6,14,15].includes(identity))for(let s`)
 sub('if(src[i]>=lapel[0]&&src[i]<lapel[1])continue',`if(src[i]>=lapel[0]&&src[i]<lapel[1])continue
     if(src[i]>=lapel.open&&src[i]<lapel.openEnd||src[i]>=lapel.flap&&src[i]<lapel.flapEnd)continue`)
 sub('const r=.088+.038*v+.009*sin(a)+.003*cos(a*5)+.002*sin(31*v)','const r=.091+.043*v+.009*sin(a)+.003*cos(a*5)+.001*sin(26*v)')
 sub('r*cos(a)+.018*(1-u)','r*cos(a)+.029*(1-u)')
 sub('p.y=.2631-.0012*sin(9*a)*v+(p.y-.2631)*c+.0014*sin(PI*v)','p.y=.264-.0006*sin(9*a)*v+(p.y-.264)*c+.0031*sin(PI*v)')
 sub('p.x=.005+(p.x-.005)*c;p.z*=c','p.x=.005+(p.x-.005)*sqrt(c);p.z*=sqrt(c)')
 sub('return [p,C(0x432e21),.72+.15*cos(31*a+.8*v)]','return [p,C(0x37271d),.7+.23*cos(27*a+2.8*v)]')
}
