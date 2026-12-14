const fs=require('node:fs'),path=require('node:path');
module.exports=(src,dist)=>{
  const replace=(str,exp,text)=>{
    if(!(exp instanceof RegExp?exp.test(str):str.includes(exp)))throw Error('Missing architecture anchor '+exp);
    return str.replace(exp,()=>text)
  };
  fs.copyFileSync(path.join(__dirname,'interiors.webp'),path.join(dist,'interiors.webp'));
  src=replace(src,"'rooms.webp'","'rooms.webp','interiors.webp'");
  return replace(src,/const room=standard\([\s\S]*?\nbook\(\)(?=\r?\n)/,fs.readFileSync(path.join(__dirname,'architecture.js'),'utf8'));
};
if(require.main===module){
  const dst=path.join(__dirname,'test');fs.mkdirSync(dst,{recursive:true});
  let src=module.exports(fs.readFileSync(path.join(__dirname,'../kalinin/dist/main.js'),'utf8'),dst)
  fs.writeFileSync(path.join(dst,'combined.mjs'),src)
}

