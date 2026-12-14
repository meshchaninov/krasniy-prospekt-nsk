 // Interpolate the sewn details from the same shaped front rings as the torso.
 // Their UVs, pose weights and edge shadows follow the underlying cloth.
 function tailoring8(rows){
  const n=27
  function point(x,y){
   let j=1
   while(j<rows.length-1&&rows[j][0]>y)j++
   const f=clamp((rows[j-1][0]-y)/(rows[j-1][0]-rows[j][0]),0,1)
   function ring(r){
    let hi=1+r*n
    while(Vtx[3*hi]<x*k&&hi<r*n+n-1)hi++
    let lo=hi-1,t=clamp((x*k-Vtx[3*lo])/(Vtx[3*hi]-Vtx[3*lo]),0,1)
    return [Vtx[3*lo+1]*(1-t)+Vtx[3*hi+1]*t,Vtx[3*lo+2]*(1-t)+Vtx[3*hi+2]*t,uv[lo*2]*(1-t)+uv[hi*2]*t,uv[lo*2+1]*(1-t)+uv[hi*2+1]*t]
   }
   let a=ring(j-1),b=ring(j)
   return a.map((v,h)=>v*(1-f)+b[h]*f)
  }
  function sew(n,m,fn,metal=0){
   let first=Vtx.length/3
   for(let j=0;j<=m;j++)for(let l=0;l<=n;l++){
    let [x,y,d,light=1,color]=fn(l/n,j/m),[h,z,a,b]=point(x,y)
    Vtx.push(x*k,h,z+d*k);uv.push(a,b)
    if(color!==undefined){
     let c=C(color)
     photoUV.push(c.r,c.g,-1,c.b)
    }else photoUV.push(a,b,0,0)
    profileUV.push(0,0,metal?-.352:-.844)
    colors.push(light,light,light)
    const t=clamp((348-y)/92,0,1)
    ids.push(0,1,0,0);weights.push(1-t,t,0,0)
    if(l&&j){
     let q=first+j*(n+1)+l
     index.push(q-n-2,q-n-1,q,q-n-2,q,q-1)
    }
   }
  }
  // Raised panel edges and the webbing behind the zip.
  function seam(x0,x1,y0,y1,w,d,color,metal=false){
   sew(4,10,(u,v)=>{
    let y=y1+(y0-y1)*v
    return [x1+(x0-x1)*v+(u-.5)*w,y,d*(.09+.91*sin(PI*u)),[.445,.85,1.13,.91,.67][Math.round(u*4)],color]
   },metal)
  }
  function button(x,y,r,c){
   sew(8,2,(a,b)=>{
    let t=a*TAU
    return [x+r*cos(t)*(1.-b*.997),y+r*sin(t)*(1.-b*.997),b===0?1.4:2.43+.37*b,.81+.16*cos(t)+.24*b,c]
   },true)
  }
  function flap(x1,x2,y1,y2,h){
   sew(6,3,(u,v)=>{
    let lip=h-2.1*abs(2*u-1)
    return [x1+(x2-x1)*u,y1+(y2-y1)*u+lip*(1-v),.23+2.25*sin(PI*(.79*v+.057))*Math.pow(sin(PI*u),.32),[.34,1.02,1.05,.72][Math.round(3*v)]]
   })
  }
  const defs=[
   [0,0,0],[6,4,153],[3,2,159],[5,4,210],[0,0,0],[2,3,149],[0,0,0],[0,0,0],
   [0,0,0],[0,0,0],[3,2,163],[2,1,179],[0,0,0],[0,0,0],[0,0,0],[0,0,0]
  ]
  const [xa,xb,zip]=defs[identity]
  if(zip){
   seam(xa,xb,zip,belt-5,6.5,1.56)
   seam(xa,xb,zip+3,belt-6,1.28,2.03,identity===1?0xbfbdb5:0x59585a,true)
   // Pull tab, hinge and punched eye.
   button(xa,zip+1,2.4,0xa09b92)
   sew(2,3,(u,v)=>[xa+.41*v+(u-.5)*3.84,zip+2+10.2*(1-v),4.07+.41*sin(u*PI),.77+.26*sin(u*PI),0x95928c],true)
   button(xa,zip+10,1.03,0x33343a)
  }
  if([0,7,8,9].includes(identity)){
   const [x,h]=({0:[16,147],7:[24,157],8:[22,150],9:[17,143]})[identity]
   for(let sign of [-1,1]){
    seam(sign*(x+3),sign*(x+4),h,belt-2,6.63,2.45)
    if(identity===8)seam(sign*(x+1),sign*(x+1),h+7,belt-4,1.66,2.78,0x42302a,true)
   }
  }
  if([0,4,6,7,9,12,14,15].includes(identity)){
   // Keep the hardware printed on the original plates. Raise the cloth beneath it.
   if([4,6,12,14].includes(identity)){
    const x0=identity===4?4:identity===14?8:1
    seam(x0,x0,identity===6?222:154,belt-7,9,1.42)
   }
   if(identity===9)for(let t of [-1,1])seam(26*t,25*t,159,belt-12,7,1.53)
  }
  if([0,7,9,12].includes(identity))for(let s of [-1,1]){
   const h=({0:173,7:187,9:161,12:149})[identity]
   flap(s*28,s*56,h+1,h,13)
   if(identity===0||identity===9)button(s*43,h+8,2.1,identity===9?0xae9f82:0x645e52)
  }
  if([0,6,14,15].includes(identity))for(let s of [-1,1]){
   let h=belt-(identity===6?74:identity===14?68:82)
   flap(22*s,56*s,h,h-4,identity===6?7:14)
  }
  if([1,3,5,13].includes(identity))for(let s of [-1,1]){
   const x0=identity===13?28:identity===5?37:46
   let y=identity===1?199:identity===3?219:identity===5?193:211
   seam((x0-5)*s,(x0+3)*s,151,y,3.18,3.11,identity===3?0x753440:identity===1?0xe3ded4:0x242024)
   button((x0+3)*s,y,1.5,0x575550)
  }
  // The hood is a folded outer layer carried by the upper-spine bone.
  if([1,3,5,8,11,13].includes(identity)){
   surface([[192,10,8,0,-41,.67],[186,27,13,0,-40,.817],[177,38,15,0,-38,.912],[165,46,18,0,-35,.95],[158,48,18,0,-35,.82],[151,49,18,0,-33,.87],[149,50,20,0,-34],[141,48,20,0,-32],[130,45,18,0,-30],[123,40,17,0,-28,.91],[120,34,11,0,-26,.76],[126,23,7,0,-23,.59]],1,'hood8',1,12)
  }
 }
 const coat8=[[belt+6,63*w,38,0,-2,.62],[belt+1,70*w,46],[belt-3,72*w,47],[belt-9,72*w,47],[belt-12,71*w,46],[belt-17,73*w,48],[belt-23,72*w,47],[belt-31,69*w,45]]
 for(let row of [[312,67,45],[292,65,44],[277,64,44],[264,64,43],[256,64,43],[243,66,43],[237,67,43],[220,69,46,0,1],[205,71,49,0,2],[191,72,48,0,1],[178,72,46],[163,76,42],[153,75,38],[146,70,35],[141,62,33],[136,48,30],[132,33,26],[129,26,23,0,-3,.89],[128,22,21,0,-3,.72],[130,17,18,0,-3,.51]]){
  if(row[0]<coat8[coat8.length-1][0]-2||row[0]<=132){
   if(row[0]>136)row[1]*=w
   coat8.push(row)
  }
 }
 surface(coat8,1,'body',1,26)
 tailoring8(coat8)
