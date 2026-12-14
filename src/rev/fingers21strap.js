  }else if(restPack===side){
   // A flatter grasp than the one on round bag handles. Roll the last
   // knuckle around the inside edge and oppose the thumb behind the strap.
   digit([[0,14,0,22,28],[0,-7,1,21,27],[1,-29,5,19,30],[3,-43,8,18,33],[7,-55,11,15,35],[8,-65,12,11,32],[8,-73,13,7,26]],true)
   for(let j=0;j<4;j++){
    const z=[37.7,20.9,4,-12][j],r=[.975,1.028,.953,.83][j],end=[99,104,102,95][j]
    const reach=end-67,fan=[3,1,-.4,-3.9][j],bend=1+.94*j
    digit([[6,-50,z*.86+2,10.7],[9,-62,z,9.78],[10,-73,z+.23*fan,9.05],
      [9,-67-.54*reach,z+.56*fan,8.51],[6,-end+4,z+.86*fan,8.02],[-1,-end,z+fan,7.92],
      [-11,-end-1,z+fan,7.34],[-18-bend,-end+1,z+fan,6.72],[-24-bend,-end+6,z+fan,5.17],
      [-27-bend,-end+14,z+fan,.91]].map(([x,y,z,h])=>[x,y,z,h*r]))
   }
   digit([[-5,-26,14,15],[-9,-37,29,14],[-15,-45,37,12.1],[-20,-52,41,11.3],[-25,-61,44,10.2],[-29,-68,44,9.08],[-31,-77,43,8.67],[-33,-82,41,6.12],[-34,-87,38,.96]],false,true,true)
