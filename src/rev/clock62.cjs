{
 // Only illuminated glyphs belong in the emissive texture. A lit brown
 // background previously stayed almost the same at noon and midnight.
 swap(" const gradient=g.createLinearGradient(0,0,512,816)", " const months=['января'", `
 g.fillStyle='#000';g.fillRect(0,0,512,816)
 const cyan='#90c1ff',digits='#9ecbff'`)
 sub("g.shadowColor='#87bdff';g.shadowBlur=2","g.shadowColor='#679dd566';g.shadowBlur=2.2")
 swap(" g.shadowBlur=0;g.fillStyle='#100e2235'", " clockBoard.needsUpdate=true"," g.shadowBlur=0")
 sub("   label(len*.5,y,.603,W,H,clockBoard,undefined,undefined,undefined,.71)",read('clock62.js'))
}
