{
 // Blank area under the cloth texture, clear of the atlas white swatch.
 // Reverse of a sleeve, with a grape print and small register marks. Keep
 // the existing product graphics and shelf tickets with their own stock.
 sub(" // Natural wood grain, shared by joinery and the strip below the case.",` cell(1419,1035,87,155,'#ede8db',()=>{
  g.strokeStyle='#846339';g.lineWidth=1.4;g.strokeRect(4,4,79,147)
  g.fillStyle='#4b3543'
  for(let j=0;j<3;j++)for(let i=0;i<3-j;i++){
    g.beginPath();g.arc(43+(i-1+j*.5)*10,19+j*9,4.7,0,TAU);g.fill()
  }
  for(let i=0;i<9;i++){
    g.fillStyle=i%4?'#6e6259':'#4a3837'
    g.fillRect(13,53+i*6.5,42+(i*23)%18,i%4?1.91:3.4)
  }
  for(let j=0;j<19;j++)g.fillRect(14+j*3.1,121,1.31+((j*7)%3)*.52,20)
 })
 // Natural wood grain, shared by joinery and the strip below the case.`)
 swap(' function bottle9(x,y,z,slot,turn,small=false,back=false){',' function handset9(cx,y,z,id,tablet=false){',read('cellar31.js'))
 swap('    box9(X,caseY+step*.5,-.35,pitch-.005','   return\n  }\n\n  if(produce){',`    step31(X,caseY,pitch,step,slot,t,side)
   }`)
 // Adapt the closed cartons to the shorter headroom of the compact racks.
 swap('     box9(px,y+h*.5,-.236,.113,h,.114','    for(let i=0;i<count;i++){\n     let xx=cx+offset',`     carton31(px,y,-.236,slot,h,side>0?0x765333:0x6e2934,salt)
    }`)
 sub('    if(count>2&&salt%4===2)count--',`    if(count>2&&(salt%4===2||salt%7===4))count--`)
 sub('     let xx=cx+offset+(i+.5-count*.5)*.098,turn=sin(41*i+salt)*.245',`     let xx=cx+offset+(i+.5-count*.5)*.098+.004*sin(salt+i),turn=sin(41*i+salt)*.388`)
 // Reproduce the narrow highlights on dark glass and the broad shoulder
 // facing the shop floor. A warm sheen at the rim follows the eye.
 sub('   outgoingLight+=vec3(1.,.933,.79)*((lamp*.285+.099*rim)*(.42+.58*nearCase)+.053*grazing);',`   if(displayF.w>1.5){
    float band31=1.-smoothstep(.012,.062,abs(angle-.422));
    float top31=smoothstep(.04,.54,reflected.y);
    float shape31=1.-smoothstep(.008,.043,abs(reflected.y+.13));
    outgoingLight+=diffuseColor.rgb*(.63*top31+.36*grazing);
    outgoingLight+=vec3(1.,.841,.638)*(.078*lamp+.094*rim+.157*band31+.033*shape31)*(.41+.59*nearCase);
    outgoingLight+=vec3(.068,.086,.116)*grazing;
   }else outgoingLight+=vec3(1.,.933,.79)*((lamp*.285+.099*rim)*(.42+.58*nearCase)+.053*grazing);`)
}
