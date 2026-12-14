{
const gaze48=` // Direct a glance with a brief eye movement, then a head turn and a
 // smaller rib-cage response. Evaluate all envelopes from simulation time.
 // A second render for reflections therefore gives exactly the same pose.
 const look48={eyes:0,head:0,chest:0,down:0,dip:0}
 const neck48=new T.Quaternion(),axis48=new T.Euler()
 function pulse48(t,attack,hold,release){
   const smooth=T.MathUtils.smoothstep
   return smooth(t,0,attack)*(1-smooth(t,attack+hold,attack+hold+release))
 }
 function scan48(c,t,moving){
   const id=c.index,out=look48,a=c.crossing
   const period=5.67+1.53*cos(17.18*id)
   const phase=(t+id*3.191+.77)/period
   const n=floor(phase),u=(phase-n)*period
   const style=sin(13.31*id+21.636*n+1.67)
   const fraction=cos(6.39*id+4.16*n)
   const sign=style<0?-1:1
   const delay=.21+.52*(1+fraction)
   const w=u-delay
   const hold=.69+.34*sin(5.38*id+1.78*n)
   const pitch=(style<-.65?.18:-.069)*(.75+.25*fraction)
   const size=sign*(.245+.341*abs(style))*(1-.25*moving)
   const follow=pulse48(w-.097,.372,hold,.487)
   out.eyes=size*pulse48(w,.093,hold+.272,.196)
   out.head=size*follow
   out.chest=size*pulse48(w-.218,.478,hold*.72,.586)
   out.down=pitch*follow
   out.dip=pitch*pulse48(w,.11,hold+.3,.23)
   if(a){
     // First look left toward the near lane. Check the opposite
     // direction on approach to the second half of the zebra.
     const elapsed=t+(a.g?34:0)-34-a.delay
     const left=elapsed-68*floor((elapsed+8)/68)+1.73+.28*sin(id*4.372)
     const right=left-.46*a.trip-.23*cos(id*1.645)
     const first=pulse48(left-.085,.42,1.03,.57)
     const second=pulse48(right-.092,.41,.63,.6)
     const watching=pulse48(left+.71,.67,left-right+2.09,.69)
     out.eyes=out.eyes*(1-watching)+.88*pulse48(left,.115,1.23,.22)-.66*pulse48(right,.112,.85,.24)
     out.head=out.head*(1-watching)+.88*first-.66*second
     out.chest=out.chest*(1-watching)+.88*pulse48(left-.23,.544,.75,.642)-.66*pulse48(right-.23,.477,.56,.57)
     out.down*=1-watching;out.dip*=1-watching
   }
   return out
 }
 function track48(c,target,mix){
   const eyes=c.o.userData.faceDriver.matrixWorld.elements
   eyes[1]=clamp(eyes[1]+4.68*mix*(target.eyes-.69*target.head),-3.59,3.59)
   eyes[2]=clamp(eyes[2]+7.23*mix*(target.dip-.64*target.down),-1.38,3.24)
 }
`
sub(' function animate(c,t){',gaze48+' function animate(c,t){')
sub(' b[2].rotation.set(-.116+.077*nod,.46*sin(t*.48+index*2.6),-.048*weight)',` const at48=scan48(c,t,0)
 if(distance<=12)track48(c,at48,1)
 b[2].rotation.set(-.116+.077*nod+at48.down,.132*sin(t*.48+index*2.6)+at48.head,-.048*weight-.054*at48.head)`)
sub(' b[1].rotation.set(attitude+.017*reply,-hipTurn*2.3+idle*(.055*twist+.045*lean+restTilt12)+.054*carry+.23*sideLook+corner*.24,sway-.022*reply)',` const at48=scan48(c,t,walk)
 const free48=(1-attention)*(1-wait)*(1-(motion.lock||0))
 // The centre of the shoulders trails the shifting pelvis. As arm
 // swing peaks, chest twist reverses a fraction later than hip turn.
 const shift48=.027*load41*idle+.012*stance41*walk
 const bend48=.027*sin(index*1.631+.91)+.025*(speed-1.23)*walk
 const roll48=free48*(.018*cos(index*2.36)+shift48+.009*breathe)
 const twist48=free48*(.026*sin(index*4.171)+.146*at48.chest+.024*walk*sin(pulse))
 attitude+=free48*(bend48+.04*at48.down+.01*walk*sin(2*pulse-.28)+.007*breathe)
 sway+=roll48
 b[1].rotation.set(attitude+.017*reply,-hipTurn*2.3+idle*(.055*twist+.045*lean+restTilt12)+.054*carry+.23*sideLook+corner*.24+twist48,sway-.022*reply)`)
// Reserve up to 7 mm for relaxed fingertips by leaving a small angle
// at the shoulder as the spine rolls away from the standing leg.
// Examine the grip roles before the torso-space grip solve runs.
sub(' if(!activity&&distance<110){',` if(!wait&&!attention){
   for(let j=0;j<2;j++){
     const side=j?1:-1
     if(j===1&&carry||c.restPack===side||folded21(index))continue
     b[6+j*6].rotation.z+=side*(.011+.004*idle)
   }
 }
 if(!activity&&distance<110){`)
const before=s.indexOf(' // Let solo walkers hold a glance before returning their gaze.')
const stop=s.indexOf(' legs41(c,gait,cycleLength,walk,idle,load41,body12)',before)
if(before<0||stop<0)throw Error('Missing pedestrian gaze')
const old=s.slice(before,stop)
sub(old,` expression11(c,t,distance,reply,readPhone,sideLook,corner)
 const search=sin(v*.243+index+.5*sin(t*.317+index))
 if(wait){
   // Screen registration in read12 is solved in local neck axes.
   const glance=.14*search+.16*idle*sin(v*.59+index)+at48.head*.43
   b[2].rotation.set(-attitude*.82+.064*sin(v*.343)+.551*readPhone+.095*elder12+.028*body12.lean,glance*(1-readPhone)-.20*readPhone,-sway*.81+idle*.044*sin(v*.32))
 }else{
   if(distance<=12)track48(c,at48,free48)
   // Aim in travel space. Undo the full pelvis and chest orientation,
   // retaining a little stride motion at the neck. Keeping the roll
   // independent of yaw avoids tipping the eyes over during a side look.
   const bearing48=(1-glanceAt)*(.091*search+.043*idle*rest)+.978*sideLook+
                     .54*corner+free48*at48.head-.029*walk*cos(pulse-.26)
   const pitch48=.029+.085*elder12+.039*body12.lean+.035*sin(v*.343)+
                 free48*at48.down+.014*walk*cos(pulse)+nod
   const bank48=.022*body12.pace+.021*idle*rest-.049*sideLook-.062*at48.head*free48+
                .016*walk*stance41
   neck48.copy(b[0].quaternion).multiply(b[1].quaternion).invert()
   b[2].quaternion.setFromEuler(axis48.set(pitch48,clamp(bearing48,-1.03,1.03),bank48,'YXZ')).premultiply(neck48)
 }
`)
}
