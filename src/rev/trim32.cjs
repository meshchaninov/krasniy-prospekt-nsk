{
 sub('function flush(){',read('trim32.js')+'\nfunction flush(){\n const trim32=flush.trim32=createTrim32()')
 sub('   if(sphere)obj.boundingSphere=fit(obj,sphere)','   trim32.register(obj)\n   if(sphere)obj.boundingSphere=fit(obj,sphere)')
}
