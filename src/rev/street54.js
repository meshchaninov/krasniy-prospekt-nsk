// Krasny 159. Centre lines are registered to the second-storey windows
// and four oriels in the supplied street view. The east return behind
// the metro canopy is an estimate. D is recess, A is arch rise.
function front54(e,h){
 const {b,p,panel,face,pane,decal,len}=e
 const row=[
 // centre, opening, A, D, floor, shop, glass, door
 [2.87,2.52,.53,.73,.322,'pharm',12,1],
 [7.76,2.01,.92,.67,.307,'kiosk',27,1],
 [11.77,2.23,1.06,.542,.318,'bmk',25,1],
 [15.16,2.37,1.104,.381,.628,'bmk',25,0],
 [18.54,2.27,1.078,.53,.307,'eye',17,1],
 [21.93,2.32,1.097,.356,.533,'eye',17,0],
 [25.84,1.97,0,.778,.313,'deli',24,1],
 [29.63,1.76,0,.291,.68,'coffee',22,0],
 [32.78,1.78,0,.264,.693,'coffee',22,0],
 [36.57,2.39,.943,.633,.291,'coffee',22,1],
 [40.47,2.13,.972,.57,.313,'book',16,1],
 [43.86,1.94,0,.31,.588,'book',16,0],
 [47.25,1.87,0,.35,.588,'book',16,0],
 [50.64,1.86,0,.374,.542,'book',16,0],
 [54.55,2.22,.933,.66,.307,'fabric',18,1],
 [58.82,2.55,.593,.302,.531,'fabric',18,0]]
 const stone=0xc0bdb8,grey=0x84817e
 function pier(l,r,j){
   const w=r-l,x=(r+l)/2
   panel(l,0,-.003,w,h,0x99958f,render,[.42,.47,.88,.93])
   for(let k=0;k<10;k++){
     const y=.465+k*.459,H=min(.443,h-y)
     if(H<.008)continue
     const c=C(stone).multiplyScalar(1.32+.032*sin(91*k+j*31))
     const damp=k===0?.57:k===1?.8:.97
     panel(l,y,.004,w,H,c,render,[damp*.94,damp,1,.94])
     face(office,[[l,y+H,.004],[r,y+H,.004],[r,y+H+.009,-.002],[l,y+H+.009,-.002]],grey)
     if(w>1.3){
       const u=l+w*(.29+.397*((j+k)%2))
       panel(u,y,.007,.011,H,0x605c57,office)
       panel(u+.012,y,.007,.009,H,0xbebfb8,office)
     }
   }
   const n=Math.ceil(w/1.19)
   for(let t=0;t<n;t++){
     let l0=l+w*t/n
     b(l0+w/(2*n),.275,.037,w/n-.006,.33,.091,0x565459)
     panel(l0,.156,.085,w/n-.008,.273,C(0x878485).multiplyScalar(.71+.18*cos(t*j+3)),render,[.49,.5,1,1])
   }
   b(x,.444,.043,w,.043,.109,0x686768,metal)
 }
 function opening(i){
   const [x,w,A,D,B,kind,id,door]=row[i],W=w/2,l=x-W,r=x+W
   const T=A?i===0?3.48:i===1?4.003:i===9?3.884:3.973:i===6?3.735:2.986
   const Z=-D,J=T-A,Y=(T+B)*.5,H=T-B
   const trim=[0x768788,0xb6b4ae,0x777d7b,0x606768,0xb6b5ad,0xb9b6ad,0x343b41,0x444346,0x464848,0x544f48,0x494f56,0x574f46,0x524942,0x51504e,0xc9c0b5,0x7a746e][i]
   const rear=Z-(door?2.38:1.618),jamb=C(stone).multiplyScalar(1.34)
   pier(i?(row[i-1][0]+row[i-1][1]/2):0,l,i)
   if(i===row.length-1)pier(r,len,i+1)
   panel(l,T,0,w,h-T,jamb,render,[.93,.93,.91,.92])
   panel(l,0,0,w,B,jamb,render,[.38,.42,.86,.82])
   const inside=0x8f8478
   for(const side of [-1,1]){
     const u=side<0?l:r
     const qu=(f,t,Y0,Y1,color,ao)=>{
       const P=[[u,Y0,f],[u,Y0,t],[u,Y1,t],[u,Y1,f]]
       face(render,side<0?P:P.reverse(),color,null,side<0?ao:[...ao].reverse())
     }
     qu(.005,Z,B,J,jamb,[.78,.27,.34,.84])
     qu(Z,rear,B,T,inside,[.55,.41,.68,.85])
     b(u-side*.041,(B+J)/2,Z+.032,.082,J-B,.122,trim,metal,1)
     b(u-side*.093,(B+J)/2,Z+.023,.021,J-B,.046,0x262626,mat,1)
     if(A){
       b(u+side*.067,(B+J)/2,.029,.134,J-B,.061,0x85847d)
       b(u+side*.034,(B+J)/2,.071,.041,J-B,.055,0xa29e93)
       b(u+side*.066,J-.008,.069,.27,.103,.188,0x827e77)
       b(u+side*.086,J+.052,.09,.32,.042,.213,0xb1aaa1)
     }
   }
   if(A){
    const n=24
    function arc(k,d,z){let t=k*PI/n;return [x-(W+d)*cos(t),J+(A+d)*sin(t),z]}
    for(let j=0;j<n;j++){
      const strip=(mat,d,z,d2,z2,c,ao)=>face(mat,[arc(j,d,z),arc(j+1,d,z),arc(j+1,d2,z2),arc(j,d2,z2)],c,null,ao)
      let P=arc(j,0,0),Q=arc(j+1,0,0)
      face(render,[P,Q,[Q[0],T+.001,0],[P[0],T+.001,0]],jamb)
      strip(render,0,Z,0,.044,jamb,[.26,.3,.67,.72])
      const c=j%6<3?0x928c82:0x89847c
      strip(office,0,.052,.142,.05,c,[.81,.8,1,1])
      strip(office,.14,.051,.164,0,0x706f68)
      strip(office,.022,.082,.063,.085,0xaca797)
      strip(office,.062,.083,.073,.049,0x89867d)
      strip(office,-.081,Z+.05,.012,Z+.05,trim)
      strip(office,-.092,Z+.041,-.079,Z+.041,0x222321)
      if(j%2===1)face(office,[arc(j,.069,.052),arc(j+.043,.069,.052),arc(j+.043,.144,.051),arc(j,.144,.051)],0x443e37)
    }
   }else{
     b(x,T+.029,.054,w+.29,.132,.199,0x868078)
     b(x,T-.06,.032,w+.162,.059,.134,0x58504a)
     face(render,[[l,T,Z],[r,T,Z],[r,T,0],[l,T,0]],0x746d63)
     b(x,T-.044,Z,w,.089,.121,trim)
   }
   face(office,[[l,T,rear],[r,T,rear],[r,T,Z],[l,T,Z]],0x736c60)
   face(office,[[l,B,.104],[r,B,.104],[r,B,rear],[l,B,rear]],0x807971,null,[1,1,.42,.42])
   const slice=({3:[.24,.97],5:[.328,.993],7:[.035,.48],8:[.403,.784],9:[.374,.986],11:[.028,.46],12:[.28,.72],13:[.583,.987]})[i]||[.01,.975]
   if(kind==='kiosk'||kind==='fabric')panel(l,B,rear,w,H,kind==='fabric'?0x7b6358:0x2f322e,office)
   else pane(x,Y,rear,w,H,id,.643,C(kind==='coffee'?0xf3dbb9:0xdfded4).multiplyScalar(kind==='deli'?.337:.76),...slice)
   const v=p(x,Z-.012,Y)
   streetMirror.register(v,e.a,w,H);instance(pl,shopGlass,v.x,v.y,v.z,w-.014,H,1,0xc5d8d9,e.a,1)
   b(x,B+.052,Z+.03,w,.104,.133,trim,metal,1)
   const transom=door?B+2.241:A?J-.052:T-.38
   b(x,transom,Z+.028,w,.102,.121,trim,metal,1)
   b(x,transom-.064,Z+.034,w-.134,.018,.049,0x242222,mat,1)
   if(door){
     const doorW=min(1.066,w-.337),sign=i%2===0?-1:1,centre=x+.119*sign
     b(x,.207,.226,w+.299,.11,.556,0x676564)
     b(x,.268,.019,w+.107,max(.045,B-.212),.523,0x888581)
     b(x,B+.005,-.023,w,.024,.456,0x343531)
     for(let u=-12;u<=12;u++)b(x+u*.05,B+.023,-.015,.016,.011,.388,0x5f5d57,metal,2)
     for(let s of [-1,1]){
       const U=centre+s*doorW/2
       b(U,B+1.113,Z+.052,.092,2.223,.145,trim,metal,1)
       b(U+s*.053,B+1.113,Z+.087,.014,2.223,.047,0x1c1c1d,mat,1)
       if(s===sign){
         for(let Y of [.51,1.434,2.214])bar(p(U,Z+.132,Y),p(U,Z+.132,Y+.111),.02,0xaaa599,metal,1)
       }
     }
     b(centre,B+.216,Z+.041,doorW-.04,.254,.097,trim,mat,1)
     b(centre,B+.164,Z+.094,doorW-.081,.177,.018,silver,metal,1)
     const U=centre-sign*(doorW/2-.157)
     bar(p(U,Z+.22,B+.77),p(U,Z+.22,B+1.613),.019,silver,metal,1)
     for(let Y of [B+.82,B+1.564])bar(p(U,Z+.065,Y),p(U,Z+.225,Y),.016,silver,metal,1)
     b(centre+sign*.292,B+2.129,Z+.139,.243,.062,.082,0x777773,metal,1)
     decal(centre+sign*.265,B+1.906,Z+.01,.134,.159,security)
     if(kind==='kiosk')panel(l+.07,B+.104,Z-.086,w-.14,2.098,0x5b5653,office)
     schedule54(e,kind,centre+sign*.076,B+1.322,Z+.018)
   }else{
     b(x,B-.062,-D/2+.091,w+.159,.098,D+.271,0x807e79)
     b(x,B-.024,.224,w+.194,.054,.066,0x656367,metal,1)
     b(x,.294,.035,w,.252,.107,0x555456)
     if(i!==3&&i!==5&&i!==7&&i!==8)b(x,B+(transom-B)*.5,Z+.038,.068,transom-B,.099,trim,metal,1)
   }
   if(i!==1){
     const a=max(Z+.062,-.387)
     b(x,T-.307,Z-.583,w*.633,.061,.168,0x4f4740)
     b(x,T-.348,Z-.574,w*.591,.022,.147,C(kind==='eye'?0xd7e8ff:0xffe4bc).multiplyScalar(2),light,1)
     const u=p(x,a)
     entries45.push([u.x,u.z,e.a,w*.69,a,transom+.235,door?.9:.52])
   }
   stock54(e,i,kind,x,Z,w,B,door)
 }
 row.forEach((_,i)=>opening(i))
 signs54(e)
 canopy54(e)
}

