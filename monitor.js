import {execFileSync} from 'node:child_process'
import fs from 'node:fs'
import nspell from 'nspell'
import dictionary from 'dictionary-ru'
import {models,byId,lineage} from './data.js'
const spell=nspell(dictionary),seen=new Set(),words=new Map(),errors=[]
const files=fs.readdirSync('docs').filter(f=>f.endsWith('.html'))
const read=f=>fs.readFileSync('docs/'+f,'utf8')
const report=s=>{console.log(s);if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,s+'\n\n')}
const allowed=new Set(readAllowed())
function readAllowed(){return fs.readFileSync('terms.ru','utf8').trim().split(/\s+/)}
for(const file of files){
 const html=read(file)
 const plain=html.replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')
 const title=html.match(/<title>(.*?)<\/title>/s)?.[1]
 const heading=html.match(/<h1>(.*?)<\/h1>/s)?.[1]
 const item=byId.get(file.slice(0,-5))
 if(item&&(!title?.includes(item.name)||!heading?.includes(item.name)))errors.push(file+' — название позиции')
 if(/�|lorem ipsum|\bNaN\b|\[object Object\]|ваш текст здесь/i.test(plain))errors.push(file+' — дефект текста')
 for(const w of plain.match(/[А-ЯЁа-яё]{4,}/gu)||[]){
 const word=w.toLowerCase()
 if(seen.has(word)||w===w.toUpperCase())continue
 seen.add(word)
 if(!allowed.has(word)&&!spell.correct(word)&&!spell.correct(w))words.set(word,file)
 }
}
for(const x of models){
 const page=read(x.id+'.html')
 if(!page.includes(x.source)||!page.includes('sheets/'+x.id+'.pdf')||!page.includes('quote.html?item='+x.id)||!lineage(x).every(t=>page.includes(t.id+'.html')))errors.push(x.id+' — источник, PDF, заявка или категория')
}
report('Страниц — '+files.length+', моделей — '+models.length+', уникальных слов для проверки — '+seen.size)
report('На редакторскую проверку — '+words.size+' слов')
for(const [word,file] of words)report('- '+word+' · '+file)
if(process.argv.includes('--live')){
 const root='https://damirmukhutdinoff-collab.github.io/ventex-air/'
 for(const file of ['index.html','catalog.html','contacts.html','quote.html','documents.html','vr-80-75-no-5.html','assets/ventex-catalog.xlsx','sitemap.xml','piping.html','gl41h-16-32.html','wholesale.html']){
 try{
 const buf=execFileSync('curl',['-fsSL','--max-time','25','--retry','2',root+file],{maxBuffer:10000000})
 if(buf.length<100||file.endsWith('.html')&&!buf.toString().includes('<title>'+read(file).split('<title>')[1].split('</title>')[0]+'</title>')||file.endsWith('.xlsx')&&buf.toString('ascii',0,2)!=='PK'||file.endsWith('.xml')&&!buf.includes('<urlset'))errors.push(file+' — содержимое не совпадает')
 }catch(e){errors.push(file+' — '+e.message)}
 }
 report('Проверено 11 адресов GitHub Pages')
}
for(const e of errors.slice(0,15))report(e)
if(errors.length||words.size)process.exitCode=1
