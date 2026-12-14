{
 // These masks are painted over opaque black. All three colour channels
 // carry independent fields. Alpha is neither written as data nor sampled.
 // Three r174 needs the sized internal format for RGB byte texStorage2D.
 // Keep the original canvas, colour space and mip/quality handling intact.
 for(const [texture,assignment] of [
   ['texture','serviceLayer9.value=texture'],
   ['mask','roadsMask.value=mask'],
   ['m','edgeMoisture.value=m']
 ]){
   sub(assignment,texture+".format=T.RGBFormat;"+texture+".internalFormat='RGB8';"+assignment)
 }
}
