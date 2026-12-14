// Northern median and context beyond the playable blocks.
sub('for(let {p:raw,levels,type,id} of district.blocks){','for(let {p:raw,levels,type,id} of district.blocks){\n  if(id==1054342523)continue')
sub('const center=[.6,-1.1]',read('median.js')+'\nconst center=[.6,-1.1]')
sub('// Lawn at Krasny 157',`// On both sides of the northern allée. Keep tree selection elsewhere reproducible.
 {
   const prev=seq;seq=41771
   for(let [l,h] of northBanks){
      let {p,len,a}=edge(l,h)
      for(let n=0;n<5;n++){
        let r=p((n+.5)*14.5,0)
        bed(r.x,r.z,a,14.48,5.46,true)
      }
      // Narrow avenue crowns, irregularly spaced within the surveyed grass strips.
      for(let u=R(4,8);u<len-2;u+=R(8.7,15.8)){
        let v=p(u,R(-.62,.58))
        if(hypot(v.x+57.4,v.z+326.4)<6.5)continue
        place(v.x,v.z,R(6.8,12.55),I(0,5),false,a)
      }
      for(let u=2;u<70;u+=R(6,18)){
        let r=R(-1.81,1.81)
        for(let j=0;j<I(3,7);j++){
          let v=p(u+j*.88,r+R(-.34,.34))
          place(v.x,v.z,R(.52,1.26),6,false,a)
        }
      }
   }
   seq=prev
 }
 // Lawn at Krasny 157`)
sub("if(r<73||r>333)continue","if(r<73||r>520||walks.some(w=>inside(f.x,f.z,w)))continue")
sub("return walks.some(P=>inside(x,z,P))?.17:0",`if(z<-164&&z>-414&&inside(x,z,northApron))return northGrass.some(p=>inside(x,z,p))?.202:.17
 return walks.some(P=>inside(x,z,P))?.17:0`)

// Channel drainage down the flanks of the pebbled walkway. Vary grain size at its worn centre.
sub("poly(northApron,.169,tile,grounds)",`{
 const gravel=asphalt.clone(),groundCompile=asphalt.onBeforeCompile
 gravel.customProgramCacheKey=()=>'allee-gravel'
 gravel.onBeforeCompile=function(shader,renderer){
   groundCompile.call(this,shader,renderer)
   shader.fragmentShader=shader.fragmentShader.replace("float heightField=",\`
    vec2 P=st*37.67 + grainMap.xy*.41;
    vec2 gravelCell=floor(P),fraction=fract(P),offset=vec2(0.);
    float nearest=4.,gap=4.,pigment=.5;
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 q=vec2(float(i),float(j));
      vec3 H=fract((gravelCell+q).xyx*vec3(.1031,.103,.0973));
      H+=dot(H,H.yzx+33.33);
      vec3 stoneHue=fract((H.xxy+H.yzz)*H.zyx);
      vec2 d=q+.09+.82*stoneHue.xy-fraction;
      float ds=dot(d,d);
      if(ds<nearest){gap=nearest;nearest=ds;offset=d;pigment=stoneHue.z;}
      else gap=min(gap,ds);
    }
    float strength=1.-smoothstep(.27,1.33,length(fwidth(P)));
    float pebble=smoothstep(.012,.106,gap-nearest);
    float edgeOfPath=abs(st.x-.157*st.y+.03);
    float flow=smoothstep(1.76,2.94,edgeOfPath+.21*flakes.b);
    vec3 stoneColor=vec3(.278,.252,.222)+vec3(.28,.33,.35)*(pigment-.5);
    diffuseColor.rgb=mix(vec3(.245,.225,.207),stoneColor*(.37+.66*pebble),strength)*(.53+aggregate.r*5.65+.34*flakes.g);
    diffuseColor.rgb*=1.-.32*flow;
    basin=.386+.19*(flakes.b-.47)+.103*flow+.13*(broad.g-.5);
    low=.43+.18*(crag.a-.49)+.11*flow;
    gritNormal=gritNormal*.63+.49*strength*offset*pebble;
    pitted=.017*strength*(pebble-.62);
    float heightField=\`)
 }
 let alley=poly(northApron,.169,gravel,grounds)
 const A=edge([-26.2,-167.5],[-25.5,-163.2])
 const ramp=new T.PlaneGeometry(5.6,A.len).rotateX(-PI/2)
 let r=mesh(ramp,concrete,-25.85,.083,-165.35,grounds,false)
 r.rotation.set(.038,.161,0,'YXZ')
}`)
sub("for(let j=0;j<m;j++)b(sign*width*.5", "if(z>-162||!turf)for(let j=0;j<m;j++)b(sign*width*.5")
sub(" function animate(c,t){",` // Pedestrians follow the centre walk. A pair keeps its pace and lateral separation.
 for(let [model,x0,v,phase] of [[7,-1.39,1.28,.31],[0,-.44,1.28,.311],[3,1.63,1.52,1.82],[5,.78,1.37,.084],[6,-1.73,1.12,1.42],[2,.31,1.26,.477],[1,1.32,1.32,1.94]]){
   let route=[-169,-187,-212,-237,-266,-299].map((z,j)=>[.1575*z+x0+.15*sin(j*2.31+model),z])
   add(model,route,phase,v)
 }
 function animate(c,t){`)



