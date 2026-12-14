{
 // Static instances only. Leave scene traversal, shadow maps, dynamic
 // actors, wind and all renderer update scheduling with the host.
 swap('function flush(){\n for(let {geo,m,lod,arr} of batch.values()){','const box=(x,y,z,w,h,d,c,a=0,m=mat,l=0)=>',read('spatial21.js'))
 sub('for(let [b,l] of batches){let sp=b.boundingSphere;',
     'for(let [b,l,legacy21] of batches){let sp=legacy21||b.boundingSphere;')
}
