{
 const i=html.indexOf('<div class="clock40"')
 const widget=html.slice(i,html.indexOf('</div></div>',html.indexOf('id="menu40Presets"',i))+12).replaceAll('menu40','quick43')
 if(!widget.includes('Ночь')||!widget.endsWith('</div></div>'))throw Error('time controls')
 const close='<button id="end43" aria-label="Вернуться к прогулке" title="Закрыть (T или Esc)">×</button>'
 html=html.replace('<div id="photo"', '<aside id="time43" hidden>'+widget.replace('Value"></output></span>', 'Value"></output>'+close+'</span>')+'</aside><div id="photo"')
 .replace('<span><kbd>Esc</kbd>', '<span><kbd>T</kbd> Время</span><span><kbd>Esc</kbd>')
 .replace('<button class="round" id="pause">','<button class="round" aria-label="Время суток" id="mobile43"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg></button><button class="round" id="pause">')
 .replace('</style>',`#time43{position:fixed;bottom:max(20px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:min(410px,100vw - 24px);border-radius:20px;background:#10171dda;backdrop-filter:blur(20px);border:1px solid #fff3;padding:10px 16px;box-shadow:0 4px 24px #10101226}
 #time43 input{height:36px}#end43{height:30px;width:30px;border-radius:50%;background:#ffffff14;font-size:21px;line-height:1}
 #mobile43{margin-left:auto;margin-right:10px}
 @media(max-width:500px){#keys span:nth-child(3){display:none}}
 </style>`)
 s=s.replaceAll("['menu40','panel40']","['menu40','panel40','quick43']")
 sub('function menu(mode){',`let resume43='walk'
 function menu(mode){
 if(mode==='time43')resume43=state
 $('time43').hidden=mode!=='time43'
 if(mode==='time43')$('quick43').focus({preventScroll:true})`)
 sub("$('go').onclick=()=>menu('walk')",`$('end43').onclick=()=>menu(resume43)
 $('mobile43').onclick=()=>menu('time43')
 $('go').onclick=()=>menu('walk')`)
 sub("if(c==='Escape'){if(performance.now()",`if(state==='time43'){
   if(c==='Escape'||c==='KeyT'){e.preventDefault();menu(resume43)}
   return
 }
 if(c==='KeyT'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&(state==='walk'||state==='photo')){e.preventDefault();menu('time43');return}
 if(c==='Escape'){if(performance.now()`)
 sub("if(state==='menu'||state==='panel')return;drag=", "if(state==='time43'||state==='menu'||state==='panel')return;drag=")
 s=s.replaceAll("state==='panel'||state==='photo'","state==='time43'||state==='panel'||state==='photo'")
 sub("if(state!=='panel'&&state!=='photo')now", "if(state!=='time43'&&state!=='panel'&&state!=='photo')now")
 sub('drive(state==="panel"||state==="photo"?0:', 'drive(state==="time43"||state==="panel"||state==="photo"?0:')
}
