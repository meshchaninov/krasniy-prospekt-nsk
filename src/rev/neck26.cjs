{
// The cranial atlas stops at the jaw. Use each person's remaining lower
// border for throat colour, keeping the existing profile around the ears.
// The two projected islands share a continuous lighting field.
sub(" if(region==='body'&&bone===0){\n   // A long coat",` if(region==='neck'){
   // The paired tendons descend from behind each ear toward the sternum.
   // The cartilage at the centre is independent of that pair.
   const q=py-top-(i===6?81:92),h=step(q,-14,33)
   const band=exp(-48*(abs(d)-.906+.549*h)**2)
   const hollow=exp(-53*(abs(d)-.787+.569*h)**2)
   const throat=exp(-19*d*d-.041*(q-9)**2)
   const base=step(py,118,143)
   let relief=step(q,-24,-6)*(1-step(py,133,148))*
       (step(f,-.23,.18)*(1.134*band-.694*hollow)+(girl?.644:1.85)*throat*max(f,0))
   relief+=.463*base*abs(d)-1.32*base*max(0,f)**6
   xx+=relief*d
   zz+=relief*f+.39*h
 }
 if(region==='body'&&bone===0){
   // A long coat`)
swap("   let c=.589+.22*step(py,top+78,top+98)", " }else if(region==='strap23')",`   const q=py-top-(i===6?81:92),height=step(q,-7,26)
   const jaw=faceCoordinates[identity][4],mid=faceCoordinates[identity][0]
   const border=(1+floor(identity/4))*313.5-5
   const y=jaw+3+(border-jaw-3)*height
   const side=step(abs(d),.448,.94)
   const fringe=[3,7,11,15].includes(identity)
   let X=ear-(fringe?29:7)-(fringe?14:32)*f+3*height
   let Y=chin-13+height*24+2.74*abs(d)
   profile(X,Y,.32+.384*side)
   // Keep articulation and skin relief in rest-space through the stride.
   uv[uv.length-2]=d
   uv[uv.length-1]=q
   photoUV.push((mid+d*49)/1254,1-y/1254,-1.234,[2,4,6,10,14].includes(identity)?1:.42)`)
// The nuchal slope belongs at the back of the skull. The last two
// rings taper under the jaw inside the throat. Carrying the slope to
// those rings previously projected a dark triangle through the neck.
sub("zz+=max(0,v-59)*.40*(1-step(f,-.59,.074))",
    "zz+=max(0,v-59)*.40*(1-step(f,-.59,.074))*(1-step(v,83,96))")
// Existing rows jump over the thyroid cartilage for several neck lengths.
swap(' surface([[166,30,29,0,-3,.62]', ' let s=i===6? .88:1',` const throat26=[[166,30,29,0,-3,.62],[153,27,26,0,-4,.72],[143,24,24,0,-4,.89],[135,22,22,0,-4,.96],[125,20.8,21,0,-4],[117,20,20,0,-4],[107,20.2,20,0,-4,.94],[96,20.8,21,0,-4,.87],[83,21,22,0,-4,.80]]
 const rings26=[]
 throat26.forEach((row,j)=>{
  if(j>1){
   const prev=throat26[j-1]
   for(let d of [1/3,2/3])rings26.push(row.map((x,l)=>(prev[l]??1)*(1-d)+(x??1)*d))
  }
  rings26.push(row)
 })
 surface(rings26,2,'neck',1,20)`)
sub("if(region==='face')simpler8(range8,start,steps,rows.length)","if(region==='face'||region==='neck')simpler8(range8,start,steps,rows.length)")
swap('   let tendon=exp(-((abs(d)-.59+', " if(region==='body')shadow*=",`   const q=py-top-(i===6?81:92),front=step(f,-.73,.932)
   const jaw=1-step(q,-9+10*front,7+14*front)
   const collar=step(py,(i===6?132:116)+13*front,(i===6?148:136)+9*front)
   const nape=1-step(f,-.88,.086)
   shadow*=(1.-(.354+.21*front)*jaw)*(1-.42*collar)*(1-.158*nape)
 }
`)
sub(' if(portraitSide.z>.00001){',` if(abs(photo.z+1.234)<.001){
   vec2 skin26=vMapUv;
   float wrap26=skin26.x;
   float q26=skin26.y;
   vec3 throat26=texture2D(features,photo.xy).rgb;
   vec3 side26=texture2D(profileAtlas,portraitSide.xy).rgb;
   diffuseColor.rgb=mix(throat26*vec3(1.217,1.193,1.172),side26,portraitSide.z);
   // Small horizontal folds follow the larynx, with a narrow lit edge.
   float t26=q26+3.3*wrap26*wrap26+.43*sin(wrap26*7.+.3*q26);
   float d26=abs(t26-12.3)<abs(t26-18.7)?t26-12.3:t26-18.7;
   float grain26=fract(52.982*fract(dot(floor(skin26*vec2(91.,4.4)),vec2(.06711056,.00583715))))-.5;
   float fine26=1.-smoothstep(.25,1.4,fwidth(t26));
   float crease26=.064*exp(-1.83*(d26-.61)*(d26-.61))-.153*exp(-2.53*d26*d26);
   diffuseColor.rgb*=1.+fine26*(.088*grain26+photo.w*crease26*(1.-wrap26*wrap26));
 }else if(portraitSide.z>.00001){`)
sub(' if(photo.z>0.)roughnessFactor=.651-.189*eyeGloss11;',` if(photo.z>0.)roughnessFactor=.651-.189*eyeGloss11;
 if(abs(photo.z+1.234)<.001)roughnessFactor=.722;`)
// Tailoring. Back out the printed hardware from the strips of cloth
// beneath each new slider. Reuse the atlas, dye and animation weights.
sub('let [x,y,d,light=1,color]=fn(l/n,j/m),[h,z,a,b]=point(x,y)',`let [x,y,d,light=1,color,shift26=0]=fn(l/n,j/m),[h,z,a,b]=point(x,y)
    a+=shift26/(alt?1536:2172)`)
swap('   seam(xa,xb,zip,belt-5,6.5,1.56)', '  if([0,7,8,9].includes(identity)){',read('neck26.js'))
sub("cloth.customProgramCacheKey=()=>'tailoring23'","cloth.customProgramCacheKey=()=>'tailoring26'")
}
