// Windblown thermal paper. Two creases, asymmetric edges and a perforated end.
const paperTape=textureCanvas(192,344,(g,w,h)=>{
 g.fillStyle='#ecebe3';g.fillRect(0,0,w,h);g.fillStyle='#565759'
 g.font='bold 16px Arial';g.textAlign='center';g.fillText('КАССОВЫЙ ЧЕК',96,32)
 for(let i=0;i<19;i++){
 let n=57+i*10
 g.fillRect(12,n,38+35*(1+sin(i*5.2)),i===14?6:3);g.fillRect(149,n,32,4)
 }
 for(let j=0;j<45;j++)g.fillRect(26+j*3,271,1+.62*(1+sin(j*1.2)),32)
})
const ticket=standard(0xe8e5d8,.84,.01,{map:paperTape,side:T.DoubleSide})
const foldGeo=new T.PlaneGeometry(.074,.154,4,11)
{
 const v=foldGeo.attributes.position
 for(let i=0;i<v.count;i++){
 const x=v.getX(i),y=v.getY(i)
 v.setXYZ(i,x+.0024*sin(i*32.),y+.002*cos(i*11.),.0015+.0011*sin(i*5.4)+.006*(.5+.5*sin(y*128+x*68))+.008*max(0.,y*35.-1.)+.00082*abs(x*18))
 }
 foldGeo.computeVertexNormals()
}
function discarded(x,z,yaw,scale=1){
 if(!walks.some(P=>inside(x,z,P)))return
 const rot=new T.Quaternion().setFromEuler(new T.Euler(-PI/2,0,yaw))
 instance(foldGeo,ticket,x,.171,z,scale,scale,scale,0xf2f1ec,rot,2)
}
