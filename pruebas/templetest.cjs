const setup=require('./o.cjs')
;(async()=>{let{p,b}=await setup(960,540);let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.locator('#begin').click()
let result=await p.evaluate(async()=>{
window.requestAnimationFrame=()=>{};let results=[]
function check(v,msg){if(!v)throw Error(msg+' | '+JSON.stringify({phase,mode,heroPos,cartPos,cartYaw,force,progress,getDist:getDist()}))}
function frames(n,keys=[]){held.clear();keys.forEach(k=>held.add('Key'+k));for(let i=0;i<n;i++)tick(1/60);held.clear()}
function walk(x,z,margin=1){let p=xz(x,z);let i=0;while(distance(heroPos,p)>margin&&i++<700){yawPitch.a=Math.atan2(heroPos.x-x,heroPos.z-z);frames(2,['W'])}frames(13);check(i<700,'walk failed '+[x,z]);}
function press(){doAct();frames(20);results.push([phase,mode])}
function pull(){let i=0;while((mode==='well'||mode==='hoist')&&i++<900){if(force<.50)pushPower(true);if(force>.625)pushPower(false);frames(1)}pushPower(false);check(i<900,'pull')}
function strength(key){frames(26);pushPower(true);frames(key?51:69);pushPower(false)}
try{
let audioInfo=[speaking,window.speechSynthesis.getVoices().map(v=>v.lang),sourceAudio?.duration];guided=false;muted=true;silence()
function finishFilm(n){check(film?.name===n,'expected '+n);let runs=0;while(film&&!region&&runs++<200)stepFilm(.499);if(!region){check(!film,'film blocked '+n);frames(4);stageView(.03)}}
launch(10);finishFilm('plaza');walk(0,-32,.6);press()
for(let i=0;i<610&&!film;i++){let c=.54+.135*Math.sin(time*1.5);pushPower(force<c);frames(1)}
finishFilm('base')
walk(0,-3,.29);walk(0,3,.3);walk(-6.46,3,.16);walk(-9,3.41,1.06);press();check(mode==='well','bucket')
frames(34);pushPower(true);frames(132);pushPower(false);check(progress<.5,'overtension')
pull();check(phase===3,'raise')
walk(-6,3,.33);walk(-4,1.51,.46);press();check(phase===4,'pour')
press();check(mode==='mix','mix')
for(let i=0;i<6;i++){frames(i?81:44,[i%2?'A':'D'])}
check(phase===6,'mixed')
walk(3,6,.54);walk(8.13,6.33,.84);press();check(mode==='lift','lift')
pushPower(true);frames(9);pushPower(false);check(phase===6,'too early')
strength(false);check(phase===7,'cart')
let i=0;while(!near()&&i++<400){let t=target();let a=Math.atan2(cartPos.x-t.x,cartPos.z-t.z),off=ang(cartYaw,a);frames(1,Math.abs(off)>.032?['W',off>0?'A':'D']:['W'])}
check(i<400,'cart blocked');frames(48);press();check(phase===8,'drop');walk(5.98,-1.44,1.0);press();pull();check(phase===9,'winch')
walk(0,-3.18,.84);press();check(mode==='guide','arch')
for(let i=0;i<6;i++){frames(23);let j=0;while(Math.abs(lever-.5)>.036&&j++<160)frames(1,[lever<.5?'D':'A']);pushPower(true);pushPower(false);check(placed===i+1,'block')}
check(phase===10,'key');strength(true);strength(true);check(phase===11,'key set')
finishFilm('walls')
walk(0,-3,.15);walk(0,-18,.34);press()
for(let j=0;j<4;j++){
 frames(26)
 const c=[.3,.68,.44,.78][j],before=lever
 frames(30);check(lever===before,'El martillo se desplaza solo')
 let n=0
 while(Math.abs(lever-c)>.04&&n++<180)frames(1,[lever<c?'D':'A'])
 pushPower(true);pushPower(false);frames(19)
 check(plankCount===j+1||j===3&&phase===17,'Tabla '+j)
}
check(phase===17,'floor')
walk(4.33,-13,.37);press()
for(let i=0;i<620&&mode;i++){let l=lever+impulse*.28;frames(1,[l<.49?'D':l>.51?'A':''])}
check(phase===18,'panes')
walk(0,-8,.2);walk(0,-4.64,.55);press()
for(let i=0;i<2;i++){frames(24);pushPower(true);frames(62);pushPower(false)}
check(phase===19,'doors')
finishFilm('legacy');check(chapter===11,'handoff');launch(13);finishFilm('farewell')
check(phase===20,'legacy');walk(0,-7,.6);walk(0,-22,.45);walk(0,-36,.7);press();finishFilm('wings')
check(phase===21,'end');return [results,audioInfo,placed,perfect]
}catch(e){return [results,e.message]}})
console.log(JSON.stringify(result),errors);await b.close();if(result.length!==4||errors.length)process.exit(1)})().catch(e=>{console.error(e);process.exit(1)})
