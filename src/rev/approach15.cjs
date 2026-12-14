swap('  float scar=rp.x-.49*rp.y','  microTilt*=1.-fill;',read('trench15.glsl.js'))
swap('{\n // Cast utility lid, raised wear bars, exposed collar, off-centre bolt recesses.', '// Imperfect cast edges, occasional surface channels',read('lid15.js'))
sub('const stone=0x565657,nose=0xada89e,iron=0x3f3935','const stone=0x777370,nose=0xbcb9b3,iron=0x6d6054')
sub('  b((left+rail)*.5,y,edge-.033,rail-left+.017,.028,.093,nose,patinated,1)',`  for(let q15=0;q15<4;q15++){
    const W=(rail-left)/4,u=left+(q15+.5)*W
    const tint=[0xbfb9b2,0xb2b1aa,0xbfbab0,0xaea597][q15]
    b(u,y-.007,edge-.161,W-.005,.037,.314,tint,patinated,1)
    b(u,y+.004,edge-.027,W-.004,.027,.061,nose,patinated,1)
    b(u,y-.015,edge+.002,W-.003,.012,.008,0x8e8276,mat,1)
    for(let t of [0,.015,.03])b(u,y+.018,edge-.011-t,W-.006,.002,.004,0x494541,mat,2)
    b(u,y-.062,edge-.002,W-.003,.061,.009,q15===1?0x635e59:0x655d55,patinated,1)
    for(let t of [-1,1])b(u+W*.431*t,y-.06,edge+.004,.008,.009,.003,0x998779,metal,2)
  }`)
sub('b(u,y,0,w,.158,.133,0xd8d4ca,typeof gardenKerb','b(u,y,0,w,.158,.133,[0xd3cbbd,0xc6bdaf,0xc8c3b7,0xbfbcb2][(k+j)%4],typeof gardenKerb')
sub('b(u,y+.076,0,w-.007,.013,.12,0xe4e0d6,mat,1)',`b(u,y+.076,0,w-.007,.013,.12,0xd1ccbf,concrete,1)
       b(u,y-.022,.069,w-.013,.052,.004,0x9c8975,concrete,1)`)

eval(read('welts15.cjs'))
eval(read('timber15.cjs'))
eval(read('frontage15.cjs'))
