// One common atlas for the detailed branchlets, medium fans and silhouette.
// Each of the twelve used tiles carries its own flattened spray. Build it once,
// then instanced foliage, wind and depth passes share the same cutout.
const conifer45=species.length
const needles45=textureCanvas(1024,1024,g=>{
 let rng=387151
 const pick=(a,b)=>a+(b-a)*((rng=Math.imul(1664525,rng)+1013904223>>>0)/4294967296)
 const line=(x,y,u,v,w,c)=>{
  g.strokeStyle=c;g.lineWidth=w
  g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
 }
 const paint=(r,g,b,q)=>'rgb('+floor(r*q)+','+floor(g*q)+','+floor(b*q)+')'
 for(let tile=0;tile<12;tile++){
  g.save();g.translate(tile%4*256+128,floor(tile/4)*256+254)
  g.beginPath();g.rect(-125,-251,250,250);g.clip()
  const row=floor(tile/4),lean=pick(-18,18),bend=pick(-8,9)
  const locus=t=>[lean*t*t+bend*sin(5*t),-227*t]
  const fresh=tile%4===2
  const twig=(x,y,theta,L,age)=>{
   const dx=sin(theta),dy=-cos(theta)
   const width=pick(.9,1.23)*(1+row*.19)
   const length=pick(6.4,10.2)+row*1.6
   const tone=pick(.77,1.05)+age*.08
   line(x,y,x+L*dx,y+L*dy,width*1.78,'#685038')
   for(let j=0;j<L;j+=pick(.81,1.38)+.16*row){
    const t=j/L, side=pick(-1,1)>.02?1:-1
    const a=theta+side*pick(.28,1.35)*(1-.51*t)
    const s=length*pick(.61,1.27)*(1-.28*t)
    const q=tone*pick(.69,1.32)*(.75+t*.34)
    const col=(fresh&&t>.76)?paint(129,162,81,q):paint(84+12*age,116+9*age,88-8*age,q)
    line(x+dx*j,y+dy*j,x+dx*j+1.33*s*sin(a),y+dy*j-s*cos(a),width*pick(.76,1.67),col)
   }
  }
  for(let j=0;j<20;j++){
   const [x,y]=locus(j/20),[X,Y]=locus((j+1)/20)
   line(x,y,X,Y,4.6-j*.157,'#665039')
  }
  for(let side of [-1,1]){
   for(let j=0;j<11+row*2;j++){
    const t=.043+(j+pick(.09,.75))/(12+row*2)
    const [x,y]=locus(t)
    const a=side*pick(.57,1.06)*(1-.38*t)
    const L=min(223+y,pick(77,115)*(1.04-.72*t))
    twig(x,y,a,L,t)
    if(j%4!==1||row)for(let q of [.34,.62]){
     twig(x+L*q*sin(a),y-L*q*cos(a),a+side*pick(-.52,.59),L*pick(.19,.43),t)
    }
   }
  }
  const [x,y]=locus(.85);twig(x,y,lean/180,44,1)
  g.restore()
 }
})
needles45.anisotropy=4
const spray45=leaf.clone(),shadow45=depth.clone()
spray45.map=shadow45.map=needles45
spray45.onBeforeCompile=leaf.onBeforeCompile
shadow45.onBeforeCompile=crownWind

