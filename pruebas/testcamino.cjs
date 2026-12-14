(async()=>{let {p,b,pic}=await require('./o.cjs')(915,550)
try{
p.setDefaultTimeout(40000)
await p.locator('#pick').selectOption('3');await p.locator('#begin').click()
await p.evaluate(()=>{guided=false;muted=true;silence();window.requestAnimationFrame=()=>{}})
for(let n of [3,4]){
 console.log('cap',n)
 await p.evaluate(n=>{launch(n);endIntro()},n)
 for(let i=0;i<12;i++){
 const r=await p.evaluate(()=>{let st=api.step,j=0,seg=stepNow(),dt=1/60
 let road=region, guide=false
 while(api.step===st&&!film&&j++<12500){
  held.clear()
  if(api.mode==='balance'){
   let mid=.52+.088*Math.sin(time*1.71)
   if(api.force<mid-.012)held.add('KeyD')
   if(api.force>mid+.012)held.add('KeyA')
  }else{
   let u=road.station(heroPos.z),left=seg.u-u
   if(!guide&&left>54){interact();guide=true}
   if(!api.marching){
    if(chapter===4&&api.cooldown===0&&left<13)pushPower(true)
    if(chapter===3&&['river','wind','fork'].includes(seg.kind))pushPower(true)
    let dest=Math.min(u+2,seg.u+(seg.kind==='river'?3.2:0)),xx=road.axis(dest)
    if(seg.kind!=='river')xx=road.path(road.zOf(dest))
    let zz=road.zOf(dest)
    if(Math.hypot(xx-heroPos.x,zz-heroPos.z)>.28){
     yawPitch.a=Math.atan2(heroPos.x-xx,heroPos.z-zz);held.add('KeyW')
    }
   }
  }
  regionalTick(dt)
 }
 let info=[seg.title,st,api.step,j,film?.after,road.progress(road.station(heroPos.z)),heroPos.x,heroPos.z,seg.u,api.together,api.mode,api.rate,api.marching]
 if(film&&film.after==='play'){renderMontage(.1);endIntro()}
 return info})
 console.log(JSON.stringify(r))
 if(r[3]>=12500)throw Error('Sin avance en '+r[0])
 if(r[4]==='end'){await p.evaluate(()=>{renderMontage(.04);endIntro()});break}
 }
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})
