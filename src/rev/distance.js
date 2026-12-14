// OSM district. Each panel in the atlas represents a single structural bay.
// Keep windows on whole storeys, changing the detail strip at setbacks.
const district=await fetch('district.json').then(r=>r.json())
{
 let value=131845
 const rnd=()=>((value=Math.imul(value,1664525)+1013904223>>>0)/4294967296)
 const choose=a=>a[floor(rnd()*a.length)]
 const tx=textureCanvas(1536,1536,(g,w,h)=>{
  const rect=(x,y,dx,dy,c)=>{g.fillStyle=c;g.fillRect(x,y,dx,dy)}
  const shades=['#363943','#585a5e','#535761','#353639','#747478','#535558','#424753','#646669']
  for(let row=0;row<32;row++)for(let col=0;col<32;col++){
   let k=floor(row/4),flat=k===0,balcony=k===4,service=k===5,ribbon=k===3||k===6
   g.save();g.translate(col*48,row*48)
   rect(0,0,48,48,choose(['#d7d4ce','#c2bfba','#cfcac4','#c8c7c3','#dbd8d2']))
   if(k===2||flat)for(let j=1;j<16;j++){
    rect(0,j*3,48,.45,'#73685863')
    for(let i=0;i<4;i++)rect((j%2)*6+i*12,j*3,.7,3,'#62544955')
   }
   if(k===7||k===1){
    rect(0,0,1,48,'#605b57');rect(1,0,.8,48,'#e7e3dd')
    rect(0,0,48,.9,'#75726d')
   }
   rect(0,0,48,4,'#3f45451a')
   if(!flat){
    let sx=balcony?2:ribbon?1:service?9:k===1?10:7,sy=service?17:balcony?3:ribbon?6:10
    let W=48-sx*2,H=balcony?33:ribbon?30:service?14:24
    rect(sx-1,sy-1,W+2,H+4,'#5e5a54')
    rect(sx,sy,W,H+1,rnd()>.34?'#f0eee4':'#a7a39e')
    const N=k===6?4:ribbon?3:balcony?4:k===2?3:2,lit=!service&&rnd()<.077
    for(let a=0;a<N;a++){
     let x=sx+1.25+a*(W-1.5)/N,u=(W-1.5)/N-1.14
     rect(x,sy+1,u,H-2,lit?choose(['#ffc077','#ffdfa3','#edcda8']):choose(shades))
     rect(x,sy+1,u,3,'#161c2b55')
     if(rnd()<.47)rect(x+.4,sy+3,u*.62,4+rnd()*(H-8),choose(['#cec6b477','#61594c74','#c3cfdb66']))
    }
    if(k!==7)rect(sx,sy+H*.29,W,1,'#c9c8c3')
    rect(sx-2,sy+H+1,W+4,1.5,'#dad6d0')
    if(k===3||k===6)rect(0,41,48,1,'#736f69')
    if(!balcony&&rnd()<.146){
     rect(sx+W-5,sy+H+4,8,6,'#645c57')
     rect(sx+W-4,sy+H+3,8,5,'#eae8e1')
     rect(sx+W,sy+H+4,3,3,'#626466')
    }
    if(balcony){
     rect(0,34,48,14,choose(['#92948f','#e7e5db','#c1bfb8','#98988f']))
     rect(0,34,48,2,'#777670')
     for(let i=0;i<12;i++)rect(i*4,36,.9,11,'#646d6d77')
     rect(0,46,48,2,'#474848')
    }
   }
   for(let i=0;i<35;i++)rect(rnd()*48,rnd()*48,1.7,1.3,'#18100c19')
   g.restore()
  }
 })
 tx.anisotropy=4
 const m=standard(0xffffff,.79,.024,{map:tx,side:T.DoubleSide,vertexColors:true})
 const buffers=Array.from({length:12},()=>({xyz:[],uv:[],color:[],ix:[]}))
 for(let {p:raw,levels,type,id} of district.blocks){
  value=Number(id)>>>0
  const p=raw.slice(),area=p.reduce((sum,[x,z],j)=>sum+(j?z*p[j-1][0]-x*p[j-1][1]:0),0)
  if(area>0)p.reverse()
  let floors=Number(levels)||(/apartments|residential|office/.test(type)?6:/service|kiosk|pavilion/.test(type)?1:2)
  floors=max(1,Math.round(floors))
  const residential=/apartments|dormitory/.test(type)||type==='yes'&&floors>=5
  const warehouse=/service|industrial|construction/.test(type)
  const highRise=floors>10
  const step=residential?3.09:warehouse?3.74:3.43,H=floors*step
  const classic=residential&&floors<=5,kind=warehouse?5:residential?(classic?2:highRise?7:1):floors<=2?3:6
  const tone=C(choose(classic?[0xe1d4b9,0xd0bdad,0xc8c0ae,0xc49b82]:highRise?[0xfdfbf4,0xe6e3dc,0xcacdcf]:[0xd8cdbd,0xe3cebb,0xecd8bb,0xd3cecb,0xd9d7cd]))
  const accent=C(choose(highRise?[0x935c46,0x867f70,0x595b60,0xbda98e]:[0x9d8472,0x948a80,0xb2aca1]))
  let {xyz,uv,color,ix}=buffers[floor((atan2(p[0][0],p[0][1])+PI)*1.9098)%12]
  pathLines(p,(e,j)=>{
   const {len}=e
   if(len<.05)return
   const [x,z]=p[j-1],[X,Z]=p[j],dx=(X-x)/len,dz=(Z-z)/len
   const cols=max(1,Math.round(len/(residential?3.16:3.87))),w=len/cols
   const visible=-dz*x+dx*z<0
   function sheet(left,bottom,right,top,tex,tint=tone,s=0,d=s,across=1,up=1,gain=1){
    const l=xyz.length/3,u=floor(rnd()*(33-across)),v=tex*4+floor(rnd()*(5-up))
    let x0=x+dx*left-dz*s,z0=z+dz*left+dx*s,x1=x+dx*right-dz*d,z1=z+dz*right+dx*d
    xyz.push(x0,bottom,z0,x1,bottom,z1,x1,top,z1,x0,top,z0)
    let lo=(u+.025)/32,hi=(u+across-.025)/32,A=1-(v+up-.025)/32,B=1-(v+.025)/32
    uv.push(lo,A,hi,A,hi,B,lo,B)
    let a=gain*(.63+.37*bottom/(H+1)),b=gain*(.63+.37*top/(H+1))
    for(let factor of [a,a,b,b])color.push(tint.r*factor,tint.g*factor,tint.b*factor)
    ix.push(l,l+1,l+2,l,l+2,l+3)
   }
   const plain=len<2.4||residential&&len<14.51&&rnd()<.51
   let stack=visible&&residential&&cols>=4,offset=1+floor(rnd()*2)
   for(let c=0;c<cols;){
    let bay=stack&&c===offset
    let n=bay?1:min(16,cols-c,stack?offset-c:cols)
    if(bay)offset+=3+floor(rnd()*3)
    if(n<=0)n=1
    let left=c*w,right=(c+n)*w
    for(let k=0;k<floors;){
     let rows=min(4,floors-k)
     if(k===0&&bay)rows=1
     let t=plain?0:bay&&k>0?4:kind
     const y=k*step,Y=(k+rows)*step,s=t===4?.784:0
     sheet(left,y,right,Y,t,highRise&&bay?accent:tone,s,s,n,rows)
     if(s){
      sheet(left,y,left,Y,0,accent,0,s,1,rows,.72)
      sheet(right,y,right,Y,0,accent,s,0,1,rows,.66)
     }
     k+=rows
    }
    c+=n
   }
   sheet(0,H,len,H+.53,0,accent,0,0,min(cols,28),1,.83)
   sheet(0,H+.53,len,H+.717,0,tone,.052,.052,min(cols,28))
   if(len>11&&floors>3){
    for(let l=4.7;l<len-4;l+=12.37+5*rnd()){
     const w=1.12+rnd()*2.8,h=.776+1.15*rnd(),d=-2.66
     sheet(l,H,l+w,H+h,0,accent,d)
     sheet(l,H,l,H+h,0,accent,d-1.37,d,1,1,.68)
     sheet(l+w,H,l+w,H+h,0,accent,d,d-1.37,1,1,.68)
     sheet(l-.062,H+h,l+w+.062,H+h+.13,0,tone,d+.03)
    }
   }
  })
 }
 for(let {xyz,uv,color,ix} of buffers){
  const g=new T.BufferGeometry()
  for(let [name,a,n] of [['position',xyz,3],['color',color,3],['uv',uv,2]])g.setAttribute(name,new T.Float32BufferAttribute(a,n))
  g.setIndex(ix);g.computeVertexNormals();mesh(g,m,0,0,0,scene,false)
 }
}
