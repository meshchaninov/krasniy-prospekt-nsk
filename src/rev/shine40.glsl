if(lamps40>.001){
   vec3 streetRay40=reflect(-eye17,micro17);
   float streak40=0.;
   float size40=.019+.026*(1.-filmLayer);
   for(int i40=0;i40<16;i40++){
    vec3 lightDir40=normalize(vec3(wetLights40[i40].x-worldP.x,12.1-worldP.y,wetLights40[i40].y-worldP.z));
    vec3 error40=(streetRay40-lightDir40)*vec3(1.,.27,1.);
    float k40=1./(1.+dot(error40,error40)/(size40*size40));
    streak40+=k40*k40;
   }
   light17+=vec3(1.,.69,.39)*lamps40*streak40*(.067+.175*wetting+.27*filmLayer+.46*puddle);
  }
