{
 // Record real bay, kerb and footing dimensions as they are generated.
 // No independent street layout, collision shapes, new textures or seed changes.
 const panels=s.match(/const panels9=\[\[.*?\]\]/)[0]
 sub(panels,'const panels9=footings13')
 sub('const solids=[],stairs=[]',panels.replace('panels9','footings13')+'\nconst seams13=[],rails13=[],beds13=[]\nconst solids=[],stairs=[]')
 const after=(a,b)=>sub(a,a+'\n'+b)
 after('if([18,22,27,43].includes(i)){e.utility=i;e.section=id}',
       '  if([5,7,14,18,22,26,27,37,43,48].includes(i))e.court13=i')
 after('const W=min(w-.577,garage?3.313:door?2.391:1.613)',
       ' seams13.push([p,x,w,door?W:0,garage?2:1])')
 after('if(e.utility)return utilityBay(e,u,w,ground,j,door)',
       ' if(e.court13&&!biz)seams13.push([p,u,w,door?W:0,0])')
 after('function fence(A,B){',' rails13.push([A,B])')
 after('function bed(x,z,a,width,depth,turf=false,strip=-1){',
       '   if(strip<0&&abs(x)<206&&abs(z)<208)beds13.push([x,z,a,width,depth,turf])')
 const hook=' const lawnBatch=many(lawn.geo(),lawnMat,stalks.length,false)'
 sub(hook,read('volunteer13.js')+'\n'+hook)
 after('   flushMesh(lawnBatch,n)','   updateVolunteers13(east,south,cone,scale)')
}
