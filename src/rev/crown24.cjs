{
 sub('const radius=n?.319:.363','const radius=n?.351:.396')
 sub('     const age={phase:n?',read('shoot24.js')+'\n     const age={phase:n?')
 // Off-center crown. Keep lower elbows over the path high enough to
 // walk under. A denser skirt follows the side facing the traffic.
 sub('       const base=axis(y),reach=[3.08,3.51,2.88,1.84][tier]*R(.79,1.15)*(n?.921:1)',`       const out24=max(0.,-sin(a)),shade24=sin(a*2.98+tier+1.39*n)
       const fan24=.973+.116*shade24+.163*out24-.049*n
       const base=axis(y),reach=[3.61,3.74,3.11,1.77][tier]*R(.811,1.195)*(n?.932:1)*fan24`)
 sub('const rise=[1.17,2.14,2.68,3.05][tier]*R(.82,1.174)-.42*n','const rise=[.89,2.21,2.71,2.93][tier]*R(.82,1.174)-.35*n+.316*shade24')
 sub('const up=rise*t+sin(t*PI)*(.546-.112*tier)+R(-.07,.074)','const up=rise*t+sin(t*PI)*(.602-.105*tier)+R(-.091,.094)-t*t*out24*(tier?.19:.36)')
 sub('const len=R(.58,1.14),lift=tier===0?R(-.313,.46):R(-.18,.821)','const len=R(.63,1.26),lift=tier===0?R(-.491,.35):R(-.213,.821)')
 sub('tip.y=max(2.998+.1*cos(4*a),tip.y)','tip.y=max(2.717+.148*cos(4*a),tip.y)')
 sub('const floorY=2.437+.119*cos(3.66*leaves.p[k]+1.71*leaves.p[k+2])','const floorY=2.265+.164*cos(3.11*leaves.p[k]+1.296*leaves.p[k+2])+.093*sin(.68*leaves.p[k+2])')
 // Simulate skylight occlusion through the middle of the crown and
 // late lighter growth at the tips. Alternate lit and dry twigs.
 sub('const brightness=(dark?.593:.701)*(.63+.69*depth)*R(.86,1.21)',`const gap24=.591+.197*cos(end.x*2.61+end.z*1.39)+.258*sin(end.y*3.721+end.z)
       const brightness=(dark?.542:.705)*(.44+.94*depth)*R(.76,1.26)*(.635+.44*gap24)`)
 sub('const tone=color(brightness*R(.96,1.07),brightness,brightness*R(.79,.91))','const tone=color(brightness*R(1.06,1.31),brightness*.976,brightness*R(.669,.896))')
 sub('const l=R(.265,.426)*(lod?1.49:1)','const l=R(.244,.376)*(lod?1.49:1)')
 sub('const count=lod?5:11','const count=lod?4:7')
 sub('      return [barkMesh.geo(),leaves.geo()]','      if(lod<2)spray24(barkMesh,leaves,lod)\n      return [barkMesh.geo(),leaves.geo()]')
 // The original static duplicate sprites can now be reduced in favour
 // of attached shoots. Keep the random stream isolated from other beds.
 sub('       stem(sprays,I(1,2)+4*I(0,1),q,H(b,R(-.23,1.6)).normalize(),H(b+PI/2),l,l*.79,',`       const fan24=I(1,2)+4*I(0,1)
       stem(i%4===0?sprays:unused24,fan24,q,H(b,R(-.23,1.6)).normalize(),H(b+PI/2),l,l*.79,`)
 sub('   const mother=trees.find','   const unused24=new Shape()\n   const mother=trees.find')
}
