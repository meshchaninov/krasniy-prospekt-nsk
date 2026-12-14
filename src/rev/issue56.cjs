{
 // Embed the supplied illustration without modifying its pixels. The SVG
 // serves both as the print file and as the game's full-size cover map.
 const lines='10101110110010001001101100011010011011010111101010110011011011001110010100111010111001000010101'
 const marks=[...lines].map((bit,i)=>bit==='1'?'M'+i*2+' 0h2v82h-2z':'').join('')
 const issue=read('cover56.svg').replace('BARS56',marks).replace('LABEL56',fs.readFileSync('label56.png').toString('base64'))
 fs.writeFileSync('Razliv-12.svg',issue)
 const image='data:image/svg+xml;base64,'+Buffer.from(issue).toString('base64')
 sub('function kiosk(x,z,a){',`
 const issue56=await new T.TextureLoader().loadAsync('${image}')
 issue56.colorSpace=T.SRGBColorSpace;issue56.anisotropy=8
 const print56=standard(0xfffaf2,.456,.012,{map:issue56,emissive:0xffeedb,emissiveMap:issue56,emissiveIntensity:.22})
 function kiosk(x,z,a){`)
 sub('const h=(.911+.051*cos(k*4+j*26+seed))*step,w=min(.982*dx,h*.77)',`const feature56=ix===2&&side===front&&seed===12&&j===2&&k===1
    const h=feature56?.332:(.911+.051*cos(k*4+j*26+seed))*step,w=feature56?h*1254/1750:min(.982*dx,h*.77)`)
 sub('put(x0-w*.5,y+h*.5,at-.016,.011,h,.022,0x555458,edges42,2)',`if(feature56){
     put(x0-w*.5,y+h*.5,at-.021,.005,h,.012,0x6a2c20,edges42,2)
    }else put(x0-w*.5,y+h*.5,at-.016,.011,h,.022,0x555458,edges42,2)`)
 sub('put(u0,y+.032,depth-.003,width,.005,.009,0x7b7a70,metal,2)','if(!(ix===2&&side===front&&seed===12&&j===2))put(u0,y+.032,depth-.003,width,.005,.009,0x7b7a70,metal,2)')
 sub('    sheet((u,v)=>pt(x0+w',`    if(feature56){
      // Slight bow between spine and free edge, tucked under the retaining wire.
      const geo=new T.PlaneGeometry(w,h,32,4)
      const {position,uv}=geo.attributes
      for(let i=0;i<position.count;i++){
        const u=uv.getX(i),v=uv.getY(i)
        const bow=.0031*sin(PI*u)-.0017*exp(-(((u-.025)/.018)**2))
        const q=pt(x0+w*(u-.5)+.002*v,y+.002+h*v,at-v*lean+bow)
        position.setXYZ(i,q.x,q.y,q.z)
      }
      geo.computeVertexNormals()
      const issue=mesh(geo,print56,0,0,0,scene,false)
      issue.name='Разлив № 12 • Гриша-лидер'
    }else sheet((u,v)=>pt(x0+w`)
 sub('side.line(u0-width*.5,y+.078,depth-.006,u0+width*.5,y+.078,depth-.006,.0029,0x9e9b8a)',`const pin56=ix===2&&side===front&&seed===12&&j===2?.0495:.078
   side.line(u0-width*.5,y+pin56,depth-.006,u0+width*.5,y+pin56,depth-.006,.0029,0x9e9b8a)`)
 sub('return53?(return53.coffee?', 'return53?(return53.press?min(75,max(36,2*Math.atan(.224/aspect)*180/PI)):return53.coffee?')
 sub('function visit53(coffee=false){','function visit53(coffee=false,press=false){')
 sub('return53={state,x,z,yaw,pitch,fly,coffee}','return53={state,x,z,yaw,pitch,fly,coffee,press}')
 sub("  menu('photo');cut53()",`  if(press){
    const c=wall(-88,-16,1.57).p(.688,1.717)
    x=c.x;z=c.z;fly=1.789-level(x,z)-1.7
    yaw=1.57+Math.atan2(.688-.75,.67)
    pitch=-.071
  }
  menu('photo');cut53()`)
 sub("c==='KeyK'||c==='KeyB'", "c==='KeyJ'||c==='KeyK'||c==='KeyB'")
 sub("visit53(c==='KeyK');return","visit53(c==='KeyK',c==='KeyJ');return")
 sub("if(location.hash==='#coffee'&&state==='menu')visit53(true)","if(location.hash==='#coffee'&&state==='menu')visit53(true)\n  if(location.hash==='#press'&&state==='menu')visit53(false,true)")
}
