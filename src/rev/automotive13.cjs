// Keep the one existing street probe alive for clearcoat, trim and glass.
// No extra scene traversal, reflection passes or vehicle draw calls.
{
 const anchor13="// Transport. Separate strong references for the spatial audio and walking systems."
 sub(anchor13,read('optics13.js')+'\n'+anchor13)
 sub("probeTexture=pmrem.fromCubemap(target.texture);pmrem.dispose();target.dispose()",
     "probeTexture=pmrem.fromCubemap(target.texture);pmrem.dispose()\n coatRadiance13.value=target.texture;coatValid13.value=1")
 // The windshield, side panes and backlight are four equal grids in each car
 // mesh. Carry the chart id in the existing unused glass finish channel.
 const glassGeometry13="  if(!glass&&id<10){"
 sub(glassGeometry13,read('hem13.js')+'\n'+glassGeometry13)
 sub(" windows.onBeforeCompile=s=>{"," windows.onBeforeCompile=s=>{\n  bindCoat13(s)")
 sub("const pre='varying vec2 sealUV; varying vec3 paneLocal;", "const pre='varying float paneKind13; varying vec2 sealUV; varying vec3 paneLocal;")
 sub("s.vertexShader=pre+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\\n sealUV=uv;paneLocal=position;')",
     "s.vertexShader='attribute vec3 finishData;\\n'+pre+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\\n sealUV=uv;paneLocal=position;paneKind13=finishData.z;')")
 const paneEnd13="   #include <opaque_fragment>\x60)\n }\n const describe=\x60varying vec3 vBodyCoord;"
 sub(paneEnd13,read('pane13.js')+'\n'+paneEnd13)
 sub(" function shade(s){\n  s.uniforms.decalSheet", " function shade(s){\n  bindCoat13(s)\n  s.uniforms.decalSheet")
 sub("material.clearcoat=role==1?.928-grit*.87","material.clearcoat=role==1?.932-grit*.856")
 sub("totalEmissiveRadiance+=signalLight;\n   \x60)","totalEmissiveRadiance+=signalLight;\n   \x60)\n   .replace('#include <opaque_fragment>',\x60\n"+read('coat13.js')+"\n    #include <opaque_fragment>\x60)")
 sub(" rubber.onBeforeCompile=s=>{"," rubber.onBeforeCompile=s=>{\n  bindCoat13(s)")
 const tireShade13="    outgoingLight*=1.-.363*well-.542*tireContact-.161*recess;"
 sub(tireShade13,read('wheel13.js')+"\n"+tireShade13)
 // Match the darkest part of the contact lobe to the loaded tread.
 sub("img.data[4*i+3]=239*clamp((1.004-d)/.521,0,1)**1.32",
     "img.data[4*i+3]=min(253,242*clamp((1.004-d)/.532,0,1)**1.41+16*clamp((.561-d)/.255,0,1))")
 sub("local(shadows,side*m.axle,.029,z,-PI/2,steer,0,r*1.82,r*2.43,1)",
     "local(shadows,side*m.axle,.029,z,-PI/2,steer,0,r*1.697,r*1.957,1)")
}
