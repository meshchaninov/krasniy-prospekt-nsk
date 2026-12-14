{
 const anchor21=' function makeCitizen(i,alt=false,gripping=false,carrying=false,restPack=0){'
 sub(anchor21,read('fingers21shape.js')+'\n'+anchor21+'\n const hands21=[[],[]]')
 sub("   const path=rows.map(([x,y,z])=>point(x,y,z))","   const path=rows.map(([x,y,z])=>point(x,y,z))\n   if(isPalm)hands21[+(side>0)].palm=start\n   if(!phone&&!carry&&!isPalm)hands21[+(side>0)].push({start,path,scale,origin,thumb,n})")
 sub(" return {g,skeleton,k,street8}"," return {g,skeleton,k,street8,hands21}")
 sub("  }else if(carry){\n   // Knuckles and thumb", read("fingers21strap.js")+"\n  }else if(carry){\n   // Knuckles and thumb")
 sub(' identity17(g,o,track11,index,i+(alt?8:0),k)'," identity17(g,o,track11,index,i+(alt?8:0),k)\n if(activity===3||(!activity&&folded21(index)))shape21(o,avatars.get(key).hands21,index,activity===3)")
 sub("  const folded=index===21||index===23||index===121||index===125","  const folded=folded21(index)")
 sub("     const free=open*(1-open)","     const free=open*(1-open)\n     if(c.o.userData.art21)unfold21(c.o.userData.art21,open,stress,c.e.position.distanceToSquared(cam.position))")
 // Only the three speaking meshes with an animated hand use this correction.
 sub(" uniform mat4 joint[15],lastJoint[15];"," uniform mat4 joint[15],lastJoint[15];\n #ifdef RELEASE21\n attribute vec3 delta21;\n uniform float previous21;\n #endif")
 sub("   was=lastJoint[i]*head+lastJoint[j]*tail;","   was=lastJoint[i]*head+lastJoint[j]*tail;\n   #ifdef RELEASE21\n    was+=lastJoint[i]*vec4(delta21*previous21,0.);\n   #endif")
 sub("   const shell=new T.Mesh(c.o.geometry,material)","   if(c.o.userData.art21){material.defines.RELEASE21=1;data.previous21={value:0}}\n   const shell=new T.Mesh(c.o.geometry,material)")
 sub("    it.shell.geometry=c.o.geometry","    if(u.previous21){const w=c.o.userData.art21.weight;u.previous21.value=(it.weight21||0)-w;it.weight21=w}\n    it.shell.geometry=c.o.geometry")
}
