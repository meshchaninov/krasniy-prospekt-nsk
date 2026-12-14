let prefixBegin=s.indexOf('// Signal groups share'),prefixEnd=s.indexOf('// Lane vectors in metres')
if(prefixBegin<0||prefixEnd<=prefixBegin)throw Error('crosswalk definitions')
const defs=s.slice(prefixBegin,prefixEnd)
s=s.slice(0,prefixBegin)+s.slice(prefixEnd)
sub('let crossing=textureCanvas',defs+'\nlet crossing=textureCanvas')
swap('for(let [x,z,a] of [[34,98','for(let [A,B,word]',read('footlights.js'))
sub("for(let s of signals){","for(let display of crossDisplays)display.refresh(now)\n  for(let s of signals){")
sub("add(4,[[-100,-48.3],[-103.3,-38.2]],0,1.44,0,'cross')",`for(let actor of onFoot){
  add(actor.model,[actor.p,actor.q],0,actor.speed,0,'cross')
  citizens.at(-1).crossing=actor
 }`)
sub("if(mode==='cross'){rev=t%64>32;ts=clamp(t%32-1.9,0,trip+wait-.001)}","if(mode==='cross'){({rev,ts}=crossingPhase(c.crossing,t))}")
sub("let p=path.getPointAt(u),f=path.getTangentAt(u)","let p=path.getPointAt(u),f=path.getTangentAt(u)\n if(mode==='cross'){const sample=crossingLocation(c.crossing,t);p.x=sample.x;p.z=sample.z}")
sub("x=p.x;z=p.z;dist=t*speed+offset","x=p.x;z=p.z;dist=(mode==='cross'?ts:t)*speed+offset")
sub("for(let [A,B] of [[[1,100],[35,95]],[[-39,-96],[7,-103]],[[-108,49],[-90,73]],[[85,-79],[103,-53]],[[-99,-49],[-102,-38]]])",`for(let [startP,endP,lo,hi] of footways){
 let border=edge(startP,endP)
 let A=[border.p(lo,0).x,border.p(lo,0).z],B=[border.p(hi,0).x,border.p(hi,0).z]`)
sub("B=[border.p(hi,0).x,border.p(hi,0).z]{","B=[border.p(hi,0).x,border.p(hi,0).z]")
// The crossings and lights are built by separate modules. Put shared data before both.
sub(defs+'\nlet crossing=textureCanvas','let crossing=textureCanvas')
sub('const walks=[',defs+'\nconst walks=[')

