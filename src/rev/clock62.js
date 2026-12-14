   // Recessed LED clusters in a graphite mask. Avoid additional texture
   // fetches and keep the existing once-per-minute CanvasTexture updates.
   const led62=label(len*.5,y,.603,W,H,clockBoard,undefined,undefined,undefined,1)
   const casing62=led62.material
   casing62.map=null
   casing62.color.set(0x4b4949)
   casing62.roughness=.64
   casing62.metalness=.025
   casing62.customProgramCacheKey=()=>'npz-clock-62'
   casing62.onBeforeCompile=shader=>{
     shader.uniforms.day62=daylight40
     shader.uniforms.night62=night40
     shader.fragmentShader='uniform float day62,night62;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
       #include <emissivemap_fragment>
       vec2 uv62=vEmissiveMapUv;
       vec2 tile62=uv62*vec2(8.,13.);
       vec2 rate62=max(fwidth(tile62),vec2(.00001));
       vec2 edge62=.5-abs(fract(tile62)-.5);
       vec2 seam62=(1.-smoothstep(.0025-.5*rate62,.0025+.5*rate62,edge62))*min(vec2(1.),.005/rate62);
       float joint62=1.-.76*max(seam62.x,seam62.y);
       // Slight output differences between cabinets. Fixed in object space.
       vec2 address62=floor(tile62);
       float gain62=fract(sin(dot(address62,vec2(46.29,36.173)))*4471.47)-.5;
       gain62*=1.-smoothstep(.21,.68,max(rate62.x,rate62.y));
       vec2 chip62=uv62*vec2(512.,816.);
       vec2 size62=fwidth(chip62);
       float footprint62=max(size62.x,size62.y);
       float blur62=clamp(.5*footprint62,.018,.38);
       float dots62=1.-smoothstep(.368-blur62,.368+blur62,length(fract(chip62)-.5));
       float lattice62=mix(2.35*dots62,1.,smoothstep(.17,.82,footprint62));
       // Faded to average coverage before the pitch becomes subpixel.
       vec3 view62=normalize(vViewPosition);
       float front62=clamp(dot(view62,normal),0.,1.);
       float down62=max(0.,-dot(view62,viewMatrix[1].xyz));
       float beam62=(.55+.45*smoothstep(.08,.87,front62))*(1.-.32*smoothstep(.51,.96,down62));
       float drive62=mix(1.37,2.13,day62)*(1.-.32*night62);
       totalEmissiveRadiance*=beam62*drive62*joint62*(1.+.056*gain62)*lattice62;
       vec2 rim62=min(uv62,1.-uv62)*vec2(5.11,8.16);
       float shade62=.74+.26*smoothstep(.009,.083,min(rim62.x,rim62.y));
       diffuseColor.rgb*=joint62*shade62*(1.+gain62*.092)*(.94+.06*lattice62);
     `)
   }
   // The spill edge shadows the top of the sign. The bottom lip overlaps
   // the cabinet's segmented access covers instead of sitting in the air.
   const center62=len*.5,base62=y-H*.5
   b(center62,y+H*.5+.108,.409,W+.26,.028,.619,0x54585b,metal,1)
   b(center62,y+H*.5+.091,.706,W+.259,.033,.029,0x323538,metal,1)
   b(center62,base62-.102,.622,W+.246,.023,.07,0x464a4e,metal,1)
   for(let i=0;i<8;i++){
     const span=W/8,u=center62+span*(i-3.5)
     b(u,base62-.087,.206,span-.012,.037,.294,i%3===1?0x303439:0x303237,metal,1)
     b(u,base62-.11,.24,span*.74,.012,.114,0x181b1e,metal,1)
     for(let dx of [-1,1])b(u+.44*span*dx,base62-.11,.207,.029,.019,.039,0x525759,metal,1)
   }
