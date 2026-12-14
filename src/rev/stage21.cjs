{
 swap('const viewTrim10=(()=>{','let frameNo=0,clock=0,count=0',read('trim21.js'))
 sub('new Uint16Array(bytes,offset,n),1','new Uint16Array(bytes,offset,n).slice(),1')
 sub('uv=new Float32Array(count*2)\n  for(let j=0;j<count;j++,offset+=20)','uv=new Uint16Array(count*2)\n  for(let j=0;j<count;j++,offset+=20)')
 sub('fields.getUint16(offset+16,true)/65535;uv[j*2+1]=fields.getUint16(offset+18,true)/65535','fields.getUint16(offset+16,true);uv[j*2+1]=fields.getUint16(offset+18,true)')
 sub("new T.BufferAttribute(q,key==='uv'?2:3)","new T.BufferAttribute(q,key==='uv'?2:3,key==='uv')")
 sub('uv[2*i+1]!==1','uv[2*i+1]!==65535')
 sub(' const lawnBatch=many',' const tuftScale21=V()\n const lawnBatch=many')
 sub('.scale(V(st.h,h,st.h))','.scale(tuftScale21.set(st.h,h,st.h))')
 sub('if(n){understory.instanceMatrix.needsUpdate=true;understory.instanceColor.needsUpdate=true}',`if(n)for(let a of [understory.instanceMatrix,understory.instanceColor]){
     a.clearUpdateRanges();a.addUpdateRange(0,n*a.itemSize);a.needsUpdate=true
   }`)
 sub('if(n){obj.instanceMatrix.needsUpdate=true;if(obj.instanceColor)obj.instanceColor.needsUpdate=true}',`if(n)for(let a of [obj.instanceMatrix,obj.instanceColor])if(a){
      a.clearUpdateRanges();if(!obj.userData.trim10)a.addUpdateRange(0,n*a.itemSize);a.needsUpdate=true
   }`)
}
