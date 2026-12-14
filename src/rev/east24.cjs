{
 // Install after tree placement, rail-side plant generation and traffic
 // seeding. The contact and walking passes still see the actual footprint.
 const hook24=" let floorRot=a=>new T.Quaternion().setFromEuler(new T.Euler(-PI/2,a,0,'YXZ'))\n for(let [x,z,c,s,w,d] of solids){"
 sub(hook24,hook24.replace(' for(let [x,z,c,s,w,d] of solids){',read('east24.js')+'\n for(let [x,z,c,s,w,d] of solids){'))
}
