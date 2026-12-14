 // Bent returns of dimensional channel letters. The faces diffuse the
 // overcast sky. Upper edges catch direct light, the cans stay grey in shade.
 {
   const outlines=[]
   let cursor=0
   function glyph(path,width,holes=[]){
     const trace=(p,contour)=>{
       contour.forEach(([x,y],i)=>p[i?'lineTo':'moveTo'](cursor+x,y))
       p.closePath();return p
     }
     const s=trace(new T.Shape(),path)
     for(let h of holes)s.holes.push(trace(new T.Path(),h))
     outlines.push(s);cursor+=width+.128
   }
   const k=()=>glyph([[0,0],[0,1],[.203,1],[.203,.598],[.313,.598],[.587,1],[.831,1],[.491,.524],[.85,0],[.599,0],[.31,.414],[.203,.414],[.203,0]],.85)
   const a=()=>glyph([[0,0],[.361,1],[.575,1],[.94,0],[.722,0],[.65,.213],[.278,.213],[.205,0]],.94,
     [[[.339,.39],[.593,.39],[.465,.766]]])
   const l=()=>glyph([[0,0],[.328,1],[.577,1],[.904,0],[.683,0],[.448,.753],[.214,0]],.904)
   glyph([[0,0],[0,1],[.465,1],[.603,.991],[.697,.951],[.754,.881],[.775,.775],[.761,.672],[.724,.607],[.649,.555],[.743,.511],[.804,.438],[.827,.326],[.815,.21],[.77,.113],[.679,.042],[.551,.006],[.445,0]],.827,
    [[[.205,.588],[.428,.588],[.508,.6],[.557,.639],[.568,.703],[.56,.755],[.52,.803],[.427,.818],[.205,.818]],
     [[.205,.182],[.464,.182],[.566,.204],[.604,.251],[.612,.305],[.607,.348],[.569,.393],[.485,.418],[.205,.418]]])
   glyph([[0,0],[0,1],[.2,1],[.2,.344],[.633,1],[.864,1],[.864,0],[.665,0],[.665,.658],[.223,0]],.864)
   l();k();a();cursor+=.31;l()
   const oval=(r,h)=>Array.from({length:40},(_,i)=>[.472+cos(TAU*i/40)*r,.5+sin(TAU*i/40)*h])
   glyph(oval(.472,.516),.944,[oval(.257,.323).reverse()])
   const half=[[.663,1],[.566,1],[.566,.602],[.463,.602],[.234,1],[0,1],[.302,.521],[0,0],[.231,0],[.456,.414],[.566,.414],[.566,0],[.663,0]]
   glyph([...half,...half.slice(1,-1).reverse().map(([x,y])=>[1.326-x,y])],1.326)
   k();a()
   const shape=new T.ExtrudeGeometry(outlines,{depth:.095,steps:1,bevelThickness:.004,bevelSize:.007,bevelSegments:1})
   shape.scale(6.574/(cursor-.128),.55,1)
   const colors=new Float32Array(shape.attributes.position.count*3)
   for(let section of shape.groups)for(let j=section.start;j<section.start+section.count;j++){
     const depth=shape.attributes.position.getZ(j)
     const tone=depth<.01?.134:section.materialIndex===0?1:.615
     colors[j*3]=tone;colors[j*3+1]=tone*.99;colors[j*3+2]=tone*.97
   }
   shape.clearGroups();shape.setAttribute('color',new T.BufferAttribute(colors,3))
   const channel=standard(0xfffcf8,.34,.136,{vertexColors:true})
   const base=p(6.417,1.059,3.58)
   mesh(shape,channel,base.x,base.y,base.z).rotation.y=e.a
   const cylinder=new T.CylinderGeometry(.466,.466,.106,48).rotateX(PI*.5)
   const center=p(5.493,1.099,3.854)
   mesh(cylinder,standard(0xf4eddf,.32,.19),center.x,center.y,center.z).rotation.y=e.a
   decal(5.493,3.901,1.156,1.04,1.118,badge)
   const back=tagline[0].clone()
   back.emissiveIntensity=.01
   const shade=[back,...tagline.slice(1)]
   for(let i=0;i<=4;i++)
     decal(15.294,3.705,1.049+i*.016,3.291,.481,i===4?tagline:shade,i===4?0xffffff:i?0x8c8780:0x271e18)
 }
