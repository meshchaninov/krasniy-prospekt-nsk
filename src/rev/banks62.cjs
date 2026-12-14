{
 // Both ramps and lamps use the existing island polar frame. Keep the two
 // terrace profiles, player height and the LED's installation height unchanged.
 swap(' vec2 field=vMapUv*2.;',' \x60)\n}\nfunction ring(radius',read('banks62.glsl'))
 sub('function ring(radius,y,material,slope=0,inner=0){','const terrace62=[]\nfunction ring(radius,y,material,slope=0,inner=0){')
 sub(' mesh(g,material,center[0],y,center[1],turf?scene:grounds,false)',
     ' if(turf)terrace62.push({p,indices:g.index.array,radius,inner,segments,count,y})\n mesh(g,material,center[0],y,center[1],turf?scene:grounds,false)')
 swap('const mixGrass=[',' sections[floor(a*18/TAU)',read('banks62.js'))
 sub('function placeTuft(mesh,i,[x,y,z,h,c,rot],fine){',
     'function placeTuft(mesh,i,[x,y,z,h,c,rot,width62,sx62,sz62],fine){')
 sub('temp.scale.set(1,fine?h*.87:h,1)\n temp.updateMatrix()',`temp.scale.set(width62,fine?h*.87:h,width62)
 temp.updateMatrix()
 // The blade roots follow the tangent plane. Leave their vertical axis
 // upright, including on the more uneven sections of the slope.
 const m62=temp.matrix.elements
 m62[1]=sx62*m62[0]+sz62*m62[2]
 m62[9]=sx62*m62[8]+sz62*m62[10]`)
 // A broken, slightly laid-over profile. Prevent identical thin rows of
 // upright dark needles in the mid-distance. Match the base to the slope.
 sub('let light=shade*(.21+t*.96)','let light=shade*(.439+t*.714)')
 sub('sqrt(rnd())*(fine?.178:.115)','sqrt(rnd())*(fine?.218:.143)')
 sub('range(.054,.122)*(1.-1.15*r)','range(.044,.123)*(1.-.88*r)')
 sub('const bow=height*range(.32,1.24)','const bow=height*range(.43,1.36)')
 sub('vec2 off=(instanceMatrix*vec4(position.x,0.,position.z,0.)).xz;','')
 sub('float grade=dot(off,normalize(rootAt-vec2(.6,-1.1)))*.175;',
     'float bend62=sin(dot(rootAt,vec2(13.23,41.107)));')
 sub('grade+.008+.021*(1.-stand)', '.005+.024*(1.-stand)')
 sub('transformed.xz+=vec2(.136,.064)*gust*position.y*stand;',
     'transformed.xz+=(vec2(.134,.065)*gust+vec2(.146,-.12)*bend62)*position.y*stand;')
 sub('if(!gl_FrontFacing)normal=-normal;\n \x60)\n}\nfunction turfPatch',
     'if(!gl_FrontFacing)normal=-normal;\n normal=normalize(normal+.22*viewMatrix[1].xyz);\n \x60)\n}\nfunction turfPatch')
 // Continue the bedding below the nosing where the stair meets the lower apron.
 sub('if(!outer&&(j===0||j===n-1))b(0,top',`if(i===k-1)b(0,top-.15,r+d/2,w-.009,.072,d+.011,0x625952,graniteStep)
 if(!outer&&(j===0||j===n-1))b(0,top`)
 // Ground the previous boxes in shallow mounting wells. The trough follows
 // the grade beneath the flange. The shaded gasket, cap and four fasteners
 // surround the existing night emitter, without adding any light sources.
 swap(' b(0,islandY(z)+.042,z,.78,.135,.29,0x454441)',
      ' }}\n // Cut fescues.',`
 const base62=islandY(z)
 b(0,base62-.008,z,.808,.116,.315,0x49463e)
 b(0,base62+.059,z,.774,.092,.29,0x343431,metal)
 b(0,base62+.105,z,.757,.015,.271,0x646362,metal)
 b(0,base62+.113,z+.01,.699,.008,.203,0x161a19)
 b(0,base62+.116,z+.01,.68,.022,.185,0x918e83,smallLED43)
 for(let u of [-1,1]){
   b(.361*u,base62+.116,z,.021,.014,.249,0x55565a,metal)
   b(0,base62+.116,z+.01+.111*u,.702,.013,.015,0x434440,metal)
   for(let v of [-1,1]){
     const lug=p(.36*u,z+.091*v,base62+.124)
     instance(rod,metal,lug.x,lug.y,lug.z,.006,.005,.006,0x948c7b)
   }
 }
 for(let f=-6;f<=6;f++)b(f*.053,base62+.056,z+.146,.018,.061,.008,0x505051,metal)
 `)
}
