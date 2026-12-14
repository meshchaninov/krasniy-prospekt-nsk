{
 // Keep access to No. 161 on the footway. The old straight segment touched the wall.
 sub('[-78,-365],[-37,-89]]','[-78,-365],[-61.8,-269],[-47.53,-179],[-39.44,-123],[-37,-89]]')
 sub('const walks=[',read('service9.js')+'\nconst walks=[')
 sub('for(let P of walks){\n poly(P,.17,tile,grounds)','for(let P of walks){\n const pathSeed=seed\n poly(P,.17,tile,grounds)')
 sub('})\n}\n// OpenStreetMap ways 66721138',`})
 if(P===walks[4]){
  // The number of curb blocks should not affect the traffic or shop random streams.
  seed=pathSeed
  pathLines(P.slice(0,-4).concat([P[P.length-1]]),({len})=>{for(let j=0;j<Math.ceil(len/1.13);j++)rnd()})
 }
}
// OpenStreetMap ways 66721138`)
}

sub('const roadsMask={value:null}',read('driveMask9.js')+'\nconst roadsMask={value:null}')
sub('edgeMoisture.value=m;', 'edgeMoisture.value=m;yardSurface9()')
sub('repairAlbedo:{value:tex.road_diff}', 'yardMask9:serviceLayer9,repairAlbedo:{value:tex.road_diff}')
sub('edgeMoisture,repairAlbedo,repairRelief;', 'edgeMoisture,repairAlbedo,repairRelief,yardMask9;')
sub('if(abs(plaza.x)<10.',read('drive9.glsl.js')+'\n if(abs(plaza.x)<10.')
sub("if(n===\"tiles\")Object.assign(s.uniforms,{edgeMoisture,", "if(n==='tiles')s.fragmentShader=s.fragmentShader.replace('#include <aomap_fragment>',T.ShaderChunk.aomap_fragment.replace('texture2D( aoMap, vAoMapUv ).r','materialRG.r'))\n if(n===\"tiles\")Object.assign(s.uniforms,{edgeMoisture,")
sub(' function place(x,z,h,family,pit=true,rot=0,check=true){',read('verges9.js')+'\n function place(x,z,h,family,pit=true,rot=0,check=true){')
sub('   let s=h/10\n   let tree=', '   if(!shrub&&check&&z>-242&&!(z<-167&&inside(x,z,northApron)))[x,z]=movePit9(x,z,h,pit)\n   let s=h/10\n   let tree=')
sub('3.68+.95*random()', '3.68+.95*((Number(id)*.63841)%1)')
swap(' for(let [x,z,a] of [[120,87,.8]', ' seed=save',read('kiosks9.js'))
sub('const pt=e.p(e.len*j/n,0)\n     // Keep the previous collision','const pt=e.p(e.len*j/n+(i===2&&j===3?4.04:0),0)\n     // Keep the previous collision')
sub('\nflush()\nconst drops','\n'+read('courts9.js')+'\nflush()\nconst drops')
sub('const bundles=new Map(),fixed=solids.slice(),mobile=[]',read('residents9.js')+'\nconst bundles=new Map(),fixed=solids.slice(),mobile=[]')
