{
 // Free rectangles can overlap each other, but never an allocated plaque.
 swap('// Shelf pack signs', 'function typeLine(',`function plaque(w,h,paint){
 const W=2048,H=2048,u=w+8,v=h+8
 let a,x=0,y=0,best=Infinity
 for(const page of signSheets){
   for(const [l,t,r,b] of page.free){
     const dx=r-l-u,dy=b-t-v
     if(dx<0||dy<0)continue
     const score=min(dx,dy)*W+max(dx,dy)
     if(score<best){best=score;a=page;x=l;y=t}
   }
   if(a)break
 }
 if(!a){
   if(u>W||v>H)throw Error('Oversize plaque')
   let ctx,tx=textureCanvas(W,H,g=>ctx=g)
   tx.anisotropy=8
   const m=standard(0xffffff,.52,.07,{map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.38,alphaTest:.44,vertexColors:true})
   a={free:[[0,0,W,H]],g:ctx,m};signSheets.push(a)
 }
 const free=[]
 for(const [l,t,r,b] of a.free){
   if(l>=x+u||r<=x||t>=y+v||b<=y){free.push([l,t,r,b]);continue}
   if(l<x)free.push([l,t,x,b])
   if(t<y)free.push([l,t,r,y])
   if(r>x+u)free.push([x+u,t,r,b])
   if(b>y+v)free.push([l,y+v,r,b])
 }
 a.free=free.filter(([l,t,r,b],i)=>!free.some(([L,T,R,B],j)=>
    i!==j&&L<=l&&T<=t&&R>=r&&B>=b&&(i>j||l>L||t>T||r<R||b<B)))
 const {g,m}=a
 g.save();g.translate(x+4,y+4);g.beginPath();g.rect(0,0,w,h);g.clip();paint(g,w,h);g.restore()
 return [m,(x+4.6)/W,1-(y+3.4+h)/H,(x+3.4+w)/W,1-(y+4.6)/H]
}`)
}
