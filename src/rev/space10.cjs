// A frozen photograph and waiting passengers cannot steer away from the player.
// Reserve body space at walking height. Permit retreat after a cut or a crossing.
sub('function move(dt){',`const walkerBounds10=[]
function freePath10(X,Z){
 if(!clear(X,Z))return false
 if(state==='photo'&&fly>1.03)return true
 for(const c of walkerBounds10){
   if(!c.e.visible)continue
   const u=c.e.position.x,v=c.e.position.z
   if(abs(u-X)>.64||abs(v-Z)>.64)continue
   const dx=X-u,dz=Z-v,d=dx*dx+dz*dz
   if(d<.301&&(x-u)**2+(z-v)**2>d+.0000001)return false
 }
 return true
}
function move(dt){`)
sub('if(clear(X,z))x=X;else vx=0','if(freePath10(X,z))x=X;else vx=0')
sub('if(clear(x,Z))z=Z;else vz=0','if(freePath10(x,Z))z=Z;else vz=0')
sub('const pairLen=min(citizens[pairStart].len','walkerBounds10.push(...citizens)\nconst pairLen=min(citizens[pairStart].len')
