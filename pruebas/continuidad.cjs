;(async()=>{
 const {b,p}=await require('./o.cjs')(960,540)
 try{
 console.log(await p.evaluate(()=>{
  window.requestAnimationFrame=()=>{};muted=true;playing=true;renderDt=1/60;guided=false
  const log=[]
  function check(ok,msg){if(!ok)throw Error(msg+' · '+chapter+' / '+api?.step+' / '+phase)}
  function pose(){
   hero.root.rotation.y=.24;yawPitch.a=.73;yawPitch.e=.28;cam.position.set(1,3,2);return controlPose()
  }
  function same(v,label,camera=true){
   const end=controlPose()
   for(const k of ['x','z','facing','look','pitch','zoom'])check(Math.abs(end[k]-v[k])<.0001,label+' '+k+' '+v[k]+' → '+end[k])
   if(camera)for(const k of ['view','rotation'])check(end[k].every((c,i)=>Math.abs(c-v[k][i])<.0001),label+' '+k)
   log.push(label)
  }
  function stand(back,offset){
   const z=region.zOf(stepNow().u-back);putOnGround(region.path(z)+offset,z);api.together=6
   return pose()
  }
  launch(4,{step:1,seen:true})
  let v=stand(1.7,.4);velocity.set(.35,0,-2)
  region.travel(1/60,2)
  check(!film&&api.step===2,'Meta de paso')
  same(v,'Paso sin giro')
  check(velocity.x===.35&&velocity.z===-2,'Velocidad')
  v=stand(2.2,-.63);region.travel(1/60,0)
  check(!!film?.saved,'Parada')
  const d=JSON.parse(localStorage.getItem(storeKey))
  renderMontage(.03);endIntro();same(v,'Parada y escena omitida')
  launch(d.chapter,d);check(!!film,'Reanudar')
  renderMontage(.03);endIntro();same(v,'Recarga durante la escena')
  for(let n of [1,12]){
   launch(n,{step:1,seen:true});v=pose();advance()
   check(!!film?.saved,'Escena intermedia')
   renderMontage(.03);endIntro();same(v,'Puente del capítulo interno '+n)
  }
  for(let [n,i,z,name,next] of [[10,15,-32,'base',2],[10,11,-3.18,'walls',16],[13,20,-36,'wings',21]]){
   launch(n,{phase:i,hero:[.13,z,pi],cart:[7.6,5.13,.42],placed:i===15?0:7,invites:63})
   v=pose();playFilm(name);stepFilm(.03);endFilm()
   check(!film&&phase===next,'Etapa posterior a '+name)
   same(v,'Escena '+name)
  }
  return log
 }))
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
