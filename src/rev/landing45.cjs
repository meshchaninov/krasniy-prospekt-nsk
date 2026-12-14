{
 sub('function wall(x,z,a){',`// Register the low fixtures already modelled over entrances, in metres.
 const entries45=[]
 function wall(x,z,a){`)
 sub('function b(u,y,s,w,h,d,c,m=mat,l=0){let o=p(u,s);box(o.x,y,o.z,w,h,d,c,a,m,l)}',`function b(u,y,s,w,h,d,c,m=mat,l=0){
   let o=p(u,s)
   if(m===light&&y>=2.46&&y<=3.79&&w>=.45&&h<=.065&&s>=-.45&&s<1.65&&abs(o.x)<320&&abs(o.z)<320)
    entries45.push([o.x,o.z,a,w,s,y])
   box(o.x,y,o.z,w,h,d,c,a,m,l)
 }`)
 sub('})\nurbanLight.format=T.RGBAFormat',`
 // Blue was unused. An elliptical pool projects out from each fitting.
 // Clip just inside the wall, where the spill would otherwise enter a
 // room on the opposite side. Use a wider fringe for indirect light.
 for(const [x,z,a,w,s,y] of entries45){
   g.save()
   g.translate((.5+x/760)*n,(.5+z/760)*n)
   g.rotate(-a);g.scale(n/760,n/760)
   const r=2.84*y
   g.scale(.67+.06*min(4,w),1.)
   const glow=g.createRadialGradient(0,.33,0,0,.33,r)
   for(const [t,c] of [[0,218],[.092,161],[.21,73],[.37,29],[.68,7],[1,0]])glow.addColorStop(t,'rgb(0,0,'+c+')')
   g.fillStyle=glow
   g.fillRect(-r,-max(1.19,s+.68),2*r,r+2.75)
   g.restore()
 }
})
urbanLight.format=T.RGBAFormat`)
 sub('vec2 field40=texture2D(urbanLight,geomW.xz/760.+.5).rg;', 'vec3 field40=texture2D(urbanLight,geomW.xz/760.+.5).rgb;')
 sub('#ifdef MONUMENT43',`// Diffuse landing spill. Fixtures are fixed to the canopy underside.
 float canopy45=1.-smoothstep(2.68,3.04,zHeight);
 float response45=mix(.42,1.,max(0.,geoN.y))+max(0.,-geoN.y)*.14;
 irradiance+=lamps40*field40.b*vec3(2.79,2.06,1.44)*response45*canopy45;
 #ifdef MONUMENT43`)
 sub('lamps40*streak40*(.067+', 'lamps40*streak40*smoothstep(.009,.12,field40.g)*(.067+')
}
