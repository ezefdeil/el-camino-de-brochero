const {chromium}=require('playwright'),{pathToFileURL}=require('url')
module.exports=async(w=1280,h=720,hasTouch=false)=>{
let b=await chromium.launch({executablePath:process.env.BROCHERO_CHROME||undefined,headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
let p=await b.newPage({viewport:{width:w,height:h},reducedMotion:"reduce",hasTouch});p.on('pageerror',e=>console.log('ERROR',e));p.on('console',m=>{if(m.type()==='error')console.log(m.text())});p.setDefaultTimeout(30000);
// Sirve la edición web con rutas relativas sin necesidad de abrir un puerto.
if(process.env.BROCHERO_WEB==='1'){
 const base='https://local.test/brochero/'
 const path=require('node:path')
 const docs=path.join(__dirname,'..','docs')
 const allowed=new Set(['index.html','audio','arte'])
 const fs=require('node:fs')
 await p.route(base+'**',route=>{
  const rel=route.request().url().slice(base.length)||'index.html'
  const target=path.resolve(docs,rel)
  if(!target.startsWith(docs+path.sep)||!allowed.has(rel.split('/')[0])||!fs.existsSync(target))return route.fulfill({status:404})
  return route.fulfill({path:target})
 })
 await p.goto(base)
}else await p.goto(process.env.BROCHERO_URL||pathToFileURL(__dirname+'/../outputs/Brochero.html').href);let pic=async id=>{await p.waitForTimeout(550);await p.screenshot({path:__dirname+'/'+id+'.jpg',quality:86})};return{b,p,pic}}
