   {
    const before12=seq
    // Keep every fork and spray in tree-local metres. The stem axes below
    // differ in lean, past pruning, height of the first major fork and girth.
    function veteran12(tree,n){
     if(!tree)return
     seq=n?703819:512672
     const radius=n?.319:.363
     const age={phase:n?.27:.86,grain:n?.474:.546,bark:n?color(.872,.883,.803):color(.86,.816,.751)}
     const limbs=[],tufts=[],suckers=[]
     const main=n?
      [[0,-.07,0],[-.016,.27,.02],[.019,.81,-.032],[.047,1.52,-.061],[-.049,2.26,.016],[-.17,2.94,.072],[-.245,3.73,.153],[-.225,4.6,.227],[-.101,5.7,.194],[-.071,6.83,.166],[.065,8.12,.311],[.28,9.49,.47]]:
      [[0,-.07,0],[.029,.24,.04],[.066,.7,.031],[.127,1.32,-.042],[.083,1.95,-.061],[-.035,2.51,-.103],[-.084,3.15,-.026],[.016,3.92,.074],[.247,4.8,.153],[.49,6.02,.01],[.578,7.45,-.102],[.88,8.69,-.188],[.79,10.12,-.342]]
     const coords=main.map(v=>V(...v)),line=new T.CatmullRomCurve3(coords)
     const trunk=age.spine=line.getPoints(104)
     const axis=y=>{
      const i=trunk.findIndex(v=>v.y>=y)
      return trunk[i-1].clone().lerp(trunk[i],(y-trunk[i-1].y)/(trunk[i].y-trunk[i-1].y))
     }
     const girth=y=>radius*(.99+.41*exp(-max(0,y)*4.2)+.129*exp(-((y-2.73)**2)/.419)
       +.062*sin(y*3.22+n)-.066*sin(y*1.6))*(1-.91*(max(y,0)/trunk.at(-1).y)**1.47)
     const cut=(pts,rs,level,dead=false,join=0)=>limbs.push({pts,rs,level,dead,join})
     for(let i=0;i<9;i++){
      const a=i*TAU/9+R(-.13,.17),len=R(.52,.716),side=R(-.21,.21)
      cut([axis(R(.46,.79)),H(a,.209,radius*.93),H(a+side*.42,.041,len*.817),H(a+side,-.136,len)],
       [.146,.177,.121,.046],-1)
     }
     // Changed cuts and knuckles of old boughs. Their lips are formed in
     // the same bark surface as the new forks, including turned grain.
     for(let i=0;i<8;i++){
      const a=2.396*i+n*1.45,y=R(1.17,4.9),foot=axis(y),r=girth(y),w=R(.064,.129)
      const tip=foot.clone().add(H(a,R(.108,.217),r+R(.038,.168)))
      cut([foot,foot.clone().lerp(tip,.746),tip],[w*1.48,w*1.135,w*.73],1,true,r)
     }
     // Four crown tiers, from the low skirts to a broken pair of leaders.
     // A trunk retains long bare stretches between lateral growth. Each
     // branch carries alternating smaller boughs and terminal fans.
     for(let tier=0;tier<4;tier++){
      const count=(n?[6,7,6,3]:[8,8,7,4])[tier]
      for(let i=0;i<count;i++){
       const a=TAU*(i+R(-.19,.19))/count+tier*1.843+n*.63
       const y=[2.64,3.62,5.19,7.26][tier]+i/count*.947+R(-.112,.16)+.183*n
       const base=axis(y),reach=[3.08,3.51,2.88,1.84][tier]*R(.79,1.15)*(n?.921:1)
       const rise=[1.17,2.14,2.68,3.05][tier]*R(.82,1.174)-.42*n
       const width=min(girth(y)*.47,R(.097,.142)*(1-.086*tier))
       const pts=[base],rs=[width],turn=R(-.318,.321)
       for(let j=1;j<=7;j++){
        const t=j/7,b=a+turn*t+.083*sin(6*t+1.8*i),r=t*reach
        const up=rise*t+sin(t*PI)*(.546-.112*tier)+R(-.07,.074)
        pts.push(base.clone().add(H(b,up,r)))
        rs.push(width*(1-t*.936)**1.19+.006)
       }
       cut(pts,rs,1,false,girth(y))
       for(let j=0;j<6;j++){
        const root=pts[2+j],s=(i+j)%2?1:-1,angle=a+s*R(.64,1.49)+turn
        const len=R(.58,1.14),lift=tier===0?R(-.313,.46):R(-.18,.821)
        const fork=root.clone().add(H(angle,.26+lift*.35,len*.456))
        const end=fork.clone().add(H(angle+R(-.47,.36),lift*.64-.141,len*.54))
        const w=min(.043,rs[2+j]*.73)
        cut([root,fork,end],[w,w*.666,.0065],2)
        tufts.push({end,angle,scale:R(.858,1.15),lift:tier*.128,dark:j===0||j===1})
       }
      }
     }
     // Epicormic shoots mass on the street side of the older tree.
     // Keep the skirt out of the adjacent path and short of eye-level reach.
     for(let i=0;i<(n?11:35);i++){
      const y=R(n?1.66:.716,2.93),a=R(n?1.94:2.59,4.775)
      const base=axis(y),knee=base.clone().add(H(a,R(.158,.34),radius+R(.018,.246)))
      const end=knee.clone().add(H(a+R(-.37,.46),R(.49,1.16),R(.102,.312)))
      cut([base,knee,end],[.019,.012,.0034],2)
      suckers.push({knee,end,a})
     }
     const joints=limbs.filter(b=>b.level===1&&b.pts[0].y<5.05).map(({pts,rs})=>{
      const d=dir(pts[0],pts[1]),y=pts[0].y+girth(pts[0].y)*d.y/max(.58,hypot(d.x,d.z))
      d.y=0
      return {axis:d.normalize(),y,size:rs[0]}
     })
     function variant(lod){
      const barkMesh=new Shape(),leaves=new Shape()
      let centre=trunk.filter((p,k)=>k%[1,4,8][lod]===0)
      limb(barkMesh,centre,centre.map(v=>girth(v.y)),0,lod,false,age,0,lod?null:joints)
      for(let {pts,rs,level,dead,join} of limbs){
       if(lod>0&&(dead||level===-1))continue
       if(lod&&level===2){
        const last=pts.length-1,keep=(p,k)=>k===last||k%2===0
        pts=pts.filter(keep);rs=rs.filter(keep)
       }
       limb(barkMesh,pts,rs,level,lod,dead,age,join)
      }
      for(let i=0;i<tufts.length;i++){
       const {end,angle,scale,lift,dark}=tufts[i]
       // The same radiating shoots exist at every detail level. Only the
       // smallest leaves merge into grouped sprays as their area shrinks.
       seq=921047+n*1376+i*3109
       const depth=clamp(hypot(end.x,end.z)*.17+.06*(end.y-4.23),.11,1)
       const brightness=(dark?.593:.701)*(.63+.69*depth)*R(.86,1.21)
       const tone=color(brightness*R(.96,1.07),brightness,brightness*R(.79,.91))
       for(let j=0;j<[7,6,4][lod];j++){
        seq=213600+i*6167+j*1109+n*152111
        const a=angle+2.4*j+R(-.282,.283),ext=scale*R(.416,.77)
        const height=R(-.54,.54)+lift
        const tip=end.clone().add(H(a,height,ext))
        tip.y=max(2.998+.1*cos(4*a),tip.y)
        const d=dir(end,tip),r=across(d)
        if(lod<2)limb(barkMesh,[end,tip],[.008,.0029],3,lod,false,age)
        for(let q=0;q<[3,2,1][lod];q++){
         const t=lod===2?0:lod?.52+.48*q:.34+.33*q
         const point=end.clone().lerp(tip,t)
         const aim=d.clone().addScaledVector(r,(q%2?1:-1)*R(.42,1.14))
         aim.y+=R(-.14,.477);aim.normalize()
         const cross=across(aim).applyAxisAngle(aim,R(-1.123,1.127))
         const normal=V().crossVectors(cross,aim)
         if(normal.y<0)normal.negate()
         normal.add(H(a,.32,.98)).normalize()
         let l=[.565,.894,1.41][lod]*scale*R(.821,1.199),w=l*R(.72,1.065)
         const slot=lod===2?(j%2?8:11):lod?(q?7:11):[0,3,7,4,7,11,8,3,5,7][I(0,9)]
         const bend=V(0,-l*R(.196,.466),0).addScaledVector(cross,R(-.053,.071)*l)
         const tint=tone.clone().multiplyScalar(R(.85,1.22)*(q===0?.942:1.087))
         stem(leaves,slot,point,aim,cross,l,w,bend,tint,.589,normal,[.88,.54,.22][lod],!lod&&q===2?2:1)
        }
       }
      }
      // Curve the underside back up where young branches have been pruned
      // above foot traffic, with soft changes of direction between clusters.
      for(let k=0;k<leaves.p.length;k+=3){
       const floorY=2.437+.119*cos(3.66*leaves.p[k]+1.71*leaves.p[k+2])
       const u=leaves.p[k+1]-floorY
       leaves.p[k+1]=floorY+.5*(u+sqrt(u*u+.054))
      }
      if(lod!==2)for(let i=0;i<suckers.length;i++){
       const {knee,end,a}=suckers[i]
       seq=1846+i*4007
       const count=lod?5:11
       for(let j=0;j<count;j++){
        const p=knee.clone().lerp(end,j/(count-1)),h=a+R(-1.54,1.54)
        const d=H(h,R(-.372,1.158)).normalize(),c=across(d).applyAxisAngle(d,R(-.97,.97))
        const l=R(.265,.426)*(lod?1.49:1)
        // Tender terminal leaves are lighter than the shaded mature crown.
        const green=R(.846,1.322)*(.955+.59*j/count)
        stem(leaves,lod?11:[3,4,7,3][I(0,3)],p,d,c,l,l*.858,V(0,-l*.257,0),color(green*1.19,green*1.098,green*.652),.53,H(h,.695).normalize(),.573,lod?1:2)
       }
      }
      return [barkMesh.geo(),leaves.geo()]
     }
     const family=species.length
     species.push([0,1,2].map(variant))
     habits.push(age)
     tree.family=family
     tree.matrix.identity().setPosition(tree.x,.18,tree.z)
     tree.color=color(1,1,.946)
     tree.sphere=new T.Sphere(V(tree.x,5.77,tree.z),8.63)
     const solid=solids.find(s=>s[0]===tree.x&&s[1]===tree.z&&s[2]===1&&s[3]===0)
     if(solid)solid[4]=solid[5]=radius*1.12
    }
    veteran12(trees.find(t=>t.x===90.7&&t.z===-26.2),0)
    veteran12(trees.find(t=>t.x===91.2&&t.z===-19.9),1)
    seq=before12
   }
