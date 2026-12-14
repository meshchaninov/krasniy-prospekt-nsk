const fs=require('node:fs'),path=require('node:path')
module.exports=(src,distAbsolutePath)=>{
 const files=fs.readdirSync(path.join(__dirname,'assets'))
 const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8')
 const start=src.indexOf('const foliage='),end=src.indexOf('// Street name plaques',start)
 if(start<0||end<0)throw Error('Cannot find old tree section')
 const code=['botany.js','plant.js','horizon.js','update.js'].map(read).join('\n')
 src=src.slice(0,start)+code+'\n'+src.slice(end)
 let a=src.indexOf('let fallen='),b=src.indexOf('const contact=',a)
 if(a<0||b<0)throw Error('Cannot find old fallen leaves')
 src=src.slice(0,a)+src.slice(b)
 if(!src.includes('const files=[')||!src.includes('function draw(dt){'))throw Error('Missing asset or render hook')
 src=src.replace('const files=[','const files=['+files.map(f=>JSON.stringify(f)).join(',')+',')
 .replace('function draw(dt){','function draw(dt){\n updateGrove()')
 for(const f of files)fs.copyFileSync(path.join(__dirname,'assets',f),path.join(distAbsolutePath,f))
 fs.copyFileSync(path.join(__dirname,'botany-cc0.txt'),path.join(distAbsolutePath,'botany-cc0.txt'))
 return src
}

