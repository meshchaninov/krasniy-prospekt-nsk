{
 // Keep the keyboard path and the existing pause, clock and photo state machine.
 sub("const keys={},touch=matchMedia('(pointer:coarse)').matches", `const keys={}
 let touch=matchMedia('(pointer:coarse)').matches||new URLSearchParams(location.search).get('touch')==='1'`)
 sub("stickX=stickZ=0;drag=null","pad67.reset();drag=null")
 sub("$('mobile').hidden=!touch||mode!=='walk'", "pad67.show(mode)")
 sub("down=k('C')&&!photo","down=(k('C')||pad67.crouch)&&!photo")
 sub("held('ShiftLeft')||held('ShiftRight')?", "held('ShiftLeft')||held('ShiftRight')||(pad67.run&&!down)?")
 sub("k('E')-k('Q')","k('E')-k('Q')+pad67.lift")
 sub("if(c==='KeyF'){opts.flash=!opts.flash}", "if(c==='KeyF')pad67.flash()")
 sub("window.onblur=()=>{for(let c in keys)keys[c]=false;drag=null}", "window.onblur=()=>{for(let c in keys)keys[c]=false;drag=null;pad67.reset()}")
 swap("canvas.onpointerdown=e=>{if(state==='time43'", "reset(Number($('spawn64').value))",read('touch67.js'))
 const begin=html.indexOf('<div id="mobile"'),end=html.indexOf('<dialog id="preview"',begin)
 if(begin<0||end<0)throw Error('Touch markup')
 html=(html.slice(0,begin)+read('touch67.html')+html.slice(end))
  .replace('initial-scale=1"', 'initial-scale=1,viewport-fit=cover"')
  .replace(/#mobile\{position:fixed;[^\n]+\n/,'\n')
  .replace('</style>',read('touch67.css')+'</style>')
}
