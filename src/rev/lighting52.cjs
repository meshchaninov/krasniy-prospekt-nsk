{
 // The otherwise unused alpha of the opaque scene stores the water film.
 // Sample it before the temporal resolve overwrites alpha with view depth.
 sub(' #include <opaque_fragment>\x60)\n }\n return m\n}\n\nconst asphalt=', ' #include <opaque_fragment>\n gl_FragColor.a=1.-clamp(.108*wetting+.34*filmLayer+.552*puddle,0.,1.);\x60)\n }\n return m\n}\n\nconst asphalt=')
 sub('const opts={','const opts={rays52:true,bounce52:true,')
 sub('async function readBounce32(response){','async function readBounce32(response,n=416,h=6){')
 sub('arrayBuffer()),416,416,6)','arrayBuffer()),n,n,h)')
 sub('const bounces32=await','const bakedAtlas52=await readBounce32(fetch(\'transport52.bin\'),192,28)\nconst bounces32=await')
 sub('const scatter51=(()=>',read('trace52.js').replace('SHADER52',read('rays52.glsl'))+'\nconst scatter51=(()=>')
 sub('camera19.resolve(dt);scatter51();','camera19.resolve(dt);transport52();scatter51();')
 sub('uniform sampler2D meter19,scatter19;',`uniform sampler2D meter19,scatter19,transport52;
 uniform float weight52;
 // Depth-aware reconstruction prevents background light from bleeding
 // over nearby silhouettes. The fourth channel holds camera-space metres.
 vec3 indirect52(vec2 uv,float z){
   vec2 sz=vec2(textureSize(transport52,0)),coord=uv*sz-.5;
   ivec2 origin=ivec2(floor(coord));
   vec2 f=fract(coord);
   vec3 sum=vec3(0.);float total=.035;
   for(int i=0;i<4;i++){
    ivec2 off=ivec2(i&1,i>>1);
    vec2 p=mix(1.-f,f,vec2(off));
    vec4 sample52=texelFetch(transport52,clamp(origin+off,ivec2(0),ivec2(sz)-1),0);
    float dz=(z-sample52.a)/(.023+.021*z);
    float w=p.x*p.y/(1.+dz*dz);
    total+=w;sum+=w*sample52.rgb;
   }
   return sum/total;
 }`)
 sub('if(aperture51>0.)c=defocus51(c,uv,z);','if(weight52>.5&&z<128.)c+=indirect52(uv,z);\n if(aperture51>0.)c=defocus51(c,uv,z);')
 sub("['gi','Непрямое освещение']", "['gi','Глобальное освещение'],['bounce52','Переотражение света'],['rays52','Трассировка отражений в кадре']")
 sub("if(name==='cinema')sync51()", "if(name==='cinema')sync51()\n if(['gi','quality','reflection','bounce52','rays52'].includes(name))sync52()")
 sub('const filters51=',`function sync52(){
 const off=!hdr||opts.quality===0
 $('o-bounce52').disabled=off||!opts.gi
 $('o-rays52').disabled=off||!opts.reflection
 $('o-bounce52').parentElement.hidden=$('o-rays52').parentElement.hidden=off
 }
 for(const key of ['rays52','bounce52','gi'])$('options').prepend($('o-'+key).parentElement)
 sync52()
 const filters51=`)
}
