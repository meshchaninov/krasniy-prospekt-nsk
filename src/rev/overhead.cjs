// Apply after shops.cjs. Keep the integrated vehicle clearance corrections,
// pole sites and collisions as the single source of street furniture positions.
{
 const old=s.slice(s.indexOf('const cable=(A,B,sag='),s.indexOf('const signals=[],lampGeo='))
 const approaches=old.match(/for\(let \[A,B,n\] of (\[\[\[.*?\]\])\)\{/)
 const moved=old.match(/let outer=P\(a,89,6.7\);(.*?)mast\(outer.x/)
 if(!approaches||!moved)throw Error('Suspension layout no longer matches the street pole plan')
 swap('const cable=(A,B,sag=','const signals=[],lampGeo=',read('overheadNetwork.js')
   .replace('/* street pole plan */ null',approaches[1]).replace('/* curb corrections */',moved[1]))
}
