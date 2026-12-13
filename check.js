import fs from 'node:fs'
import {items,models,series,categories,byId} from './data.js'
import {picture} from './visuals.js'
const descriptions=new Set(),titles=new Set(),missing=new Set(),xml=fs.readFileSync('docs/sitemap.xml','utf8')
const paths=fs.readdirSync('docs').filter(x=>x.endsWith('.html'))
for(const f of paths){
 const html=fs.readFileSync('docs/'+f,'utf8'),title=html.match(/<title>(.*?)<\/title>/)[1]
 if(titles.has(title))console.log('Повтор',title)
 titles.add(title)
 const description=html.match(/name="description" content="([^"]+)"/)?.[1]
 if(!description||descriptions.has(description))throw Error('Description '+f)
 descriptions.add(description)
 if(html.match(/<h1>/g)?.length!==1||html.includes('undefined'))throw Error('Проверить '+f)
 for(const [,p]of html.matchAll(/(?:href|src)="([^"#?]+)/g))if(!p.includes(':')&&!fs.existsSync('docs/'+p))missing.add(p)
 for(const [,json]of html.matchAll(/application\/ld\+json">([^<]+)<\/script>/g))JSON.parse(json)
 const x=byId.get(f.slice(0,-5))
 if(x?.specs&&!html.includes('id="art"><figure class="photoStage"><img src="assets/'+picture(x)+'"'))throw Error('Нет изображения '+f)
 if(x&&(!xml.includes('/'+f+'</loc>')||x.specs&&!html.includes('"@type":"Product"')))throw Error(f)
}
for(const d of JSON.parse(fs.readFileSync('docs/library.json')))if(!d.href.startsWith('https:')&&!fs.existsSync('docs/'+d.href))missing.add(d.href)
if(new Set(models.map(x=>x.id)).size!==models.length)throw Error('Дублирующиеся id')
console.log({pages:paths.length,models:models.length,categories:categories.length,series:series.length,fields:models.reduce((n,x)=>n+Object.keys(x.specs).length,0),pdf:new Set(models.flatMap(x=>x.pdf||[])).size,missing})
for(const kind of ['size','group','part'])console.log(kind,items.filter(x=>x.kind===kind).length)
if(missing.size||titles.size!==paths.length)process.exitCode=1
