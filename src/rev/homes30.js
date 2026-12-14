// Красный проспект 159. The structural grid runs along the three street
// segments of OSM 50802370. Mouldings follow the corner visible at the
// edge of the photographs of the institute, dimensions are estimates.
function westEaves30(e,h,ground,step){
 const {len,b,face,panel}=e
 const run=(u,y,z,w,H,D,tint,shadow=.65)=>{
  // Mitred drip, including the return at the two outer ends.
  const l=u-w/2,r=u+w/2
  face(office,[[l,y,z],[r,y,z],[r,y+H,z],[l,y+H,z]],tint,null,[shadow,shadow,1,1])
  face(office,[[l,y+H,z],[r,y+H,z],[r-.028,y+H+.026,z-D],[l+.028,y+H+.026,z-D]],tint)
  face(office,[[l+.028,y,z-D],[r-.028,y,z-D],[r,y,z],[l,y,z]],tint,null,[.22,.22,.47,.47])
  for(const side of [-1,1]){
   let x=side<0?l:r,back=x-.028*side
   const q=[[x,y,z],[back,y,z-D],[back,y+H+.026,z-D],[x,y+H,z]]
   face(office,side<0?q.reverse():q,tint,null,[.51,.51,.78,.78])
  }
 }
 const belt=h-2*step
 run(len/2,h-.012,.714,len+.37,.087,.73,0xb1b3b1)
 run(len/2,h-.285,.512,len+.289,.128,.536,0x938b7e,.47)
 run(len/2,h-.777,.369,len+.196,.119,.398,0xbdb4a5)
 run(len/2,belt-.231,.306,len+.104,.111,.318,0x90897e)
 run(len/2,belt+.063,.382,len+.182,.079,.395,0xc9c1b4)
 run(len/2,ground+.25,.334,len+.127,.108,.35,0xb1ab9f)
 // Galvanised eaves trough and its support saddles.
 b(len/2,h+.1,.721,len+.428,.126,.147,0x747578,metal)
 for(let j=.5;j<len-.24;j+=2.07)b(j,h+.079,.724,.057,.163,.176,0x454749,metal,1)
}
function westBay30(e,k,x,y,w,z,ww,wh,Y,g,accent,open,trim,code){
 const {panel,face}=e,top=Y+wh*.5,l=x-ww*.5,r=l+ww
 const sandstone=k>3?0xc3baaa:0xada495
 const old=code%7===1||code%7===2
 const barColor=old?(code%2?0x695543:0x92765b):trim
 // Rebated mineral frame and sloping wash at the head. The shadow
 // below the transom continues into the reveal.
 if(!open){
  const wrap=k>=4||k===0||accent
  if(wrap){
   for(let side of [-1,1]){
    const x0=side<0?l-.124:r
    panel(x0,Y-wh*.5,z+.062,.124,wh,sandstone,office,side<0?[.685,.93,.79,.45]:[.93,.685,.45,.79])
    const X=side<0?l:r
    const wall=[[X,Y-wh*.5,z+.062],[X,Y-wh*.5,z],[X,top,z],[X,top,z+.062]]
    face(office,side<0?wall:wall.reverse(),0x7c7366)
    const E=side<0?l-.124:r+.124
    const lip=[[E,Y-wh*.5,z+.062],[E,Y-wh*.5,z],[E,top,z],[E,top,z+.062]]
    face(office,side<0?lip.reverse():lip,sandstone)
   }
   const x0=l-.124,x1=r+.124
   panel(x0,top,z+.062,ww+.248,.126,sandstone,office,[.65,.74,1,1])
   face(office,[[x0,top+.126,z+.062],[x1,top+.126,z+.062],[x1,top+.153,z],[x0,top+.153,z]],sandstone)
   face(office,[[x0,top,z],[x1,top,z],[x1,top,z+.062],[x0,top,z+.062]],0x756a5b)
  }
  if(code%5===1||code%5===3){
   // A replacement window with two narrow lights and a broad centre.
   for(const s of [-1,1]){
    const u=x+s*ww*.201
    panel(u-.045,Y-wh*.5,g+.033,.09,wh,barColor,office)
    panel(u-.056,Y-wh*.5,g+.028,.112,wh,0x463d36,office)
   }
  }else{
   const X=x+(old?-.106:.091)*ww
   panel(X-.058,Y-wh*.5,g+.032,.116,wh,barColor,office)
   panel(X-.075,Y-wh*.5,g+.029,.15,wh,0x4b463d,office)
  }
  if(k===0||k===4||old)panel(l,Y+wh*.194,g+.038,ww,.091,barColor,office)
 }else{
  // Glazed doors with a low opaque kickplate behind the balustrade.
  const X=code%2?l:r-.487*ww
  panel(X,Y-wh*.5,g+.027,.487*ww,.422,barColor,office,[.54,.54,.81,.81])
  panel(l,Y+wh*.204,g+.033,ww,.091,barColor,office)
  panel(x-.053,Y-wh*.5,g+.029,.106,wh,barColor,office)
 }
}
