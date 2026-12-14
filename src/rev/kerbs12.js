// Register the real top planes of blocks in a compact spatial lookup.
// Only the portion of a shadow within the bevel lands on this second plane.
const kerbs12=new Map()
function addEdge12(x,z,a,length,y){
 let entry={x,z,c:cos(a),s:sin(a),half:length*.5,y}
 for(let i=floor((x-1.1)/4);i<=floor((x+1.1)/4);i++)for(let j=floor((z-1.1)/4);j<=floor((z+1.1)/4);j++){
  const key=i+512*j
  let list=kerbs12.get(key)
  if(!list)kerbs12.set(key,list=[])
  list.push(entry)
 }
}