sub('for(let j=0;j<n;j++)b(-width*.5+(j+.5)*width/n,.187','if(z>-162||!turf)for(let j=0;j<n;j++)b(-width*.5+(j+.5)*width/n,.187')
sub("vec2 P=st*37.67 + grainMap.xy*.41;",`vec2 P=st*55.13 + grainMap.xy*.63 + gritNormal*.129;`)
sub("float pebble=smoothstep(.012,.106,gap-nearest);",`float pebble=smoothstep(.006,.152,gap-nearest)*(1.-smoothstep(.194,.76,nearest));`)
sub('vec3(.278,.252,.222)+vec3(.28,.33,.35)*(pigment-.5)','vec3(.185,.162,.139)+vec3(.151,.143,.136)*(pigment-.5)')
sub('vec3(.245,.225,.207),stoneColor*(.37+.66*pebble),strength)*(.53+aggregate.r*5.65+.34*flakes.g)','vec3(.152,.14,.131),stoneColor*(.52+.54*pebble),strength)*(.35+aggregate.r*5.22+.45*flakes.g+.33*crag.a)')
sub("gritNormal=gritNormal*.63+.49*strength*offset*pebble;", "gritNormal=gritNormal*.77+.72*strength*offset*pebble;")
sub("float flow=smoothstep(1.76,2.94,edgeOfPath+.21*flakes.b);", `float flow=smoothstep(1.61,2.83,edgeOfPath+.38*flakes.b);
    float wear=1.-smoothstep(.16,.67,abs(edgeOfPath-.87+crag.b-.46));
    pigment=mix(pigment,.38,.47*wear);`)
sub("basin=.386+.19*(flakes.b-.47)+.103*flow+.13*(broad.g-.5);", "basin=.451+.209*(flakes.b-.47)+.121*flow+.16*(broad.g-.5)+.058*wear;")
swap(" const A=edge([-26.2,-167.5]", "\n}\n{\n const saved=seed", ` // Walkway transition runs perpendicular to the near curb.
 const a=edge([-29.1,-166.7],[-23.3,-168.2])
 const point=a.p(a.len*.5,1.51)
 const ramp=new T.PlaneGeometry(a.len,3.14).rotateX(-PI/2)
 let r=mesh(ramp,gravel,point.x,.084,point.z,grounds,false)
 r.rotation.set(.054,a.a,0,'YXZ')
 r.updateMatrix()
 let u=ramp.attributes.uv
 for(let j=0;j<u.count;j++){
    let v=V().fromBufferAttribute(ramp.attributes.position,j).applyMatrix4(r.matrix)
    u.setXY(j,v.x,-v.z)
 }` )

sub("if(z<-164&&z>-414&&inside(x,z,northApron))",`if(z<-160&&z>-169){
   let x0=x+29.1,z0=z+166.7,across=.968*x0-.25*z0,along=.25*x0+.968*z0
   if(across>=0&&across<=5.99&&along>=0&&along<3.1)return .17*(1-along/3.1)
 }
 if(z<-164&&z>-414&&inside(x,z,northApron))`)
