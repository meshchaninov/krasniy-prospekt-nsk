// Both an innermost office plane and the clear weather shield were
// returning a full sun highlight. Shade the inner surface as the wall
// of a room. The sun is reflected at the outer skin.
sub('const bookSkin=standard(0xf4f3f0,.43,.18,{vertexColors:true})',`const bookSkin=standard(0xe7e6e3,.52,.023,{vertexColors:true})
bookSkin.customProgramCacheKey=()=>'porcelain-19'
bookSkin.onBeforeCompile=s=>{
 s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',\`
   vec3 hot19=reflectedLight.directSpecular;
   outgoingLight-=hot19*(1.-.74/(1.+1.16*hot19.r));
   #include <opaque_fragment>\`)
}`)
sub("streetMirror.reflectors.set(bookSpine,'ribbon')",`streetMirror.reflectors.set(bookSpine,'ribbon')
bookSpine.customProgramCacheKey=()=>'sealed-19'
bookSpine.onBeforeCompile=s=>{
 // The outer coating is a dielectric. Account for the narrow field
 // of surface normals within a single glazing unit and the warmer
 // reflected porcelain on the inside of the recess.
 s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',\`
    #include <normal_fragment_maps>
    vec2 warp19=(sheetKey.xy-.5)*.026+.008*(sheetLocal-.5);
    vec3 up19=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;
    normal=normalize(normal+cross(normal,up19)*warp19.x+up19*warp19.y);
 \`).replace('#include <opaque_fragment>',\`
    vec3 hot19=reflectedLight.directSpecular;
    outgoingLight-=hot19*(1.-.69/(1.+1.04*hot19.r));
    #include <opaque_fragment>\`)
}`)
sub('const bookSpine=standard(0xc2d7f3,.21,.56,','const bookSpine=standard(0xc2d7f3,.168,.081,')
sub(' float tileId=floor(desc.x+.5);',` float tileId=floor(desc.x+.5);
 if(tileId>=27.&&tileId<29.&&desc.z>4.7&&desc.w>2.){
  outgoingLight-=reflectedLight.directSpecular+reflectedLight.directDiffuse*.904;
  outgoingLight=max(outgoingLight,vec3(.0));
 }`)
sub('const closeSun=new T.DirectionalLight',`const right19=V(0,1,0).cross(sunDir).normalize(),up19=sunDir.clone().cross(right19).normalize()
const closeSun=new T.DirectionalLight`)
sub(' u.set(Math.round(cam.position.x*4)*.25,Math.round(cam.position.y*4)*.25,Math.round(cam.position.z*4)*.25)',` // Stabilize the near cascade in the lamp's orthographic plane.
 const shadow=closeSun.shadow,box19=shadow.camera
 const tx=(box19.right-box19.left)/shadow.mapSize.x,ty=(box19.top-box19.bottom)/shadow.mapSize.y
 const ax=cam.position.dot(right19),ay=cam.position.dot(up19)
 u.copy(cam.position).addScaledVector(right19,Math.round(ax/tx)*tx-ax)
 u.addScaledVector(up19,Math.round(ay/ty)*ty-ay)`)

