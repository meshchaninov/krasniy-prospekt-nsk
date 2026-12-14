// Inferred details on the existing yard entrances of 186 and 159.
// All measurements are wall-local. Keep the same mapped reveals, balcony
// axes, landing footprint, rail collisions, window IDs and downpipes.
function rearWall58(e,u,w,j,door){
 const {panel,face}=e,[i,id]=e.rear58
 const tint=i===5?0xb6aa97:0xb1a99c
 const stamp=53*i+id*173+j*709
 // Cut each rustication at the opening. The grooves line up with the
 // existing shader courses. The lower lip faces up and catches the sky.
 function stone(l,r,y,h,k,n){
   if(r-l<.02||h<.024)return
   const salt=sin(stamp+73*k+n*59),z=.008+.003*salt
   const t=C(tint).multiplyScalar(.99+.047*salt+.051*cos(17*j+k))
   const low=y<.85?.65:.87,high=y>3.83?.57:.97
   panel(l,y+.008,z,r-l,h-.021,t,render,[low,low+.035,high,high-.027])
   const Y=y+h-.013
   face(render,[[l,Y,z],[r,Y,z],[r,Y+.009,.001],[l,Y+.009,.001]],t,null,[1.19,1.12,.74,.7])
   face(render,[[l,y+.001,.001],[r,y+.001,.001],[r,y+.008,z],[l,y+.008,z]],t,null,[.37,.41,.66,.65])
 }
 const l=u-w/2,r=u+w/2
 for(let k=1;k<=9;k++){
   const y=max(.621,k*.459+.005),top=min((k+1)*.459+.005,4.635)
   const gap=door?2.66:2.30
   const d=u+(k%2?.212:-.213)*w+.049*sin(stamp+7*k)
   if(y<gap){
     stone(l,u-1.225,y,top-y,k,0)
     stone(u+1.225,r,y,top-y,k,1)
     if(top>gap)stone(u-1.225,u+1.225,gap,top-gap,k,2)
   }else{
     stone(l,d-.004,y,top-y,k,0)
     stone(d+.004,r,y,top-y,k,1)
   }
 }
}
function rearWindow58(e,u,j,guard){
 const {b,p,face,panel}=e,[i,id]=e.rear58
 const pattern=(j*29+i*13+id*41)%37,old=pattern%6<4
 const iron=pattern%5<2,colour=old?0x85786a:0xb0aea1
 // Weather cap and folded flashing with a turned-down drip edge.
 const w=1.236
 face(office,[[u-w,.773,.192],[u+w,.773,.192],[u+w,.812,-.123],[u-w,.812,-.123]],colour,null,[1,1,.54,.52])
 b(u,.749,.189,2*w,.048,.012,colour,metal,1)
 b(u,.72,.182,2*w,.009,.028,0x4c4841,metal,1)
 for(const s of [-1,1]){
   const X=u+s*1.201
   b(X,.805,.069,.018,.044,.255,colour,metal,2)
   b(X,1.528,-.062,.044,1.521,.077,colour,metal,1)
   b(u+s*1.134,1.51,-.144,.016,1.464,.025,0x353737,metal,2)
   // Opaque cheeks model the narrow return formerly represented by a stripe.
   if(old){
     b(u+s*1.307,1.54,.036,.152,1.57,.054,0xa09682,patinated,1)
     b(u+s*1.249,1.54,.067,.041,1.568,.021,0xbaa991,patinated,1)
   }
 }
 // Earlier grille decals occupied the same plane as later, standing
 // metalwork. Keep one system per opening, with actual wall fasteners.
 if(guard&&!iron){
   const steel=pattern%2?0x474744:0x55524b
   for(let y of [.857,2.163]){
     b(u,y,.073,2.474,.036,.031,steel,metal,1)
     for(let s of [-1,1]){
       b(u+s*1.264,y,.086,.093,.115,.046,steel,metal,1)
       bar(p(u+s*1.266,.097,y),p(u+s*1.266,.119,y),.014,0x766e5c,metal,2)
     }
   }
   for(let n=-6;n<=6;n++){
     const x=u+n*.183
     b(x,1.511,.088,.019,1.405,.021,steel,metal,1)
     if((n+pattern)%2===0){
       b(x,1.344,.09,.032,.047,.038,0x786951,metal,2)
       b(x,1.649,.09,.032,.047,.038,0x786951,metal,2)
     }
   }
 }
 const handle=u+(pattern%2?.065:-.065)
 b(handle,1.479,-.115,.052,.142,.035,colour,metal,2)
 bar(p(handle,-.116,1.505),p(handle,-.056,1.505),.014,colour,metal,2)
 bar(p(handle,-.056,1.508),p(handle,-.056,1.382),.012,colour,metal,2)
}
function rearEntry58(e,u,j){
 const {b,p,panel}=e,[i,id]=e.rear58
 const patina=(j+i+id)%3,iron=[0x475152,0x635c50,0x485059][patina]
 // Perimeter gasket, arm and pivot of a surface-mounted closer.
 for(let s of [-1,1]){
   b(u+s*1.096,1.388,-.057,.018,2.036,.038,0x191e21,metal,1)
   b(u+s*.567,.536,-.034,1.021,.148,.017,0x737670,patinated,1)
   for(let x of [-.45,.45])bar(p(u+s*.567+x,-.026,.534),p(u+s*.567+x,-.017,.534),.01,0x9e9b8f,metal,2)
 }
 b(u+.845,2.244,-.026,.295,.083,.075,iron,metal,1)
 bar(p(u+.893,.009,2.243),p(u+.893,.009,2.342),.023,0x858079,metal,2)
 bar(p(u+.893,.009,2.337),p(u+.639,.121,2.337),.013,iron,metal,2)
 bar(p(u+.639,.121,2.337),p(u+.462,-.052,2.384),.012,0x7c807d,metal,2)
 b(u+.461,2.379,-.057,.114,.055,.067,iron,metal,2)
 b(u+.18,1.045,-.077,.058,.095,.071,0x756c5d,metal,1)
 bar(p(u+.18,-.05,1.047),p(u+.18,-.024,1.047),.019,0xa9a59a,metal,2)
 panel(u+.177,1.036,-.021,.006,.022,0x211f1b,office)
 // Flush keypad under the blue entrance number.
 const k=u-.61
 b(k,1.321,-.121,.235,.493,.139,0x323434,metal,1)
 b(k,1.321,-.045,.203,.442,.022,0x92928c,metal,1)
 const shift=fn=>(x,y,z,...r)=>fn(x,y-.35,z-.261,...r)
 intercom36({p:(x,z,y)=>p(x,z-.261,y-.35),b:shift(b),decal:shift(e.decal),panel:shift(panel)},k)
 // Removable perforated mud scraper rests on the existing top landing.
 const x=u+.46
 b(x,.343,.359,1.075,.012,.537,0x2b2928,mat,1)
 for(let n=-9;n<=9;n++)b(x+n*.055,.351,.359,.011,.008,.519,0x645f57,metal,2)
 for(let n=-4;n<=4;n++)b(x,.354,.359+n*.06,1.046,.006,.012,0x524f47,metal,2)
}
function corbel58(e,u,y,z){
 // Cast shoulders with stepped abaci and a curved underside, bearing
 // against the rear masonry below each retained balcony slab.
 const {b,face}=e
 b(u,y-.163,z+.411,.244,.064,.862,0xaba18e,patinated,1)
 b(u,y-.36,z+.053,.242,.39,.13,0x918676,patinated,1)
 const path=[[.091,-.515],[.177,-.492],[.208,-.421],[.264,-.356],[.357,-.31],[.493,-.277],[.658,-.257],[.748,-.221],[.777,-.18]]
 const point=(s,j,cap)=>[u+s*.089,y+(cap?-.175:path[j][1]),z+path[j][0]]
 for(let j=1;j<path.length;j++){
   for(const s of [-1,1]){
     let pts=[point(s,j-1,0),point(s,j-1,1),point(s,j,1),point(s,j,0)]
     face(render,s===1?pts:pts.reverse(),0xada08a,null,[.91,.68,.69,.9])
   }
   face(render,[point(-1,j-1),point(1,j-1),point(1,j),point(-1,j)],0x8d806f)
 }
}
