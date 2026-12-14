{
 // The inset fabric panels are shaded by the jambs and the top reveal.
 // Keep light from the office on the inside of the textile at dusk.
 sub('function bookWindows(e,k,spine,idx){',read('screen62.js')+'\nfunction bookWindows(e,k,spine,idx){')
 sub('panel(u+.019,upper-D,-.222,W-.038,D-.01,shade,bookSkin,[.62,.65,.947,.929])',`const code62=(index+v*3)%7
     const cover62=lit?occupied62:shade62
     const drop62=code62<3?min(D+.08,wh-.086):D
     const low62=upper-drop62
     const liner62=lit?shade:[0x9aa6a9,0x718187,0xa9b0ac,0xa7b6b6,0x89989c,0x9ca2a5,0x767f8d][(index+j)%7]
     // The roller screens and the Venetian slats have different lower trims.
     const panels62=code62<3?3:1
     for(let m=0;m<panels62;m++){
       const seg62=(W-.042)/panels62,lo62=u+.021+m*seg62
       face(cover62,[[lo62,low62,-.236],[lo62+seg62,low62,-.236],[lo62+seg62,upper-.023,-.236],[lo62,upper-.023,-.236]],liner62,[m*seg62,0,(m+1)*seg62,drop62],panels62===1?[.63,.68,.314,.29]:[.76,.71,.35,.38])
     }
     if(code62<3){
       for(let d of [.124,W-.124])panel(u+d,low62,-.231,.009,drop62-.012,0x676b64,shade62)
     }`)
 sub('panel(u+.024,upper-D,-.214,W-.048,.024,lit?0xe2d8bb:0x96a1a2,bookSkin)','panel(u+.022,low62,-.222,W-.044,.026,lit?0xa5a392:0x576164,bookSkin,[.36,.36,.71,.71])')
 sub('panel(left,y+.088,-.224,delta,wh-.19,finish,bookSkin,[.648,.707,.852,.762])',`const draw62=.014+.041*(index%5)/5
      const ledge62=y+.117+.005*sin(d*4.667+index)
      const reach62=upper-.096
      face(lit?occupied62:shade62,[[left,ledge62,-.268],[left+delta-.003,ledge62,-.268+draw62],[left+delta-.003,reach62,-.268+draw62],[left,reach62,-.268]],finish,[0,3,delta,3+wh],[.76,.41,.28,.409])
      panel(left+.002,ledge62,-.214,delta-.006,.015,0x727371,bookSkin)`)
 // Narrow sunken grid. The vertical joints in the exposed courses
 // are aligned across both half-panels and their metal edge returns.
 sub('const left=group*j+v*pitch,gap=spine?.007:.008','const left=group*j+v*pitch,gap=spine?.007:.009')
 sub('spine?0x828a90:0xb4b4b1,bookSkin','spine?0x4b535b:0x575851,bookSkin')
 sub('const scale=spine?.95:r===0?.939:.969',`const scale=spine?.956:r===0?.869:.977
    const variation62=.981+.03*sin((index+v*17+r*97)*.177)`)
 sub('H-.014,faceColor,bookSkin,[scale,scale+.012,.994,.986])','H-.014,C(faceColor).multiplyScalar(variation62),bookSkin,[scale,scale+.019,.998,.982])')
 sub('const aluminum=0xbfc3c3,darkSeal=0x3a424b','const aluminum=0x969da2,darkSeal=0x2c3439')
 sub('panel(u+.042,y+.098,-.14,W-.084,.176,0x586471,bookSkin,[.81,.88,.78,.68])',`panel(u+.042,y+.098,-.14,W-.084,.176,0x44505f,bookSkin,[.57,.62,.78,.69])
    // Snap-in lower bead and the recessed top of the fixed transom.
    panel(u+.033,y+.269,-.118,W-.066,.031,0x343939,bookSkin)
    panel(u+.034,upper-.326,-.114,W-.068,.021,0x232c32,bookSkin)
    for(let border of [u+.03,u+W-.049]){
      panel(border,y+.407,-.12,.019,wh-.813,0x263138,bookSkin,[.94,.66,.32,.66])
    }`)
 sub('panel(u+.039,y+.264,-.13,W-.078,.037,0x9caaaf,bookSkin)','panel(u+.039,y+.261,-.106,W-.078,.016,0x9caaaf,bookSkin)')
 sub('panel(a+.067,f+.069,-.044,bx-a-.134,.026,darkSeal,bookSkin)',`panel(a+.067,f+.069,-.044,bx-a-.134,.026,darkSeal,bookSkin)
    // Black compressible weather seals under each operable sash.
    panel(a+.067,top-.093,back-.006,bx-a-.134,.019,darkSeal,bookSkin)
    for(const r of [a+.067,bx-.081]){
      face(bookSkin,[[r,f+.068,-.027],[r+.014,f+.068,-.027],[r+.014,top-.072,back-.006],[r,top-.072,back-.006]],darkSeal)
    }`)
 sub('b(x,y+a,-.058,clear,.052,.089,0xb7bfc2,metal,1)','b(x,y+a,-.058,clear,.049,.089,0xa4adb3,metal,1)')
}
