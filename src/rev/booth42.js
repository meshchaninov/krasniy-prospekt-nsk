// Press kiosks. Preserve all three centres and the original sales orientation.
// Recessed front bays and a separate service door on the flank.
const zinc42=standard(0xffffff,.54,.32)
zinc42.onBeforeCompile=shader=>{
 shader.uniforms.patina42={value:noise}
 shader.vertexShader='varying vec3 place42;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n place42=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;')
 shader.fragmentShader='varying vec3 place42;uniform sampler2D patina42;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
  #include <map_fragment>
  vec2 f42=vec2(place42.z-.83*place42.x,place42.y);
  vec3 worn42=texture2D(patina42,f42*vec2(1.83,.123)).rgb;
  vec3 flake42=texture2D(patina42,f42*2.37).rgb;
  float skirt42=1.-smoothstep(.21,.55,place42.y+.107*(flake42.g-.5));
  float rust42=smoothstep(.675,.799,flake42.r*.62+worn42.b*.38+.073*skirt42);
  diffuseColor.rgb*=.776+.25*worn42.g+.17*flake42.b-.25*skirt42;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.144,.078,.035),rust42*.54);
 `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor+=.22*skirt42+.23*(worn42.r-.5)+.15*rust42;')
}
const pane42=stationGlass.clone()
pane42.opacity=.218;pane42.envMapIntensity=1.675
streetMirror.reflectors.set(pane42,'pane')
const stack42=textureCanvas(1024,256,(g,W,H)=>{
 g.fillStyle='#b6ac98';g.fillRect(0,0,W,H)
 const colors=['#796654','#655a54','#dbd5c7','#a99375','#c3bcb3','#9e9793']
 for(let j=0;j<83;j++){
  const y=j*3.1,h=1.3+.76*sin(j)
  g.fillStyle=colors[(j*13+floor(j/7))%6]
  g.fillRect(0,y,W,h)
  for(let i=0;i<6;i++){
   g.fillStyle=i%2?'#483d3267':'#eadbc34a'
   g.fillRect((.48+.48*sin(i*16+j*3.05))*W,y,117+76*sin(j*i+3),h)
  }
 }
})
const paper42=standard(0xffffff,.77,0,{map:stack42})
const receipt42=textureCanvas(512,256,(g,w,h)=>{
 g.fillStyle='#131919';g.fillRect(0,0,w,h);g.fillStyle='#85a9a0'
 g.font='36px Consolas,monospace';g.fillText('  КАССА   01',24,59)
 g.font='bold 80px Consolas,monospace';g.fillText('0,00',264,177)
 g.fillRect(12,86,488,2)
})
const pages42=standard(0xffffff,.526,.023,{map:tex.press,emissive:0xffefdf,emissiveMap:tex.press,emissiveIntensity:.19,vertexColors:true})
const edges42=standard(0xffffff,.63,.05)
const mast42=textureCanvas(1536,192,(g,w,h)=>{
 const grad=g.createLinearGradient(0,0,0,h)
 grad.addColorStop(0,'#183c5d');grad.addColorStop(.65,'#1f517a');grad.addColorStop(1,'#173e60')
 g.fillStyle=grad;g.fillRect(0,0,w,h)
 g.fillStyle='#fffcf3';g.textAlign='center';g.textBaseline='middle'
 g.font='bold 106px Arial';g.fillText('ГАЗЕТЫ    И    ЖУРНАЛЫ',w*.5,h*.525,w-106)
 for(let y of [10,180]){g.fillStyle='#8cb1c5';g.fillRect(15,y,w-30,2)}
})
function kiosk(x,z,a){
 const {p,b,block,label}=wall(x,z,a)
 const outer=[0x556264,0x526270,0x555b60],ix=x===63?0:x<0?2:1
 const enamel=outer[ix],seam=0x242e34,rim=0x848c8c,bright=0xaaaead,base=.174
 block(0,0,3.6,2.09)
 block(0,1.264,1.148,.476)
 const pos=[],normal42=[],uv=[],colors=[],inds=[]
 function sheet(point,n,id,tint){
   const j=pos.length/3
   const k=id%14,row=floor(id/14)%2
   for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
    const r=point(u,v)
    pos.push(r.x,r.y,r.z);normal42.push(n.x,n.y,n.z)
    uv.push((155*k+3+149*u)/2172,1-(292+215*row+2+209*(1-v))/724)
    colors.push(tint,tint,tint)
   }
   inds.push(j,j+1,j+2,j,j+2,j+3)
 }
 // Kick rail, sheet metal shell, illuminated sign box and a rolled drip edge.
 b(0,.241,0,3.506,.142,1.971,0x282d32,zinc42)
 b(0,.55,0,3.553,.547,2.034,enamel,zinc42)
 b(0,2.565,0,3.546,.577,2.039,enamel,zinc42)
 b(0,1.564,-.987,3.537,1.583,.079,seam,zinc42)
 for(const s of [-1,1]){
  b(s*1.736,1.557,0,.082,1.58,2.035,enamel,zinc42)
  b(s*.989,1.553,.608,1.435,1.534,.565,0x252828)
 }
 b(0,2.887,0,3.807,.154,2.279,0x2e393e,zinc42)
 b(0,2.98,0,3.834,.049,2.318,0x646b6d,zinc42)
 for(let j=0;j<15;j++)b((j-7)*.251,3.011,0,.031,.026,2.3,0x565f63,zinc42,2)
 function face(turn,w,d){
  const q=p(0,0),panel=wall(q.x,q.z,a+turn)
  const put=(u,y,dz,width,h,depth,col,mat=zinc42,l=1)=>panel.b(u,y,d+dz,width,h,depth,col,mat,l)
  const pt=(u,y,dz)=>panel.p(u,d+dz,y)
  const line=(u,y,dz,U,Y,D,r,col,l=2)=>bar(pt(u,y,dz),pt(U,Y,D),r,col,metal,l)
  const screw=(u,y,dz)=>line(u,y,dz,u,y,dz+.005,.0063,0xadb1aa,3)
  const normal=pt(0,0,1).sub(pt(0,0,0))
  for(const sy of [.293,.805,2.34,2.797])put(0,sy,.012,w+.03,.041,.031,sy===.805?rim:seam)
  put(0,2.816,.077,w+.065,.019,.165,0x464e50)
  for(const s of [-1,1]){
   put(s*(w*.5-.014),1.534,.018,.053,2.538,.048,rim)
   put(s*(w*.5-.054),1.518,.019,.018,2.506,.031,seam)
   for(let i=0;i<5;i++)screw(s*(w*.5-.014),.345+i*.592,.042)
  }
  const count=turn===PI?6:turn===0?6:4
  const unit=(w-.122)/count
  for(let j=0;j<count;j++){
   const t=(j-(count-1)*.5)*unit
   put(t,.549,.008,unit-.009,.457,.027,j%2?enamel:0x59646b)
   if(turn===PI||abs(turn)===PI*.5){
    put(t,1.576,.005,unit-.009,1.479,.022,enamel)
    put(t,2.576,.008,unit-.009,.399,.026,enamel)
   }
   for(let h of [.344,.747])screw(t-.38*unit,h,.022)
  }
  return {put,pt,line,screw,normal,panel}
 }
 const front=face(0,3.55,1.018)
 const back=face(PI,3.55,1.024)
 const right=face(PI*.5,2.037,1.772),left=face(-PI*.5,2.037,1.772)
 const service=ix===1?left:right
 function vent(side,u,y,w,h){
  const dz=side===service?.077:0
  const put=(x,y,z,...r)=>side.put(x,y,z+dz,...r),screw=(x,y,z)=>side.screw(x,y,z+dz)
  put(u,y,.041,w,h,.027,seam)
  for(let s of [-1,1]){
   put(u+s*(w*.5-.012),y,.06,.023,h,.02,bright)
   put(u,y+s*(h*.5-.01),.063,w,.019,.018,rim)
   for(let l of [-1,1])screw(u+s*(w*.5-.012),y+l*(h*.5-.033),.071)
  }
  for(let j=0,n=floor(h/.032)-1;j<n;j++){
    const t=y+(j+.52-n*.5)*(h-.042)/n
    put(u,t,.059,w-.044,.009,.024,0x848d8c,metal,2)
    put(u,t-.006,.071,w-.044,.01,.006,0x636a6b,metal,2)
  }
 }
 vent(back,ix===1?-1.142:1.142,2.105,.456,.283)
 vent(back,ix===1?1.142:-1.142,.534,.459,.226)
 const shift=ix===2?-1:1
 for(let j=0;j<3;j++){
  let u=shift*(-1.48+.018*j)
  back.line(u,.286,.052,u,2.779,.052,j?.006:.013,j?0x343635:0x88908b,1)
  for(let k=0;k<5;k++)back.put(u,.37+.567*k,.062,.036,.017,.017,bright,metal,2)
 }

 const {put,line,screw}=service,c=ix===1?.293:-.227
 put(c,1.292,.048,.988,2.165,.061,seam)
 put(c,1.294,.081,.894,2.089,.035,0x626e74)
 for(let u of [-.465,.465])put(c+u,1.302,.091,.04,2.164,.039,0x939d9e)
 for(let y of [.233,2.37])put(c,y,.09,.97,.044,.049,0x939898)
 put(c,.39,.105,.869,.246,.018,0x8b9191)
 put(c,1.62,.11,.706,1.154,.018,0x414b50)
 put(c,1.62,.123,.692,1.134,.015,enamel)
 for(let h of [.44,1.185,2.167]){
  line(c-.446,h-.059,.121,c-.446,h+.059,.121,.019,0x343a3c)
  for(let u of [-.029,.029])put(c-.446+u,h,.104,.036,.081,.019,0x7c8988)
 }
 vent(service,c,.749,.46,.189)
 put(c+.344,1.233,.145,.05,.223,.018,bright,metal)
 for(let y of [1.187,1.306])screw(c+.344,y,.155)
 line(c+.344,1.26,.149,c+.344,1.26,.192,.014,0x363b3c)
 line(c+.344,1.26,.192,c+.212,1.26,.192,.013,0xbcbfb7)
 line(c+.344,1.167,.15,c+.344,1.167,.179,.012,0x939489)
 put(c+.344,1.165,.18,.004,.016,.002,black)
 put(c,.2,.154,.993,.055,.298,0x555c60)

 const display=ix===1?right:left
 // Each cover has its own depth, spine, paper block, retainer and shelf shadow.
 // The same print atlas is shared across all bays.
 function rack(side,u0,width,columns,rows,y0,step,depth,seed){
  const {put,pt,normal}=side
  const dx=width/columns
  put(u0,y0+rows*step*.5,depth-.113,width+.043,step*rows+.049,.036,0x252729)
  for(let j=0;j<rows;j++){
   const y=y0+j*step
   for(let k=0;k<columns;k++){
    const code=(ix*13+seed+(j*columns+k)*9)%28,dither=sin(code*43+y*7)
    const x0=u0+(k+.5-columns*.5)*dx+.003*dither
    const h=(.911+.051*cos(k*4+j*26+seed))*step,w=min(.982*dx,h*.77)
    const at=depth-.021-.013*(1+sin(4*code+seed)),lean=.014+.005*cos(2*code)
    put(x0,y+h*.5,at-.036,w,h,.024,0xd1c4ad,edges42,2)
    put(x0-w*.5,y+h*.5,at-.016,.011,h,.022,0x555458,edges42,2)
    sheet((u,v)=>pt(x0+w*(u-.5)+.005*dither*v,y+.002+h*v,at-v*lean),normal,code,.73+.12*dither)
   }
   put(u0,y-.007,depth-.048,width,.014,.161,0x959794,metal)
   put(u0,y+.003,depth+.004,width,.026,.009,0xb7b5a9,metal)
   put(u0,y+.032,depth-.003,width,.005,.009,0x7b7a70,metal,2)
   side.line(u0-width*.5,y+.078,depth-.006,u0+width*.5,y+.078,depth-.006,.0029,0x9e9b8a)
  }
  for(let h of [y0-.036,y0+rows*step+.006])put(u0,h,depth,width+.053,.053,.066,0x656f71)
  for(let u of [u0-width*.5,u0+width*.5])put(u,y0+rows*step*.5,depth+.004,.024,step*rows,.047,0x899091)
  put(u0,y0+rows*step*.5,depth+.029,width-.013,step*rows-.022,.004,0xb5c3ce,pane42,0)
 }
 rack(display,0,1.497,6,4,.891,.344,.145,7)
 for(let s of [-1,1]){
  display.put(s*.811,1.583,.074,.116,1.53,.146,0x485157)
  display.put(s*.798,1.581,.155,.026,1.54,.023,rim)
 }
 for(let y of [.822,2.31])display.put(0,y,.094,1.75,.069,.192,enamel)
 for(let s of [-1,1]){
  rack(front,s*1.017,1.335,5,4,.876,.354,.069,s>0?12:0)
  front.put(s*1.011,1.582,.114,.022,1.481,.027,0x6c7271)
  front.put(s*1.71,1.569,.006,.058,1.537,.233,enamel)
  front.put(s*.321,1.563,.014,.058,1.527,.212,0x899493)
  front.put(s*.321,1.564,.119,.033,1.514,.019,rim)
 }
 b(0,2.586,1.064,3.511,.439,.082,0x151d21,zinc42)
 label(0,2.586,1.106,3.455,.397,mast42,0,0,0,.296)
 for(let h of [2.369,2.81])front.put(0,h,.088,3.538,.021,.054,rim)
 // Serving hatch. The customer looks into a shallow cabin, with
 // parcels of newsprint, register, stacked trays and fluorescent batten.
 b(0,1.32,.237,.877,.956,.027,0x544d41)
 b(0,1.332,.865,.657,.801,.01,0xb1c4c8,pane42)
 b(0,1.834,1.02,.569,.472,.113,0x263136)
 for(let j=0;j<12;j++)b(0,1.68+.05*j,1.092,.583,.045,.039,0x838887,zinc42,1)
 label(0,1.899,1.118,.497,.155,'8:00 – 20:00','#254560','white','bold',.147)
 b(0,1.656,1.111,.615,.047,.079,rim,metal)
 b(0,1.628,1.07,.526,.01,.014,0xfff6bf,light)
 for(let j=0;j<3;j++){
   const y=.945+.215*j
   b(0,y,.349,.712,.023,.269,0x83624e,mat,2)
   for(let k=-1;k<=1;k++){
    const u=.222*k
    for(let t=0;t<3+(j+k+ix+3)%4;t++)b(u+.014*sin(t+j),y+.025+.022*t,.353+.019*sin(t+k),.201,.022,.201,t===1?0x99674e:t%2?0xbcb6ae:0xf1ebdf,paper42,2)
   }
 }
 b(0,.896,1.095,.741,.111,.64,0x474543,zinc42)
 b(0,.939,1.292,1.14,.074,.48,0x868c88,metal)
 b(0,.98,1.291,1.12,.008,.467,0xb8b8ae,metal)
 for(let s of [-1,1]){
  bar(p(s*.429,1.069,.623),p(s*.429,1.461,.926),.019,0x535659,metal,2)
  b(s*.429,.688,1.069,.052,.384,.024,dark,metal,2)
 }
 b(-.137,1.036,.751,.219,.167,.142,0x262725)
 b(-.137,1.174,.789,.179,.104,.033,0x1a1d20)
 label(-.137,1.177,.807,.154,.079,receipt42,0,0,0,.35)
 for(let j=0;j<4;j++)for(let i=0;i<6;i++)b(-.209+.029*i,1.068-.018*j,.826,.023,.014,.01,i>4&&j===2?0x648261:j===3?0x65696a:0xaeb1af,mat,3)
 b(-.137,1.114,.776,.023,.044,.02,0x272625,mat,2)
 b(-.137,1.021,.828,.189,.014,.003,0x121215,mat,2)
 b(.177,1.024,.837,.115,.019,.007,0x161719,mat,2)
 b(.18,1.058,.844,.075,.069,.002,0xe8e5db,mat,2)
 b(.169,1.019,.758,.133,.072,.152,0x4e534e)
 b(.169,1.06,.773,.09,.009,.091,0x959286)
 // Restrict stock clutter to the active work surface and interior shelving.
 for(let i=0;i<3;i++){
  const u=-.31+i*.31
  bar(p(u,.274,.917),p(u,.274,1.53),.009,0x645f58,metal,2)
 }
 for(let j=0;j<3;j++){
  b(0,.953+j*.215,.482,.712,.014,.009,0x928479,metal,2)
  for(let i=0;i<3;i++)b((i-1)*.223,.954+j*.215,.489,.076,.023,.004,0xc8bf9f,edges42,2)
 }
 // Rubber window channel, lower sash and metal lips for the sliding pane.
 for(let s of [-1,1]){
  b(s*.266,1.293,.879,.021,.691,.054,0x252a2c,zinc42)
  b(s*.253,1.293,.894,.009,.69,.018,0xb2b3ab,metal,2)
 }
 for(const y of [.974,1.613])b(0,y,.908,.52,.026,.041,0x969a99,metal,2)
 b(0,1.263,.902,.011,.59,.022,0x858885,metal,2)
 b(-.058,1.19,.932,.013,.123,.032,0x4b5255,metal,2)
 // Recessed fasteners and replaceable lower sill on the counter.
 for(let j=-3;j<=3;j++)b(.157*j,.941,1.533,.011,.011,.005,0x5f6060,metal,3)
 b(0,.911,1.532,1.147,.014,.014,0x484f51,metal,2)
 b(0,.828,1.028,1.01,.156,.05,0x303a3f,zinc42,2)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('normal',new T.Float32BufferAttribute(normal42,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.setIndex(inds)
 mesh(geo,pages42,0,0,0,scene,false)
}
