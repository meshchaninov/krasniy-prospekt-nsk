// A chased brass cross. Work in mm on the casting, then pack in metres.
function bronze53(){
 const group=new T.Group(),xyz=[],rgb=[],uv=[],idx=[]
 const gold=new T.Color(0xe4b760),trim=new T.Color(0xffda87),bronze=new T.Color(0x84522b),antique=new T.Color(0xaf7b42)
 function v(x,y,z,c=gold,light=1){
   xyz.push(x*.001,y*.001,z*.001)
   rgb.push(c.r*light,c.g*light,c.b*light)
   uv.push((x+384)/768,(y+600)/960)
   return xyz.length/3-1
 }
 function quad(a,b,c,d){idx.push(a,b,c,a,c,d)}
 function shape(d){
   const w=73.5-d,r=380-d,t=340-d,b=-585+d
   return [[-w,b],[w,b],[w,-w],[r,-w],[r,w],[w,w],[w,t],[-w,t],[-w,w],[-r,w],[-r,-w],[-w,-w]]
 }
 // Split the normals at the filed edges and each step of the casting.
 const bevel=[ [6,-20.5,bronze],[3,-19,antique],[0,-15,bronze],[0,15,antique],
               [2,19,gold],[4,20.5,trim],[7,20.5,trim],[9,19,gold],[9,16.5,bronze],[11,16,antique] ]
 for(let i=1;i<bevel.length;i++){
   const [d,z,c]=bevel[i-1],[D,Z,C]=bevel[i],a=shape(d),b=shape(D)
   for(let k=0;k<12;k++){
     const j=(k+1)%12
     quad(v(...a[k],z,c),v(...a[j],z,c),v(...b[j],Z,C),v(...b[k],Z,C))
   }
 }
 for(const back of [false,true]){
   const ring=shape(back?6:11).map(p=>v(...p,back?-20.5:16,back?antique:gold))
   for(const face of [[0,1,2,11],[11,2,5,8],[2,3,4,5],[5,6,7,8],[8,9,10,11]]){
     quad(...(back?face.reverse():face).map(n=>ring[n]))
   }
 }
 // Staggered diamonds. The four inclined facets catch the sky independently.
 for(let j=-69;j<40;j++){
   const y=j*8
   for(let i=-11;i<=11;i++){
     const x=(i+.5*(j%2))*31
     if(Math.abs(x)>48&&(Math.abs(y)>55||Math.abs(x)>353))continue
     const corners=[[0,-7.9],[15.3,0],[0,7.9],[-15.3,0]]
     const m=v(x,y,18.1,trim)
     for(let n=0;n<4;n++){
       const [a,b]=corners[n],[A,B]=corners[(n+1)%4]
       idx.push(v(x+a,y+b,16,gold,.76),v(x+A,y+B,16,gold,.76),m)
     }
   }
 }
 // Each profile sample gives the centre, half-width and relief depth.
 function loft(c,path,N=8){
   let first
   for(let j=0;j<path.length;j++){
     const [x,y,z,w,d=w]=path[j],a=path[Math.max(0,j-1)],b=path[Math.min(path.length-1,j+1)]
     const angle=Math.atan2(b[1]-a[1],b[0]-a[0])
     const start=xyz.length/3
     if(!j)first=start
     for(let i=0;i<N;i++){
       const t=i*2*Math.PI/N,u=Math.cos(t)*w,r=Math.sin(t)
       v(x-u*Math.sin(angle),y+u*Math.cos(angle),z+r*d,c,.64+.36*r)
       if(j){
         const k=start+i,l=start+(i+1)%N
         quad(k-N,l-N,l,k)
       }
     }
   }
   const last=xyz.length/3-N
   for(let i=1;i<N-1;i++)idx.push(first,first+i+1,first+i,last,last+i,last+i+1)
 }
 const cord=(r,c,...p)=>loft(c,p.map(([x,y,z])=>[x,y,z,r]),6)
 // Applied title tablet and raised Cyrillic titulus.
 loft(antique,[[0,196,16,56,5],[0,201,16,60,9],[0,248,16,60,9],[0,253,16,56,5]],12)
 for(const y of [201,248])cord(2.3,trim,[-57,y,21],[0,y,25],[57,y,21])
 for(const x of [-43,-22,-4,7,25,44]){
   const z=27-.0016*x*x
   cord(2.8,trim,[x-3,211,z],[x+3,238,z])
   for(const t of [-1,1])cord(1.6,gold,[x-5+t*3,224+t*14,z],[x+5+t*3,224+t*14,z])
 }
 cord(2,trim,[-22,225,26],[-4,225,27])
 cord(2,trim,[23,212,26],[34,212,25],[34,206,24])
 // The torso, sculpted neck and the planes of the chest.
 loft(gold,[[0,45,28,16,16],[0,7,30,23,22],[0,-8,32,59,26],[0,-24,33,76,32],
   [0,-49,34,63,34],[1,-81,33,52,29],[4,-114,33,42,27],[4,-144,34,39,29],
   [2,-168,34,47,29],[0,-196,34,53,28],[0,-214,32,41,21]],16)
 for(const s of [-1,1]){
   loft(gold,[[s*29,-8,47,18,3],[s*32,-25,51,33,16],[s*31,-44,54,24,13],[s*19,-57,58,13,5]],10)
   for(let i=0;i<3;i++){
     const y=-70-i*18
     loft(gold,[[s*8,y,58,2,1],[s*20,y-6,57,7,4],[s*40,y-8,49,4,3]])
   }
   loft(gold,[[46*s,-30,33,27,23],[67*s,-27,34,29,26],[88*s,-23,34,25,24],[112*s,-20,33,21,20],
    [139*s,-15,32,19,19],[169*s,-10,30,15,17],[187*s,-4,30,18,18],[215*s,1,28,16,16],
    [250*s,12,26,11,12],[273*s,19,26,16,10],[285*s,24,25,14,9]],10)
   for(let i=0;i<4;i++){
     const y=13+i*7,end=[305,314,319,312][i]
     loft(gold,[[279*s,y,26,5],[295*s,y+6,26,4],[end*s,y+11,23,3],[s*(end+2),y+11,22,1]],6)
   }
   loft(gold,[[266*s,27,26,7],[279*s,38,26,5],[284*s,45,22,3]])
   loft(gold,[[s*25,-187,32,29,22],[s*27,-227,34,27,22],[s*28,-272,35,25,20],
     [s*24,-315,37,19,21],[s*26,-339,36,19,20],[s*23,-363,33,21,18],
     [s*21,-390,31,18,17],[s*14,-443,29,12,13],[s*13,-473,28,10,10],[s*11,-493,32,13,15],[s*13,-515,32,12,12]],10)
   for(let i=0;i<4;i++)cord(3.6,gold,[s*(4+i*6),-510,37],[s*(5+i*6),-521+i*2,37])
 }
 // Folded cloth and the narrow tail of the knot.
 loft(trim,[[0,-150,35,40,29],[0,-164,35,53,34],[0,-192,35,57,37],[0,-208,35,56,34],[0,-221,35,50,29]],14)
 for(let i=0;i<4;i++){
   const y=-151-i*14
   loft(gold,[[-49,y-22,47,2],[-22,y-11,67,5],[11,y-9,70,5],[35,y-4,62,4],[48,y,49,3]])
 }
 loft(gold,[[44,-164,52,7],[54,-172,51,13],[54,-198,52,8],[63,-226,41,11],[64,-248,35,4]])
 // Inclined head, encircling hair and raised features.
 loft(antique,[[4,112,33,7],[3,103,34,33,22],[-3,83,33,44,31],[-6,51,35,45,27],[-8,18,35,48,16],[-8,-6,33,44,7]],12)
 loft(gold,[[4,97,52,10,7],[0,86,51,27,18],[-4,69,51,32,23],[-9,45,54,27,21],[-15,28,51,17,17],[-15,19,47,8,10]],12)
 loft(antique,[[-8,46,62,24,9],[-12,31,61,22,13],[-16,9,57,9,8],[-19,1,51,2]])
 cord(4,trim,[-5,73,73],[-12,56,78],[-10,53,80])
 for(const s of [-1,1]){
   cord(3,gold,[-5,71,73],[s*12-4,72+3*s,73],[s*23-4,68+5*s,67])
   cord(2,bronze,[-8+s*6,65,74],[-8+s*18,62+3*s,72])
   for(let i=0;i<3;i++){
     const x=s*(31+i*5)
     loft(i===0?gold:antique,[[i*6-2,99-i*6,59,5],[x*.8,92-i*7,55,7],[x,69-i*4,54,5],
       [x-10,42-i*8,49,7],[x-7,22-i*9,48,5],[x-12,-5-i*5,45,1]],6)
   }
 }
 // Oxidation in the recesses and scratches across the reverse. The same
 // multiscale surface drives the colour and microsurface roughness.
 let seed=15953
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 const field=Float32Array.from({length:4096},rand)
 function noise(x,y){
   const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j
   const n=(u,v)=>field[(u&63)+(v&63)*64]
   return (n(i,j)*(1-a)+n(i+1,j)*a)*(1-b)+(n(i,j+1)*(1-a)+n(i+1,j+1)*a)*b
 }
 const W=256,H=320,pixels=new Uint8Array(W*H*4)
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
   const k=(i+j*W)*4
   const t=noise(i*.08,j*.08)*.49+noise(i*.27,j*.27)*.28+rand()*.23
   const value=170+t*84-(t<.24?90:0)-(rand()<.007?68:0)
   pixels[k]=value;pixels[k+1]=value-12;pixels[k+2]=value-24;pixels[k+3]=255
 }
 const map=new T.DataTexture(pixels,W,H)
 map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;map.needsUpdate=true
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(idx);geo.computeVertexNormals()
 const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,metalness:.67,roughness:.49,map,roughnessMap:map}))
 mesh.name='Chased brass crucifix'
 mesh.castShadow=true;mesh.receiveShadow=true
 group.add(mesh)
 return group
}
