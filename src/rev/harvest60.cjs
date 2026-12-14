{
 // These two openings alone belong to the #159 BMK. Preserve every other
 // grocery layout, including the one around the corner and street vendors.
 sub('function stock54(e,i,kind,x,z,w,B,door){',read('harvest60.js')+'\nfunction stock54(e,i,kind,x,z,w,B,door){')
 sub('if(i===2){\n   for(let s of [-1,1]){\n    const u=x+s*.826','if(i===2){\n   harvest60(e,x,z,B,true,small,strip)\n   for(let s of [-1,1]){\n    const u=x+s*.826')
 swap('   const d=z-.622\n   table(x,.914,d,w-.25','   const placard=print46(632,784', '   harvest60(e,x,z,B,false,small,strip)')
 // Keep the top and steel hangers high in the opening. The bottom of the
 // price sheet should leave the lower shelf visible from the sidewalk.
 sub('small(x,1.914,z-.124,1.483,1.839,.016,0x41362f)','small(x,2.053,z-.124,1.266,1.568,.016,0x41362f)')
 sub('decal(x,1.915,z-.113,1.469,1.822,placard)','decal(x,2.053,z-.113,1.252,1.553,placard)')
}
