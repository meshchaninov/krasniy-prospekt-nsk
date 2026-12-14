{
 sub("const files=['shelving.webp'", "const files=['catalogue.webp','shelving.webp'")
 sub('const signLookup={}',read('prints22.js')+'\nconst signLookup={}')
 swap(' const ad=plaque(160,225,',' return signLookup[code]={id,lit,color,board,raised,ad,schedule,name}', ' const ad=print22(code)')
 sub('g.drawImage(tex.interiors.image,1257,1159,239,195,161,0,175,144)',"tile22(g,5,161,0,175,144)")
 sub('g.drawImage(tex.interiors.image,238,744,249,250,0,0,186,192)',"tile22(g,4,0,0,186,192)")
 sub("if(span>.82&&code!=='mf')decal(sx-right*span*.254,1.77,rear+.094,min(.57,span*.38),min(.8,span*.53),ad)",`
 if(span>.82&&!['mf','sr','du'].includes(code)){
   const X=sx-right*span*.254,Y=1.77,W=min(.57,span*.38),H=min(.8,span*.53)
   // Bonded to the inner glass face. Keep clear of the sash and the projecting stock.
   decal(X,Y,rear-.015,W,H,ad)
   for(const sg of [-1,1]){
     b(X,Y+sg*(H*.5+.003),rear-.019,W+.021,.014,.012,0x686460,metal,2)
     if(id===14||id===1)b(X+sg*(W*.5+.004),Y,rear-.021,.013,H,.012,0x665b53,metal,2)
   }
 }`)
 sub('b(x,1.645,rear+.041,w*.475,1.564,.045,0xb9bfbd,metal,1)',`
   const frameWidth=w*.475
   b(x,1.645,rear+.041,frameWidth,1.564,.045,0x838782,metal,1)
   for(const side of [-1,1]){
     const u=x+side*frameWidth*.352
     bar(p(u,rear+.041,2.396),p(u,rear+.041,2.734),.006,0x484845,metal,1)
     b(u,2.714,rear+.041,.078,.037,.052,0x535655,metal,1)
     for(const s of [-1,1]){
       b(u,1.645+s*.761,rear+.066,.05,.059,.026,0x525252,metal,1)
       b(u,1.645+s*.761,rear+.081,.018,.017,.006,0xb7b5b0,metal,2)
     }
     b(x,1.645+side*.777,rear+.067,frameWidth+.003,.022,.019,side===1?0xbac0be:0x464642,metal,1)
   }`)
 sub(' b(sx,.271,z+.075,span,.104,.066,0x575450)',` b(sx,.271,z+.075,span,.104,.066,0x575450)
 if(['mf','su','du','sr','ma'].includes(code)){
   const count=Math.ceil(span/.695)
   b(sx,.177,z+.013,span,.173,.132,0x393837)
   for(let j=0;j<count;j++){
     const u=sx+((j+.5)/count-.5)*span
     b(u,.393,z+.089,span/count-.008,.273,.032,[0x898581,0x818181,0x86827e][j%3],mat,1)
     for(const s of [-1,1])b(u+s*(span/count*.5-.04),.483,z+.109,.014,.014,.011,0x57534e,metal,2)
   }
   b(sx,.549,z+.148,span+.147,.037,.026,0x595b58,metal,1)
 }`)
}
// Corner bay has a deep, freestanding lightbox on two feet behind the outer pane.
{
 sub("if(!(code==='mfWin'&&e.bay?.[0]===6))decal(x,1.577,rear+.112,w*.657,2.072,c.ad)",`if(code==='maWin'){
   const W=w*.671
   decal(x,1.577,rear+.112,w*.657,2.072,c.ad)
   for(const s of [-1,1]){
     const u=x+s*.351*W
     b(u,.486,rear+.072,.051,.173,.056,0x525252,metal,1)
     b(u,.466,rear+.072,.122,.021,.181,0x383938,metal,1)
     b(x+s*(W*.5-.006),1.577,rear+.104,.019,2.11,.035,0x63605e,metal,1)
     b(x,1.577+s*1.042,rear+.109,W,.026,.033,0x85837f,metal,1)
     for(const a of [-1,1])b(x+s*(W*.5-.01),1.577+a*.992,rear+.124,.011,.011,.009,0x353434,metal,2)
   }
   const outer=p(x,rear+.144,1.89)
   instance(pl,shopGlass,outer.x,outer.y,outer.z,w-.043,2.958,1,0xcddbd7,a,1)
  }else if(!(code==='mfWin'&&e.bay?.[0]===6))decal(x,1.577,rear+.112,w*.657,2.072,c.ad)`)
 sub("if(span>.82&&!['mf','sr','du'].includes(code)){","if(span>.82&&!['mf','sr','du'].includes(code)&&!(code==='ma'&&e.bay?.[0]===6)){")
}
