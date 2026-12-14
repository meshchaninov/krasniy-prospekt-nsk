const filters51=Array.from($('looks51').children)
const distance51=n=>n===100?200:.5*Math.pow(100,(n-1)/98)
const values51=[['amount51','Сила фильтра',0,100],['diffusion51','Свечение',0,100],['temperature51','Теплота',-100,100],['aperture51','Размытие вне фокуса',0,100],['distance51','Дистанция фокуса',0,100]]
function sync51(){
 const enabled=opts.cinema&&!opts.original51
 $('film51').classList.toggle('isoff',!enabled)
 $('original51').setAttribute('aria-pressed',String(!enabled))
 $('original51').textContent=enabled?'Исходный вид':'Вернуть фильтр'
 for(const b of filters51)b.setAttribute('aria-pressed',String(enabled&&opts.profile51===+b.dataset.film))
 for(const [name] of values51)$(name).disabled=!enabled
 $('distance51').hidden=$('distance51').previousElementSibling.hidden=!opts.aperture51
 dirty21=true
}
function choose51(id){
 if(!opts.cinema){opts.cinema=true;$('o-cinema').checked=true}
 opts.original51=false
 opts.profile51=id
 sync51()
}
for(const button of filters51)button.onclick=()=>choose51(+button.dataset.film)
$('original51').onclick=()=>{
 if(!opts.cinema||opts.original51)choose51(opts.profile51)
 else{opts.original51=true;sync51()}
}
for(const [name,caption,lo,hi] of values51){
 const row=document.createElement('label'),slider=document.createElement('input'),display=document.createElement('output')
 row.htmlFor=name;row.textContent=caption
 slider.type='range';slider.id=name;slider.min=lo;slider.max=hi;slider.step=1;slider.value=opts[name]
 display.setAttribute('for',name);row.append(display)
 $('tune51').append(row,slider)
 slider.oninput=()=>{
  opts[name]=+slider.value
  display.textContent=(lo<0&&opts[name]>0?'+':'')+slider.value+' %'
  if(name==='distance51')display.textContent=!opts[name]?'Авто · центр':opts[name]===100?'∞':distance51(opts[name]).toFixed(1).replace('.',',')+' м'
  slider.setAttribute('aria-valuetext',display.textContent)
  if(name==='aperture51'&&$('distance51'))sync51()
  dirty21=true
 }
 slider.oninput()
}
sync51()
