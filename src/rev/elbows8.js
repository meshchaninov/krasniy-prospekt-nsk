 const arm=TAU*f-.146+.067*sin(index+side),energy=(.249+.056*sin(index*1.77))*walk
 const gesture=reply*(j===(index%2)?1:.27)*(.87+.13*sin(7*t+index))*(1-.54*walk)
 const relaxed=.087+.023*side+.045*rest
 let elbow=-.171-.154*walk+.091*walk*cos(arm-.234)-.072*idle*twist-gesture*.821
 let shoulder=energy*(cos(arm)+.087*cos(2*arm+.66))+relaxed-.182*gesture
 if(hold){shoulder=-.209-.172*readPhone;elbow=-1.486-.416*readPhone}
 if(load){shoulder*=.532;elbow=-.161-.037*walk+.012*rest}
 const flourish=hold||load?0:gesture
 b[n+3].rotation.set(shoulder,hold?.36:side*(-.032-.21*flourish),side*(load?.165:hold?.09:.054+.017*sin(arm)*walk+.089*flourish),'ZXY')
 b[n+4].rotation.set(elbow,0,hold?.18:side*(.012-.172*flourish))
 b[n+5].rotation.set(hold?.81:load?-shoulder-elbow-attitude:.081*sin(arm-.4)*walk+.19*flourish,hold?-.24:side*.62*flourish,hold?-.05:load?-.151:side*.16*flourish)
