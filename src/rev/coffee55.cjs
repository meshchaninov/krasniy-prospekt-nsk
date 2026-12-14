{
 const cafe=read("cafe55.js").replace("INSIDE55","data:image/jpeg;base64,"+fs.readFileSync('inside55.jpg').toString('base64')).replace("OUTSIDE55","data:image/jpeg;base64,"+fs.readFileSync('outside55.jpg').toString('base64'))
 sub("const solids=[]","let conversation55=()=>{}\nconst solids=[]")
 sub("function front54(e,h){",cafe+"\nfunction front54(e,h){")
 sub('const U=centre-sign*(doorW/2-.157)','const U=centre-(i===9?-1:sign)*(doorW/2-.157)')
 sub('if(s===sign){\n         for(let Y of [.51','if(s===(i===9?-1:sign)){\n         for(let Y of [.51')
 sub('b(centre+sign*.292,B+2.129','b(centre+(i===9?-1:sign)*.292,B+2.129')
 sub("schedule54(e,kind,centre+sign*.076,B+1.322,Z+.018)","schedule54(e,kind,i===9?x-.7:centre+sign*.076,B+1.322,Z+.018)")
 sub("stock54(e,i,kind,x,Z,w,B,door)\n","stock54(e,i,kind,x,Z,w,B,door)\n   if(i===9)cafe55(e,x,Z,B)\n")
 sub("function draw(dt){","function draw(dt){\n conversation55(now)")
 sub("return53?37:opts.fov","return53?(return53.coffee?min(92,max(38,2*Math.atan(.548/aspect)*180/PI)):37):opts.fov")
 sub("function visit53(){","function visit53(coffee=false){")
 sub("return53={state,x,z,yaw,pitch,fly}","return53={state,x,z,yaw,pitch,fly,coffee}")
 sub("  menu('photo');cut53()",`  if(coffee){
    const c=e.p(35.62,.71)
    x=c.x;z=c.z;fly=1.763-level(x,z)-1.7
    yaw=e.a+Math.atan2(35.62-36.83,.71+.309)
    pitch=-.031
  }
  menu('photo');cut53()`)
 sub("c==='KeyB'||return53","c==='KeyK'||c==='KeyB'||return53")
 sub("e.preventDefault();visit53();return","e.preventDefault();visit53(c==='KeyK');return")
 sub("if(location.hash==='#159'&&state==='menu')visit53()","if(location.hash==='#159'&&state==='menu')visit53()\n  if(location.hash==='#coffee'&&state==='menu')visit53(true)")
}
