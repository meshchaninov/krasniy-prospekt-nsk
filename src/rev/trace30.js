// Cadence of the actual walk, in browser animation time. Bound the sample
// window, ignore changes of visibility and only prepare a file on pause.
const pace30=(()=>{
 const capacity=1200,dt=new Float64Array(capacity),width=new Uint32Array(capacity),height=new Uint32Array(capacity)
 let prev=null,n=0,quality,url
 document.addEventListener('visibilitychange',()=>{prev=null})
 function start(){prev=null;n=0;quality=opts.quality}
 function observe(t){
  if(document.hidden){prev=null;return}
  if(prev!==null&&t>prev){
   const i=n++%capacity
   dt[i]=t-prev;width[i]=w;height[i]=h
  }
  prev=t
 }
 function report(){
  if(!n)return
  const rows=[]
  for(let k=Math.max(0,n-capacity);k<n;k++){
   const i=k%capacity
   rows.push([dt[i],width[i],height[i]])
  }
  const label=['Низкое','Высокое','Ультра'][quality]
  const frames=rows.map(r=>r[0]).sort((a,b)=>a-b)
  const total=frames.reduce((sum,v)=>sum+v,0)
  const fps=1000*rows.length/total,p95=frames[Math.ceil(rows.length*.95)-1]
  const format=t=>t.toFixed(1).replace('.',',')
  const sizes=new Set(rows.map(([,w,h])=>w+' × '+h))
  const lines=[label+' · '+(sizes.size>1?'размер менялся':[...sizes][0]),
    'Интервалов '+rows.length+' · '+format(total/1000)+' с',
    format(fps)+' кадр/с · в среднем '+format(total/rows.length)+' мс',
    '95-й процентиль '+format(p95)+' мс',
    'Самый долгий '+format(frames[frames.length-1])+' мс']
  if(n>capacity)lines.unshift('Последние '+capacity+' интервалов')
  $('samples30').textContent=lines.join('\n')
  if(url)URL.revokeObjectURL(url)
  const report={preset:quality,columns:['animationIntervalMs','width','height'],fps,p95,rows}
  url=URL.createObjectURL(new Blob([JSON.stringify(report)],{type:'application/json'}))
  $('save30').href=url;$('save30').hidden=false
 }
 return {start,observe,report}
})()
