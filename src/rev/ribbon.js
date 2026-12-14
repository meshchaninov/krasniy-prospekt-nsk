// A simulated display cycle derived from the city opening photographs.
let civic=textureCanvas(2048,540,(g,w,h)=>{
 let red=g.createLinearGradient(0,h,w,0);red.addColorStop(0,'#95141b');red.addColorStop(.54,'#da2030');red.addColorStop(1,'#95141b')
 g.fillStyle=red;g.fillRect(0,0,w,h);g.fillStyle='#f6f4ec';g.font='bold 110px Arial'
 g.fillText('НОВОСИБИРСК — ГОРОД',578,240,1377);g.fillText('ТРУДОВОЙ ДОБЛЕСТИ',578,376,1377)
 g.translate(307,270)
 for(let j=-2;j<=2;j++){
 g.lineWidth=15;g.strokeStyle=j%2?'#ffac49':'#29262a'
 g.beginPath();g.moveTo(-295,-330+j*25);g.bezierCurveTo(171,50+j*25,-203,74+j*25,210,312+j*25);g.stroke()
 }
 g.fillStyle='#eee9da';g.beginPath();g.moveTo(0,-218);g.lineTo(18,-140);g.lineTo(18,120);g.lineTo(-18,120);g.lineTo(-18,-140);g.fill()
 for(let side of [-1,1]){
 g.save();g.scale(side,1)
 for(let j=0;j<22;j++){
 let a=-1.14+j*.117;g.save();g.translate(168*cos(a),168*sin(a));g.rotate(a+.83)
 g.beginPath();g.ellipse(0,0,21,7,0,0,TAU);g.fill();g.restore()
 }g.restore()}
 g.strokeStyle='#fff';g.lineWidth=6;g.beginPath()
 for(let i=0;i<=10;i++){let a=i*PI/5,r=i%2?24:52;g.lineTo(r*sin(a),98-r*cos(a))}
 g.fillStyle='#ac1c22';g.fill();g.stroke()
})
for(const led of [memorial,tex.labour,civic]){led.wrapS=T.RepeatWrapping;led.repeat.set(3,1)}
const ledSlides=[civic,memorial,tex.labour],ledMix={value:0},otherImage={value:memorial}
const display=standard(0x3d4146,.52,.145,{map:civic,emissiveMap:civic,emissive:0xffffff,emissiveIntensity:.987})
display.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{otherImage,ledMix})
 s.fragmentShader='uniform sampler2D otherImage; uniform float ledMix;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
 vec2 st=vEmissiveMapUv;
 vec3 led=mix(texture2D(emissiveMap,st).rgb,texture2D(otherImage,st).rgb,ledMix);
 vec2 px=st*vec2(1280.,320.);
 float dotMask=1.-smoothstep(.34,.5,length(fract(px)-.5));
 float grid=mix(dotMask,.69,smoothstep(.16,.71,fwidth(px.x)));
 vec2 join=abs(fract(st*vec2(20.,5.))-.5);
 totalEmissiveRadiance*=led*(.51+.87*grid)*(1.-.42*smoothstep(.483,.499,max(join.x,join.y))*(1.-smoothstep(.011,.083,fwidth(st.x)*20.)));
 `)
}
function changeScreen(t){
 let k=floor(t/10)%3
 display.emissiveMap=display.map=ledSlides[k]
 otherImage.value=ledSlides[(k+1)%3];ledMix.value=T.MathUtils.smoothstep(t%10,8.8,9.997)
}
const circleLED=drum(5.20,5.20,7.0,2.86,display)
circleLED.rotation.y=-1.884
drum(4.91,5.19,8.478,.042,granite)

