// Apply after velocity14. Keep the door pivots, shop fittings, seeded
// assortment and footway of the 188 block intact. The new head pieces
// replace just the small generic shop boards of the two overlapping bays.
sub('function shop(e,x,width,code,h,classic,z=0,plain=false){',read('frontage15.js')+`
function shop(e,x,width,code,h,classic,z=0,plain=false){`)
sub('if(i===12&&id===13)timberRestaurant(e,ground)',`if(i===12&&id===13)timberRestaurant(e,ground)
   if(i===6&&(id===4||id===5||id===7))frontage15(e,id)`)
sub('let glow=(lit?.79:.51)*(.84+R()*.3)',`if(e.bay?.[0]===6&&e.bay[1]===5&&(code==='mf'||code==='su'))frameTint=0xdedfd9
 let glow=(lit?.79:.51)*(.84+R()*.3)`)
sub("const signW=code==='gp'?2.85:",`if(e.bay?.[0]===6&&e.bay[1]===5&&(code==='mf'||code==='su'))return
 const signW=code==='gp'?2.85:`)
sub("b(x,1.577,rear+.072,w*.671,2.11,.063,0xa0a1a0,metal,1)",`if(code==='mfWin'&&e.bay?.[0]===6){
   // The printed poster sits in a slim clip frame behind the glass.
   b(x,1.645,rear+.041,w*.475,1.564,.045,0xb9bfbd,metal,1)
   decal(x,1.645,rear+.069,w*.461,1.523,c.ad)
   const q=p(x,rear+.087,1.85)
   streetMirror.register(q,a,w)
   instance(pl,shopGlass,q.x,q.y,q.z,w-.043,2.934,1,0xcddbd7,a,1)
  }else b(x,1.577,rear+.072,w*.671,2.11,.063,0xa0a1a0,metal,1)`)
sub('decal(x,1.577,rear+.112,w*.657,2.072,c.ad)',"if(!(code==='mfWin'&&e.bay?.[0]===6))decal(x,1.577,rear+.112,w*.657,2.072,c.ad)")
// Leave the physical phone display visible through the second window.
sub('if(span>.82)decal(sx-right*span*.254,1.77',`if(span>.82&&code!=='mf')decal(sx-right*span*.254,1.77`)
sub("let infoCard=textureCanvas(194,224,(g,w,h)=>{g.fillStyle='#ede8db'",`let infoCard=textureCanvas(194,224,(g,w,h)=>{
  if(code==='mf'){
   g.fillStyle='#008b50';g.fillRect(0,0,w,h)
   g.fillStyle='#e6eee5';g.fillRect(8,68,w-16,2);g.fillRect(8,184,w-16,2)
   typeLine(g,'МегаФон',97,36,34,169,'#ffffff')
   typeLine(g,'Ежедневно',97,105,23,154,'#f8fff4','normal')
   typeLine(g,'09:00 – 21:00',97,148,29,165,'#ffffff')
   return
  }
  g.fillStyle='#ede8db'`)
