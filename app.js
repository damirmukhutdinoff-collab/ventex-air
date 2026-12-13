import {items,categories,series} from './data.js'
import {grid,link,actions,photo,table,I} from './components.js'
import {add,state,save} from './commerce.js'
import './engineering.js'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const find=id=>items.find(x=>x.id===id)
import {norm,matches,suggestions,start} from './catalog.js'
suggestions()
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
start(sync)
document.querySelector('.print')?.addEventListener('click',()=>window.print())
