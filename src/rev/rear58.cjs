{
 // Only the previously modelled courtyard legs, never the street portals.
 sub("function entrance(e,u,w,ground,clr,j,biz=false){",read("rear58.js")+"\nfunction entrance(e,u,w,ground,clr,j,biz=false){")
 sub("  let ads=fronts[i]?.[id]?.split(' ')",`  let ads=fronts[i]?.[id]?.split(' ')
  if(!ads&&id>=2&&((i===5&&id<=5)||(i===7&&id<=4)))e.rear58=[i,id]`)
 // Consume the original choice for each grille. The result now selects
 // physical bars, and skips windows with an existing external guard.
 sub("if(R()<.47&&!e.pier18)for(let d=-5;d<=5;d++)panel", "const guard58=R()<.47\n  if(e.rear58)rearWindow58(e,u,j,guard58)\n  else if(guard58&&!e.pier18)for(let d=-5;d<=5;d++)panel")
 sub(" if(e.court13&&!biz)seams13.push", " if(e.rear58)rearWall58(e,u,w,j,door)\n if(e.court13&&!biz)seams13.push")
 sub("  b(u-.25*W,1.371,-.078", "  if(e.rear58)rearEntry58(e,u,j)\n  else b(u-.25*W,1.371,-.078")
 sub("  for(let t of [1.293,1.384,1.436])b", "  if(!e.rear58)for(let t of [1.293,1.384,1.436])b")
 sub("const courses=8\n  for(let j=0;j<courses;j++)", "const courses=e.rear58?0:8\n  for(let j=0;j<courses;j++)")
 sub("  bar(p(u,z,y-.43),p(u,lip-.26,y-.1),.073", "  if(e.rear58)corbel58(e,u,y,z)\n  else bar(p(u,z,y-.43),p(u,lip-.26,y-.1),.073")
}
