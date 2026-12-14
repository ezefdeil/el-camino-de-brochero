const assert=require('node:assert/strict')
;(async()=>{
 const {p,b}=await require('./o.cjs')(393,754,true)
 try{
 const errores=[];p.on('pageerror',e=>errores.push(e.message))
 await p.evaluate(()=>{
  window.requestAnimationFrame=()=>{};muted=true;playing=true;$('enter').hidden=true;$('ui').hidden=false
  window.run=(frames)=>{for(let i=0;i<frames&&!film;i++)regionalTick(1/60)}
  window.telemetry=()=>({rush,speed:velocity.length(),z:heroPos.z,step:api.step})
  launch(4,{step:0,seen:true});run(125)
 })
 const state=()=>p.evaluate(()=>telemetry()),go=n=>p.evaluate(n=>run(n),n)
 const normal=await state();assert(!normal.rush&&normal.speed>=3.28&&normal.speed<3.52)
 const fast=await p.locator('#fast').boundingBox()
 await p.mouse.move(fast.x+fast.width/2,fast.y+fast.height/2);await p.mouse.down()
 await go(85);const high=await state()
 assert(high.rush&&high.speed>6.45&&high.speed<7.1)
 await p.mouse.up();await go(1);assert(!(await state()).rush&&(await state()).speed<3.55)
 await p.keyboard.down('e');await go(100);assert((await state()).rush)
 await p.keyboard.up('e');await go(1);assert(!(await state()).rush&&(await state()).speed<3.55)
 await p.keyboard.down('e');await go(15)
 await p.evaluate(()=>{pauseGame();pauseGame()})
 await go(1);assert(!(await state()).rush);await p.keyboard.up('e')
 await p.evaluate(()=>{launch(3,{step:2,seen:true});run(1240)})
 let idle=await state();assert(await p.evaluate(()=>api.pilot.active&&!api.pilot.wait))
 await p.keyboard.down('e');await go(50);await p.keyboard.up('e')
 assert.equal((await state()).z,idle.z)
 await p.keyboard.down('w');await go(48);await p.keyboard.up('w')
 let cross=await state();assert(cross.z<idle.z-1)
 await go(90);assert.equal(cross.z,(await state()).z)
 const stick=await p.locator('#stick').boundingBox()
 assert(stick&&stick.width>0)
 await p.mouse.move(stick.x+stick.width*.5,stick.y+stick.height*.15);await p.mouse.down()
 await go(47);await p.mouse.up()
 let second=await state();assert(second.z<cross.z-.6)
 await go(75);assert.equal(second.z,(await state()).z)
 console.log('Aceleración y frenado',normal.speed,high.speed)
 console.log(await p.evaluate(()=>{
  const events=[]
  function check(test,m){if(!test)throw Error(m+' · '+chapter+' / '+api.step)}
  for(let ch of [4,3]){
   launch(ch,{step:1,seen:true})
   let tests=region.steps.map((s,i)=>[i,s.kind]).filter(([i,k])=>!['bags','track'].includes(k)||ch===4&&i===9)
   for(let [i,k]of tests){
    clearInput();api.step=i;api.final=false;api.passed=false;enterStep(true)
    const s=stepNow(),lead=({river:14,wind:44,scree:28,fog:22,fork:29,camp:10,finish:12,track:9})[k]
    const z=region.zOf(s.u-lead-3)
    putOnGround(region.path(z),z)
    run(300)
    if(api.pilot?.wait==='choice')choosePassage(1)
    check(api.step===i&&api.pilot.active&&!film,'No se detuvo a tiempo')
    const a=heroPos.clone()
    run(80);check(a.distanceTo(heroPos)<.001&&!rush,'Movimiento en espera')
    held.add('ArrowUp')
    if(k==='scree')pushRegion(true)
    run(60);held.clear()
    if(k==='scree')pushRegion(false)
    const m=heroPos.clone()
    check(m.z<a.z-1,'Falta avance')
    run(80);check(m.distanceTo(heroPos)<.001&&velocity.length()<.001,'Movimiento al soltar')
    events.push(ch+'-'+k)
   }
  }
  return events
 }))
 assert.deepEqual(errores,[])
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
