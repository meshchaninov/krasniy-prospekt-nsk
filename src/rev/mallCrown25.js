// Upper facade of Калина Центр. Lay out the courses in developed length
// first, then clip to the three bearings of the surveyed shop frontage.
function mallCrown25(e,id,offset,total,h){
 const {b,panel,len,decal}=e,y0=14.68,cap=h+.42,high=cap-.102,D=high-y0
 const l=25.4,r=38.26,stop=offset+len
 const inside=x=>x>=offset&&x<stop
 // Continuous masonry core and exposed soffit behind the ceramic screen.
 // Close the small change of direction at the mitres with a joint spline.
 b(len/2,(y0+high)/2,.035,len,D,.55,0x989188,mat)
 b(len/2,y0+.028,.055,len,.056,.59,0xcec5b7,mat)
 b(len/2,y0+.036,.343,len,.072,.044,0xb1a89c,metal)
 b(len/2,cap-.056,.05,len+.014,.094,.684,0xa4a3a1,metal)
 b(len/2,cap-.014,.048,len+.021,.028,.709,0xd3d0c8,metal)
 if(id!==5)b(len,(y0+high)/2,.016,.056,D,.608,0x766f69,metal)
 const stone=[0xe7ceb0,0xe8d1b4,0xe8cfb4,0xe5ccad,0xe6cdb2,0xe8d0b3]
 const satin=[0x82756e,0x83756b,0x80746d,0x82736b,0x7e726a,0x83766e]
 for(let [start,end,n,rows,band] of [[0,l,Math.round(l/.68),16,false],[l,r,6,6,true],[r,total,Math.round((total-r)/.68),16,false]]){
   if(end<=offset||start>=stop)continue
   const W=(end-start)/n,H=(D-.074)/rows,margin=band?.011:.0065
   const lo=max(start,offset),hi=min(end,stop)
   panel(lo-offset,y0+.061,band?.343:.329,hi-lo,D-.06,band?0x453e39:0x918578,officeEnamel)
   for(let i=0;i<n;i++){
     const u0=max(start+i*W+margin,offset+.002),u1=min(start+(i+1)*W-margin,stop-.002)
     if(u1-u0<.004)continue
     for(let j=0;j<rows;j++){
       const y=y0+.074+j*H+margin,k=(i*53+j*71+i*j*11+i*i*13)%97
       const bottom=j===0?.903:.966,top=j===rows-1?.87:1
       panel(u0-offset,y,band?.373:.35,u1-u0,H-2*margin,(band?satin:stone)[k%6],band?office:officeEnamel,[bottom,bottom+.005,top,top-.015])
     }
   }
 }
 for(const x of [l,r])if(inside(x)){
   b(x-offset,(high+y0)/2,.365,.124,D,.082,0x776e66,metal)
   b(x-offset,(high+y0)/2,.401,.071,D,.043,0xd4d4ce,metal)
 }
 if(id!==3)return
 const grille=.24*total-offset
 b(grille,22.19,.38,.54,.298,.088,0x998f80,metal)
 panel(grille-.24,22.06,.429,.48,.25,0x312f2e,office)
 for(let i=0;i<5;i++)b(grille,22.089+i*.047,.442,.466,.019,.041,0x64615b,metal,1)

 // Letter layers share the same transparent plaque. The case, trim,
 // face and the letter returns are mounted at separate depths.
 const x=31.88-offset,y=20.471
 b(x,y,.47,7.08,7.08,.208,0x513e39,metal)
 b(x,y,.637,7.4,7.4,.279,0xb0adaa,metal)
 b(x,y,.751,7.375,7.375,.106,0xf2eeea,mat)
 b(x,y,.808,7.23,7.23,.066,0xc7182b,mat)
 const mark=plaque(480,480,(g,w,h)=>{
   g.lineJoin='round';g.lineCap='round'
   function stem(x1,y1,x2,y2,weight){
     g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2)
     g.lineWidth=weight;g.strokeStyle='#fffdf4';g.stroke()
   }
   // An arched stem carrying a cluster of winter berries.
   stem(168,78,246,109,13)
   for(const [u,v] of [[185,134],[243,151],[287,128],[211,184],[269,189],[238,223]])stem(242,109,u,v,8)
   g.beginPath();g.moveTo(234,100)
   g.bezierCurveTo(237,51,291,45,337,39)
   g.bezierCurveTo(318,94,288,119,234,100);g.closePath()
   g.fillStyle='#63a830';g.fill();g.lineWidth=7;g.strokeStyle='#fff';g.stroke()
   stem(239,99,301,63,4)
   for(const [u,v,R] of [[185,134,22],[243,151,24],[297,137,20],[204,181,22],[273,188,23],[237,222,18]]){
     g.beginPath();g.arc(u,v,R,0,2*PI);g.fillStyle='#fffcf4';g.fill()
     g.beginPath();g.arc(u-4,v-4,R*.48,3.4,4.74);g.lineWidth=4;g.strokeStyle='#e7a293';g.stroke()
   }
   typeLine(g,'КАЛИНА',240,302,101,437,'#fffdf7','900')
   typeLine(g,'Ц Е Н Т Р',240,393,77,393,'#fffdf7','bold')
 })
 decal(x+.019,y-.054,.849,7.19,7.19,mark,0x90202a)
 decal(x,y-.014,.883,7.19,7.19,mark,0xc5b8b1)
 decal(x,y,.915,7.19,7.19,mark)
 const fit=plaque(520,130,(g,w,h)=>{
   g.fillStyle='#d92336'
   g.beginPath();g.moveTo(9,59);g.lineTo(61,7);g.lineTo(113,59);g.lineTo(61,111);g.closePath();g.fill()
   g.fillStyle='white';g.save();g.translate(61,59);g.rotate(-.785398)
   g.fillRect(-22,-25,11,50);g.fillRect(11,-25,11,50);g.fillRect(-15,-6,31,12);g.restore()
   typeLine(g,'HAMMER FIT',317,45,69,387,'#ffffff','900')
   typeLine(g,'СЕТЬ ФИТНЕС КЛУБОВ',317,101,31,382,'#ffffff','bold')
 })
 const fx=.086*total-offset
 decal(fx+.036,21.456,.363,6.12,1.53,fit,0x6a5650)
 decal(fx+.013,21.489,.406,6.12,1.53,fit,0xa69b93)
 decal(fx,21.51,.452,6.12,1.53,fit)
 for(const s of [-1,1]){
   const u=x+s*3.96,Y=s>0?1.11:1.47
   b(u,cap-.092,-.119,.329,1.14,.328,0x868282,metal)
   b(u,cap+Y*.5,-.119,.068,Y,.069,0x8f9396,metal)
   b(u,cap+Y-.139,-.119,.43,.047,.051,0xa1a2a1,metal)
   b(u+s*.154,cap+Y-.069,-.119,.092,.298,.101,0xb7b7b3,metal)
 }
}
