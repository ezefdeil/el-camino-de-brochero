const assert=require('node:assert/strict')
;(async()=>{
 const {p,b}=await require('./o.cjs')(393,754,true),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 try{
  await p.evaluate(()=>{window.requestAnimationFrame=()=>{}})
  await p.locator('#pick').selectOption('101')
  await p.locator('#begin').tap()
  const phone=await p.context().newCDPSession(p)
  const finger=async(selector,dy=0)=>{
   if(selector){
    let r=await p.locator(selector).boundingBox()
    assert(r,selector+' debe verse')
    let x=r.x+r.width/2,y=r.y+r.height/2+dy
    assert(x>0&&x<393&&y>0&&y<754)
    await phone.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:0}]})
   }else await phone.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
  }
  await p.evaluate(()=>{
   renderDt=1/60
   window.sim=(n,draw=false)=>{
    for(let i=0;i<n&&!film;i++){if(region)regionalTick(1/60);else tick(1/60)}
    if(draw&&!film)renderRegion(0)
    teach()
    return {xyz:heroPos.toArray(),step:api.step,wind:api.windAt,gust:api.gust,out:api.out,flame:api.flame,
     hands:effortHeld,walking:stride(),arrived:api.arrived,done:film?.after,count:api.count,job:document.body.dataset.job,signal:signal.textContent}
   }
  })
  let sim=n=>p.evaluate(n=>sim(n),n)
  let origin=await p.evaluate(()=>sim(18,true))
  assert.equal(origin.job,'lamp')
  let idle=await sim(900)
  assert.deepEqual(origin.xyz,idle.xyz);assert.equal(idle.flame,1);assert.equal(idle.gust,0)
  await finger('#andar')
  let start=await sim(29)
  assert.notDeepEqual(start.xyz,idle.xyz)
  await finger()
  let stop=await sim(15)
  assert(!stop.walking);assert.deepEqual((await sim(210)).xyz,stop.xyz)
  await p.keyboard.down('w')
  let gust=await sim(190);assert(gust.gust&&!gust.out)
  await p.keyboard.up('w')
  let lost=await sim(480)
  assert(lost.out);assert.deepEqual(lost.xyz,gust.xyz);assert.equal(await p.locator('#power').textContent(),'Avivar')
  await finger('#power');let lit=await sim(204);await finger()
  assert(!lit.out&&lit.wind===1&&lit.flame===1)
  assert.deepEqual(lit.xyz,lost.xyz)
  await finger('#andar');let second=await sim(275);await finger()
  assert(second.gust&&!second.out)
  await p.keyboard.down('Space');let safe=await sim(130);await p.keyboard.up('Space')
  assert.equal(safe.wind,2);assert.deepEqual(safe.xyz,second.xyz)
  await finger('#andar');let desk=await sim(440);await finger()
  assert(desk.arrived);assert.equal(await p.locator('#power').textContent(),'Apoyar')
  assert.equal((await sim(430)).step,3)
  await finger('#power');let fin=await sim(71);await finger()
  assert.equal(fin.done,'end')
  console.log('Farol OK. Espera, avance y freno, dos ráfagas, brasa, cobertura y mesa.')
  for(const [n,k] of [[1,1],[7,2],[8,2]]){
   await p.evaluate(([n,k])=>{
    launch(n,{seen:true,step:k})
    for(let i=0;i<850&&!api.mode&&!film;i++)regionalTick(1/60)
    sim(62,true)
   },[n,k])
   assert.equal((await sim(720)).count,0)
   let amount=0
   for(const i of [3,1,2]){
    await finger('#lugares .point:nth-child('+i+')',n===1?32:0)
    const s=await sim(83);await finger()
    assert.equal(s.count,++amount,'objeto '+[n,i,JSON.stringify(s)])
    await sim(3)
   }
   await sim(64)
   if(n===1){
    let h=await p.evaluate(()=>{endIntro();return sim(55,true)})
    assert.equal(h.job,'lamp');assert.deepEqual(h.xyz,(await sim(660)).xyz)
    assert.equal(await p.evaluate(()=>api.windStops.length),2)
   }
  }
  console.log('Interacción táctil en 3 órdenes de trabajo y transición al atrio OK.')
  const jobs=await p.evaluate(()=>{
   let results=[]
   for(let [n,k]of [[2,4],[8,4],[6,4],[9,0],[11,3]]){
    launch(n,{seen:true,step:k,afterStorm:true})
    if(n===2)choosePassage(-1)
    for(let i=0;i<880&&!api.mode&&n!==2&&!film;i++)regionalTick(1/60)
    let init=sim(66),later=sim(840)
    if(init.xyz.join()!=later.xyz.join()||later.step!==k||api.progress>.01||film)throw Error('Se mueve solo '+JSON.stringify([init,later,api.progress]))
    results.push(later.job)
   }
   return results
  })
  assert.deepEqual(jobs,['mates','8-4','6-4','9-0','11-3'])
  assert.deepEqual(errors,[])
  console.log('Esperan intervención',jobs)
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
