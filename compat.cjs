const {firefox,webkit}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
for(const browser of process.env.WEBKIT?[webkit]:[firefox,webkit]){
 const b=await browser.launch({env:{...process.env,LD_LIBRARY_PATH:process.env.LD_LIBRARY_PATH||""}})
 try{
 const p=await b.newPage(),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(12000)
 for(const width of [390,1440]){
 await p.setViewportSize({width,height:890})
 for(const id of ['index','catalog','kalorifer-ksk-3-5','production','custom','engineering','documents']){
 await p.goto('http://127.0.0.1:4173/'+id+'.html')
 await p.evaluate(()=>document.fonts.ready)
 if(id==='catalog'){await p.locator('#finder').scrollIntoViewIfNeeded();await p.waitForSelector('#list tr');await p.fill('#query','КСк 3-5');assert.equal(await p.locator('#list tr').count(),2)}
 if(id==='custom')await p.waitForSelector('#files')
 if(id==='documents')await p.waitForSelector('#docs a')
 if(id==='engineering')await p.waitForSelector('#calc input')
 if(id==='kalorifer-ksk-3-5'){await p.click('.enlarge');await p.click('.viewer button')}
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0,id)
 }
 console.log(browser.name(),width,errors)
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
}
})()
