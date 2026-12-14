{
 html=html.replace('<small>Карта',`<details id="measure30"><summary>Время кадра</summary>
 <div id="samples30">Начните прогулку, затем откройте паузу.</div>
 <a id="save30" download="Kalinin-frames.json" hidden>Скачать данные · JSON</a></details><small>Карта`)
 .replace('</style>',`#measure30{font-size:14px;margin:0 0 20px;color:#efe8de}
 #measure30 summary{cursor:pointer}
 #samples30{white-space:pre-line;font:13px/1.62 monospace;color:#f7d9ac;margin:10px 0}
 #measure30 a{color:inherit;text-underline-offset:3px}</style>`)
 sub('function menu(mode){',read('trace30.js')+'\nfunction menu(mode){\n if(mode==="walk")pace30.start()\n if(mode==="panel")pace30.report()')
 sub('let dt=Math.max(0,(t-old)/1000);old=t;tuneFrame(dt)','if(state==="walk")pace30.observe(t)\n let dt=Math.max(0,(t-old)/1000);old=t;tuneFrame(dt)')
}
