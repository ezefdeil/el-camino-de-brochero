(async()=>{
 let {p,b}=await require('./o.cjs')(393,754)
 try {
 await p.evaluate(()=>{guided=false;playing=true;window.requestAnimationFrame=()=>{};guided=false;muted=true;silence();$('enter').hidden=true;$('ui').hidden=false;launch(3,{step:8,seen:true})})
 console.log(await p.evaluate(()=>{
   const z=region.zOf(stepNow().u)
   putOnGround(region.path(z,1),z)
   pushPower(true)
   for(let j=0;j<140&&!film;j++)regionalTick(1/60)
   if(!film||api.roadChoice!=='Rodeo amplio')throw Error('Error al marcar')
   endIntro()
   for(let j=0;j<10;j++)regionalTick(1/60)
   pauseGame()
   let d=JSON.parse(localStorage.getItem(storeKey))
   if(d.roadChoice!==api.roadChoice||d.step!==9)throw Error('Guardado incorrecto')
   return [d.step,stepNow().title,$('roadProgress').textContent]
 }))
 await p.screenshot({path:__dirname+'/mapa7.jpg',quality:86})
 await p.reload()
 console.log(await p.evaluate(()=>{
   if(saveData.step!==9)throw Error('Recarga')
   guided=false;playing=true;window.requestAnimationFrame=()=>{};guided=false;muted=true;$('enter').hidden=true;$('ui').hidden=false;launch(saveData.chapter,saveData)
   if(api.roadChoice!=='Rodeo amplio'||film||api.step!==9)throw Error('Progreso perdido')
   launch(4,{step:5,seen:true})
   let z=region.zOf(stepNow().u)
   putOnGround(region.path(z),z)
   for(let j=0;j<90;j++)regionalTick(1/60)
   if(api.step!==5)throw Error('El grupo no esperó al cencerro')
   pushPower(true)
   for(let j=0;j<90&&api.step===5;j++)regionalTick(1/60)
   if(api.step!==6)throw Error('El grupo no responde al cencerro')
   pauseGame()
   return [api.step,$('roadProgress').textContent,api.together]
 }))
 await p.screenshot({path:__dirname+'/mapa3.jpg',quality:86})
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
