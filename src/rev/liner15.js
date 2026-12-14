   // A scrunched polyethylene liner trapped under the rolled rim.
   const count=26,off=grain()*3
   for(let side of [0,1,-1]){
     let row
     for(let j=0;j<=count;j++){
       const t=j/count,x=.48*(t-.5),wave=sin(t*PI)
       const fold=sin(j*1.86+off)*.007+grain()*.019-.009
       const hem=.653-(side?.041:.083)*wave+fold+.019*sin(t*8+off)
       const map=(x,h,d)=>side?[u+side*d,h,s-side*x]:[u+x,h,s+d]
       const next=[map(x*.957,hem,.274+fold),map(x,.647+fold*.68,.285+fold),
          map(x,.686+fold,.281-fold*.44),map(x,.714,.247)]
       if(row)for(let n=0;n<3;n++)face(liner15,[row[n],next[n],next[n+1],row[n+1]],
         C(0x262528).multiplyScalar(.61+1.27*grain()))
       row=next
     }
   }
   // Fold the hanging black bag into the recessed opening. The inner
   // four corners share exact endpoints so the metal liner stays hidden.
   const point=(i,x,y,z)=>[u+x*cos(PI*.5*i)+z*sin(PI*.5*i),y,s+z*cos(PI*.5*i)-x*sin(PI*.5*i)]
   for(let side=0;side<4;side++){
     let prev
     for(let j=0;j<=16;j++){
       const h=j/8-1,envelope=1-h*h
       const crease=envelope*(.008+.023*grain())
       const now=[point(side,.17*h,.449,.17-crease),point(side,.181*h,.61+crease,.181-crease),point(side,.19*h,.717,.19)]
       if(prev)for(let k=0;k<2;k++)face(liner15,[prev[k],now[k],now[k+1],prev[k+1]],0x29282b,null,
         k?[.38,.31,1,.91]:[.085,.096,.29,.34])
       prev=now
     }
   }
   for(let side of [-1,1])for(let j=0;j<4;j++)
     b(u+side*.207,.242+.118*j,s+.267,.013,.012,.005,0x766a5f,metal,2)
  }
