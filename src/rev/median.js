// OpenStreetMap ways 66721138, 66721143, 600086953 and service structure 1054342523.
const northApron=[[-34.8,-165.9],[-73.3,-410.1],[-55.8,-413.3],[-17.6,-169.1],[-34.8,-165.9]]
const northGrass=[
 [[-34.8,-165.9],[-73.3,-410.1],[-67.7,-411],[-29.1,-166.7],[-34.8,-165.9]],
 [[-23.3,-168.2],[-61.4,-412.4],[-55.8,-413.3],[-17.6,-169.1],[-23.3,-168.2]]
]
const northBanks=[[[-31.95,-166.3],[-70.5,-410.55]],[[-20.45,-168.65],[-58.6,-412.85]]]
walks.push(northApron)
poly(northApron,.169,tile,grounds)
{
 const saved=seed
 const sward=standard(0x92a35d,.94,0,{map:tex.grass_diff,normalMap:tex.grass_nor})
 for(let lawn of northGrass){
   let o=poly(lawn,.192,sward,grounds)
   o.geometry.attributes.uv.array.forEach((a,i,arr)=>arr[i]=a*.448)
   pathLines(lawn,({len,b})=>{
     let n=Math.ceil(len/1.21)
     for(let i=0;i<n;i++)b((i+.5)*len/n,.121,0,len/n-.009,.189,.112,pick([0x827f76,0xa9a499,0x93928a]),concrete,1)
   })
 }
 // Vented shaft, plinth, continuous louvres, standing ribs and drip cap.
 const x=-57.4,z=-326.4,drum=new T.CylinderGeometry(1,1,1,28)
 function drumAt(y,h,r,c,m=mat){instance(drum,m,x,y,z,r,h,r,c)}
 drumAt(.34,.36,1.65,0x7a766e,concrete)
 drumAt(1.79,2.76,1.47,0x837f73,concrete)
 drumAt(3.63,1.22,1.41,0x27282c)
 for(let i=0;i<9;i++)drumAt(3.11+i*.132,.057,1.49,0x666961)
 for(let i=0;i<16;i++){let a=TAU*i/16;box(x+1.466*sin(a),3.57,z+1.466*cos(a),.069,1.34,.115,0x474745,a)}
 drumAt(4.27,.146,1.61,0x41484a)
 drumAt(4.35,.041,1.67,0x959893)
 // Continue curb returns at the existing outer edge without moving any foreground pavement.
 for(let [a,b,dx,dz] of [
    [[-78,-365],[-32,-365],-40,-259],[[43,364],[77,364],40,259],
    [[-360,232],[-360,258],-203,139],[[350,-260],[350,-220],203,-139],
    [[-360,-136],[-360,-123],-185,-60]
 ]){
   let L=hypot(dx,dz)
   for(let s of [-1,1]){
     let A=s<0?a:b,wx=(b[0]-a[0])*s,wz=(b[1]-a[1])*s,g=96/hypot(wx,wz)
     const point=(u,k)=>[A[0]+dx*u+wx*g*k,A[1]+dz*u+wz*g*k]
     poly([A,point(1,0),point(1,1),point(0,1),A],.168,tile,grounds)
     let e=edge(A,point(1,0))
     for(let i=0;i<24;i++)e.b((i+.5)*L/24,.082,0,L/24,.186,.209,0x918d85,concrete)
   }
 }
 seed=saved
}

