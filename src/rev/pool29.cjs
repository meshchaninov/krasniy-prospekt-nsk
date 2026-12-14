{
 // The equirectangular map is sampled by the sky and glazing. Only its
 // temporary lighting convolution is redundant after the city probe.
 sub('scene.environment=sky;scene.environmentIntensity=.65','scene.environmentIntensity=.65')
 sub(' cube.update(renderer,scene)\n const pmrem=',` const initial29=new T.PMREMGenerator(renderer)
 const skyLight29=initial29.fromEquirectangular(sky)
 initial29.dispose()
 scene.environment=skyLight29.texture
 cube.update(renderer,scene)
 scene.environment=null
 skyLight29.dispose()
 const pmrem=`)
 // These maps supply AO and roughness. No metallic response reads B.
 sub(" if(!sky){if(f.includes('_diff')",` if(f.endsWith('_arm.jpg'))t.format=T.RGFormat
 if(!sky){if(f.includes('_diff')`)
 // Convert white coverage over transparency to white coverage over
 // black prior to uploading a single linear intensity channel.
 sub('})\nurbanLight.flipY=false;',` g.globalAlpha=1;g.globalCompositeOperation='destination-over'
 g.fillStyle='#000';g.fillRect(0,0,n,n)
})
urbanLight.format=T.RedFormat
urbanLight.flipY=false;`)
 sub('texture2D(urbanLight,geomW.xz/760.+.5).a','texture2D(urbanLight,geomW.xz/760.+.5).r')
}
