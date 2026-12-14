{
 swap(" function poseRest(c,j,pack,k){"," // The rig's last bone is unweighted",read("body19ik.js"))
 swap(" // Solve the wrist against a point on the seated thigh, in pelvis space."," c.feet[j].x=k*(40+158*sin(spread))*a+b[0].position.x",read("body19bench.js"))
 sub("if(folded){poseRest(c,0,false,k);poseRest(c,1,false,k)}\n  else if(c.restPack)poseRest(c,+(c.restPack>0),true,k)", "if(folded||c.restPack)rest19(c,t,folded,beat,lead,attention,nod,breathe,lean,twist,walk)")
}
