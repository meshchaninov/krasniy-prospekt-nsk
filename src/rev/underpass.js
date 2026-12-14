let granite=standard(0x82736a,.47,.14,{map:tex.concrete_diff,normalMap:tex.concrete_nor,normalScale:new T.Vector2(.103,.103)}),rim=standard(0xc0bfc0,.219,.86)
{
 const groundDisk=drum(5.345,5.377,4.047,.082,granite)
 let gp=groundDisk.geometry.attributes.position,guv=groundDisk.geometry.attributes.uv
 for(let j=0;j<gp.count;j++)guv.setXY(j,gp.getX(j),gp.getZ(j))
 drum(2.52,2.63,4.133,.104,granite);drum(2.324,2.49,4.22,.112,rim)
 drum(2.259,2.262,4.917,1.366,standard(0x9c9b96,.185,.76))
 drum(5.169,5.151,5.491,.115,standard(0xb9bdbb,.28,.48,{emissive:0x232625}))
 drum(4.44,4.44,5.422,.032,rim)
 let tor=(r,y,w,c)=>{let ring=mesh(new T.TorusGeometry(r,w,8,160),c,.6,y,-1.1);ring.rotation.x=PI/2}
 tor(2.296,4.347,.041,rim);tor(2.296,5.312,.041,rim)
 tor(4.452,5.409,.023,rim);tor(5.147,5.434,.035,rim)
 for(let i=0;i<48;i++){
 let a=i*TAU/48,{b,p}=wall(.6,-1.1,a)
 bar(p(0,2.25,5.403),p(0,4.44,5.403),.005,0x636869,metal,1)
 b(0,4.84,2.268,.012,1.129,.018,0x474944,metal,1)
 b(0,4.088,3.95,.008,.004,2.725,0x342e2c,mat,1)
 if(i%2===0){
 let h=p(0,3.947)
 cylinder(h.x,5.39,h.z,.121,.043,0x494d4f)
 cylinder(h.x,5.363,h.z,.094,.013,0xb8b9b6,light)
 }
 for(let t of [-.15,.15])b(t,5.456,4.81,.21,.14,.52,0x35383a,metal,1)
 for(let j=-4;j<=4;j++)b(j*.053,5.379,4.805,.022,.014,.524,0x8a8a8b,metal,1)
 if(i%4===0){
 b(0,5.284,3.12,.16,.192,.155,0x3b3939,metal,1)
 b(0,5.222,3.28,.171,.179,.231,dark,metal,1)
 b(0,5.201,3.398,.132,.105,.021,black,glass,1)
 }
 }
}
for(let y of [5.535,8.421])drum(5.208,5.208,y,.092,rim)

