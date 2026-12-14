{
 // Keep cohort IDs, collision centres, root directions, and the random stream
 // untouched. Drive shape variation from the existing branch coordinates.
 sub(' function treeForm(habit,seed,kind,spread,first,rad,density,shrub=false){',
   read('grove32.js')+'\n function treeForm(habit,seed,kind,spread,first,rad,density,shrub=false){\n   const avenue32=habit.avenue32=seed===663||seed===683||seed===1355')
 sub('r*(1+.93*exp(-y*3.7))', 'r*(1+(avenue32?.47:.93)*exp(-y*3.7))')
 sub('let ridge=H(a+bend*.32,.043+', 'let ridge=H(a+bend*.32,(avenue32?.015:.043)+')
 sub('H(a,.154,rad*.89)', 'H(a,avenue32?.116:.154,rad*.89)')
 sub('rad*.51,rad*.625,rad*.536,rad*.391','rad*.51,rad*(avenue32?.491:.625),rad*(avenue32?.393:.536),rad*.391')
 sub('const radius=rad[j]*(1+ridges*(.044+.104*flare))',
     'const pole32=order===0&&habit.avenue32\n       const radius=rad[j]*(1+ridges*(pole32?.034+.057*flare:.044+.104*flare))')
 sub('const winding=order===0?',`// Carry the bark normals around the longitudinal flutes and into
       // the collars. Use a periodic profile so the seam stays closed.
       if(pole32&&!lod){
         const slope=5*cos(5*angle+u0+.58*len)+4.77*cos(9*angle+len*.21+4.2*u0)
         const fluting=normal.clone().multiplyScalar(-sin(angle)).addScaledVector(second,cos(angle))
         const root=max(0,1.-2.3*v.y)
         n.addScaledVector(fluting,-slope*(.023+.018*flare)).addScaledVector(along,.164*root).normalize()
         light*=(.938+.082*ridges)*(1.-.22*root*max(.1,1.-.35*ridges))
         grainShift+=.009*sin(5*angle+u0+.58*len)
       }
       const winding=order===0?`)
 // Keep the starts of the low, formerly pollarded forks more upright.
 sub('let opening=1.05-.25*Math.max(0,cos(a-heading+.94))',
   `let opening=1.05-.25*Math.max(0,cos(a-heading+.94))
     if(avenue32){
       a+=.183*sin(3*a+heading-.71*t)
       const gap32=max(0,cos(2*a-1.25*heading-.94*t))
       opening*=1.033-.211*gap32*gap32
     }`)
 sub('if(shrub){length*=1.52;', 'if(avenue32&&kind!==2)axis.y+=.165*(1.-t)\n     if(shrub){length*=1.52;')
 sub('const y=(kind===2?1.53:.361)*t+.435*sin(t*PI*.98)',`const y=(kind===2?1.53:.361)*t+.435*sin(t*PI*.98)
         +(avenue32?.24*sin(t*PI*.91)+.16*t*cos(phase+2.28):0)`)
 sub('const slot=lod===2?(k===1?8:11):k%4===1?3:k%3===0?4:kind+4',`const slot=lod===2?(k===1?8:11):avenue32&&k%3!==2?(k%3?7:3):k%4===1?3:k%3===0?4:kind+4
           if(avenue32&&!lod&&k>1&&(seed!==1355||k%2)){
             buds32(leaves,root,ax+.74*alt,tint*1.18,4)
           }`)
 sub('stem(leaves,index,source,direction,transverse,l,width,bend,ch,.47,n,[1,.61,.23][lod],lod?1:2)',`if(avenue32&&index<12){
           // Let thin late shoots hang between the fans, breaking their straight edges.
           if(!lod&&split<(seed===1355?-.967:-.882)&&source.y<5.8)buds32(leaves,source,atan2(direction.x,direction.z),1.08*value,4)
           if(!lod&&split>.62&&index!==3&&index!==7)index=split>.904?3:7
           const wash=.94+.123*sin(source.x*2.62+source.z+source.y*.84)
           ch.multiplyScalar(wash);ch.r*=1.186;ch.b*=.812
           bend.y-=l*(.076+.126*split)
           width*=1.-.117*split
         }
         stem(leaves,index,source,direction,transverse,l,width,bend,ch,.47,n,[1,.61,.23][lod],lod||avenue32&&split<(seed===1355?-.63:-.79)?1:2)`)
 // The pair on the Beeline pavement grow nearly straight out of the slabs.
 // Keep the disturbed paving on the old root vectors.
 sub('const age={phase:n?.27:.86,grain:n?.474:.546,bark:n?color(.872,.883,.803):color(.86,.816,.751)}',
     'const age={avenue32:true,phase:n?.27:.86,grain:n?.476:.457,bark:n?color(.784,.746,.708):color(.76,.672,.631)}')
 sub('.99+.41*exp(-max(0,y)*4.2)+.129*exp(-((y-2.73)**2)/.419)',
     '.931+.164*exp(-max(0,y)*6.7)+.115*exp(-((y-2.73)**2)/.419)')
 sub('+.062*sin(y*3.22+n)-.066*sin(y*1.6)', '+.031*sin(y*3.22+n)-.034*sin(y*1.6)')
 sub('H(a,.209,radius*.93),H(a+side*.42,.041,len*.817)', 'H(a,.136,radius*.875),H(a+side*.42,-.014,len*.771)')
 sub('[.146,.177,.121,.046],-1)', '[.093,.106,.077,.036],-1)')
 sub('const a=TAU*(i+R(-.19,.19))/count+tier*1.843+n*.63',`// Off-centre fans grow towards the light between old cut branches.
       // The same openings are present in every level of detail.
       const heading32=TAU*(i+R(-.19,.19))/count+tier*1.843+n*.63
       const void32=3*heading32+tier*.843+n*1.394+1.53
       const a=heading32+.203*sin(void32)+.091*cos(2*heading32)
       const notch32=max(0,cos(void32))**2`)
 sub('const fan24=.973+.116*shade24+.163*out24-.049*n', 'const fan24=(.914+.124*shade24+.214*out24-.049*n)*(1.-.342*notch32)')
 sub('const t=j/7,b=a+turn*t+.083*sin(6*t+1.8*i),r=t*reach',
     'const t=j/7,b=a+turn*t+.139*sin(5.62*t+1.8*i),r=t*reach*(.83+.17*t)')
 sub('sin(t*PI)*(.602-.105*tier)+R(-.091,.094)-t*t*out24*(tier?.19:.36)',
     'sin(t*PI)*(.682-.105*tier+shade24*.163)+R(-.067,.071)-t*t*out24*(tier?.21:.414)')
 sub('const len=R(.63,1.26),lift=tier===0?', 'const len=R(.63,1.26)*(1.-.292*notch32),lift=tier===0?')
 sub('scale:R(.858,1.15),lift:tier*.128,dark:j===0||j===1', 'scale:R(.83,1.133)*(1.-.172*notch32),lift:tier*.128,dark:j===0||j===1')
 sub('y=R(n?1.66:.716,2.93)','y=R(n?1.66:.532,2.93)')
 sub('a=R(n?1.94:2.59,4.775)','a=R(n?2.16:2.965,n?4.775:4.978)')
 sub('const brightness=(dark?.542:.705)*(.44+.94*depth)*R(.76,1.26)*(.635+.44*gap24)',
     'const brightness=(dark?.481:.649)*(.418+1.01*depth)*R(.76,1.26)*(.58+.513*gap24)')
 sub('color(brightness*R(1.06,1.31),brightness*.976,brightness*R(.669,.896))','color(brightness*R(1.23,1.57),brightness*.977,brightness*R(.572,.802))')
 sub('const a=angle+2.4*j+R(-.282,.283),ext=scale*R(.416,.77)',`// Terminal shoots follow their parent. Alternate long runs of growth
        // with short, pendulous, individually modelled tips.
        const a=angle+(j%2?1:-1)*(.33+.247*j)+R(-.332,.357),ext=scale*R(.397,.763)`)
 sub('const height=R(-.54,.54)+lift', 'const height=R(-.622,.504)+lift+.139*sin(angle*2.27+end.y)')
 sub('const slot=lod===2?(j%2?8:11):lod?(q?7:11):[0,3,7,4,7,11,8,3,5,7][I(0,9)]',
     'const slot=lod===2?(j%2?8:11):lod?(q?7:11):[3,3,7,4,7,11,8,3,5,7][I(0,9)]')
 sub('stem(leaves,slot,point,aim,cross,l,w,bend,tint,.589,normal,[.88,.54,.22][lod],!lod&&q===2?2:1)',`if(!lod&&q===2&&tip.y<5.3&&(i+3*j)%4===0){
           buds32(leaves,tip,a,max(.686,brightness*1.43),5)
         }
         bend.y-=l*(.084+.165*sin(angle*1.85+end.z))
         stem(leaves,slot,point,aim,cross,l,w,bend,tint,.589,normal,[.88,.54,.22][lod],!lod&&q===2&&j!==2&&j!==4?2:1)`)
 sub('const green=R(.846,1.322)*(.955+.59*j/count)', 'const green=R(.846,1.322)*(1.04+.79*j/count)*(.936+.281*max(0,-sin(a)))')
 sub('color(green*1.19,green*1.098,green*.652)', 'color(green*1.42,green*1.133,green*.601)')
 sub('color(gain*1.056,gain*.864,gain*.667)', 'color(gain*1.498,gain*1.128,gain*.594)')
}
