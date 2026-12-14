const setup=require('./o.cjs')
;(async()=>{let{p,b}=await setup(960,540);let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.locator('#begin').click()
let result=await p.evaluate(async()=>{
window.requestAnimationFrame=()=>{};let results=[]
function check(v,msg){if(!v)throw Error(msg+' | '+JSON.stringify({phase,mode,heroPos,cartPos,cartYaw,force,progress,getDist:getDist()}))}
function frames(n,keys=[]){held.clear();keys.forEach(k=>held.add('Key'+k));for(let i=0;i<n;i++)tick(1/60);held.clear()}
function next(modeName){
 let n=0
 while((mode!==modeName||setback)&&!film&&n++<2600){
   let tilt=passage?.tilt||passage?.bias||0
   frames(1,Math.abs(tilt)>.02?['W',tilt<0?'D':'A']:['W'])
   check(!routeError,'Camino imposible '+routeError)
 }
 check(mode===modeName,'Esperaba '+modeName+' '+JSON.stringify({path:passage?.line?.map(v=>v.toArray()),idx:passage?.idx}))
 frames(26);results.push([phase,mode])
}
function pull(){let i=0;while((mode==='well'||mode==='hoist')&&i++<900){if(force<.50)pushPower(true);if(force>.625)pushPower(false);frames(1)}pushPower(false);check(i<900,'pull')}
function strength(key){frames(26);pushPower(true);frames(key?51:69);pushPower(false)}
try{
let audioInfo=[speaking,window.speechSynthesis.getVoices().map(v=>v.lang),sourceAudio?.duration];muted=true;silence()
function finishFilm(n){check(film?.name===n,'expected '+n);let runs=0;while(film&&!region&&runs++<200)stepFilm(.499);if(!region){check(!film,'film blocked '+n);frames(4);stageView(.03)}}
launch(10);finishFilm('plaza');next('survey')
for(let i=0;i<610&&!film;i++){let c=.54+.135*Math.sin(time*1.5);pushPower(force<c);frames(1)}
finishFilm('base')
next('well');pull();check(phase===3,'agua')
next('mix')
for(let i=0;i<6;i++){frames(i?81:44,[i%2?'A':'D'])}
check(phase===6,'mixed')
next('lift')
strength(false);check(phase===7,'cart')
next('hoist');pull();check(phase===9,'winch')
next('guide')
for(let i=0;i<6;i++){frames(23);let j=0;while(Math.abs(lever-.5)>.036&&j++<160)frames(1,[lever<.5?'D':'A']);pushPower(true);pushPower(false);check(placed===i+1,'block')}
check(phase===10,'key');strength(true);strength(true);check(phase===11,'key set')
finishFilm('walls')
next('plank')
for(let j=0;j<4;j++){frames(15);let c=[.3,.68,.44,.78][j];let n=0;while(Math.abs(lever-c)>.042&&n++<180)frames(1,[lever<c?'D':'A']);pushPower(true);pushPower(false);frames(19)}
check(phase===17,'floor')
next('frame')
for(let i=0;i<620&&mode;i++){let l=lever+impulse*.28;frames(1,[l<.49?'D':l>.51?'A':''])}
check(phase===18,'panes')
next('gate')
for(let i=0;i<2;i++){frames(24);pushPower(true);frames(62);pushPower(false)}
check(phase===19,'doors')
finishFilm('legacy');check(chapter===11,'handoff');launch(13);finishFilm('farewell')
check(phase===20,'legacy');for(let i=0;i<2400&&!film;i++)frames(1);;finishFilm('wings')
check(phase===21,'end');return [results,audioInfo,placed,perfect]
}catch(e){return [results,e.message]}})
console.log(JSON.stringify(result),errors);await b.close();if(result.length!==4||errors.length)process.exit(1)})().catch(e=>{console.error(e);process.exit(1)})
