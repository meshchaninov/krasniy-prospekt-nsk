   // Unequal stacks of shallow slatted crates, with just enough of the
   // back row rising above the front to keep all three depths readable.
   const t=(k+layout17*3+floor(k/4))%4,muted=layout17===4||k%7===2
   if(layout17===3&&idx===4&&x>u&&e.bay?.[0]===36&&e.bay[2]===1){
    // A produce scale beside the fresh goods checkout. Its weighing
    // pan and the small green display each have their own support.
    const X=x-.022,Z=d-.071
    b(x,y+.029,d,.428,.058,.277,0xe2e0d6,mat,2)
    b(x,y+.069,d,.359,.022,.224,0x434445,mat,2)
    b(x,y+.089,d,.379,.024,.229,0xb5b3aa,metal,2)
    for(let s of [-1,1])b(x+s*.179,y+.109,d,.016,.034,.227,0xc6c5bc,metal,2)
    b(X,y+.236,Z,.025,.361,.029,0x797976,metal,2)
    b(X,y+.409,Z,.284,.114,.057,0x575b5c,metal,2)
    b(X,y+.409,Z+.031,.256,.093,.017,0x23382f,mat,2)
    for(let n=0;n<3;n++){
     const u=X+.098-n*.041
     for(let t of [-1,1]){
      b(u+t*.012,y+.409,Z+.042,.004,.044,.006,0x78daaa,light,2)
      b(u,y+.409+t*.021,Z+.042,.024,.005,.006,0x78daaa,light,2)
     }
    }
    return
   }
   const colour=muted?0x49594d:[0x936036,0xb18553,0x845a40][k%3]
   const steps=layout17===2?k%3:layout17===1||layout17===4?k%2:0
   const level=y+steps*.127,slat=muted?.05:.034
   const left=x-W*.5+.014,right=x+W*.5-.014
   for(let h=0;h<=steps;h++){
    const bottom=y+h*.127
    b(x,bottom+.061,d,W-.032,.119,.257,h===steps?0x473221:0x35271b,mat,2)
    for(let n=0;n<(muted?2:3);n++)b(x,bottom+(n+.5)*(muted?.057:.038),d+.14,W-.019,slat,.02,colour,mat,2)
   }
   for(let xx of [left,right]){
    b(xx,level+.063,d,.025,.128,.304,colour,mat,2)
    b(xx,level+.148,d-.12,.03,.092,.043,colour,mat,2)
   }
   b(x,level+.134,d-.093,W-.034,.039,.112,0x5a4027,mat,2)
   const cols=max(2,floor((W-.037)/.095))
   const produce=[0xb43928,0xf58d21,0xc2b347,0x7c9f42][t]
   for(let l=0;l<3;l++)for(let j=0;j<cols;j++){
    const offset=sin(k*18+j*7.391+l*1.958),r=.042+.0038*cos(k+j+3*l)
    if(l===2&&j+1===cols&&k%3===0)continue
    let xx=x+(j+.5-cols*.5)*(W-.058)/cols+.009*offset
    let zz=d+.081-.083*l+.009*offset
    let yy=level+.156+l*.019+.012*offset
    put(fruit,glossy,xx,yy,zz,r,r*(t===2?1.24:1),r,C(produce).multiplyScalar(.87+.251*offset))
    if(l===1&&(j+k)%3===1&&j<cols-1){
     put(fruit,glossy,xx+.039,yy+.071,zz+.025,r*.95,r,r*.95,C(produce).multiplyScalar(.98-.14*offset))
    }
    if(l===0&&t!==1&&(j+k)%2===1){
     const h=yy+r*(t===2?1.15:.946),a=xx+.016
     e.face(officeEnamel,[[xx-.006,h,zz],[a,h-.003,zz+.009],[a+.017,h+.016,zz-.002],[a,h+.013,zz-.005]],0x547428)
    }
   }
