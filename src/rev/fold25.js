// Stair returns, Book House. The dimensions of the cassette folds and
// flashings are inferred. Keep the existing white finish and shop grid.
function bookCladding(e,id){
 const {face,len,panel,b,a}=e
 const east=id===13, west=id===3, shaft=len*(east?.47:.5)
 const jamb=east?1.048:.913, base=east?4.858:4.701, crown=39.504
 const lift=west?.343:.141, over=east?.344:.15
 const courses=17,H=(crown-base)/courses,low=.123,high=.162
 const tone=[0xd8d7d3,0xdad9d6,0xd5d5d3,0xd6d6d4,0xdad9d7]
 // Use the original opaque porcelain batch throughout. Separate the faces
 // from the rails below and leave a deep, uninterrupted stair opening.
 const strip=(u,z,v,d,y,h,t,levels)=>{
   face(bookSkin,[[u,y,z],[v,y,d],[v,y+h,d],[u,y+h,z]],t,null,levels)
 }
 function tile(A,B,C,k,shade){
   const P=[A,B,C], Q=[],ao=[]
   for(let n=0;n<3;n++){
     const a=P[n],p=P[(n+1)%3],q=P[(n+2)%3]
     // Inset 9–11 mm from the joint center. The front and rolled
     // lip share edge vertices, but use distinct normals.
     const f=.005, g=.006
     Q.push(a.slice(0,3).map((x,i)=>x+(p[i]-x)*f+(q[i]-x)*g))
     ao.push(shade*a[3])
   }
   // Split the leg at its midpoint so both indexed triangles have area.
   const middle=Q[1].map((x,i)=>(x+Q[2][i])*.5)
   face(bookSkin,[Q[0],Q[1],middle,Q[2]],tone[k],null,[ao[0],ao[1],(ao[1]+ao[2])*.5,ao[2]])
   for(let n=0;n<3;n++){
     const m=(n+1)%3
     const rim=v=>[v[0],v[1],v[2]-.015]
     face(bookSkin,[rim(P[n]),rim(P[m]),Q[m],Q[n]],0xb9b9b6,null,[.60,.61,.961,.949])
   }
 }
 for(const s of [-1,1]){
   const l=s<0?-over:shaft+jamb,r=s>0?len+lift:shaft-jamb
   const N=Math.round((r-l)/1.765),W=(r-l)/N
   const outer=s<0?l:r,inner=s<0?r:l
   panel(l,base-.032,.082,r-l,crown-base+.106,0x858688,bookSkin,[.69,.69,.86,.86])
   // Profiles at the stairs, terminating in the outer metal window frame.
   strip(inner-.008,.103,inner+.008,.103,base,crown-base,0x777b80)
   b(inner+s*.017,(base+crown)/2,.113,.036,crown-base,.122,0x97999b,metal,1)
   b(inner+s*.044,(base+crown)/2,.167,.018,crown-base,.029,0xc3c3c1,metal,1)
   // Wrap each outer end around the corner and into the adjoining
   // window jamb. The two street-facing returns are slightly off 90°.
   let end=outer,back=-.036
   if(west&&s>0||east&&s<0){
     const angle=west?atan2(1.8,26):atan2(-20.6,12.7)
     const theta=a-angle,t=-s*.023
     end=(s<0?0:len)+t*cos(theta)-.341*sin(theta)
     back=t*sin(theta)+.341*cos(theta)
   }
   const v=outer
   for(let j=0;j<courses;j++){
     const y=base+j*H
     if(s<0)strip(end,back,v,.179,y,H,0xc7c8c8,[.72,.958,.978,.753])
     else strip(v,.179,end,back,y,H,0xc7c8c8,[.958,.72,.753,.978])
     panel(outer-(s>0?.070:0),y+.009,.179,.07,H-.018,0xd5d6d5,bookSkin,[.851,.91,.97,.951])
     const node=(i,k)=>{
       const key=(i+3)*(k+8)+13*k+id*17+29*i
       const step=(i+k)&1
       let gain=1-(k===0?.13:k===courses?.058:0)-(i===(s<0?N:0)?.084:0)
       gain*=.97+((key%19)/19)*.037
       return [l+i*W,base+H*k,(step?low:high)+.00058*(key%13-6),gain]
     }
     for(let i=0;i<N;i++){
       const p=[node(i,j),node(i+1,j),node(i+1,j+1),node(i,j+1)]
       if((i+j)&1)p.push(p.shift())
       const [A,B,C,D]=p,key=(i*71+j*19+i*j*17+id*13+s*5)%113
       const light=(i+j)&1?.973:.986
       tile(A,B,C,key%5,light)
       tile(A,C,D,(key+3)%5,light-.058)
     }
   }
 }
 // Continuous coping folded over the cassette tops and back onto the
 // existing parapet. Under-flashing is set back below the drip.
 const width=len+over+lift+.055,mid=(len+lift-over)*.5
 b(mid,crown+.042,.109,width,.104,.188,0x616368,metal,1)
 b(mid,crown+.141,.193,width+.027,.162,.079,0xafb1b2,metal)
 b(mid,crown+.241,.059,width+.044,.051,.375,0xdbdcdb,metal)
 b(mid,crown+.058,.227,width+.027,.022,.026,0x999b9c,metal,1)
 b(mid,base-.008,.099,width,.044,.19,0x828487,metal,1)
}
