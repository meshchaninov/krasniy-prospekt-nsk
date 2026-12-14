{
 // Keep clear coach windows in the distance. Medium includes door seals,
 // passenger meshes, headlamps and separate glass. Low still uses the
 // lightest wheel clusters beyond the normal tier cutoff.
 sub('if(m.bus&&d<near*1.35)lod=0',`if(m.bus&&d<near*1.35)lod=0
   const wheelLOD38=lod
   if(m.bus)lod=min(1,lod)`)
 sub('15:10+v.rim17)*10+lod*2]', '15:10+v.rim17)*10+wheelLOD38*2]')
 sub('   if(paneKind13>.5&&coatValid13>.5){',read('glass38.glsl')+'\n   if(paneKind13>.5&&coatValid13>.5){')
}
