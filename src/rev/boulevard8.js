 // Foot traffic changes direction at the ends of the commercial block.
 // The inner pair walks together and looks toward the other person on occasion.
 const promenade=[[92.67,-37.7],[93.91,-29.2],[94.41,-20.71],[94.51,-8.78],[95.09,3],[95.32,13.71],[96.21,24.93],[97.65,32.71]]
 const promenadeB=[[96.2,-38.3],[96.37,-32.8],[97.73,-24.7],[97.69,-12.64],[98.71,2],[99.84,17.23],[99.71,25.19]]
 const companion=(a,b)=>{a.partner=b;b.partner=a}
 for(const [model,path,start,v] of [[5,promenade,.074,1.291],[7,promenade,.074,1.291],[1,promenade,1.514,1.38],[4,promenadeB,.263,1.29],[3,promenadeB,1.786,1.448],[6,promenadeB,.66,1.14]]){
  add(model,path,start,v)
 }
 const pairStart=citizens.length-6
 citizens[pairStart].lateral=-.465;citizens[pairStart+1].lateral=.465
 companion(citizens[pairStart],citizens[pairStart+1])
 companion(citizens[18],citizens[19]);companion(citizens[21],citizens[22])
 for(const [i,x,z,a] of [[3,93.12,-12.64,1.16],[7,93.89,-12.24,-1.81],[0,98.32,-23.195,-1.49],[5,93.2,3.54,-1.23],[4,92.47,2.74,.9]])add(i,[[x,z]],0,0,a)
 companion(citizens[pairStart+6],citizens[pairStart+7])
 companion(citizens[26],citizens[pairStart+8])
 companion(citizens[pairStart+9],citizens[pairStart+10])
 // The restaurant is approached past the planting strip, clear of the tables.
 add(2,[[-105.64,4.65],[-106.34,19],[-106.89,25.8],[-109.94,30.13],[-111.62,30.75]],.345,1.23)
 add(6,[[-99.8,41.5],[-103.33,36.4],[-107,31],[-106.35,26],[-106.43,18]],1.27,1.31)
 add(1,[[-110.5,28.8]],0,0,-2.41)
 add(4,[[-111.23,28.17]],0,0,.791)
 companion(citizens.at(-1),citizens.at(-2))
