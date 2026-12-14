// Tooling traced from the east pavement photograph (K. Artyom, 2020).
// Four adjacent 305 mm flags form one repeat. Store the depth
// of the press in the spare blue channel, so a glint follows the direction of light.
function castDie35(){
 const map=tex.tiles_arm,N=map.image.width,stride=2/N
 const c=document.createElement('canvas')
 c.width=c.height=N
 const g=c.getContext('2d')
 g.drawImage(map.image,0,0)
 const pixels=g.getImageData(0,0,N,N)
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
   const u=abs((x+.5)*stride-1),v=abs((y+.5)*stride-1)
   const a=max(u,v),b=min(u,v)
   // Two concentric rings, a scalloped quatrefoil and the perimeter
   // step. The opposed corner has a smaller pair of concentric circles.
   const d=hypot(u,v),q=hypot(1-u,1-v)
   const flower=(outer)=>{
     const corner=outer?.623:.458,tip=outer?.826:.667
     const curve=outer?.429:.264
     return min(max(a,b)-corner,hypot(a-(tip-curve),b)-curve)
   }
   const dist=min(abs(d-.198),abs(d-.379),abs(q-.15),abs(q-.317),abs(flower(false)),abs(flower(true)))
   pixels.data[4*(y*N+x)+2]=Math.round(255*(1-T.MathUtils.smoothstep(dist,.0015,.0165)))
 }
 g.putImageData(pixels,0,0)
 map.image=c;map.format=T.RGBFormat;map.internalFormat='RGB8'
 map.needsUpdate=true
}
castDie35()
