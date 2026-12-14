const assert=require('node:assert/strict')
;(async()=>{
 const {b,p}=await require('./o.cjs')(393,754,true),errors=[],shots=process.argv.includes('--fotos')
 p.on('pageerror',e=>errors.push(e.message))
 try{
  p.setDefaultTimeout(45000)
  const state=JSON.stringify({chapter:6,step:3,seen:true,x:1,z:0})
  await p.evaluate(raw=>{localStorage.setItem(storeKey,raw)},state)
  await p.reload()
  const original=await p.evaluate(async()=>{
   window.requestAnimationFrame=()=>{};muted=true
   await Promise.all([$('francisco').decode(),$('tapices').decode()])
   return Array.from(pick.options,o=>[o.value,o.text])
  })
  assert(!original.some(([v])=>v==='102'));assert.equal(original.filter(([,n])=>n.startsWith('10 ')).length,1)
  assert.equal(original.find(([v])=>v==='10')[1].trim().endsWith('El templo de la villa'),true)
  const open=async()=>{
   await p.locator('#pick').selectOption('105')
   await p.locator('#begin').tap()
   assert.equal(await p.evaluate(()=>romeShot),'plazaRoma')
  }
  const menu=async()=>{
   assert.deepEqual(await p.evaluate(()=>[playing,screening,!!film,!!rome,$('archivo').hidden,$('enter').hidden,pick.value,localStorage.getItem(storeKey)]),[false,false,false,false,true,false,'0',state])
  }
  await open()
  for(const [w,h]of [[393,754],[1152,648],[740,360],[320,520],[768,1024]]){
   await p.setViewportSize({width:w,height:h})
   for(const tag of ['plazaRoma','pontifice','tapiz']){
    const vals=await p.evaluate(([tag,w])=>{
     resize();film.index=reels.wings.findIndex(s=>s[8]===tag);shotStart()
     film.t=film.duration*.47;stepFilm(.035)
     for(let a of $('legend').getAnimations())a.finish()
     $('sub').hidden=true
     const rect=el=>$(el).getBoundingClientRect()
     const check=(cond,message)=>{if(!cond)throw Error(w+' '+tag+' '+message)}
     function bounds(){
      let legend=rect('legend')
      check(legend.left>=0&&legend.right<=innerWidth+1&&legend.bottom<innerHeight,'leyenda')
      if(tag==='plazaRoma')return
      const img=rect(tag==='pontifice'?'francisco':'tapices')
      const fig=$('archivo').lastElementChild.getBoundingClientRect()
      check(img.width>80&&img.top>0&&img.right<=innerWidth+1&&fig.bottom<innerHeight,'lámina')
      check(fig.bottom<legend.top||img.right<legend.left,'lámina invade el título '+[fig.bottom,legend.top,img.right,legend.left])
      check(img.top>=rect('audioFilm').bottom||img.left>=rect('audioFilm').right,'sonido invade la lámina '+[img.top,rect('audioFilm').bottom])
     }
     bounds()
     if(tag!=='plazaRoma'){
      $('sub').textContent=phrases[reels.wings[film.index][0]][1];$('sub').hidden=false
      bounds();check(rect('sub').top>=rect('legend').bottom,'subtítulos sobre leyenda '+[rect('sub').top,rect('legend').bottom])
      $('sub').hidden=true
     }
     if(w>=393&&w!==768){renderFilm();renderer.getContext().finish()}
     return [romeShot,renderer.info.render.calls,renderer.info.render.triangles]
    },[tag,w])
    if(shots&&[1152,393,740].includes(w))await p.screenshot({path:__dirname+'/roma'+w+tag+'.jpg',quality:91})
    assert.equal(vals[0],tag)
   }
   console.log('Encuadre y subtítulos',w,h)
  }
  await p.locator('#skip').tap();await menu()
  await open()
  const sequence=await p.evaluate(()=>{
   const ids=[]
   for(let n=0;film&&n<12;n++){ids.push(reels.wings[film.index][0]);record();stepFilm(film.duration+2.1)}
   return ids
  })
  assert.deepEqual(sequence,[null,212,213,214]);await menu()
  const response=await p.evaluate(()=>{
   playing=true;launch(13,{hero:[0,-34,0],phase:20});playFilm('wings')
   const ids=[]
   for(let n=0;film&&n<16;n++){ids.push(reels.wings[film.index][0]);stepFilm(film.duration+2.1)}
   return [ids,phase,chapter,!!rome,!!screening,JSON.parse(localStorage.getItem(storeKey)).phase]
  })
  assert.deepEqual(response,[[210,53,54,211,null,212,213,214],21,13,false,false,21])
  assert.deepEqual(errors,[]);console.log('Menú, reproducción, omisión, guardado y campaña OK')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
