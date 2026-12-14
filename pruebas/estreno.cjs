(async()=>{
const {b,p}=await require('./o.cjs')(393,754)
try{
 p.setDefaultTimeout(40000)
 await p.evaluate(()=>{playing=true;window.requestAnimationFrame=()=>{};muted=true;silence();$('enter').hidden=true;$('ui').hidden=false})
 console.log(await p.evaluate(()=>Array.from(pick.options,o=>o.text)))
 const refs=[[2,'end'],[4,'open'],[4,5],[4,'end'],[5,'end'],[6,'open'],[6,'end'],[3,'open'],[3,2],[3,8],[3,9],[3,'end'],[8,'open'],[8,'end'],[11,'open'],[12,'open'],[12,'end']]
 const pictures=process.argv.slice(2).map(Number)
 for(let [n,stage]of refs){
 let ids=await p.evaluate(([n,stage])=>{
  const b=beats[n]
  launch(n)
  if(stage!=='open'){
   endIntro()
   api.final=stage==='end'
   api.mode="";api.step=api.final?region.steps.length-1:stage
   if(region.trail){
    const u=api.final?region.L:region.steps[api.step-1].u
    putOnGround(api.final?-1.71:region.path(region.zOf(u)),region.zOf(u))
    hero.root.rotation.y=api.final?1.8:Math.PI
   }
   montage(api.final?b.end:b.bridge[stage],api.final?'end':'play')
  }
  return film.seq.map(q=>q[0])
 },[n,stage])
 for(let [i,id]of ids.entries()){
  const snap=pictures.includes(id)
  await p.evaluate(([i,snap])=>{
   film.index=i;startCut();film.t=film.duration*.54
   renderMontage(.016)
   let id=film.seq[i][0]
   if(!cam.position.toArray().every(Number.isFinite)||$('persona').hidden===([198,201].includes(id)||[7,8].includes(phrases[id]?.[0])))throw Error('Toma '+id)
   if(snap){renderer.render(scene,cam);renderer.getContext().finish()}
  },[i,snap])
  if(snap)await p.screenshot({path:__dirname+'/qa'+id+'.jpg',quality:88})
 }
 console.log(n,stage,ids.join(','))
 if(stage==='end')await p.evaluate(()=>{let prev=orderGame.indexOf(chapter);endIntro();if(orderGame.indexOf(chapter)!==prev+1)throw Error('Orden de capítulos')})
 }
 console.log(await p.evaluate(async()=>{
  let c=new AudioContext()
  let bad=[]
  for(let j=0;j<215;j++){
   let bytes=new Uint8Array(await (await fetch(clips[j])).arrayBuffer()),v=await c.decodeAudioData(bytes.buffer)
   if(Math.abs(v.duration-lengths[j])>.12)bad.push(j)
  }
  await c.close()
  if(bad.length)throw Error('Audio '+bad)
  return '215 audios OK'
 }))
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
