{
// The landing view and pause controls share the same lighting change.
html=html.replace('</style>',`
#times33{display:flex;align-items:center;gap:2px;padding:4px;height:48px;background:#10151997;backdrop-filter:blur(18px);border-radius:48px;border:1px solid #fff4}
#times33 button{border-radius:40px;min-width:70px;padding:0 14px;height:100%;font-size:14px;font-weight:500}
#times33 [aria-pressed=true]{color:#222629;background:#faf4e9}
@media(max-width:1040px),(max-height:510px){#utils{position:fixed;right:18px;top:18px;bottom:auto}}
@media(max-width:480px){#times33{height:44px}#times33 button{min-width:57px;padding:0 9px;font-size:13px}#utils{gap:7px;right:12px}}
</style>`).replace('<div id="utils">','<div id="utils"><div id="times33" role="group" aria-label="Время суток"><button id="daylight33">День</button><button id="sunset33">Вечер</button></div>')
sub("$('day32').value=String(daylight32.value)",`function presentLight33(){
 $('day32').value=String(daylight32.value)
 $('daylight33').setAttribute('aria-pressed',String(!!daylight32.value))
 $('sunset33').setAttribute('aria-pressed',String(!daylight32.value))
}
presentLight33()
for(const [id,day] of [['daylight33',1],['sunset33',0]]){
 $(id).onclick=()=>{
  $('day32').value=String(day)
  $('day32').dispatchEvent(new Event('change'))
 }
}`)
sub('daylight32.value=next','daylight32.value=next;presentLight33()')
}

