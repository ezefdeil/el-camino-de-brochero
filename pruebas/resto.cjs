(async()=>{let {b,p,pic}=await require('./o.cjs')(960,540);try{
await p.locator('#begin').click()
console.log(await p.evaluate(()=>{
 guided=false;muted=true;silence();let logs=[]
 const g=gauge;gauge=(...args)=>{window.gg=args;g(...args)}
 const keys=x=>{if(x>0)held.add('KeyD');if(x<0)held.add('KeyA')}
 const pos=(x,z)=>heroPos.set(x,heightAt(x,z),z)
 for(let n of [1,2,5,6,7,8,9,11,12]){
  try{
   launch(n)
   if(n===9)endFilm()
   const finish=()=>{while(film?.seq&&chapter===n){let f=film;renderMontage(.016);f.t=100;renderMontage(.016);if(f!==film)break}}
   finish()
   if(!region||film)throw Error('opening failed '+film?.name)
   let steps=[...api.route]
   for(let k of steps){
    let a=api;held.clear()
    if(k!==a.step)throw Error('wrong order '+a.step)

    let update=(x,z)=>{let d=Math.hypot(heroPos.x-x,heroPos.z-z);if(d>.16){yawPitch.a=Math.atan2(heroPos.x-x,heroPos.z-z);held.add('KeyW')}}
    if(!a.mode&&!stepNow().travel){
      let j=0;while(distance(heroPos,destination())>(stepNow().radius||2)*.82&&j++<950){
        held.clear();update(...stepNow().at);regionalTick(1/60)
      }
      if(j>=950)throw Error('walk failed '+k+' at '+heroPos.toArray())
      held.clear();interact()
    }
    for(let i=0;i<1450&&a.step===k&&!film;i++){
     held.clear()
     if(stepNow().travel){

      if(n===3&&k===3){update(region.path(-26)-.37,-28.1);pushRegion(true)}
      else if(n===2){update(k===4?15:-15,1)}
      else if(n===3&&k===4&&distance(heroPos,destination())<1.8){}
      else if(n===4&&k===2)update(11,-8)
      else{update(...stepNow().at)}
      if(n===4&&i%120===0)pushRegion(true)
      if(n===1&&k===3){pushRegion(!!(a.gust||a.out||a.arrived))}
     }
     if(a.mode==='timing'){let j=a.aimJob,i=j.hits.indexOf(false); if(i!==-1){if(Math.abs(j.goal-i)>.022)keys(i-j.goal);pushRegion(!j.letGo&&Math.abs(j.x-i)<.17)}else pushRegion(false)}
     if(a.mode==='lift')pushRegion(a.force<.7)
     if(a.mode==='tension')pushRegion(a.force<.53)
     if(a.mode==='balance')keys(.5-a.force)
     if(a.mode==='custom'&&n===6)keys(1)
     if(a.mode==='custom'&&n===8&&window.gg){held.add('KeyW');let [,v,l,r]=window.gg;let c=(l+r)/2;if(Math.abs(c-v)>.025)keys(c-v)}
     if(a.mode==='canopy'){keys(-a.roll-a.speedRoll*.38);pushRegion(true)}
     if(a.mode==='seal'){keys(-a.aim);if(Math.abs(a.aim)<.014)pushRegion(true)}
     regionalTick(1/60)
     if(a.camera)a.camera(.016)
    }
    if(!film&&a.step===k)throw Error('stuck '+k+' '+a.mode+' '+[a.progress,a.force,a.roll,heroPos.x,heroPos.z,a.together])
    if(film)finish()
   }
   logs.push([n,steps,chapter,film?.name])
   if(n===9||n===12){endFilm();logs.push([phase,chapter,film?.name])}
  }catch(e){logs.push([n,String(e),e.stack.slice(0,250)])}
 }
 return logs
}))
}finally{await b.close()}})()
