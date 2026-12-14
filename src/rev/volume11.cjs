sub("else if(!$('places').hidden)$('places').hidden=true;else menu('panel')","else if(!$('places').hidden){$('places').hidden=true;$('choose').setAttribute('aria-expanded',false);$('choose').focus()}else menu('panel')")
sub('const files=[',"const files=['shelving.webp',")
sub('function boutique(e,x,w,T,z,shade,trim,drop){',read("volume11.js")+'\nfunction boutique(e,x,w,T,z,shade,trim,drop){')
sub(' const D=.48+.38*rnd()',` const layout11=mode==='phones'?'ma':mode==='bottles'?(key==='6/1'&&j===8?'fruit':'wine'):mode==='grocer'?(key==='30/4'?'wine':'fruit'):null
 const D=.48+.38*rnd()`)
sub('recess(x,base+H*.5,rear,w,H,rear-D,0x736c5d)','if(!layout11)recess(x,base+H*.5,rear,w,H,rear-D,0x736c5d)')
sub('  pane(x,base+H*.5,rear-D,w,H,menuRoom',`  if(layout11){
   rnd();rnd()
   fitShop11(e,x,rear,w,T,layout11,j+i*3)
  }else pane(x,base+H*.5,rear-D,w,H,menuRoom`)
sub("displayCase9(e,x,rear,w,mode==='bottles'&&j%2===0?'fruit':mode,j)","displayCase9(e,x,rear,w,layout11==='fruit'?'fruit':mode,j)")
sub(" pane(x,(T+f)/2,rear-.51,w,T-f,room<0?",` const setup11=id===13?({kl:'fruit',mrra:'fruit',blz:'milk'})[code]||'wine':id===1||id===2?code:null
 if(!setup11)pane(x,(T+f)/2,rear-.51,w,T-f,room<0?`)
sub(" recess(x,(T+f)/2,rear,w,T-f,rear-.515,0x565d62)"," if(!setup11)recess(x,(T+f)/2,rear,w,T-f,rear-.515,0x565d62)")
sub(" let sill=.59",` if(setup11)fitShop11(e,x,rear,w,T,setup11,Math.floor(abs(p(x,0).x*13)),right,code)
 let sill=.59`)
sub("show9)displayCase9(e,sx,rear,span,id===13?'bottles':'phones'","show9)displayCase9(e,sx,rear,span,id===13?(setup11==='wine'?'bottles':setup11):'phones'")
sub("  if(produce){\n   assortment",read('milk11.js')+"\n  if(produce){\n   assortment")
sub(" const mid=mobile?0xe8e7e4:0x917256"," const mid=mode==='milk'?0xd1ddd9:mobile?0xe8e7e4:0x917256")
sub("mobile?accent:wood,mobile?plain:oak,mobile?null:doorGrain","mode==='milk'?0x437b9a:mobile?accent:wood,mobile||mode==='milk'?plain:oak,mobile||mode==='milk'?null:doorGrain")
sub(" // Subtle radial occlusion, printed",` for(let i=0;i<2;i++)cell(i*220,779,216,32,'#efefee',()=>text(i?'КЕФИР':'МОЛОКО',108,17,30,154,i?'#308051':'#236199'))
 // Subtle radial occlusion, printed`)

sub('const diningViews=[]','const volumes11=[],diningViews=[]')
sub("}else if(mode==='bottles'||mode==='phones'){","}else if(mode==='bottles'||mode==='phones'||layout11==='wine'){")
sub("layout11==='fruit'?'fruit':mode,j","layout11==='fruit'?'fruit':layout11==='wine'?'bottles':mode,j")

// A support formerly occupied the approach to the open metro stair.
// All hangers, the lamp and the collision box share the new origin.
sub('     // Keep the previous collision orientation independent',`     if(i===3&&j===1){pt.x=10.48;pt.z=-126.52}
     // Keep the previous collision orientation independent`)
sub("  g.drawImage(tex.interiors.image,id%3*512+100",`  if(id===13){
   const area=({blz:[7,611,353,270],mrra:[688,27,347,267],kl:[887,185,353,271],kw:[68,119,486,374],wh:[231,39,356,275],so:[16,13,346,266]})[code]
   g.drawImage(tex.shelving.image,...(area||[3,6,607,467]),0,65,160,123)
  }else g.drawImage(tex.interiors.image,id%3*512+100`)

swap(" const pastry=new T.SphereGeometry(1,10,6)", " for(let s of [-1,1])b(x+.446+s*.805", read("pastry11.js"))
swap(" for(let i=0;i<3;i++){\n  let v=p(x+.242+i*.118", " const words=plaque(498,123,", "")
sub("const hours=plaque(153,198,(g,w,h)=>{","const hours=plaque(612,792,(g,w,h)=>{\n  g.scale(4,4);w=153;h=198")

