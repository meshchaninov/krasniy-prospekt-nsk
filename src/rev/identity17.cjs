{
 const actorAnchor17=" const avatars=new Map(),citizens=[],boneOffsets="
 sub(actorAnchor17,read('characters17.js')+'\n'+actorAnchor17)
 sub(' const simple8=new T.BufferGeometry(),full8=o.geometry',` identity17(g,o,track11,index,i+(alt?8:0),k)
 const simple8=new T.BufferGeometry(),full8=o.geometry`)
 // Keep frontal and posterior skull coordinates identical at the split.
 // The nape returns gradually, not in a step beneath the ear.
 sub("zz+=f<0?max(0,v-59)*.4:0", "zz+=max(0,v-59)*.40*(1-step(f,-.59,.074))")
 swap('    // Avoid sampling a second eye or a second ear','\n }\n let y=r<47?a+8',read('temples17.js'))
 sub('profile(nape-29-31*f,chin-12+reach*29,.781)',`let neckX17=ear-6.2-32*f+5.8*reach
   let neckY17=chin-15+24*reach+3.45*abs(d)
   profile(neckX17,neckY17,.597)`)
 sub('let c=.58+.18*step(py,top+78,top+98)','let c=.589+.22*step(py,top+78,top+98)')
 sub('let tendon=exp(-((abs(d)-.45+.011*(py-top-101))**2)*72)','let tendon=exp(-((abs(d)-.59+.0071*(py-top-101))**2)*53)')
 sub('let xx=x+.541*up+.318*forward+1.73*max(0,-forward)*radius-.48*max(0,-up)',`let xx=x+.514*up+.236*forward+1.34*max(0,-forward)*radius-.48*max(0,-up)
    xx+=.831*exp(-((forward*radius-.381)**2)*22-((dy-2.55)**2)*.118)-.275
    z+=.44*forward*max(0,-up)+.54`)
 sub('colors.push(1.05*q,.937*q,.892*q)','colors.push(1.017*q,.993*q,.954*q)')
 sub('profile(sx,sy,.944)','profile(sx,sy,.916)')
 // Break up the edge without the deep triangular cuts at the temples.
 sub('}else uv.push(0,0)\n     let rest=long?', '}else uv.push(dx,dz)\n     let rest=long?')
 sub("let sy=min(helix-8,crown+20+(orbit-crown-35)*ys2+.38*dx)", "let sy=min(helix-13,crown+24+(orbit-crown-43)*ys2+.22*dx)")
 sub('(.14+.51*step(abs(dx),8,28))*(1-step(dy,35,58))','(.116+.361*step(abs(dx),8,28))*(1-step(dy,32,54))')
 sub('(.87+.43*f)','(.59+.18*f)')
 sub('let flow=u*TAU+.28*sin(v*3+look+2*f)','let flow=u*TAU+.367*sin(v*2.25+look+1.35*f)')
 sub('let strand=sin(flow*13+look)*.53+sin(flow*22+3*v)*.27+.42*sin(flow*8-1.2*v)','let strand=sin(flow*13+look)*.36+sin(flow*22+3*v)*.218+.31*sin(flow*8-1.2*v)')
 sub('let x=r*(32+radius)*d+(!cap&&i!==1?sin(look)*6*(1.-v)*r:0)','let x=r*(32+radius)*d+(!cap&&i!==1?sin(look+.48)*3.15*(1.-v)**1.7:0)')
 sub('let z=(r*(39+radius)*f-2.7)+max(0,y-55)*.17*back','let z=(r*(39+radius)*f-2.7)+max(0,y-55)*.17*back-(cap?0:3.43*(1-v)**2)')
 sub('let coat=(long?2.71:1.29)+.46*strand-(long?.698:1.143)*step(v,.86,1)', 'let coat=(long?2.66:1.44)+.294*strand-(long?.859:1.304)*step(v,.875,1)')
 sub('let thick=.41+1.03*sin(v*PI)','let thick=.322+.914*sin(v*PI)-.353*step(v,.753,1)-.181*(1-t)')
 sub('let thin=.73-.85*step(v,.67,1)','let thin=.591-.711*step(v,.622,1)')
 sub('p[1]+=v*v*(1.4+.86*sin(seed*.83)+.614*cos(q*2.29))','p[1]+=v*v*(.71+.838*sin(seed*.83)+.514*cos(q*2.29))')
 // Close the underside of the chin inside the neck, before the final pole.
 sub("y===97?.22:10,y===97?.25:12,0,5, y===97?.49:.71", "y===97?.22:8.8,y===97?.25:9.3,0,3.7, y===97?.59:.83")
 sub("step(f,.03,.45)*step(r,3,12)","step(f,.03,.45)*step(r,.4,4.3)")
 sub("let rim=step(v,.38,.85)","let rim=step(v,.314,.76)")
 const tuftEnd17="    z+=(oz+(h+coat)*f+(f<0?max(0,height-59)*.4:0)-z)*rim"
 sub(tuftEnd17,tuftEnd17+`
    // When combed to one side, keep each root just outside the matching
    // skull section. Let only the last fraction of the tips sink into it.
    const root17=oz+max(0,height-59)*.4*(1-step(f,-.59,.074))
    const inset17=(.41+1.15*step(height,0,8))*(1-step(v,.764,1))
    const R17=hypot(x/(w+inset17),(z-root17)/(h+inset17))
    if(R17<1&&R17>.001){
      x/=R17;z=root17+(z-root17)/R17
    }`)
 sub('vec3(1.+k*gain+.123*sin(fiber*17.+photo.w))','vec3(1.+(.19+.81*smoothstep(.17,.628,photo.y))*(k*gain+.113*sin(fiber*17.+photo.w)))')
 sub("cloth.customProgramCacheKey=()=>'woven11'","cloth.customProgramCacheKey=()=>'faces17'")
 sub('varying vec3 complexion11;','varying vec3 complexion11; varying vec4 atlas17; varying vec3 castFace17;')
 sub('motion11=vec4(0.);complexion11=vec3(0.);','motion11=vec4(0.);complexion11=vec3(0.);castFace17=vec3(0.);atlas17=vec4(0.);')
 sub('complexion11=driver11[1].xyz;','complexion11=driver11[1].xyz;atlas17=driver11[2];castFace17=driver11[3].xyz;')
 swap(" if(photo.z < -2.5){\n   // Gentle value", "   vec2 pt=photo.xy;",read('fiber17.js'))
 sub('   float span11=1.-smoothstep(12.,20.,abs(eye11.x));',read('facing17.js')+'\n   float span11=1.-smoothstep(12.,20.,abs(eye11.x));')
 sub('vec3 skin11=texture2D(features,photo.xy+','vec3 skin11=texture2D(features,(mask17>.5?secondary17:photo.xy)+')
 sub('faceTex*=vec3(1.+.041*complexion11.z,1.+.006*complexion11.z,1.-.019*complexion11.z);',
 'faceTex*=vec3(1.+.062*complexion11.z,1.+.023*complexion11.z,1.-.034*complexion11.z)*(1.+.078*castFace17.z);')
}
