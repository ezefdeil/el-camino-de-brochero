;(async()=>{
 const {p,b}=await require('./o.cjs')(395,755,true)
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 try{
 await p.evaluate(()=>{
  window.requestAnimationFrame=()=>{};playing=true;muted=true;$('enter').hidden=true;$('ui').hidden=false
  const g=gauge;gauge=(...args)=>{window.gg=args;g(...args)}
  window.finish=()=>{let filmNow=film;while(film&&film===filmNow){silence();renderMontage(.02);film.t=100;renderMontage(.02)}}
  window.playUntil=()=>{
   let a=api,n=chapter,k=a.step,s=stepNow(),r=region,i=0,choice=false
   let keys=x=>{if(x>.008)held.add('KeyD');if(x<-.008)held.add('KeyA')}
   while(i++<6800&&a===api&&k===a.step&&!film){
    held.clear()
    if(routeError)throw Error('Ruta '+routeError)
    if(a.mode==='timing'){let j=a.aimJob,i=j.hits.indexOf(false); if(i!==-1){if(Math.abs(j.goal-i)>.022)keys(i-j.goal);pushRegion(!j.letGo&&Math.abs(j.x-i)<.17)}else pushRegion(false)}
    if(a.mode==='lift')pushRegion(a.force<.7)
    if(a.mode==='tension')pushRegion(a.force<.53)
    if(a.mode==='balance')keys(.5-a.force)
    if(a.mode==='custom'&&n===6)keys(1)
    if(a.mode==='custom'&&n===8&&window.gg){held.add('KeyW');let [,v,l,r]=window.gg;let c=(l+r)/2;if(Math.abs(c-v)>.025)keys(c-v)}
    if(a.mode==='canopy'){keys(-a.roll-a.speedRoll*.38);pushRegion(true)}
    if(a.mode==='seal'){keys(-a.aim);if(Math.abs(a.aim)<.014)pushRegion(true)}
    if(n===1&&k===3){held.add('KeyW');pushRegion(!!(a.gust||a.out||a.arrived))}
    if(n===2){if(!a.courtyard)choosePassage(1);held.add('KeyW')}
    if(r.trail&&s.travel){
     let t=a.pilot,left=s.u-r.station(heroPos.z),x=heroPos.x
     if(t?.wait){choosePassage(t.wait==='choice'?window.side:0);choice=true}
     if(t?.active){
      held.add('KeyW')
      if(n===4&&a.cooldown<=0&&left<3)pushRegion(true)
      if(s.kind==='scree'||n===3)pushRegion(true)
      if(s.kind==='wind'||s.kind==='fog'||s.kind==='river'){
       let dx=x-(s.kind==='river'&&left<10?r.axis(s.u):r.path(heroPos.z))
       if(Math.abs(dx)>.035)keys(-dx)
      }
     }
    }
    regionalTick(1/60)
   }
   if(i>=6800)throw Error('Bloqueo '+JSON.stringify({n,k,mode:a.mode,at:heroPos.toArray(),dest:s.at,pilot:a.pilot,group:a.together,passed:a.passed,progress:a.progress,state:stageTag,seg:passage?.idx,nodes:passage?.line?.length,tip:$('pulse').innerText}))
   const out=[k,s.kind||s.title,Math.round(i/6)/10,choice?'acción':'']
   if(film&&film.after!=='end')finish()
   return out
  }
 })
 let args=process.argv.slice(2).map(Number)
 for(let n of args.length?args:[1,2,5,6,7,8,9,11,12,3,4]){
  let path=await p.evaluate(n=>{
   window.side=n===4?-1:1
   launch(n);if(n===9)endFilm()
   finish();if(film)throw Error('Inicio '+n)
   if(region.trail&&Math.abs(region.actual-1304)>1)throw Error('Distancia')
   return api.route
  },n)
  let log=[]
  for(let step of path){
    let r=await p.evaluate(()=>playUntil());if(r[0]!==step)throw Error('Orden '+n+' '+r)
    log.push(r.slice(1).join(' '))
  }
  const end=await p.evaluate(()=>{let ok=film?.after==='end';finish();return ok})
  if(!end)throw Error('Fin '+n)
  console.log(n,log.join(', '))
 }
 if(errors.length)throw Error(errors.join('; '))
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
