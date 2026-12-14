{
 sub('callback((g,shade,x,y,z,w,h,d,yaw=0,rx=0)=>{','callback((g,shade,x,y,z,w,h,d,yaw=0,rx=0,tint61=null)=>{')
 sub('c.push(color.r,color.g,color.b)\n    if(!g.index)i.push(start+j)','if(tint61)c.push(tint61[3*j],tint61[3*j+1],tint61[3*j+2]);else c.push(color.r,color.g,color.b)\n    if(!g.index)i.push(start+j)')
 sub('const phoneParts8=fittings8',read('pack61.js')+'\n const phoneParts8=fittings8')
 sub('mesh(packShape,shell35,0,.215,-.165,back,true)',`if(mode==="resident57"){
   mesh(pack61,standard(0xffffff,.84,.026,{vertexColors:true,side:T.DoubleSide}),0,0,0,back,true)
 }else{
 mesh(packShape,shell35,0,.215,-.165,back,true)`)
 sub('mesh(packPocket,pocket35,0,.13,-.248,back,true)','mesh(packPocket,pocket35,0,.13,-.248,back,true)\n }')
 // Taper the load straps to the waist webbing below each adjuster.
 sub('[.137,.136,.093],[.15,.101,.082],[.173,.073,.04],[.18,.058,-.035]', '[.139,.149,.091],[.153,.121,.069],[.163,.097,.024],[.163,.085,-.037]')
 sub('const q=points[j].clone().addScaledVector(w,.022*b).addScaledVector(bin,.006*z)','const q=points[j].clone().addScaledVector(w,(j>8?.011:.022)*b).addScaledVector(bin,(j>8?.003:.006)*z)')
 sub('const n=isPalm?12:8,start=Vtx.length/3','const n=restPack===side?(isPalm?20:12):(isPalm?12:8),start=Vtx.length/3')
 sub('const a=j===count-3?.76:.554','const a=restPack===side?(j===count-3?.54:.34):j===count-3?.76:.554')
 sub('r*(i?.91:1)+.34','r*(i?(restPack===side?.85:.91):1)+(restPack===side?.16:.34)')
 sub('nailPos.push([p,j===count-3?1.27:1.13])','nailPos.push([p,restPack===side?(j===count-3?.94:.82):j===count-3?1.27:1.13])')
 sub('q*=j===0?.54:j===3||j===5?.866:1.',`q*=restPack===side?(j<3?1.09-.041*j:(.83+.19*ac)*(.987-.16*abs(as)))*(j===0?.57:j===3||j===5?.85:1.):j===0?.54:j===3||j===5?.866:1.`)
 sub('end=[99,104,102,95][j]', 'end=[103,108,106,100][j]')
 sub('fan=[3,1,-.4,-3.9][j]', 'fan=[.6,.2,-.4,-1.2][j]')
 sub('digit([[6,-50,z*.86+2,10.7],[9,-62,z,9.78],[10,-73,z+.23*fan,9.05],','digit([[5,-49,z*.85+2,11.5],[8.9,-60,z,10.35],[10.1,-72,z+.23*fan,9.89],')
 sub('[9,-67-.54*reach,z+.56*fan,8.51],[6,-end+4,z+.86*fan,8.02],[-1,-end,z+fan,7.92],','[9.45,-67-.49*reach,z+.56*fan,9.08],[8,-end+9,z+.77*fan,8.21],[6,-end+4,z+.86*fan,8.48],[2,-end+1,z+fan,8.05],[-4,-end-1,z+fan,7.63],')
 sub('[-11,-end-1,z+fan,7.34],[-18-bend,-end+1,z+fan,6.72],[-24-bend,-end+6,z+fan,5.17],','[-10,-end-1,z+fan,7.1],[-16-bend,-end+1,z+fan,6.97],[-21-bend,-end+4,z+fan,6.41],[-24-bend,-end+8,z+fan,5.17],[-26-bend,-end+11,z+fan,3.87],')
 sub('target.x+=.001\n     }else target.z+=.024','target.x+=.0001\n     }else target.z+=.024')
 // Chamfer the edges of the ladder locks and fit the webbing through the slot.
 sub('for(let j of [-1,1])add(unit,0x9b9992,.129+j*.023,.205,.123,.006,.044,.013,0,.38)',`const side61=new RoundedBoxGeometry(.006,.044,.013,2,.0027)
  const cross61=new RoundedBoxGeometry(.05,.005,.014,2,.002)
  for(let j of [-1,1])add(side61,0x85837d,.129+j*.023,.205,.123,1,1,1,0,.38)`)
 sub('add(unit,0xb5b5ab,.129,.205+j*.019,.124+j*.008,.05,.005,.016,0,.38)','add(cross61,0x9b9b94,.129,.205+j*.019,.124+j*.008,1,1,1,0,.38)')
 sub('add(unit,0x979592,.129,.205,.123,.051,.004,.016,0,.38)',`add(cross61,0x797977,.129,.205,.123,1,1,1,0,.38)
  add(unit,0x545457,.129,.203,.13,.036,.01,.0035,0,.38)
  for(let j=0;j<8;j++)add(unit,0x7c7c79,.114+j*.0042,.203,.1315,.0012,.009,.0012,0,.38)`)
 sub('p<255?6.8:9.2','p<135+5*216?5.4:6.3')
}
