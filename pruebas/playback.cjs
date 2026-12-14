const assert=require('node:assert/strict')
;(async()=>{
 const {p,b}=await require('./o.cjs')(380,740,true)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 try{
   p.setDefaultTimeout(120000)
   await p.evaluate(()=>{
    window.logCue=[];window.oldValue='';window.framesSeen=0
    const chk=()=>{
     const v=[romeShot,currentLine,!!sourceAudio&&!sourceAudio.paused&&sourceAudio.currentTime>0].join('|')
     if(window.oldValue!==v){window.oldValue=v;window.logCue.push([v,performance.now()/1000,window.framesSeen])}
     window.framesSeen++;requestAnimationFrame(chk)
    }
    requestAnimationFrame(chk)
   })
   await p.locator('#pick').selectOption('105')
   await p.locator('#begin').tap()
   await p.waitForFunction(()=>!playing&&logCue.length>5)
   const cues=await p.evaluate(()=>logCue)
   console.log(cues)
   for(let [name,id] of [['pontifice',212],['tapiz',213],['',214]])assert(cues.some(([s])=>s===name+'|'+id+'|true'))
   assert.deepEqual(errors,[])
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
