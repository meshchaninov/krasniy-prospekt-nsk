{
 sub('const opts={','const opts={aperture51:0,distance51:0,profile51:1,amount51:100,diffusion51:46,temperature51:0,original51:false,')
 sub('function draw(dt){',read('glare51.js')+'\nfunction draw(dt){')
 sub('camera19.resolve(dt);renderer.setRenderTarget(null)','camera19.resolve(dt);scatter51();renderer.setRenderTarget(null)')
 sub('uniform float level19;', 'uniform float level19;\n'+read('color51.glsl'))
 sub('if(opts.air&&opts.quality>0&&!drop21&&sunlight.shadow.map', 'if(U.air.value>.01&&opts.quality>0&&!drop21&&sunlight.shadow.map')
 sub('glow19*forward19+veil19','air*glow19*forward19+veil19')
 sub('c+=glow*.0057*optics;', 'c+=glow*.0057*optics*(1.-.78*diffusion51);')
 sub('if(extended>.5){', `if(amount51>0.){
   vec3 radiance51=optics51(max(c,vec3(0.)),uv);
   c=stock51(radiance51*aperture19)/max(aperture19,.0001);
 }
 if(extended>.5){`)
 sub('grain*(jitter-.5)*.014','grain*mix((jitter-.5)*.014,grain51(gl_FragCoord.xy,raw.g)*.2,amount51)')
 sub('c+=grain*(rand(gl_FragCoord.xy+fract(time*2.3)*100.)-.5)*.066;',`if(profile51==4.)c=mix(c,vec3(dot(c,vec3(.26,.66,.08))),amount51);
 float baseGrain51=(rand(gl_FragCoord.xy+fract(time*2.3)*100.)-.5)*.066;
 c+=grain*mix(baseGrain51,grain51(gl_FragCoord.xy,lum),amount51);`)
 sub('if(name===\'sound\')syncSound()',`if(name==='sound')syncSound()
 if(name==='cinema')sync51()`)
 sub("['cinema','Оптика и зерно']", "['cinema','Оптика, фильтры и зерно']")
 html=html.replace('<div id="options">',read('film51.html')+'<div id="options">').replace('</style>',read('film51.css')+'</style>')
 eval(read('focus51.cjs'))
 sub('function level(x,z){',read('panel51.js')+'\nfunction level(x,z){')
 // Keep camera adaptation in step with the final environment after scrubbing time.
 sub('if(radianceReady&&baked46===minute40)return','if(radianceReady&&baked46===minute40)return\n temporal.reset32();camera19.reset32();streetMirror.reset32()')
}
