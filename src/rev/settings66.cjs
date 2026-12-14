{
 // Keep the rendering defaults and the QA camera controls independent of the menu.
 swap("for(let [name,title,a,b,step,unit=", "const collision=data.buildings", `
 const distance51=n=>n===100?200:.5*Math.pow(100,(n-1)/98)
 const quality66=$('o-quality')
 quality66.value=String(opts.quality)
 quality66.onchange=()=>{
   opts.quality=Number(quality66.value)
   scaleStep64=elapsed64=frames64=headroom64=cool64=relief=slowTime=fastTime=observed=0
   size()
   frameNo=Math.max(6,Math.ceil(frameNo/60)*60)
   dirty21=true;quiet21=stressed21=0
 }
 `)
 sub("$('o-sound').checked=opts.sound;","")
 sub(";$('o-flash').checked=opts.flash","")
 sub("outputDevice(canvas,$('options'),U.extended)", "outputDevice(canvas,$('o-hdr'),U.extended,()=>{dirty21=true})")
 sub("prevState=state;$('panel').scrollTop=0", `prevState=state;$('panel').scrollTop=0
   $('back').textContent=prevState==='menu'?'Исследовать':'Продолжить'
   $('home').hidden=prevState==='menu'`)

 html=html.replace('Настройки камеры','Настройки').replace('Камера и свет','Настройки')
   .replace('<div id="options"></div>',`<div id="options">
    <label for="o-quality">Качество графики<select id="o-quality">
     <option value="0">Низкое</option><option value="1">Высокое</option><option value="2" selected>Ультра</option>
    </select></label>
    <label for="o-hdr">HDR<span><small id="hdr-status">Недоступно</small>
     <input id="o-hdr" type="checkbox" disabled aria-describedby="hdr-status"></span></label>
   </div>`)
   .replace(/<hr><div id="info"><\/div><p>[^<]*(?:<br>[^<]*)*<\/p>/,'')
   .replace('<summary>Время кадра</summary>','<summary>Время кадра</summary><div id="info"></div>')
   .replace('</details><small>Карта','</details><details id="credits66"><summary>Источники</summary><small>Карта')
   .replace('</small></aside>','</small></details></aside>')
   .replace('</style>',read('settings66.css')+'</style>')
 if(!html.includes('id="o-quality"')||html.split('id="info"').length!==2)throw Error('Settings markup')
}
