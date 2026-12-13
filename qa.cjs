const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium'})
try{
const p=await b.newPage(),errors=[],root='http://127.0.0.1:4173/'
p.setDefaultTimeout(3500)
p.on('pageerror',e=>errors.push(e.message))
p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
const go=id=>p.goto(root+id+'.html')
for(const width of [1440,390,320,1024]){
await p.setViewportSize({width,height:width===1440?1000:880})
for(const f of fs.readdirSync('docs').filter(x=>x.endsWith('.html'))){
if(!['index','catalog','engineering','documents','parts','heaters','ksk','kalorifer-ksk-3-5','dn-no-19','vts-4-75-no-5','ducts','kppu-572x572','parts-ventilyatory','vts-6-28','spec','quote','filters','controls','recent'].includes(f.split('.')[0]))continue
await p.goto(root+f)
await p.evaluate(()=>document.fonts.ready)
assert.equal(await p.locator('h1').count(),1)
const overflow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
if(overflow>1)errors.push([width,f,overflow])
if(width===1440)for(const path of await p.evaluate(()=>Array.from(document.querySelectorAll('a[href],img[src],link[rel=stylesheet]'),e=>new URL(e.href||e.src)).filter(u=>u.origin===location.origin).map(u=>u.pathname)))assert(fs.existsSync('docs'+decodeURIComponent(path)),path)
if([390,1440].includes(width)&&['index.html','engineering.html','catalog.html','kalorifer-ksk-3-5.html'].includes(f))await p.screenshot({path:'report/'+f.split('.')[0]+width+'.png'})
}
console.log(width,errors)
}
await go('index')
await p.click('#next');assert.equal(await p.getAttribute('.slider a','href'),'fans.html')
await p.click('[data-panel=search]');await p.fill('#search input','K-S k')
await p.click('#results a[href="ksk.html"]')
await p.click('.product [data-add]')
await p.click('.product [data-fav]')
await p.click('.product [data-compare]')
await go('fav');assert.equal(await p.locator('#fav article').count(),1)
await go('compare');assert.match(await p.innerText('#compare'),/КСк/)
await go('catalog');await p.selectOption('#filter','heaters');await p.fill('#query','ksk3-5');assert.equal(await p.locator('#list tr').count(),2)
await p.click('#layout');assert.equal(await p.locator('#list article').count(),1);await p.fill('[data-metric="0"]','5001');assert.equal(await p.locator('#list article').count(),0)
await go('documents');await p.fill('#doc','kpsk');assert.equal(await p.locator('#docs a:visible').count(),1)
await go('spec');await p.fill('[data-q]','3');await p.fill('[data-n]','Тест');await p.fill('#manual input:first-of-type >> nth=0','Фильтр');await p.click('#manual button')
await p.reload();assert.equal(await p.locator('[data-q]').count(),2)
const [d]=await Promise.all([p.waitForEvent('download'),p.click('#csv')]);assert.match(fs.readFileSync(await d.path(),'utf8'),/Фильтр/)
await p.click('[data-del="1"]')
await go('engineering')
for(const [i,[v,result]] of [[[3600,0,10],'12,06'],[[3600,0,12.06],'10'],[[3600,5],'0,2'],[[3600,0.2],'5'],[[3600,400],'400'],[[12.06,0,10],'3 600']].entries()){
await p.selectOption('#method',{index:i})
for(const [j,n] of v.entries())await p.locator('#calc input').nth(j).fill(String(n))
await p.click('#calc button');const actual=await p.innerText('#answer');console.log(i,actual);assert(actual.replace(/\s/g,'').includes(result.replace(/\s/g,'')))
}
await p.click('#transfer')
await p.fill('[name="Контактное лицо"]','Test');await p.fill('[type=tel]','+70000000000')
let msg=''
await p.route('https://wa.me/**',r=>{msg=new URL(r.request().url()).searchParams.get('text');return r.fulfill({body:'ok'})})
await p.click('#quote button')
assert.match(msg,/КСк.*3.*Тест/);assert.match(msg,/Расход по мощности/)
assert.deepEqual(errors,[])
console.log('PASS')
}finally{await b.close()}
})()
