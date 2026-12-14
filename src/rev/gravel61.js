// Replace the repeating set of seven equally sized boulders. Keep the
// original random stream so adjacent objects and traffic don't move.
const gravel61=Array.from({length:3},(_,k)=>{
 const g=new T.IcosahedronGeometry(1,1)
 const v=g.attributes.position
 for(let j=0;j<v.count;j++){
   const x=v.getX(j),y=v.getY(j),z=v.getZ(j)
   const s=.93+.127*sin(4.67*x+5.44*z+2.77*y+2*k)+.09*cos(x*2.6-y*5.43+3.151*k)
   v.setXYZ(j,x*s+.12*y,max(-.33,y*s-.03),z*s+.12*x*y)
 }
 g.computeVertexNormals()
 return g
})
const siltMat61=standard(0xeeeae3,.64,.016)
const powder61=flat(0x140f0b,{transparent:true,opacity:.74,depthWrite:false,map:textureCanvas(64,64,g=>{
 const f=g.createRadialGradient(32,32,0,32,32,31)
 f.addColorStop(0,'#fff');f.addColorStop(.45,'rgba(255,255,255,.71)');f.addColorStop(1,'rgba(255,255,255,0)')
 g.fillStyle=f;g.fillRect(0,0,64,64)
})})
function washed61(v,a){
 const x=v.x,z=v.z,y=level(x,z)
 if(y>.171)return
 const h=abs(sin(x*165.28+z*43.49)),k=floor(h*123)%3
 const w=.004+.017*h*h*h,d=w*(.53+.18*k),height=d*(.41+.22*abs(sin(z*71)))
 const rock=[0x8c7660,0x6d6256,0x927f6a,0x483c30,0xb5a693,0x564f49,0x776c59]
 const tone=rock[floor(421*h)%7]
 instance(gravel61[k],siltMat61,x,y+height*.19,z,w,height,d,tone,a,2)
 instance(pl,powder61,x,y+.00055,z,3.97*w,4.52*d,1,0xffffff,new T.Quaternion().setFromEuler(new T.Euler(-PI/2,a,0,'YXZ')),2)
}
