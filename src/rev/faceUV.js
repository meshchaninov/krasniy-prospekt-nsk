 if(region==='face'){
 const [mid,a,e,lips,jaw,wide]=faceCoordinates[i+(alt?8:0)]
 let r=(py-top)/(i===6?.88:1)
 let y=r<47?a+4+(e-a-4)*r/47:r<73?e+(lips-e)*(r-47)/26:lips+(jaw-lips)*(r-73)/19
 let tx=mid+clamp(xx*wide*3.07,-83,83)
 if(ox>27)tx=mid+sign*(88+off*1.58)*wide
 let blend=ox>27?.87:T.MathUtils.smoothstep(f,-.24,.41)
 photoUV.push(tx/1254,1-y/1254,blend,1-e/1254)
 }else photoUV.push(0,0,0,0)

