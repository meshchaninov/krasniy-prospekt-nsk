  // Counter modules all use the original display shader and atlas.
  // Keep the aisle clear by building up from the existing footprint.
  if(mobile&&wide&&((plan17===1&&side<0)||plan17===2||plan17===4)){
   if(plan17===4&&side>0){
    // Three listening stands under the headphones aisle marker. Ear
    // cushions, headbands, pads and the aluminium stand are all physical.
    const count=max(1,floor(inner/.476))
    for(let j=0;j<count;j++){
     const X=u+inner*((j+.5)/count-.5),Z=-.271
     const shell=[0xd0cec4,0x333436,0x475664,0x8a5a50][j%4]
     const pad=j%4===0?0x73645c:0x28262a
     const riser=j%2===1?.144:.059
     const Y=caseY+riser
     box9(X,caseY+riser*.5,Z,.321,riser,.286,j%2?accent:0xdddedc)
     box9(X,Y+.006,Z,.321,.012,.286,0xb5b7b8,metallic)
     box9(X,Y+.028,Z,.145,.028,.131,0x444549,metallic)
     box9(X,Y+.18,Z-.048,.031,.31,.036,0x9c9b96,bright9)
     box9(X,Y+.325,Z-.024,.087,.021,.085,pad)
     const arc=(i,r,z)=>[X+cos(i*PI/12)*r,Y+.238+sin(i*PI/12)*r,Z+z]
     for(let m=0;m<12;m++){
      quad([arc(m,.092,.017),arc(m,.109,.017),arc(m+1,.109,.017),arc(m+1,.092,.017)],shell,metallic)
      quad([arc(m,.109,.017),arc(m,.109,-.022),arc(m+1,.109,-.022),arc(m+1,.109,.017)],shell,metallic)
      quad([arc(m,.092,-.022),arc(m,.092,.017),arc(m+1,.092,.017),arc(m+1,.092,-.022)],pad)
     }
     for(let s of [-1,1]){
      box9(X+s*.099,Y+.218,Z,.014,.064,.025,shell,metallic)
      for(let m=0;m<10;m++){
       const P=(i,a,r)=>[X+s*a,Y+.166+sin(i*TAU/10)*.058*r,Z+cos(i*TAU/10)*.045*r]
       const lo=s<0?m+1:m,hi=s<0?m:m+1
       for(let [l,r,p0,p1,c] of [[.048,.08,.85,1,pad],[.08,.103,1,.94,shell],[.103,.116,.94,.69,shell],[.116,.117,.69,.01,shell],[.047,.048,.01,.85,pad]]){
        quad([P(lo,l,p0),P(lo,r,p1),P(hi,r,p1),P(hi,l,p0)],c,plain)
       }
      }
     }
     // Shelf ticket holders face the glazing, with the product the
     // same colour as the small swatch in the upper right corner.
     front(X,caseY+.035,-.126,.129,.054,0xdeddd7,ink)
     front(X+.039,caseY+.045,-.124,.031,.026,shell)
     for(let k=0;k<3;k++)front(X-.021,caseY+.022+k*.011,-.124,.056-.007*k,.004,0x31363e)
    }
    return
   }
   const featured=plan17===1||plan17===2&&side>0
   if(featured){
    const w0=inner*.81,height=plan17===1?.191:.126
    box9(u,caseY+height*.5,-.317,w0,height,.25,plan17===1?accent:0x34373c)
    box9(u,caseY+height-.012,-.314,w0+.015,.024,.26,0xc7c7c9,metallic)
    front(u,caseY+height-.026,-.185,w0,.007,0xcee9ff,led)
    const count=max(1,Math.floor(w0/.41))
    for(let i=0;i<count;i++){
     const pos=u+(i+.5-count*.5)*w0/count
     handset9(pos,caseY+height,-.295,(i+plan17*2)%8,true)
    }
    // Stacked takeaway boxes just below the tablet plinth.
    for(let s of [-1,1])for(let j=0;j<2;j++){
     let pos=u+s*inner*.313
     box9(pos,caseY+.025+j*.049,-.123,.17,.047,.094,0xe2e0db)
     top(pos,caseY+.049+j*.049,-.124,.143,.078,0xffffff,ink,[258*j,1026,246,170])
    }
   }else{
    // Two runs of hanging accessory packs and a shelf of demo phones.
    const h=plan17===2?.687:.617
    box9(u,caseY+h*.5,-.421,inner,h,.047,0xdddcd7)
    for(let i=0;i<2;i++){
     const y=caseY+.171+i*.177,count=max(2,Math.floor(inner/(plan17===2?.183:.148)))
     box9(u,y-.014,-.358,inner,.027,.163,0xadaead,metallic)
     for(let j=0;j<count;j++){
      if((j+seed+i)%7===4)continue
      phonePackage9(u+(j+.5-count*.5)*inner/count,y,-.348,(floor(j/2)+i+plan17)%8,plan17===2&&i===1&&j>2)
     }
    }
    const labelW=min(.544,inner*.76)
    front(u,caseY+h-.06,-.393,labelW,.107,0xffffff,ink,[0,972,503,48])
    const count=max(1,Math.floor(inner/.33))
    for(let j=0;j<count;j++)handset9(u+(j+.5-count*.5)*inner/count,caseY,-.167,(2*seed+j*3+plan17)%8)
   }
   return
  }
  if(wine&&wide&&(plan17===1||plan17===2&&side<0||plan17===3&&side>0)){
   // Back row on shallow wooden steps. Off-centre boxed groups leave
   // space for single bottles and their shelf tags in the front row.
   const slots=side<0?[1,3,5,6,8,10,11]:[0,2,4,7,9]
   const groups=max(2,Math.round(inner/(side<0?.51:.59))),pitch=inner/groups
   for(let k=0;k<groups;k++){
    const t=seed*7+plan17+k+(side>0?2:0),slot=slots[t%slots.length]
    const X=u+(k+.5-groups*.5)*pitch,step=plan17===2?.216:.092+.105*(t%3)
    box9(X,caseY+step*.5,-.35,pitch-.005,step,.186,side>0?0x986b44:0x705038,oak,grain)
    front(X,caseY+step-.016,-.255,pitch-.005,.008,0xdebd76,metallic)
    const boxed=t%3!==1
    if(boxed){
     const count=min(3,max(1,floor(pitch/.136)))
     for(let j=0;j<count;j++){
      const u0=X+(j+.5-count*.5)*.127,height=.325+.009*(j%2)
      box9(u0,caseY+step+height*.5,-.348,.117,height,.102,j%2?0x44232a:side>0?0x9c6d43:0x552333,oak)
      front(u0,caseY+step+.176,-.296,.091,.131,0xffffff,ink,[slot%6*160,floor(slot/6)*204,156,200])
      for(let h of [.027,.296])front(u0,caseY+step+h,-.295,.115,.006,0xe7cc82,bright9)
     }
    }else for(let j of [-1,1])bottle9(X+j*.052,caseY+step,-.349,slot,j*.092,false,true)
    const count=max(1,min(4,floor((pitch-.04)/.106)-(t%3===0?1:0)))
    for(let j=0;j<count;j++)bottle9(X+(j+.5-count*.5)*.099,caseY,-.154+.008*sin(t+j),slot,.161*cos(j+t),t%5===1)
    price(X,caseY-.028,-.049,slot)
   }
   return
  }
