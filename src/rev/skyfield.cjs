sub('let radianceReady=false',`// Low-frequency directional light field. See bake.cjs for geometry, angle sampling and diffusion.
const irradianceField=await (async()=>{
 const stream=(await fetch('irradiance.bin')).body.pipeThrough(new DecompressionStream('gzip'))
 const volume=new T.Data3DTexture(new Uint8Array(await new Response(stream).arrayBuffer()),416,416,6)
 volume.format=T.RGBAFormat;volume.minFilter=volume.magFilter=T.LinearFilter
 volume.needsUpdate=true;return volume
})()
let radianceReady=false`)
sub('shader.uniforms.urbanLight={value:urbanLight}',`shader.uniforms.urbanLight={value:urbanLight}
 shader.uniforms.cityVolume={value:irradianceField}`)
sub('uniform sampler2D urbanLight;', 'uniform highp sampler3D cityVolume;uniform sampler2D urbanLight;')
swap(' vec3 bent=(vec4(geometryNormal',' #include <lights_fragment_end>',`
 vec3 geoN=(vec4(geometryNormal,0.)*viewMatrix).xyz;
 float zHeight=geomW.y;
 float slice=clamp((zHeight-.7)/2.3,0.,1.)+clamp((zHeight-3.)*.25,0.,1.)+
    clamp((zHeight-7.)/6.,0.,1.)+clamp((zHeight-13.)*.125,0.,1.)+clamp((zHeight-21.)*.1,0.,1.);
 vec2 coordXZ=(geomW.xz+geoN.xz*2.36)/624.;
 float volumeEdge=1.-smoothstep(.41,.499,max(abs(coordXZ.x),abs(coordXZ.y)));
 vec4 hemiInfo=mix(vec4(.5,.5,.15,.049),texture(cityVolume,vec3(.5+coordXZ,(slice+.5)/6.)),volumeEdge);
 vec2 bent=(hemiInfo.rg-.5)*.735;
 float skyOcclusion=clamp(hemiInfo.b-.78*dot(geoN.xz,bent),0.,.85);
 float clearSky=1.-skyOcclusion;
 float contact=blocked*.36;
 float bounce=clamp(.57-.39*geoN.y+.22*geoN.x,0.,1.);
 float walls=hemiInfo.a*(.62+.38*geoN.x);
 vec3 secondary=vec3(1.21,.687,.352)*walls+vec3(.22,.156,.128)*bounce*(.57+.68*skyOcclusion);
 irradiance=irradiance*(.564+.492*clearSky)*(1.-contact)+secondary;
 iblIrradiance=iblIrradiance*(1.073-.43*skyOcclusion-.86*contact)+vec3(.105,.11,.127)*clearSky;
`)


