{
 // A tiny elbow curve eliminates the right angle in shoots growing out of
 // mature bark. Preserve the points where smaller shoots actually emerge.
 sub('cut([base,knee,end],[.019,.012,.0034],2)',`cut([base,base.clone().lerp(knee,.686),knee.clone().lerp(base,.083).lerp(end,.047),knee.clone().lerp(end,.137),end],[.019,.014,.012,.011,.0034],2)`)
 sub('limb(wood,[root,knee,tip],[.019,.011,.003],2,0,false,habits[1])',`if(i%4===0)limb(wood,[root,root.clone().lerp(knee,.691),knee.clone().lerp(root,.086).lerp(tip,.058),knee.clone().lerp(tip,.211),tip],[.016,.012,.011,.008,.0028],2,0,false,habits[1])`)
 sub('const trim=chip?.0008:broken?.0065:.0018','const trim=chip?.0008:broken?.00325:.0018')
 sub('const depth=pick(.001,.019)+max(0,1-6*abs(f-breakAt))*pick(.025,.052)','const depth=pick(.001,.012)+max(0,1-6*abs(f-breakAt))*pick(.01,.031)')
}
