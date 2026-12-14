 // Distant tree stands use three finite-depth sections baked from each detailed specimen.
 // Instances keep individual silhouettes and stem locations even when the viewer changes approach.
 {
   const stands=Array.from({length:6},()=>[])
   const bounds=data.buildings.map(({p})=>[p,min(...p.map(t=>t[0])),max(...p.map(t=>t[0])),min(...p.map(t=>t[1])),max(...p.map(t=>t[1]))])
   const occupied=(x,z)=>bounds.some(([p,l,r,t,b])=>x>=l&&x<=r&&z>=t&&z<=b&&inside(x,z,p))
   const lines=[
     [[34,206],[93,602],20.3],   // South Krasny
     [[-35,-231],[-91,-595],25.4],
     [[-186,122],[-523,359],18.6],
     [[179,-122],[516,-352],18.8],
     [[-211,-83],[-474,-166],11.5]
   ]
   const axes=lines.map(([a,b,w])=>({...edge(a,b),x:a[0],z:a[1],clearance:w}))
   function show(x,z,h,scale=1){
     if(max(abs(x),abs(z))<282||occupied(x,z))return
     for(let a of axes){
       let dx=x-a.x,dz=z-a.z
       if(dx*cos(a.a)-dz*sin(a.a)>-55&&abs(dx*sin(a.a)+dz*cos(a.a))<a.clearance-2.8)return
     }
     const k=I(0,5),factor=h/10,rotation=atan2(-x,-z)+R(-.18,.18)
     const mt=new T.Matrix4().makeRotationY(rotation).scale(V(factor*scale*R(.89,1.27),factor,factor)).setPosition(x,-.09,z)
     let hue=R(.67,.95)
     stands[k].push([mt,color(R(.85,1.23)*hue,hue,R(.68,.95)*hue)])
   }
   for(let {p,len,clearance} of axes){
     for(let sign of [-1,1]){
       for(let d=R(0,5);d<len;d+=R(4.8,10.8)){
         let at=p(d,(clearance+R(.33,5))*sign)
         show(at.x,at.z,R(9,19))
         if(random()<.61){
           let low=p(d+R(-4,4),(clearance+R(2,9))*sign)
           show(low.x,low.z,R(1.48,4.2),R(1.69,2.34))
         }
       }
       for(let j=0;j<27;j++){
         let d=R(0,len),w=R(8,76)+clearance,h=R(7,18)
         for(let k=0;k<I(3,8);k++){
           let at=p(d+R(-18,18),sign*(w+R(-7,7)))
           show(at.x,at.z,R(.58,1.25)*h)
         }
       }
     }
   }
   // Courtyard clusters beyond the last inhabited blocks keep gaps between rooflines.
   for(let j=0;j<104;j++){
     let a=j*2.39996,r=R(324,537),h=R(6,17)
     for(let k=0;k<I(8,16);k++){
       let x=r*sin(a)+R(-29,29),z=r*cos(a)+R(-29,29)
       show(x,z,h*R(.66,1.34),R(.94,1.53))
     }
   }
   tex.distant.anisotropy=4
   let silhouette=new T.MeshLambertMaterial({map:tex.distant,vertexColors:true,alphaTest:.236,side:T.DoubleSide})
   silhouette.onBeforeCompile=shader=>{
     shader.fragmentShader=shader.fragmentShader
     .replace('#include <map_fragment>',`
       #include <map_fragment>
       // Multiple thin depth slices can each fall just under the cutoff as
       // they minify. Restore combined optical coverage at the centre slice.
       vec2 sheet=vMapUv*vec2(6.,3.);
       float compression=smoothstep(2.,13.,length(fwidth(sheet)*320.));
       vec2 du=dFdx(vMapUv),dv=dFdy(vMapUv);
       if(sheet.y>1.&&sheet.y<2.&&diffuseColor.a<.5){
         vec4 fore=textureGrad(map,vMapUv+vec2(0.,.33333333),du,dv);
         vec4 backLayer=textureGrad(map,vMapUv-vec2(0.,.33333333),du,dv);
         float cover=1.-(1.-fore.a)*(1.-backLayer.a);
         vec3 hue=(fore.rgb*fore.a+backLayer.rgb*backLayer.a)/max(.001,fore.a+backLayer.a);
         diffuseColor.rgb=mix(diffuseColor.rgb,hue*.79,compression*cover*(1.-diffuseColor.a));
         diffuseColor.a+=(1.-diffuseColor.a)*cover*(.52+.34*compression);
       }
       diffuseColor.a*=1.+.17*compression;`)
     .replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
       normal=normalize(vNormal+mat3(viewMatrix)*vec3(0.,.35,0.));`)
   }
   for(let i=0;i<6;i++){
     let group=stands[i]
     if(!group.length)continue
     let g=new Shape()
     for(let slice=0;slice<3;slice++){
       let row=g.k.length
       for(let j=0;j<3;j++)for(let k=0;k<3;k++){
         let u=k*.5,v=j*.5,n=V(2*u-1,v-.26,.45).normalize(),tint=.67+.32*v
         g.pt(V((u-.5)*13.4*(1+.076*v),(v-.035)*13.4,(slice-1)*1.45+.53-1.94*(u-.5)**2),n,color(tint,tint,tint),(i+u)/6,(2-slice+v)/3)
         let b=row+3*j+k;if(j&&k)g.quad(b-4,b-3,b,b-1)
       }
     }
     const o=new T.InstancedMesh(g.geo(),silhouette,group.length)
     group.forEach(([mt,tint],j)=>{o.setMatrixAt(j,mt);o.setColorAt(j,tint)})
     Group.add(o)
   }
 }

