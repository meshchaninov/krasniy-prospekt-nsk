// A still exposure can settle its history, then retain the last presented
// image in the compositor. RAF still samples controls and updates inertia.
const exposure28=(()=>{
 let stable=0,prior='',lastFlash=null
 const at=V(),angle=new T.Quaternion()
 function hold(){
   const frozen=state==='panel'||state==='photo'
   const interrupted=!frozen||dirty21||capture||state!==prior||lastFlash!==opts.flash||
    cam.position.distanceToSquared(at)>1e-12||1-abs(cam.quaternion.dot(angle))>1e-13
   if(interrupted)stable=0
   if(!frozen){
    // Walking and live menu animation are never held.
    prior=state
    return false
   }
   const temporalAA=opts.quality===2&&opts.temporal&&hdr
   const frames=temporalAA?12:3
   if(stable>=frames)return true
   prior=state;lastFlash=opts.flash
   at.copy(cam.position);angle.copy(cam.quaternion)
   stable++
   return false
 }
 return {hold}
})()
