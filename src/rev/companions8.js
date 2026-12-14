 // The leading walker speaks first. The other glances back after a short delay.
 const other=c.partner?.motion
 const partner=other&&!other.hidden?1-T.MathUtils.smoothstep(hypot(x-other.x,z-other.z),1.4,2.63):0
 const eyeLine=partner?deltaAngle(atan2(other.x-x,other.z-z),angle):0
 const attention=partner*(1-T.MathUtils.smoothstep(abs(eyeLine),1.86,2.24))
 const lead=partner&&index<c.partner.index
 const beat=t*.91+.44*(partner?min(index,c.partner.index):index)+.63*sin(.59*t+index*.067)
 const glanceAt=attention*(.3*idle+(.69+.31*walk)*T.MathUtils.smoothstep(cos(beat+(lead?.52:-.21)),.04,.62))
 const reply=attention*T.MathUtils.smoothstep(sin(beat)*(lead?1:-1),.21,.782)
 const nod=reply*(.042*sin(t*5.8+index)+.028*cos(t*4.31+index))
 const sideLook=clamp(eyeLine,-.94,.94)*glanceAt
 const corner=clamp(deltaAngle(motion.heading??angle,angle),-.56,.56)
 const phone=wait*(1-T.MathUtils.smoothstep(cos(.67*t+index+.37*cos(v*.63)),.2,.67))
 const line=.16+.84*phone
 let readPhone=wait*line
 b[1].rotation.set(attitude+.017*reply,-hipTurn*2.3+idle*(.055*twist+.045*lean)+.054*carry+.23*sideLook+corner*.24,sway-.022*reply)
 const search=sin(v*.243+index+.5*sin(t*.317+index))
 const glance=clamp(.191*search+.19*idle*sin(v*.59+index)+.38*corner,-.58,.58)
 b[2].rotation.set(-attitude*.82+.064*sin(v*.343)+.551*readPhone+.024*walk*cos(pulse)+nod,(glance*(1.-glanceAt)+.79*sideLook)*(1.-readPhone)-.20*readPhone+.061*walk*cos(pulse),-sway*.81+idle*.044*sin(v*.32)-.056*sideLook)
