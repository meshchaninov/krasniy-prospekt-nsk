{
 // Select an actual spawn point while WebGL and the city are loading.
 const labels=[...s.match(/^const views=([^\n]+)/m)[1].matchAll(/\['([^']+)',/g)].map(m=>m[1])
 if(labels.length!==6)throw Error('Missing starting point')
 fs.copyFileSync('../../docs/avenue.jpg','dist/avenue.jpg')
 html=html.replace(/<div id="load">.*?<\/div><\/div>/,`<div id="load">
 <img alt="" id="back64" src="avenue.jpg" fetchpriority="high">
 <section><h1>ПОСЛЕ ДОЖДЯ</h1>
 <p>Площадь Калинина · Новосибирск</p>
 <label for="spawn64">Начало прогулки</label>
 <select id="spawn64">${labels.map((name,i)=>'<option value="'+i+'">'+name+'</option>').join('')}</select>
 <progress aria-label="Подготовка города" max="100" value="0"></progress><div id="status">Загрузка</div></section></div>`)
 html=html.replace('</style>',`
 #load{background:#14191d;display:flex;align-items:flex-end;text-align:left;font:inherit;letter-spacing:normal}
 #back64,#load:after{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
 #load:after{content:"";background:linear-gradient(0deg,#060b10ed,transparent 90%),linear-gradient(50deg,#090c10ab,transparent 65%);pointer-events:none}
 #load section{position:relative;z-index:1;margin:0 4.2vw clamp(24px,6vh,72px);text-shadow:0 2px 14px #0008}
 #load p{margin:0 0 4vh;font-size:clamp(14px,1.15vw,22px)}
 #load label{display:block;color:#ffe0b9;margin-bottom:9px;font-size:14px}
 #spawn64{color:white;width:min(360px,90vw);padding:13px 16px;border-radius:24px;border:1px solid #fff6;background:#14191dbd;color-scheme:dark}
 #spawn64 option{background:#171b1e}
 #load progress{display:block;width:min(360px,90vw);margin:4vh 0 13px;height:3px}
 #status{max-width:90vw;letter-spacing:0;font:14px/1.45 "Segoe UI",sans-serif;color:#f2e9dc}
 @media(max-height:400px){#load p,#load label{display:none}}
 </style>`)
 html=html.replace('<script type="module" src="main.js">',`<script>if(location.hash==='#tram')document.getElementById('spawn64').value='5'</script><script type="module" src="main.js">`)
 sub('reset(0)\n\nlet audio',`reset(Number($('spawn64').value))
 $('spawn64').onchange=()=>reset(Number($('spawn64').value))
 let audio`)
 sub("$('load').hidden=true;", "$('load').hidden=true;$('back64').removeAttribute('src');")
 // Yield between construction stages to present progress and handle input.
 for(const mark of ["progress(73,'Площадь')","progress(84,'Свет и отражения')"])
   sub(mark,mark+';await new Promise(requestAnimationFrame)')
 sub("progress(97,'Подготовка материалов')","progress(97,'Компиляция шейдеров')")
 // Compute identical lattice noise without four modulo operations per
 // sample, repeated closures, or temporary weight tables.
 swap('function noiseTex(){',' let t=new T.DataTexture(arr,n,n)',`function noiseTex(){
 let n=512,arr=new Uint8Array(n*n*4)
 const weight=[78,56,40,31,22,16,11],frac=new Float64Array(n)
 for(let i=0;i<4;i++)for(let j=0;j<7;j++){
   const s=4<<j,mask=s-1,r=new Float32Array(s*s),gain=weight[j]
   for(let p=0;p<r.length;p++)r[p]=rnd()
   for(let p=0;p<n;p++){const f=p*s/n-floor(p*s/n);frac[p]=f*f*(3-2*f)}
   for(let y=0;y<n;y++){
     const l=floor(y*s/n),row=l*s,next=((l+1)&mask)*s,b=frac[y]
     for(let x=0;x<n;x++){
       const k=floor(x*s/n),u=(k+1)&mask,a=frac[x]
       arr[(x+y*n)*4+i]+=((r[row+k]*(1-a)+r[row+u]*a)*(1-b)+(r[next+k]*(1-a)+r[next+u]*a)*b)*gain
     }
   }
 }`)
}
