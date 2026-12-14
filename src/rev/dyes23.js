// Median swatches measured on the two sets of front-facing garment plates.
// A positive reference encodes a coat. Negative values denote its trousers.
const swatches23=[
 [0x685f4c,0x302f31],[0xc7c5c6,0x242326],[0x535a6e,0x4e5a6d],[0x912735,0x727b88],
 [0xb0b8d2,0x2a292d],[0x2c2b2e,0x46454a],[0xbe999b,0x5a595b],[0x40413c,0x9e8f7e],
 [0x6e3d33,0x28272a],[0x3f485a,0x8690a5],[0x9e8e83,0x252527],[0x303241,0xb2a79f],
 [0x493035,0x28282e],[0x4d252e,0x24242f],[0x384853,0x333234],[0x232326,0x443733]
]
const dyes23=[
 0x3b4659,0x6f6656,0x6f3739,0xa69883,0x405555,0x545965,0x272528,0x485245,
 0x536a85,0x8b614b,0xa47639,0x415d6b,0x555145,0x805862,0x797775,0xa0aab8,
 0x384439,0x3c3747,0x928475,0x303d50,0x954234,0x5d475c,0x38454c,0x7b8391
]
const slacks23=[0x39393c,0x584c44,0x394658,0x616c79,0x776b59,0x332e31,0x4c525c,0x292d34,0x55544b,0x4c5a72,0x63605d,0x2a3141,0x928777,0x3a4146,0x3f485b,0x313238,0x4a3e37]
function dye23(marker,actor,look,order,o){
 // Keep several original undyed exemplars. No extra per-character textures.
 let main=dyes23[(order*7+look*13)%dyes23.length]
 let bottom=slacks23[(order*5+look*7)%slacks23.length]
 // Avoid an extreme two-way conversion on a checked shirt, a pale shell
 // or a black blazer. Bright folds and the weave need their own headroom.
 if(look===1||look===4||look===6)main=[0xc5b9a6,0x7990a5,0xc99c84,0x91a297,0xaeaaa7,0x9994a4,0xc0c5cc,0xe0c7bf][(order*5+look)%8]
 if(look===15||look===12)main=[0x3f474d,0x6d4345,0x353f4f,0x525049,0x524956,0x324c4b,0x513d38][(order+look)%7]
 if(look===7||look===11||look===9)bottom=[0x847867,0x746f6b,0x6a7a90,0x4d535e,0x8c897c,0x908981,0xa6a39d][(look+3*order)%7]
 let trim=0
 if(!order){main=0;bottom=0}
 if([1,2,3,5,11,13].includes(look)&&order%4===2)trim=1
 if([5,13].includes(look)&&order%4===3)trim=2
 if(actor===78){trim=0; main=0x705667}
 if(actor===42){main=0x6f828c;bottom=0x2c3242;trim=1}
 if(actor===91){main=0x888978;bottom=0x4a443e;trim=0}
 // Two unused scalar components of the face control. Each field is exactly
 // representable even after conversion to a 32-bit floating point texture.
 let rgb=color=>(color>>17)*16384+((color>>9)&127)*128+((color>>1)&127)
 let control=marker.matrixWorld.elements
 control[7]=rgb(main)+trim*2097152
 control[15]=rgb(bottom)
 o.userData.suit23=[look,order,main.toString(16),bottom.toString(16),trim]
}

