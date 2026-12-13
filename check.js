import fs from 'node:fs'
import {items,models,series,categories,byId} from './data.js'
const titles=new Set(),missing=new Set(),xml=fs.readFileSync('docs/sitemap.xml','utf8')
const paths=fs.readdirSync('docs').filter(x=>x.endsWith('.html'))
for(const f of paths){
 const html=fs.readFileSync('docs/'+f,'utf8'),title=html.match(/<title>(.*?)<\/title>/)[1]
 if(titles.has(title))console.log('Повтор',title)
 titles.add(title)
 if(html.match(/<h1>/g)?.length!==1||html.includes('undefined'))console.log('Проверить',f)
 for(const [,p]of html.matchAll(/(?:href|src)="([^"#?]+)/g))if(!p.includes(':')&&!fs.existsSync('docs/'+p))missing.add(p)
 for(const [,json]of html.matchAll(/application\/ld\+json">([^<]+)<\/script>/g))JSON.parse(json)
 const x=byId.get(f.slice(0,-5))
 if(x&&(!xml.includes('/'+f+'</loc>')||x.specs&&!html.includes('"@type":"Product"')))throw Error(f)
}
console.log({pages:paths.length,models:models.length,categories:categories.length,series:series.length,fields:models.reduce((n,x)=>n+Object.keys(x.specs).length,0),pdf:new Set(models.flatMap(x=>x.pdf||[])).size,missing})
for(const kind of ['size','group','part'])console.log(kind,items.filter(x=>x.kind===kind).length)
if(missing.size||titles.size!==paths.length)process.exitCode=1
