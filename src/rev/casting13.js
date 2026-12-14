// The collar is a single revolved casting. Lobed pads on the lid have a
// narrow polished crown and a much darker shoulder. Heights in metres.
{
 const p=[],index=[],colour=[],uv=[]
 const rings=[[.0001,.178,0x453c36],[.063,.178,0x635246],[.068,.184,0x8a7562],[.074,.184,0x978573],[.078,.178,0x483d38],
 [.159,.178,0x54483f],[.162,.184,0x918171],[.168,.184,0x94867b],[.171,.178,0x403430],
 [.277,.178,0x50443b],[.281,.184,0x756652],[.294,.184,0x978575],[.302,.178,0x46372f],[.314,.178,0x66544a],[.317,.175,0x251f1c],
 [.319,.171,0x140e0d],[.327,.171,0x130e0d],[.33,.182,0x5b5049],[.342,.182,0x927968],[.347,.179,0x443730],
 [.351,.177,0x2e2623],[.373,.177,0x7b6352],[.376,.174,0x49352a],[.406,.171,0x644636],[.41,.166,0x2d2623]]
 const n=128
 for(let [j,[r,h,c]] of rings.entries())for(let i=0;i<=n;i++){
   const a=TAU*i/n,x=r*cos(a),z=r*sin(a),k=p.length/3
   let clr=C(c).multiplyScalar(.819+.167*sin(a*11+4*r)+.114*cos(a*39+r*23))
   p.push(x,h,z);uv.push(x*2,z*2);colour.push(clr.r,clr.g,clr.b)
   if(j&&i)index.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
 }
 const detail=new T.BufferGeometry()
 detail.setAttribute('position',new T.Float32BufferAttribute(p,3))
 detail.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 detail.setAttribute('color',new T.Float32BufferAttribute(colour,3))
 detail.setIndex(index);detail.computeVertexNormals()
 const iron=standard(0xffffff,.53,.505,{vertexColors:true,normalMap:tex.concrete_nor,normalScale:new T.Vector2(.18,.18)})
 for(let [k,[x,z]] of access13.entries()){
  instance(detail,iron,x,0,z,1,1,1,0xfffaef,k*.21,1)
  const a0=.44+1.02*k
  const at=(u,v,w,d,a,c,h=.183)=>{const pt=wall(x,z,a0).p(u,v);box(pt.x,h,pt.z,w,.0061,d,c,a+a0,metal,1)}
  for(let j=0;j<32;j++){
   const a=j*TAU/32
   for(let i=0;i<2;i++){
    if(i&&j%2)continue
    let d=i?.119:.224
    if(!i&&!(j%16)){
     at(0,d*cos(a),.058,.026,a,0x151516,.176)
     at(0,d*cos(a),.021,.026,a,0xa09284)
    }else at(d*sin(a),d*cos(a),.016,i?.061:.086,a+((i+k)%2?-.27:.274),j%3?0x806d5e:0x6e6258)
   }
  }
  at(-.018,0,.008,.073,0,0xad9a83)
  at(.005,-.018,.008,.052,-.812,0x9e8a79)
  at(.005,.018,.008,.052,.812,0x9e8a79)
  for(let j=0;j<96;j++){
   let a=TAU*j*.618,r=.406+.024*sin(a*11)+.114*(.5+.5*cos(j*2.7))**3,g=.004+.01*(.5+.5*cos(j*11.04))
   instance(gritGeo,mat,x+r*sin(a),.171,z+r*cos(a),g,g*.47,g*1.35,[0x574a40,0x837567,0x424046,0x756854][j%4],a,2)
  }
 }
}
