{
 sub('emit(p,q,isPalm?.07:j===3?.67:.37)',`emit(p,q,isPalm?.07:j===3?.67:.37)
     profileUV[profileUV.length-3]=m/n+(isPalm&&(phone||side===-1)?.5:0)
     profileUV[profileUV.length-2]=j/(count-1)+(isPalm?2:0)`)
 sub('let [p,c]=nailPos[j];emit(p,c,-.31,-1.17)',`let [p,c]=nailPos[j];emit(p,c,-.31,-1.17)
    profileUV[profileUV.length-3]=.5*(j%3)
    profileUV[profileUV.length-2]=.5*floor(j/3)`)
 sub('const r=rows[j][3]*palmScale,h=(rows[j][4]||rows[j][3]*.95)*palmScale',`const shaft=isPalm||thumb||phone||carry?1:[1,.98,.955,.941,1.032,.943,1.013,.983,.98,1][j]
    const r=rows[j][3]*palmScale*shaft,h=(rows[j][4]||rows[j][3]*.95)*palmScale*shaft`)
 sub('if(photo.z< -2.02 && photo.z> -2.06){',read('dermis21.glsl.js')+'\n if(photo.z< -2.02 && photo.z> -2.06){')
}
