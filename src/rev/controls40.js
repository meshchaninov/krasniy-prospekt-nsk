let timer40
function presentLight33(){
 const hhmm=[floor(minute40/60),minute40%60].map(n=>String(n).padStart(2,'0')).join(':')
 const phase=minute40<350||minute40>=1290?'Ночь':minute40<435?'Рассвет':minute40<660?'Утро':minute40<1080?'День':minute40<1210?'Вечер':'Сумерки'
 $('day32').value=String(daylight32.value)
 for(const id of ['menu40','panel40']){
  const slider=$(id)
  slider.value=String(minute40)
  slider.setAttribute('aria-valuetext',hhmm+', '+phase.toLowerCase())
  $(id+'Value').value=hhmm
  $(id+'Phase').textContent=phase
  for(const btn of $(id+'Presets').children)btn.setAttribute('aria-pressed',String(+btn.dataset.minute===minute40))
 }
}
function commit40(){
 clearTimeout(timer40)
 scene.environment=null
 probeTexture?.dispose();probeTexture=null
 cube32?.dispose();cube32=null
 coatValid13.value=0;coatRadiance13.value=null
 dirty21=true;radianceReady=false
}
function apply40(m,preview=false){
 minute40=m
 orient32()
 presentLight33()
 streetMirror.reset32();temporal.reset32();camera19.reset32()
 dirty21=true
 clockTick(now)
 clearTimeout(timer40)
 if(preview)timer40=setTimeout(commit40,200)
 else commit40()
}
function setMinute40(m,preview=false){
 origin40=now;chosen40=clamp(Math.round(m),0,1439)
 if(chosen40!==minute40)apply40(chosen40,preview)
 else if(!preview)commit40()
}
presentLight33()
for(const id of ['menu40','panel40']){
 $(id).oninput=e=>setMinute40(+e.target.value,true)
 $(id).onchange=()=>{if(radianceReady)commit40()}
 for(const btn of $(id+'Presets').children)btn.onclick=()=>setMinute40(+btn.dataset.minute)
}
$('day32').onchange=()=>setMinute40(+$('day32').value?976:1196)
