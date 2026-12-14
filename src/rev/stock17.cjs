// After flats16. Keep setup and the exact camera and shopper registries.
// All local variation uses the shop's existing (building, wall, bay) key.
sub('function displayCase9(e,x,rear,w,mode,seed,compact=false,right=1,accent=0xaf1521){',
 read('stock17.js')+'\nfunction displayCase9(e,x,rear,w,mode,seed,compact=false,right=1,accent=0xaf1521){\n const plan17=stockPlan17(e)')
sub('const caseY=wide?mobile?1.02:1.071:mobile?.859:.931',`const baseTop17=wide?mobile?1.02:1.071:mobile?.859:.931`)
sub('let h=caseY-base,inner=width-.065,d=-.257',`const caseY=baseTop17+(wide?(plan17===2?.097*side:plan17===3?-.104:plan17===4?.062:0):0)
  let h=caseY-base,inner=width-.065,d=-.257`)
sub('  if(produce){\n   assortment(e,x+u,caseY',read('counter17.js')+'\n  if(produce){\n   assortment(e,x+u,caseY')
sub('const k=seed+side+1,raised=caseY+(compact?.211:.163)',`const k=seed+side+1+plan17*3,raised=caseY+(compact?.211:plan17===3?.317:.163)`)
sub('let groups=max(1,Math.round(avail/.406)),pitch=avail/groups',`let groups=max(1,Math.round(avail/[.406,.523,.397,.548,.438][plan17])),pitch=avail/groups`)
sub('let slot=stock[(j+seed+3*tier)%stock.length]',`let slot=stock[(j+seed+3*tier+2*plan17)%stock.length]`)
sub('let N=max(1,floor(width/.52)),W=width/N\n  row(N,(x,k)=>{',`const layout17=stockPlan17(e)
  let N=max(1,floor(width/[.52,.646,.46,.752,.562][layout17])),W=width/N
  row(N,(x,k)=>{`)
swap('   let t=k%4\n   for(let n=0;n<3;n++)b(x,y+.026+n*.038', '   tag(x,y+.061,d+.162,6+t)',read('crates17.js'))
sub('   tag(x,y+.061,d+.162,6+t)','   tag(x,level+.061,d+.162,6+t)')
sub(' let count=mode===\'jewels\'?3:mode===\'optics\'?6:10',` const plan17=stockPlan17(e)
   let count=mode==='jewels'?3:mode==='optics'?6:10`)
sub('let centre=x+side*w*.236\n    b(centre,.809,rail,w*.424,.317,.339',`let centre=x+side*w*.236
    const raise17=mode==='grocer'?[0,.123*(side+1),.143*(1-side),.188,.053][plan17]:0
    b(centre,.809+raise17*.5,rail,w*.424,.317+raise17,.339`)
sub('b(centre,.996,rail,w*.43,.073,.344','b(centre,.996+raise17,rail,w*.43,.073,.344')
sub('assortment(e,centre,1.034,rail,w*.402,mode,j+side+2)','assortment(e,centre,1.034+raise17,rail,w*.402,mode,j+side+2)')
sub('b(centre,.984,rail+.176,w*.427','b(centre,.984+raise17,rail+.176,w*.427')
sub('const D=(right?3.86:3.21)+.214*(n%3)',`const plan17=stockPlan17(e)
 const D=(right?3.86:3.21)+.214*(n%3)+[0,.22,1.02,.362,.174][plan17]`)
sub('if(mobile||milk||fruit&&n%2===0){','if(mobile&&plan17!==1||milk||fruit&&plan17!==2&&plan17!==4){')
sub('function rack(u,z,du,dz,length,slot,seed,bright){','function rack(u,z,du,dz,length,slot,seed,bright,lower=0){')
sub('const start=phone?.935:.42,stop=phone?2.095:slot===2?2.176:short?1.902:2.27',`const start=phone?.935:.42,stop=(phone?2.095:slot===2?2.176:short?1.902:2.27)-lower`)
sub('let row=(phone&&seed%2&&j<2)?1-j:slot===0?(j+seed)%5:slot===1&&seed%3===2?5-j:j',`let row=phone?(seed%3===1?[3,2,0,1]:seed%3===2?[1,0,3,2]:[0,1,2,3])[j]:slot===0?(j+seed)%5:slot===1?([0,2,5,1,3,4][(j+seed)%6]):j
   if(slot===1){
    const bins=min(6,max(2,Math.round(length/.448)))
    w0=bins*101.4;l=636+Math.floor((6-bins)*(.5+.48*cos(j*13+seed*11))+.5)*101.4
   }`)
swap(' const nc=max(1,Math.round((w-.18)/(mobile?1.39:1.9)))',' for(let s of [-1,1]){\n  let d=s===1?D-.688:.792,span=D-1.48',read('racks17.js'))
sub('if(s===((n%2===0)?-1:1)&&w>2.3){','if(plan17!==2&&plan17!==3&&s===((n%2===0)?-1:1)&&w>2.3){')
sub('if(!right&&n%3===0)return','if(!right&&plan17!==3&&plan17!==1)return')
sub('let wide=min(1.49,w*.439),a=side*(R-.478-wide*.5),d=1.53+.126*(n%4)',`let wide=min(1.49,w*.439),a=side*(R-.478-wide*.5),d=1.53+.126*(n%4)
 if(!right&&plan17===3){a=.176*w;d=1.373;wide=min(w-.78,1.78)}`)
sub('wall(a-wide*.29,a+wide*.29,d-.3,d-.3,.57,.57+wide*.09','if(right)wall(a-wide*.29,a+wide*.29,d-.3,d-.3,.57,.57+wide*.09')
