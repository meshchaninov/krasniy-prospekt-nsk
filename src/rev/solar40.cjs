{
 sub('const sunDir=V()',read('sun40.js')+'\nconst sunDir=V()')
 swap('function orient32(){','const flashlight=new',read('orient40.js'))
 sub('const minute=floor(t/60)+(daylight32.value?976:1196)','const minute=minuteAt40(t)')
 swap('function presentLight33(){','function menu(mode){',read('controls40.js'))
 sub('updateProbe();time.value=now;', 'if(minuteAt40(now)!==minute40)apply40(minuteAt40(now));paint40();updateProbe();time.value=now;')
 sub('const skyLight29=initial29.fromEquirectangular(sky)','scene.environmentRotation.y=azimuth40;const skyLight29=initial29.fromEquirectangular(sky)')
 sub('scene.environmentIntensity=opts.gi?.85:.125;hemi.intensity=opts.gi?(daylight32.value?1.82:1.54):.55','scene.environmentIntensity=ambient40*(opts.gi?.85:.125);hemi.intensity=ambient40*(opts.gi?1.54+.28*daylight40.value:.55)')
 sub('dir.dot(sunDir)>0?1-clamp((max(abs(s.x),abs(s.y))-.93)/.14,0,1):0','dir.dot(sunDir)>0?sunFade40.value*(1-clamp((max(abs(s.x),abs(s.y))-.93)/.14,0,1)):0')
 sub('U.air.value=+(opts.cinema&&opts.air)','U.air.value=+(opts.cinema&&opts.air)*sunFade40.value')
 sub('bladeSun32:daylight32','bladeSun32:daylight40')
 sub('afternoon32:daylight32','afternoon32:daylight40,visibleSun:sunFade40')
 sub('uniform float afternoon32;uniform float time;', 'uniform float afternoon32,visibleSun;uniform float time;')
 swap(' vec2 uv=vec2(.6383+a/6.283185','skyDome.frustumCulled',`
 float g=clamp(dot(v,sun),0.,1.);
 float shift=time*.000064*smoothstep(.08,.35,h)*(1.-smoothstep(.90,.985,g));
 vec2 uv=vec2(.5+a*.159154943+shift,.5+asin(min(1.,h))*.318309886);
 vec3 c=texture2D(photo,uv).rgb;
 vec2 dd=vec2(.008,.005);
 vec3 soft=.25*(texture2D(photo,uv+dd).rgb+texture2D(photo,uv-dd).rgb+
 texture2D(photo,uv+vec2(-dd.x,dd.y)).rgb+texture2D(photo,uv+vec2(dd.x,-dd.y)).rgb);
 c+=clamp(c-soft,-c*.37,c*.53)*.327;
 c+=visibleSun*mix(vec3(1.,.55,.19),vec3(1.,.91,.78),afternoon32)*(24.*smoothstep(.999981,.999996,g)+2.*pow(g,25000.));
 gl_FragColor=vec4(c,1.);
 }\`
}))`)
 sub('afternoon32:daylight32,solar32:sun32','afternoon32:night40,solar32:sun32')
 swap('float a10=atan(specDir.z,specDir.x)+2.9424;', 'vec3 tint10=mix',`float a10=atan(specDir.z,specDir.x)-atan(solar32.z,solar32.x);
float v10=max(0.,specDir.y);
float glint10=clamp(dot(specDir,solar32),0.,1.);
float shift40=clockSheet*.000064*smoothstep(.08,.35,v10)*(1.-smoothstep(.90,.985,glint10));
vec2 sky10=vec2(.5+a10*.15915494+shift40,.5+asin(min(1.,v10))*.318309886);
vec3 heavens=textureLod(skySheet,sky10,0.).rgb;`)
 sub('outgoingLight=mix(outgoingLight,relight*corner,uncovered);',`outgoingLight=mix(outgoingLight,relight*corner,uncovered);
  float lit40=step(.64,sheetKey.y)*smoothstep(4.,7.,pixelWorld.y);
  outgoingLight+=afternoon32*lit40*gasket*mix(vec3(1.7,.87,.39),vec3(.92,.84,.71),sheetKey.x)*(.13+diffuseColor.rgb*1.32);`)
 sub('const standard=(color=', 'let led40;const standard=(color=')
 sub('const housing29=standard','led40=standard(0xffffff,.38,.17,{vertexColors:true,emissive:0xffe1ac,emissiveIntensity:0});const housing29=standard')
 sub('instance(cells29,housing29,end.x,end.y,end.z,1,1,1,0xffffff,rotation,2)','poles40.push([end.x,end.z]);instance(cells29,led40,end.x,end.y,end.z,1,1,1,0xffffff,rotation)')
 sub('paint40();updateProbe();','lampsAt40();paint40();updateProbe();')
 sub("g.fillStyle='#000';g.fillRect(0,0,n,n)\n})\nurbanLight.format=T.RedFormat",`g.fillStyle='#000';g.fillRect(0,0,n,n)
 g.globalCompositeOperation='multiply';g.fillStyle='#f00';g.fillRect(0,0,n,n)
 g.globalCompositeOperation='lighter'
 for(const [x,z] of poles40){
   const u=(.5+x/760)*n,v=(.5+z/760)*n,r=n*26/760
   const light=g.createRadialGradient(u,v,0,u,v,r)
   light.addColorStop(0,'#00ec00');light.addColorStop(.35,'#007200');light.addColorStop(1,'#000')
   g.fillStyle=light;g.fillRect(u-r,v-r,2*r,2*r)
 }
})
urbanLight.format=T.RGBAFormat`)
 sub('const city32={value:bounces32[daylight32.value]}',`const city32={value:bounces32[0]}
const volume40=city32.value.image.data, second40=bounces32[1].image.data
const combined40=new Uint8Array(volume40.length*2)
combined40.set(volume40);combined40.set(second40,volume40.length)
city32.value.image={data:combined40,width:416,height:416,depth:12}
bounces32.length=1`)
 sub('shader.uniforms.bounceTime32=daylight32','shader.uniforms.bounceTime32=daylight40;shader.uniforms.lamps40=night40')
 sub("shader.fragmentShader='uniform float bounceTime32;", "shader.fragmentShader='uniform float bounceTime32,lamps40;")
 sub('float blocked=texture2D(urbanLight,geomW.xz/760.+.5).r*','vec2 field40=texture2D(urbanLight,geomW.xz/760.+.5).rg;float blocked=field40.r*')
 sub('texture(cityVolume,vec3(.5+coordXZ,(slice+.5)/6.))','mix(texture(cityVolume,vec3(.5+coordXZ,(slice+.5)/12.)),texture(cityVolume,vec3(.5+coordXZ,(slice+6.5)/12.)),bounceTime32)')
 sub('if(bounceTime32>.5){','{')
 sub('secondary=vec3(1.06,.911,.753)*hemiInfo.a*(.76+.26*bounceSide32)+vec3(.29,.254,.222)*diffuse32*(.67+.72*skyOcclusion);','secondary=mix(secondary,vec3(1.06,.911,.753)*hemiInfo.a*(.76+.26*bounceSide32)+vec3(.29,.254,.222)*diffuse32*(.67+.72*skyOcclusion),bounceTime32);')
 sub('*(1.-contact)+secondary;','*(1.-contact)+secondary*(1.-.87*lamps40)+lamps40*field40.g*vec3(2.85,2.18,1.54)*(.3+.7*max(0.,geoN.y))*(1.-smoothstep(4.,12.,zHeight));')
 sub('vec3(.105,.11,.127)*clearSky;', 'vec3(.105,.11,.127)*clearSky*(1.-.85*lamps40);')
 sub('const city32={value:bounces32[0]}',read('lamps40.js')+'\nconst city32={value:bounces32[0]}')
 sub('mapLamps17:roadLamps17.texture','wetLights40,mapLamps17:roadLamps17.texture')
 sub('uniform highp sampler2D mapLamps17;', 'uniform vec2 wetLights40[16];uniform highp sampler2D mapLamps17;')
 sub('outgoingLight+=light17*',read('shine40.glsl')+'\n  outgoingLight+=light17*')
 sub('values[at+7]=(n?', 'values[at+7]=(1+1.85*night40.value)*(n?')
 sub('const limit=n?3.8:12.', 'const limit=n?3.8:12.+night40.value*5.')
 function widget40(id){
 const presets=[['Рассвет',393],['Утро',545],['День',976],['Вечер',1196],['Ночь',1390]]
 return '<div class="clock40" role="group" aria-label="Время суток"><div class="bar"><span>Время суток</span><span class="hour40"><span id="'+id+'Phase"></span><output for="'+id+'" id="'+id+'Value"></output></span></div><input type="range" id="'+id+'" min="0" max="1439" step="1" aria-label="Время суток"><div class="presets40" id="'+id+'Presets">'+presets.map(([name,m])=>'<button type="button" data-minute="'+m+'">'+name+'</button>').join('')+'</div></div>'
}
html=html.replace(/<div id="times33"[^>]+>.*?<\/div>/,widget40('menu40')).replace('<label>Время суток<select id="day32">',widget40('panel40')+'<label hidden style="display:none">Время суток<select id="day32">')
html=html.replace('</style>',`
#utils{position:fixed;top:clamp(18px,4vh,48px);right:clamp(18px,3vw,62px);bottom:auto;align-items:flex-start}
.clock40{font-size:14px;line-height:1.25;color:#fffaf0;font-weight:500}
#utils .clock40{border-radius:20px;background:#10171dd4;backdrop-filter:blur(20px);width:345px;border:1px solid #fff3;padding:14px 17px 10px;box-shadow:0 4px 24px #1010121a}
#panel .clock40{padding:12px 0;margin:10px 0;border-bottom:1px solid #fff2}
.clock40 output{font:600 17px/1.2 'Segoe UI',sans-serif;font-variant-numeric:tabular-nums;color:#ffe2b9}
.hour40{display:flex;align-items:center;gap:10px;color:#d8dce0;font-size:12px}
.clock40 input[type=range]{display:block;appearance:none;background:transparent;touch-action:pan-y;height:30px;margin:2px 0 0;border:none;padding:0;border-radius:10px;--strip:linear-gradient(90deg,#454d82,#677cc1 21%,#f5afa0 27%,#f9dda9 33%,#8bc9ed 50%,#a2d4ec 68%,#ffc671 80%,#e28c79 85%,#555891 92%,#404979)}
.clock40 input::-webkit-slider-runnable-track{background:var(--strip);height:5px;border-radius:4px}
.clock40 input::-webkit-slider-thumb{appearance:none;background:#fffaf0;width:16px;height:16px;margin-top:-5.5px;border:2px solid #fffc;border-radius:100%;box-shadow:0 1px 6px #0008}
.clock40 input::-moz-range-track{background:var(--strip);height:5px;border-radius:4px}
.clock40 input::-moz-range-thumb{background:#fffaf0;width:14px;height:14px;border-radius:100%}
.presets40{display:flex;justify-content:space-between;margin:0 -6px}
.presets40 button{font-weight:500;padding:6px 8px;font-size:13px;border-radius:15px;min-height:28px}
.presets40 [aria-pressed=true]{background:#fff2;color:#ffe1b6}
.presets40 button:hover{background:#fff2}
@media(max-width:510px){#utils{top:14px;right:14px;gap:8px}#utils .clock40{position:absolute;right:0;top:54px;width:min(345px,100vw - 28px);padding:12px 14px 9px}.presets40 button{padding:5px;font-size:12px}}
@media(max-height:460px){#utils{top:10px}#utils .clock40{padding:8px 12px;top:0;right:104px;width:min(330px,100vw - 130px)}}
@media(max-width:430px) and (max-height:460px){#utils .clock40{top:50px;right:0;width:calc(100vw - 28px)}}
</style>`)
}
