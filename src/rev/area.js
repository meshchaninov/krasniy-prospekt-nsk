// Back of the shelter. Metric vicinity diagram aligned north, based on the same footprints.
const vicinity=textureCanvas(768,1024,(g,W,H)=>{
 g.fillStyle='#edede7';g.fillRect(0,0,W,H)
 g.save();g.beginPath();g.rect(23,144,722,734);g.clip();g.translate(382,515);g.scale(1.94,1.94)
 const draw=P=>{g.beginPath();for(const [x,z] of P)g.lineTo(x,z);g.closePath()}
 g.fillStyle='#c7d0d0';g.fillRect(-201,-200,402,400)
 g.fillStyle='#f7f6f0';for(let P of walks){draw(P);g.fill()}
 g.fillStyle='#9fa8ae';for(let b of data.buildings){draw(b.p);g.fill()}
 g.fillStyle='#b6cca3';g.beginPath();g.arc(.6,-1.1,46,0,TAU);g.fill()
 g.fillStyle='#eceada';g.beginPath();g.arc(.6,-1.1,13,0,TAU);g.fill()
 g.strokeStyle='#95575a';g.lineWidth=1.7;g.setLineDash([4,3]);g.beginPath()
 for(let [x,z] of data.tram)g.lineTo(x,z);g.stroke()
 g.restore();g.fillStyle='#184057';g.fillRect(0,0,W,126)
 g.fillStyle='white';g.font='bold 41px Arial';g.fillText('ПЛОЩАДЬ КАЛИНИНА',33,62)
 g.font='26px Arial';g.fillText('Схема района',34,102)
 g.fillStyle='#163245';g.font='bold 22px Arial'
 for(let [t,x,y,a] of [['Красный проспект',397,687,1.404],['Красный проспект',323,191,1.403],['ул. Дуси Ковальчук',503,429,-.57],['ул. Дуси Ковальчук',71,725,-.56],['пл. Калинина',306,539],['Дом-книжка',450,314]]){
 g.save();g.translate(x,y);g.rotate(a||0);g.lineWidth=5;g.strokeStyle='#ffffffcf';g.strokeText(t,0,0);g.fillText(t,0,0);g.restore()
 }
 for(let [x,y] of [[490,658],[245,374],[54,943]]){
 g.fillStyle='#bd3135';g.beginPath();g.arc(x,y,22,0,TAU);g.fill();g.fillStyle='white';g.font='bold 26px Arial';g.fillText('М',x-11,y+9)
 }
 g.fillStyle='#183b50';g.font='bold 29px Arial';g.fillText('Заельцовская',91,953)
 g.fillRect(536,942,194,4);g.fillRect(536,929,4,17);g.fillRect(726,929,4,17);g.font='21px Arial';g.fillText('100 м',609,929)
 g.font='17px Arial';g.fillText('© Участники OpenStreetMap    •    ODbL',34,1003)
})
