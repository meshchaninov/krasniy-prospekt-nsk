{
 sub('const files=[',read('compression35.js')+'\nconst files=[')
 sub("const sky=f.endsWith('hdr'),t=await", "const sky=f.endsWith('hdr'),t=surface35(f)||await")
 sub('sources.set(t,{image,half:false})','sources.set(t,{image,half:false,mips:t.isCompressedTexture?t.mipmaps:null})')
 sub('     let image=source',`     if(item.mips){
       t.dispose()
       t.mipmaps=last?item.mips.slice(1):item.mips
       const {width,height}=t.mipmaps[0]
       t.image={width,height}
       t.needsUpdate=true
       item.half=last
       continue
     }
     let image=source`)
}
