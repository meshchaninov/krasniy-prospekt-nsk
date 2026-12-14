{
 // Both the rails and contact line use this curve.
 sub('let rail=route(data.tram)','let rail=route(data.tram);rail.arcLengthDivisions=4096;const pickups65=[]')
 sub('wiresAboveRail.sort((a,b)=>a.t-b.t)','wiresAboveRail.sort((a,b)=>a.t-b.t);pickups65.push(...wiresAboveRail)')
 sub('[94,-60],[169,-111],[279,-186]', '[94,-57.8],[121,-75.8],[169,-108.9],[279,-184.1]')
 sub('[278,-198],[157,-115],[91,-68]', '[278,-198.9],[157,-116.4],[121,-91.6],[91,-71.1]')
 sub('function trafficSystem(models){',read('../vehicles/tram-service.js')+'\nfunction trafficSystem(models){')
 sub('function tick(dt,t,walker){','function tick(dt,t,walker){\n   tram65.advance(dt,t,walker,cars,overlap)')
 sub('   for(let [stop,off,clearance] of r.lights){','   tram65.yieldCars(r,v,slow)\n   for(let [stop,off,clearance] of r.lights){')
 sub('if(cars.some(u=>u!==v&&abs(b.x-u.bound.x)<15','if(overlap(b,tram65.v.bound,.11)||cars.some(u=>u!==v&&abs(b.x-u.bound.x)<15')
 sub('function clear(X,Z){','function clear(X,Z){\n if(tram65.occupied(X,Z))return false')
 sub("['Улица Дуси Ковальчук',115.6,-51.28,1.959,.061]]","['Улица Дуси Ковальчук',115.6,-51.28,1.959,.061],['Трамвайная остановка',14.2,43.15,1.33,.046]]")
 sub("function trafficSystem(models){",read('../vehicles/tram-body.js')+'\nfunction trafficSystem(models){')
 sub("for(let b of lists)b.count=0","tramModel65.update();for(let b of lists)b.count=0")
 sub("let t=audio.currentTime,dir=cam.getWorldDirection(V()),ear=audio.listener","tramModel65.sound();let t=audio.currentTime,dir=cam.getWorldDirection(V()),ear=audio.listener")
}
