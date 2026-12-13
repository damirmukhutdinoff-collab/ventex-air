import {items,categories} from './data.js'
import {I,table,link} from './components.js'
const $=s=>document.querySelector(s)
export const state=JSON.parse(localStorage.getItem('ventex1')||'null')||{fav:[],compare:[],lines:[]}
const lines=state.lines
export function save(){
 localStorage.setItem('ventex1',JSON.stringify(state))
 if($('#summary'))$('#summary').innerHTML=lines.length?link('spec','В заявку войдёт спецификация ('+lines.length+'). Проверить состав →'):''
}
export function add(x){
 const type=$('#type')&&location.pathname.endsWith('/'+x.id+'.html')?$('#type').value:''
 const found=lines.find(y=>y.id===x.id&&(x.parent||y.mark===type))
 if(found)found.qty=Math.min(99999,found.qty+1)
 else lines.push({id:x.id,name:categories[x.i].name,mark:x.parent?((x.kind==='part'||x.kind==='group')?items.find(y=>y.id===x.parent).name+' / '+x.name:x.name):type,qty:1,note:''})
 save()
}
const columns=['№','Наименование','Маркировка','Кол-во','Ед.','Комментарий']
const data=()=>lines.map((l,i)=>[i+1,l.name,l.mark,l.qty,'шт.',l.note])
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
if($('#manual')){
 function draw(){
 $('#lines').innerHTML=lines.length?table([[...columns,''],...lines.map(({name,mark,qty,note},i)=>[i+1,esc(name),esc(mark),`<input aria-label="Количество" type="number" min="1" max="99999" value="${qty}" data-q="${i}">`,'шт.',`<input aria-label="Комментарий" value="${esc(note)}" maxlength="240" data-n="${i}">`,`<button aria-label="Удалить" data-del="${i}">${I('Trash2')}</button>`])]):'<p>Добавьте позицию вручную или перейдите в каталог.</p>'
 $('#csv').disabled=!lines.length
 save()
 }
 draw()
 $('#lines').oninput=({target:t})=>{
 if(t.hasAttribute('data-q')&&t.validity.valid&&t.value)lines[t.dataset.q].qty=+t.value
 if(t.hasAttribute('data-n'))lines[t.dataset.n].note=t.value
 save()
 }
 $('#lines').onchange=({target:t})=>{if(t.hasAttribute('data-q'))t.value=lines[t.dataset.q].qty}
 $('#lines').onclick=e=>{const b=e.target.closest('button');if(b){lines.splice(+b.dataset.del,1);draw()}}
 $('#manual').onsubmit=e=>{
 e.preventDefault()
 const [name,mark]=[...new FormData(e.target).values()].map(v=>v.trim())
 if(name){lines.push({name,mark,qty:1,note:''});e.target.reset();draw()}
 }
 $('#csv').onclick=()=>{
 const csv=[columns,...data()].map(row=>row.map(x=>'"'+(/^\s*[=+@-]/.test(x)?"'":'')+String(x).replaceAll('"','""')+'"').join(';')).join('\r\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));a.download='Ventex.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 }
}
const form=$('#quote')
if(form){
 save()
 const params=new URLSearchParams(location.search),item=items.find(x=>x.id===params.get('item'))
 if(item)form.elements['Оборудование'].value=[item.kind==='group'||item.kind==='part'?items.find(y=>y.id===item.parent).name+' · '+item.name:item.name,params.get('type')].filter(Boolean).join(' · ')
 form.querySelector('textarea').value=(params.get('calc')||'').slice(0,1200)
 form.onsubmit=e=>{
 e.preventDefault()
 const entries=[...new FormData(form)].filter(([k,v])=>v.trim()&&(k!=='Количество'||form.elements['Оборудование'].value.trim()))
 const err=m=>form.querySelector('output').textContent=m
 if(!form.elements['Контактное лицо'].value.trim()||!(/^\d{7,15}$/.test(form.elements['Телефон'].value.replace(/\D/g,''))))return err('Проверьте имя и номер телефона.')
 if(!lines.length&&!form.elements['Оборудование'].value.trim()&&!form.querySelector('textarea').value.trim())return err('Укажите оборудование или опишите задачу.')
 const msg=['Прошу подготовить КП',...entries.map(pair=>pair.join(': ')),...data().map(row=>row.join(' | '))].join('\n')
 const href='https://wa.me/77066044136?text='+encodeURIComponent(msg)
 if(href.length>8000)return err('Сообщение слишком длинное. Скачайте CSV и приложите его в чате WhatsApp по ссылке внизу страницы.')
 location.assign(href)
 }
}
