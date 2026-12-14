{
 // Register complete strips instead of individual pads. Gaps narrower than
 // the shoe tread are bridged at the top of each strip, with an exact cut
 // at every missing tile along the slanting corner of the crossing.
 sub('const kerbs12=new Map()',`
const pads61=[]
function pad61(p,a,u,row){
 const last=pads61[pads61.length-1]
 if(last&&last.p===p&&last.u===u&&last.row+1===row){
   last.row=row
   last.w=(row-last.first)*.151+.147
   const q=p(u,.151*(row+last.first))
   last.x=q.x;last.z=q.z
 }else{
   const q=p(u,.302*row)
   pads61.push({p,u,row,first:row,x:q.x,z:q.z,w:.147,c:cos(a),s:sin(a)})
 }
}
const kerbs12=new Map()`)
 sub('function addEdge12(x,z,a,length,y){','function addEdge12(x,z,a,length,y,side61){')
 sub('entry={x,z,c:cos(a),s:sin(a),half:length*.5,y}', 'entry={x,z,c:cos(a),s:sin(a),half:length*.5,y,side61}')
 sub('const pathSeed=seed\n if(P!==walks[2])',`const pathSeed=seed
 const side61=Math.sign(P.slice(1).reduce((a,q,i)=>a+P[i][0]*q[1]-P[i][1]*q[0],0))
 if(P!==walks[2])`)
 sub('addEdge12(o.x,o.z,a,len/n-.011,.18+.005*sin(i*95.67))','addEdge12(o.x,o.z,a,len/n-.011,.18+.005*sin(i*95.67),side61)')
 // The old stripes were raised 23 mm over the road, above the ankles'
 // contact masks. A thin layer of thermoplastic sits flush under the tread.
 sub('b(j,.019,0,.51,.009,3.78','b(j,.0006,0,.51,.0012,3.78')
 sub('b(j+.526,.019,0,.496,.008,3.76','b(j+.526,.0006,0,.496,.0012,3.76')
 sub('b(off,.181,i*.302,.294,.021,.294,', 'pad61(p,a,off,i)\n b(off,.181,i*.302,.294,.021,.294,')
 swap(' // Project ankle contacts onto the pavement using the current skeletal pose.', ' // Small personal effects attached',read('feet61.js'))
 // Base IK already follows the 170 mm sidewalk step. Lift the foot over
 // the raised warning tiles and the lip of each kerb only when near them.
 sub('   foot.elevation=offsetY',`   if(c.mode==='cross'){
     const ca=cos(angle),sa=sin(angle),sx=k*v.x,sz=k*(v.z+15)
     const X=x+ca*sx+sa*sz,Z=z-sa*sx+ca*sz
     const base=motion.curb?level(X,Z):motion.y-.004
     if(base>.14){
       const span=.083*co,tx=span*sin(angle+yaw),tz=span*cos(angle+yaw)
       const h=raise61(X,Z,base)
       // At toe off and heel strike the raised end is already clear.
       const front=raise61(X+tx,Z+tz,base)-span*max(0,-si)
       const rear=raise61(X-tx,Z-tz,base)-span*max(0,si)
       offsetY+=max(h,front,rear)
     }
   }
   foot.elevation=offsetY`)
}
