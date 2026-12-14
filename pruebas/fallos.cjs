const assert=require('node:assert/strict')
;(async()=>{
 const {p,b}=await require('./o.cjs')(393,754,true),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 try{
 await p.evaluate(()=>{window.requestAnimationFrame=()=>{};localStorage.setItem(storeKey,'{"chapter":6,"step":3}');muted=true})
 assert.equal(await p.locator('#pick option[value="102"]').count(),0)
 await p.locator('#pick').selectOption('10')
 await p.locator('#begin').tap()
 const shots=process.argv.includes('--shots')
 const snap=async name=>{if(shots){await p.evaluate(()=>{renderer.render(scene,cam);renderer.getContext().finish()});await p.screenshot({path:__dirname+'/'+name+'.jpg',quality:90})}}
 await p.evaluate(()=>{
  silence();window.requestAnimationFrame=()=>{};muted=true;renderDt=1/60
  window.req=(ok,msg)=>{if(!ok)throw Error(msg+' '+[phase,mode,placed,clinch,plankCount,setback?.kind])}
  window.sim=(n,axis=0)=>{
   if(axis>0)held.add('KeyD');if(axis<0)held.add('KeyA')
   for(let i=0;i<n;i++){tick(1/60);renderCam();stageView(1/60);updateUI()}
   held.clear()
  }
  window.fixStone=()=>{sim(23);for(let j=0;j<250&&Math.abs(lever-.5)>.04;j++)sim(1,lever<.5?1:-1)
   pushPower(true);pushPower(false)}
  window.prepare=(i,task=stages[i][4])=>{
   launch(10,{hero:[task[0],task[1],pi],cart:[5,-.81,.42],phase:i,invites:63,placed:i>=16?7:0})
   doAct();sim(27)
  }
  window.finishFall=()=>{
   req(!!setback,'No se inició la caída')
   let v=heroPos.clone(),s=setback
   doAct();pushPower(true);pushPower(false)
   req(setback===s,'El control interrumpió la caída')
   sim(Math.ceil((s.duration-s.t)*60)+3)
   req(!setback&&!film&&Math.abs(velocity.length())<.001,'No terminó la caída')
   req(distance(v,heroPos)<.01,'Se movió Brochero')
   req(!scene.children.includes(s.debris)&&$('setback').hidden,'Quedaron restos')
  }
  launch(10,{phase:9,invites:63,hero:[0,-3.18,pi],cart:[5,-.81,.42],yaw:0});beginWork('guide');req(phase===9&&mode==='guide','Arco de campaña')
  sim(28)
  for(let i=1;i<=5;i++){fixStone();req(placed===i,'Piedra')}
  sim(24)
 })
 await snap('listo')
 await p.locator('#power').tap()
 await p.evaluate(()=>{req(touchMode,'Controles táctiles');req(setback?.parts.length===12,'Piezas del arco');sim(45);req(arch.every(a=>!a.visible),'Se ve el arco detrás de la caída')})
 await snap('caida')
 await p.evaluate(()=>{sim(39);req(setback.parts.some(x=>x.hit),'Sin impactos');req(setback.parts.every(x=>Number.isFinite(x.m.position.y)),'Altura inválida')})
 await snap('suelo')
 await p.evaluate(()=>{finishFall();req(phase===9&&placed===0&&perfect===0&&mode==='guide','Reintento');req(arch.filter(x=>x.visible).length===7,'Base del arco');sim(22)})
 await snap('otra')
 console.log(await p.evaluate(()=>{
  for(let i=0;i<6;i++)fixStone()
  req(mode==='key'&&placed===6,'Clave')
  sim(25);pushPower(true);sim(49);pushPower(false);req(clinch===1,'Primer ajuste')
  sim(20);pushPower(true);sim(71);pushPower(false)
  req(setback?.parts.length===13,'Clave fallida')
  finishFall();req(phase===9&&placed===0&&clinch===0,'Rearmar')
  for(let i=0;i<6;i++)fixStone()
  for(let i=0;i<2;i++){sim(26);pushPower(true);sim(51);pushPower(false)}
  req(phase===11&&film?.name==='walls'&&placed===7,'Cierre del arco de campaña')
  prepare(9);fixStone();req(placed===1,'Piedra de campaña');sim(24);pushPower(true);pushPower(false);req(!!setback,'Caída en campaña')
  req(JSON.parse(localStorage.getItem(storeKey)).placed===0,'Persistencia de la caída')
  let d=JSON.parse(localStorage.getItem(storeKey));launch(10,d);req(!setback&&phase===9&&placed===0,'Volver luego de fallar')
  return 'Arco y clave OK'
 }))
 for(let [i,kind]of [[16,'plank'],[17,'frame'],[18,'gate'],[8,'hoist'],[2,'well']]){
  let a=await p.evaluate(([i,kind])=>{
   prepare(i)
   if(kind==='plank'){
    for(let k=0;k<2;k++){sim(15);for(let j=0;j<200&&Math.abs(lever-nailX[k])>.036;j++)sim(1,lever<nailX[k]?1:-1);pushPower(true);pushPower(false);sim(19)}
    req(plankCount===2,'Entablonado')
    sim(20);sim(18,1);pushPower(true);pushPower(false);sim(19)
   }
   if(kind==='frame'){for(let j=0;j<200&&!setback;j++)sim(1,-1)}
   if(kind==='gate'){pushPower(true);sim(62);pushPower(false);sim(20);pushPower(true);sim(86);pushPower(false)}
   if(kind==='well'||kind==='hoist'){
    for(let j=0;j<190&&progress<.37;j++){if(force<.52)pushPower(true);if(force>.6)pushPower(false);sim(1)}
    pushPower(true);for(let j=0;j<195&&!setback;j++)sim(1)
   }
   req(setback?.kind===kind,'Fallo '+kind);sim(kind==='plank'?16:34);return [kind,setback.t,setback.parts.length]
  },[i,kind])
  await snap('fallo'+i)
  await p.evaluate(([i,kind])=>{
   if(kind==='gate'){sim(27);req(setback.strikes>0&&doors[1].rotation.x< -1,'La puerta no cayó')}
   finishFall();req(phase===i&&mode===kind&&progress<.02,'Modo incorrecto')
   if(kind==='plank')req(plankCount===0,'Tablas restantes')
   if(kind==='gate'){
    req(clinch===1,'Se perdió la hoja correcta')
    const d=JSON.parse(localStorage.getItem(storeKey));launch(10,d);doAct();sim(27)
    req(clinch===1&&mode==='gate','Se perdió la primera hoja al cargar')
   }
   if(kind==='frame'){sim(50);req(!setback,'Nuevo fallo automático')}
   req(placed===(i>=16?7:0),'Perdió otra tarea')
  },[i,kind])
  console.log(a)
 }
 assert.deepEqual(errors,[]);console.log('Todas las caídas OK')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
