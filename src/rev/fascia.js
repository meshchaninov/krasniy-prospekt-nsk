 // Five-toothed city crown, bridge, bow and paired supporters
 crest(192,183,.877);crest(192,2594,.89)
 g.save();g.translate(192,0);g.scale(1,.59)
 function legend(t,y,n,wt='bold',wid=316){
  g.font=wt+' '+n+'px "Times New Roman"';g.fillText(t,0,y/.59,wid)
 }
 const rule=(y,wid)=>g.fillRect(-wid/2,y/.59,wid,3.2)
 legend('НОВОСИБИРСК',2731,50)
 rule(2763,228)
 legend('ГОРОД',2810,53);legend('ТРУДОВОЙ',2863,49);legend('ДОБЛЕСТИ',2915,49)
 rule(2982,296)
 legend('У К А З',3151,49)
 legend('ПРЕЗИДЕНТА',3187,33);legend('РОССИЙСКОЙ ФЕДЕРАЦИИ',3220,30)
 rule(3256,244)
 ;['О присвоении почетного звания','Российской Федерации','«Город трудовой доблести»'].forEach((l,j)=>legend(l,3302+j*27,27))
 // Condensed interpretive caption. Keep the title and date separate.
 ;['Новосибирск удостоен звания','за трудовой подвиг горожан','в годы Великой Отечественной','войны 1941–1945 годов.'].forEach((l,j)=>legend(l,3417+j*29,27,'normal'))
 legend('г. Новосибирск',3550,36)
 rule(3641,232)
 legend('Москва, Кремль',3711,30,'normal')
 legend('2 июля 2020 года',3740,30,'normal')
 legend('№ 444',3776,32)
 g.restore()
 const frame=g.createLinearGradient(0,0,w,0)
 for(let [p,a] of [[0,.43],[.03,.14],[.08,.037],[.51,0],[.91,.043],[.985,.27],[1,.58]]) frame.addColorStop(p,'rgba(7,35,39,'+a+')')
 g.fillStyle=frame;g.fillRect(0,0,w,h)
 for(let i=0;i<16;i++){
 let base=i*256
 const l=g.createLinearGradient(0,base,0,base+256)
 for(let [p,a] of [[0,.35],[.01,.107],[.036,.018],[.08,0],[.91,0],[.98,.035],[1,.21]])l.addColorStop(p,'rgba(27,45,45,'+a+')')
 g.fillStyle=l;g.fillRect(0,base,w,256)
 }
})
const edges=standard(0xc3c6c5,.264,.79)
const glazing=new T.MeshPhysicalMaterial({color:0xe8f1ef,roughness:.446,metalness:.04,map:opalInk,emissiveMap:opalInk,emissive:0xf2f8ff,emissiveIntensity:.109,clearcoat:.736,clearcoatRoughness:.179})
const engraved=steelMasks.map(tex=>{
 const surface=new T.MeshPhysicalMaterial({color:0xf4f5f7,roughness:.31,metalness:.756,map:tex,bumpMap:tex,bumpScale:.00128,anisotropy:.63,anisotropyRotation:0,envMapIntensity:1.28})
 surface.onBeforeCompile=s=>s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 vec2 panelUV=vMapUv*vec2(1.,16.);
 float plate=fract(23.76*sin(floor(panelUV.y)*5.732));
 float vis=1.-smoothstep(.25,1.5,fwidth(vMapUv.y)*4096.);
 float brush=fract(321.16*sin(dot(floor(vMapUv*vec2(31.,6749.)),vec2(16.3,2.3))))-.5;
 vec2 edge=abs(fract(panelUV)-.5);
 float reveal=smoothstep(.475,.499,max(edge.x,edge.y))*(1.-smoothstep(.01,.12,max(fwidth(panelUV.x),fwidth(panelUV.y))));
 float matte=1.-smoothstep(.048,.55,diffuseColor.r);
 roughnessFactor+=.35*matte+.116*brush*vis+.08*(plate-.5);
 diffuseColor.rgb*=1.-reveal*.307+.07*(plate-.5)+.06*brush*vis;
 `).replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
 metalnessFactor*=1.-.836*matte;
 `)
 return surface
})
{
 const thickness=.578,W=t=>1.405-1.36*t
 // Split the skins across their height so the UVs follow the taper at the tip.
 for(let i=0;i<4;i++){
 let angle=spireAzimuth+PI/2*i,{p}=wall(.6,-1.1,angle),glassSide=i%2===1
 function pos(s,t,depth=0){return p(s*(glassSide?thickness:W(t)),(glassSide?W(t):thickness)+depth,8.497+26*t)}
 const vertices=[],UV=[],indices=[]
 for(let j=0;j<16;j++){
 let lo=j/16,hi=(j+1)/16-.00027
 let start=vertices.length
 for(let k=0;k<=6;k++){
 let t=lo+(hi-lo)*k/6
 let depth=.00065*sin(j*5.17+i)+.00109*sin(k*PI/6)
 vertices.push(pos(-1,t,depth),pos(1,t,depth));UV.push(0,t,1,t)
 if(k){let l=start+k*2-2;indices.push(l,l+1,l+3,l,l+3,l+2)}
 }
 bar(pos(-1,lo,-.004),pos(1,lo,-.004),.008,0x303434,metal,1)
 bar(pos(-1,hi,.002),pos(1,hi,.002),.004,0x999d9f,metal,1)
 if(glassSide)for(let k of [-.838,.838])for(let t of [lo+.003,hi-.003]){
 bar(pos(k,t,.001),pos(k,t,.006),.035,0x323435,metal,1)
 bar(pos(k,t,.007),pos(k,t,.023),.027,0xd1d5d4,edges,1)
 bar(pos(k,t,.023),pos(k,t,.025),.009,0x484b4f,metal,1)
 }
 }
 let g=new T.BufferGeometry().setFromPoints(vertices)
 g.setIndex(indices);g.setAttribute('uv',new T.Float32BufferAttribute(UV,2));g.computeVertexNormals()
 mesh(g,glassSide?glazing:engraved[i/2])
 bar(pos(-1,0),pos(-1,1),.034,0xc9c8c1,edges)
 for(let j of [-1,1]){
 let I=t=>j*(1-.043/(glassSide?thickness:W(t)))
 bar(pos(I(0),0,.003),pos(I(.975),.975,.003),.012,0x525759,metal,1)
 bar(pos(j,0,.019),pos(j,1,.019),.017,0xe1e0de,edges,1)
 }
 }
 box(.6,34.5,-1.1,.13,.05,1.18,silver,spireAzimuth,metal)
}

