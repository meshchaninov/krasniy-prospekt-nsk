 // Small personal effects attached to a hand or the upper spine, sharing their geometry.
 const second=standard(0xffffff,.81,.02,{map:tex.commuters2,side:T.DoubleSide,vertexColors:true})
 const handset=new RoundedBoxGeometry(.076,.154,.011,4,.005)
 const bookBag=new RoundedBoxGeometry(.352,.284,.113,4,.034)
 const zipped=new RoundedBoxGeometry(.281,.124,.031,2,.013)
 const handleGeo=new T.TorusGeometry(1,.065,6,19,PI)
 const gripMat=standard(0x352f2b,.67,.11)
 const insetMat=standard(0x121214,.272,.19)
 const phoneMat=standard(0x263240,.104,.33,{emissive:0x23353d})
 const palette=[0x252522,0x664631,0x24313e,0x965633,0x70604e,0x541d23].map(x=>standard(x,.71,.055))
 function accessory(index,activity,b){
 if(activity===1){
 let group=new T.Group();b[8].add(group)
 group.rotation.set(.71,-.09,.027);group.position.set(.022,.001,.076)
 mesh(handset,insetMat,0,.011,0,group,false)
 let p=mesh(pl,phoneMat,0,.011,-.00562,group,false)
 p.scale.set(.067,.14,1);p.rotation.y=PI
 let lens=mesh(rod,insetMat,.022,.066,.006,group,false)
 lens.scale.set(.01,.004,.01);lens.rotation.x=PI/2
 return group
 }
 if(activity===2){
 let group=new T.Group();b[14].add(group);group.position.set(.004,-.094,.014)
 let body=mesh(bookBag,palette[index%6],0,-.228,0,group,true);body.rotation.y=PI/2
 let pocket=mesh(zipped,body.material,.06,-.254,0,group,false);pocket.rotation.y=PI/2
 for(let side of [-1,1]){
 let l=mesh(handleGeo,gripMat,side*.026,-.092,0,group,false);l.rotation.y=PI/2;l.scale.set(.097,.109,.098)
 }
 let zip=mesh(unit,gripMat,.08,-.206,0,group,false);zip.scale.set(.006,.008,.236)
 let tab=mesh(unit,rim,.084,-.217,.091,group,false);tab.scale.set(.008,.032,.011)
 return group
 }
 }
