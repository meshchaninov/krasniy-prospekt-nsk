// On the western side the contact suspensions are conspicuous against the
// institute. Add the two open eyes and the collar around the existing
// hanger. The attachment and conductor stay on the computed cable spline.
// Reference: https://commons.wikimedia.org/wiki/File:Kalinin_Square,_Novosibirsk_03.jpg
sub('   bar(point,top,.015,oxide)',`
   if(!tram&&point.x<-27&&Math.abs(point.z)<53&&top.y-point.y>.428){
    const axis=V(cos(a),0,-sin(a))
    const eye=(h,r,s)=>above(point,point.y+h).addScaledVector(axis,r*s)
    const h=top.y-point.y,offset=min(.082,(h-.226)*.265)
    for(let s of [-1,1]){
     let ends=[eye(.203,0,s),eye(.239,offset*.62,s),eye(.275,offset*.7,s),
               eye(h-.104,offset*.7,s),eye(h-.065,0,s)]
     for(let i=1;i<ends.length;i++)bar(ends[i-1],ends[i],.012,oxide,metal,1)
    }
    bar(point,above(point,point.y+.211),.014,oxide)
    bar(above(top,top.y-.082),top,.017,steel)
    const tangent=V(sin(a),0,cos(a))
    for(let z of [.206,h-.071]){
     let o=above(point,point.y+z)
     bar(o.clone().addScaledVector(tangent,-.041),o.clone().addScaledVector(tangent,.041),.026,steel,metal,1)
    }
   }else bar(point,top,.015,oxide)`)
