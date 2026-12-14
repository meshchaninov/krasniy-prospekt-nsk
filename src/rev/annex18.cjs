swap('function institute(e,id,base,step,h){','// Вилка Ложка at Красный',read('pier18.js')+'\n'+read('yard18.js')+`
function institute(e,id,base,step,h){
 const frame=windowVinyl10
 if(id>=6&&id<=8)instituteFront12(e,id,base,step,h,frame)
 else stairReturn18(e,id,base,step,h,frame)
}
`)
sub('  if(i===37||i===48){',`  if(i===17&&id<=4){
    e.skin=podium18;e.wallColor=0xb3a99c
  }
  if(i===37||i===48){`)
sub('    if(!open&&!officeB&&detail&&mid.length()<197',`    if(i===17&&id<=4)officeRear18(e,id,j,k,x,Y-wh*.5,ww,wh,g)
    if(!open&&!officeB&&detail&&mid.length()<197`)
sub('   for(let j=0;j<n;j++)entrance(e,(j+.5)*w,w,ground,',`   if((i===19&&id!==1)||(i===16&&id<=6)||(i===17&&(id===2||id===4||id===5))||(i===12&&id>=6&&id<=11)){
    e.pier18=i;e.span18=id
    if(i!==17){e.skin=podium18;e.wallColor=i===19?0xb4ac9e:0xada49b}
    yardRail18(e,i,id,ground)
   }
   for(let j=0;j<n;j++)entrance(e,(j+.5)*w,w,ground,`)
sub(' if(e.gallery)return commercialBay',` if(e.pier18&&!biz)yardWindows18(e,u,w,W,j,door,h,ground)
 if(e.gallery)return commercialBay`)
sub('  if(j%3===0&&p(u,0).length()<226)cr'+'awlSpace(e,u,w)','  if(j%3===0&&p(u,0).length()<226&&(!e.pier18||((e.span18+j)%4===1)))crawlSpace(e,u,w)')
sub('  if(R()<.47)for(let d=-5;d<=5;d++)panel','  if(R()<.47&&!e.pier18)for(let d=-5;d<=5;d++)panel')
sub('&&p(u,0).length()<226)backDoor(e,u,W,ground,j)','&&p(u,0).length()<226){if(e.pier18)staffDoor18(e,u,W,j);else backDoor(e,u,W,ground,j)}')
