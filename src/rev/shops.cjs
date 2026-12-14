sub("const files=[","const files=['dining.webp',")
sub("const swingingDoors=[]",`const diningViews=[],swingingDoors=[]
const shadeCone=new T.CylinderGeometry(.37,1,1,21),taperCup=new T.CylinderGeometry(1,.747,1,13),lampGlobe=new T.SphereGeometry(1,12,9)`)
sub('commercial:{value:tex.interiors}', 'commercial:{value:tex.interiors},restaurants:{value:tex.dining}')
sub('uniform sampler2D domestic,commercial,soot;', 'uniform sampler2D domestic,commercial,soot,restaurants;')
sub('insideLight=texture2D(commercial,s).rgb;',`if(tileId>=30.){
    float n=tileId-30.;
    vec2 dine=(vec2(mod(n,3.),2.-floor(n/3.))+.036+.928*sampleAt)/3.;
    insideLight=texture2D(restaurants,dine).rgb*1.22;
   }else insideLight=texture2D(commercial,s).rgb;`)
sub('pane(x,(T+f)/2,rear-.51,w,T-f,12+id,.75,',`const room=['jd','adz','sk','bk','sy','vl','tt','gr','st'].indexOf(code)
 if(room>=0){let u=p(x,4.85);diningViews.push([u.x,u.z,a,.045,1.5,code])}
 pane(x,(T+f)/2,rear-.51,w,T-f,room<0?12+id:30+room,.75,`)
sub(' // Glazed seal;',read('dining.js')+'\n // Glazed seal;')
sub("  let {b,label,block}=wall(x,z,a)\n  cylinder(x,1.78", "  let {b,label,block}=wall(x,z,a+PI)\n  cylinder(x,1.78")


sub("54:{3:'- - - - - - psb","54:{4:'- - - - - - psb")
sub("'54/3':[null","'54/4':[null")
sub("pane(x,base+H*.5,rear-D,w,H,12+retail,",`let menuRoom=mode==='canteen'?({'5/9':32,'6/1':34,'16/13':31,'54/4':35})[key]:null
  if(menuRoom===34)crop=[[.024,.36],[.295,.65],[.601,.948]][j]||crop
  if(menuRoom===32||menuRoom===35)crop=j%2===1?[.034,.467]:[.57,.968]
  pane(x,base+H*.5,rear-D,w,H,menuRoom??(12+retail),`)
sub("let {b,label,block}=wall(x,z,a+PI)\n  cylinder(x,1.78","let {b,label,block}=wall(x,z,a+PI)\n  const farSign=wall(x,z,a)\n  cylinder(x,1.78")
sub("label(0,3.16,.105,.97,.97,crossing)","label(0,3.16,.105,.97,.97,crossing)\n  farSign.b(0,3.16,.075,.985,.985,.057,0x686767,metal)\n  farSign.label(0,3.16,.106,.97,.97,crossing)")
sub('40.1,105.2,.276,.042','41.85,107.47,.314,.029')

