import {items,categories,series} from './data.js'
import {grid,link,actions,photo,table,I} from './components.js'
import {add,state,save} from './commerce.js'
import './engineering.js'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const find=id=>items.find(x=>x.id===id)
function close(){for(let p of ['mega','search'])$('#'+p).hidden=true}
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()})
document.addEventListener('click',e=>{if(!e.target.closest('header'))close()})
for(const b of all('[data-panel]'))b.onclick=()=>{
 const p=$('#'+b.dataset.panel),open=p.hidden
 close()
 if(open){p.hidden=false;p.querySelector('input')?.focus()}
}
const norm=v=>v.toLowerCase().replace(/ё/g,'е').replace(/[a-z]/g,l=>'абцдефгхийклмнопкрстуввхыз'['abcdefghijklmnopqrstuvwxyz'.indexOf(l)]).replace(/[^а-я0-9]/g,'')
const matches=(x,v)=>(series.includes(x)&&/^\d+$/.test(norm(v).replace(/^калорифер/,"").slice(norm(x.name).length))&&norm(v).replace(/^калорифер/,"").startsWith(norm(x.name)))||[x.name,x.id,x.desc,...x.types||[],...Object.entries(x.specs||{}).flat(),x.parent?'калорифер '+x.name:''].some(t=>norm(String(t)).includes(norm(v)))
const none='Совпадений нет. Проверьте маркировку или '+link('quote','запросите подбор')+'.'
const search=$('#search input')
search.oninput=()=>$('#results').innerHTML=[categories,items.filter(x=>x.parent)].map((group,i)=>{
const a=group.filter(x=>matches(x,search.value))
return a.length?'<h3>'+['Категории','Серии и модели'][i]+'</h3><div class="links">'+a.map(x=>link(x.id,photo(x)+(series.includes(x)?'Серия ':'')+x.name)).join('')+'</div>':''
}).join('')||none
search.oninput()
if($('#next')){
 let pos=0
 for(const id of ['prev','next'])$('#'+id).onclick=()=>{
 pos=(pos+(id==='next'?1:2))%3
 const x=categories[pos],img=$('.visual img')
 img.src='assets/'+(pos?pos:'hero')+'.webp';img.alt=x.name+' · визуализация'
 $('.slider a').href=x.id+'.html';$('.slider a').innerHTML=x.name+I('ArrowUpRight')
 $('.slider b').textContent='0'+(pos+1);$('progress').value=pos+1
 }
}
let timer
function sync(){
 for(const k of ['fav','compare']){
 const list=state[k].map(find).filter(Boolean)
 if($('#'+k))$('#'+k).innerHTML=!list.length?'<p>Добавьте оборудование из каталога.</p>':k==='fav'?grid(list):table([['Параметр',...list.map(x=>link(x.id,x.name)+actions(x))],['Категория',...list.map(x=>categories[x.i].name)],['Описание',...list.map(x=>x.desc)],['Для расчёта',...list.map(x=>categories[x.i].fields.join(', '))],...[...new Set(list.flatMap(x=>Object.keys(x.specs||{})))].map(key=>[key,...list.map(x=>x.specs?.[key]??'—')])])
 }
 for(const k of ['fav','compare'])for(const b of all('[data-'+k+']'))b.setAttribute('aria-pressed',state[k].includes(b.dataset[k]))
}
sync()
document.addEventListener('click',e=>{
const b=e.target.closest('[data-fav],[data-compare],[data-add]')
if(!b)return
const [k]=Object.keys(b.dataset),id=b.dataset[k],x=find(id)
let msg='Добавлено'
if(k==='add')add(x)
else{
 const l=state[k]
 if(l.includes(id)){l.splice(l.indexOf(id),1);msg='Удалено'}else l.push(id)
 save();sync()
}
const t=$('#toast');t.hidden=false;t.innerHTML=msg+' · '+link(k==='add'?'spec':k,({fav:'Избранное',compare:'Сравнение',add:'Спецификация'})[k]+' →')
clearTimeout(timer);timer=setTimeout(()=>t.hidden=true,4200)
})
if($('#zoom')){
 $('#zoom').onclick=()=>$('dialog').showModal()
 $('#dismiss').onclick=()=>$('dialog').close()
}
if($('#type')){
 const s=$('#type'),a=$('#request'),base=a.href
 s.onchange=()=>a.href=base+'&type='+encodeURIComponent(s.value);s.onchange()
}
if($('#list')){
const list=$('[data-list]').dataset.list.split(',').map(find),q=$('.filters input'),s=$('.filters select:last-of-type'),b=$('#layout')
let rows=false
const render=()=>{
 const arr=list.filter(x=>matches(x,q.value)&&(!$('#filter').value||[x.id,x.parent].includes($('#filter').value)))
 if(s.selectedIndex)arr.sort((x,y)=>x.name.localeCompare(y.name,'ru')*(s.selectedIndex===1?1:-1))
 $('#list').innerHTML=!arr.length?none:rows?table([['Оборудование','Описание','Действия'],...arr.map(x=>[link(x.id,x.name),x.desc,actions(x)])]):grid(arr)
 sync()
}
q.oninput=s.onchange=$('#filter').onchange=render
b.onclick=()=>{rows=!rows;b.innerHTML=rows?I('LayoutGrid')+' Карточки':I('Table2')+' Таблица';render()}
}
if($('#doc'))$('#doc').oninput=$('#ds').onchange=$('#kind').onchange=()=>{
 let count=0
 all('#docs a').forEach((a,i)=>{
 const general=i===categories.length
 a.hidden=!!($('#kind').value&&!a.textContent.includes($('#kind').value))||(!general&&!!(i&&$('#ds').value))||!(norm(a.textContent).includes(norm($('#doc').value))||(!general&&[categories[i],...i?[]:series].some(x=>matches(x,$('#doc').value))))
 if(!a.hidden)count++
 })
 $('output').textContent=count?'':'Документы не найдены'
}
