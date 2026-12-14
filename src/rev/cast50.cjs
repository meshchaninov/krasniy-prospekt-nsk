{
 // Cast intersecting paths as a group before fitting poses. Preserve the
 // original wardrobe counters so recasting one visitor cannot change
 // dozens of other pedestrians on unrelated streets.
 sub(' const count17=new Uint16Array(16)',` const count17=new Uint16Array(16)
 // Original look, new look, registered portrait, coat, trousers, trim.
 // A look always owns its complete profile, full hair shell and skeleton.
 const roster50={
   // Metro exit, bus platform and the two paths to the shop thresholds.
   18:[2,2,2,0x8b614b,0x484346,0],
   19:[9,9,9,0x405555,0x4b5059,0],
   31:[0,0,0,0x797775,0x30333b,0],
   32:[13,13,5,0x8898ad,0x313135,1],
   33:[2,4,4,0xa49884,0x494e53,0],
   34:[15,6,6,0xc9b4aa,0x574c47,0],
   35:[3,3,3,0x5a6467,0x57687d,1],
   36:[0,1,1,0x9994a4,0x363e4a,0],
   37:[13,13,13,0x38454c,0x2f353d,2],
   38:[2,12,12,0x364144,0x423c3a,0],
   73:[5,5,4,0x695944,0x414651,1],
   74:[10,10,10,0x5e666e,0x8c867c,0],
   77:[2,11,11,0x8d4236,0x847867,0],
   // North approaches. Distinguish the moving pair from their neighbour
   // at the stop. The next two converge at the entrance to the arcade.
   30:[10,4,4,0x888e9b,0x3b3746,0],
   55:[10,0,5,0x3b4659,0x4b4845,0],
   58:[2,2,2,0x805862,0x434953,0],
   60:[13,13,13,0x555145,0x414652,0],
   107:[5,5,13,0x928475,0x3b3935,2],
   // East promenade. Three nearly identical high hairlines used to
   // converge within arm's reach of the waiting passenger.
   47:[4,5,13,0x7990a5,0x454752,0],
   52:[4,12,12,0x4d4143,0x313237,0],
   112:[7,7,7,0x954234,0x847867,0],
   114:[4,0,5,0x535f6a,0x313843,0],
   117:[3,11,11,0x343132,0x7f8080,0],
   121:[4,4,4,0xc99c84,0x4c4642,0]
 }`)
 sub(' const index=citizens.length,alt=index===18?',` const index=citizens.length,casting50=roster50[index]
 if(casting50)i=casting50[1]%8
 const alt=casting50?casting50[1]>=8:index===18?`)
 sub('  const sequence=count17[look]++,pool=cast17[look],slot=sequence%(1+pool.length)',`  const casting50=roster50[actor]
  const sequence=count17[casting50?casting50[0]:look]++,pool=cast17[look]
  const slot=casting50?+(casting50[2]!==look):sequence%(1+pool.length)`)
 sub('  const alternate=slot?pool[slot-1]:look','  const alternate=casting50?casting50[2]:slot?pool[slot-1]:look')
 sub(' let rgb=color=>',` const outfit50=roster50[actor]
 if(outfit50){main=outfit50[3];bottom=outfit50[4];trim=outfit50[5]}
 let rgb=color=>`)
 sub('   if(actor===91)return -1',`   if(actor===32)return -4
   if(actor===73)return -3
   if(actor===91)return -1`)
}
