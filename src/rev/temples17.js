    // Blend both UV islands onto the same skin at the mandibular angle.
    // Only separate the texture samples where the modeled helix covers them.
    let jaw=step(r,72,91),backdrop=step(-f,.19,.96)
    let weight=(1-step(f,.31,.766))*(1-.31*backdrop)*(1-step(-f,.702,1))
    let pierced17=identity===1||identity===6||identity===9
    let pull=step(r,34,45)*(1-step(r,pierced17?74.1:68.7,pierced17?81.7:75.13))
    let cheek=back?max(profileX,ear+28):min(profileX,ear-30)
    profileX+=(cheek-profileX)*pull
    let behind=step(-f,.065,.68)
    let edge=ear+47-(22+max(0,ear-nape)*.55)*jaw
    profileX=clamp(profileX,eye+17-10*jaw,edge)
    profileY+=step(r,55,67)*(1-step(r,69,79))*8.65*(1-step(abs(f),.13,.5))
    profile(profileX,min(chin-3,profileY-3.7*jaw*(1-behind)),weight)
