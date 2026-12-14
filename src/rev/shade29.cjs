{
 // Recover a round view-space normal on the thick spans of the network.
 // The radial coordinate below is linear in pixels, including at grazing angles.
 sub("const crossSpan='varying vec2 band27;", "const crossSpan='varying vec2 band27;varying vec3 radial29;")
 sub("float inPlane27=max(.00005,length(lateral27.xy));",`radial29=lateral27/max(.00005,length(lateral27));
     float inPlane27=max(.00005,length(lateral27.xy));`)
 sub("     diffuseColor.a*=c27;\n   \`)",`     diffuseColor.a*=c27;
   \`).replace('#include <normal_fragment_begin>',\`
     #include <normal_fragment_begin>
     float axis29=clamp(band27.x*gl_FragCoord.w/max(.001,r27),-.985,.985);
     float thick29=smoothstep(.85,2.9,r27);
     float roll29=axis29*thick29;
     vec3 radialNormal29=normal*faceDirection*sqrt(max(.001,1.-roll29*roll29))+roll29*radial29;
     normal=normalize(mix(normal,radialNormal29,thick29));
     diffuseColor.rgb*=1.-.22*roll29*roll29;
   \`)`)
 sub("alloy.customProgramCacheKey=()=>'conductor27'", "alloy.customProgramCacheKey=()=>'conductor29'")
 // Individual elliptical reflector wells sit just proud of each tray.
 sub('       land(x,row*.073,.225,.061,-.109,.011,0xb3b8ac)',`       land(x,row*.073,.225,.061,-.109,.011,0x8c8f88)
       for(let col=-2;col<=2;col++){
         let start=vertices.length/3
         for(const [width,y,c] of [[.019,-.119,0x494c47],[.015,-.124,0xb9bab1],[.007,-.126,0xe0d6bb]]){
           const base=vertices.length/3
           for(let j=0;j<8;j++){
             const t=j*TAU/8
             emit(x+.044*col+width*cos(t),y,row*.073+1.13*width*sin(t),C(c))
             if(base>start){
               let a=base+j,b=base+(j+1)%8
               indices.push(a-8,b-8,a,b-8,b,a)
             }
           }
         }
         for(let k=1;k<7;k++)indices.push(start+16,start+16+k,start+17+k)
       }`)
 // Only the carrier and gasket need distant shadows. The small lenses
 // share the same transform, but join the nearby unshadowed batches.
 sub(' const fixture29=(()=>{',' const [fixture29,cells29]=(()=>{')
 sub('   for(let l=0;l<2;l++){\n     const x=.35+l*.276',`   const boundary29=vertices.length,split29=indices.length
   for(let l=0;l<2;l++){
     const x=.35+l*.276`)
 swap("   const g=new T.BufferGeometry()\n   g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))\n   g.setAttribute('color',new T.Float32BufferAttribute(colors,3))\n   g.setIndex(indices);g.computeVertexNormals()\n   return g\n })()\n function arm29", "(p,side,angle){",`   function part29(v,c,k){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(v,3))
    g.setAttribute('color',new T.Float32BufferAttribute(c,3))
    g.setIndex(k);g.computeVertexNormals()
    return g
   }
   return [part29(vertices.slice(0,boundary29),colors.slice(0,boundary29),indices.slice(0,split29)),
     part29(vertices.slice(boundary29),colors.slice(boundary29),indices.slice(split29).map(v=>v-boundary29/3))]
 })()
 function arm29`)
 sub('   instance(fixture29,housing29,end.x,end.y,end.z,1,1,1,0xffffff,rotation)',`   instance(fixture29,housing29,end.x,end.y,end.z,1,1,1,0xffffff,rotation)
   instance(cells29,housing29,end.x,end.y,end.z,1,1,1,0xffffff,rotation,2)`)
}
