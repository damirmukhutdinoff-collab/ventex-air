import {items,categories} from './data.js'
import {I,table,link,photo} from './components.js'
const $=s=>document.querySelector(s)
export const state=JSON.parse(localStorage.getItem('ventex1')||'null')||{fav:[],compare:[],lines:[]}
const lines=state.lines
export function save(){
 localStorage.setItem('ventex1',JSON.stringify(state))
 if($('#summary'))$('#summary').innerHTML=lines.length?link('spec','В заявку войдёт спецификация ('+lines.length+'). Проверить состав →'):''
}
export function add(x,qty=1){
 const type=$('#type')&&location.pathname.endsWith('/'+x.id+'.html')?$('#type').value:''
 const found=lines.find(y=>y.id===x.id&&(x.parent||y.mark===type))
 if(found)found.qty=Math.min(99999,found.qty+qty)
 else lines.push({id:x.id,name:categories[x.i].name,mark:x.parent?((x.kind==='part'||x.kind==='group')?items.find(y=>y.id===x.parent).name+' / '+x.name:x.name):type,qty,note:''})
 save()
}
const columns=['№','Наименование','Маркировка','Кол-во','Ед.','Комментарий']
const data=()=>lines.map((l,i)=>[i+1,l.name,l.mark,l.qty,'шт.',l.note])
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
if($('#manual')){
 function draw(){
 $("#workbook").disabled=!lines.length
 $('#lines').innerHTML=lines.length?table([[...columns,''],...lines.map(({id,name,mark,qty,note},i)=>[i+1,items.some(x=>x.id===id)?link(id,photo(items.find(x=>x.id===id))+esc(name),'miniModel'):esc(name),esc(mark),`<input aria-label="Количество" type="number" min="1" max="99999" value="${qty}" data-q="${i}">`,'шт.',`<input aria-label="Комментарий" value="${esc(note)}" maxlength="240" data-n="${i}">`,`<button aria-label="Удалить" data-del="${i}">${I('Trash2')}</button>`])]):'<p>Добавьте позицию вручную или перейдите в каталог.</p>'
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
 if(params.get('wholesale')==='1'){
  const trade=JSON.parse(sessionStorage.getItem('ventexTrade')||'null')
  if(trade){params.set('calc',trade.calc);params.set('city',trade.city)}
 }
 if(item&&/^[1-9][0-9]{0,4}$/.test(params.get('qty')))form.elements['Количество'].value=params.get('qty')
 if(params.has('city'))form.elements['Город доставки'].value=params.get('city').slice(0,100)
 if(item)form.elements['Оборудование'].value=[item.kind==='group'||item.kind==='part'?items.find(y=>y.id===item.parent).name+' · '+item.name:item.name,params.get('type')].filter(Boolean).join(' · ')
 form.querySelector('textarea').value=(params.get('calc')||'').slice(0,1200)
const f=$('#files'),feedback=$('#fileState')
let validated=[],revision=0
if(params.get('calc')||location.pathname.endsWith('/custom.html'))$('#extended').open=true
f.onchange=async()=>{
 const version=++revision,files=[...f.files]
 validated=[];$('#share').hidden=true
 const reject=t=>{feedback.textContent=t;f.value=''}
 if(files.length>5||files.reduce((n,x)=>n+x.size,0)>20*1024**2)return reject('Лимит — пять файлов общим размером до 20 МБ.')
 for(const file of files){
 const ext=file.name.toLowerCase().split('.').pop()
 const signatures={pdf:/^%PDF-/,dwg:/^AC10\d\d/,dxf:/^(?:AutoCAD Binary DXF|\s*0\s+SECTION)/i,jpg:/^\xff\xd8\xff/,jpeg:/^\xff\xd8\xff/,png:/^\x89PNG\r\n/,xlsx:/^PK\x03\x04/,docx:/^PK\x03\x04/}
 const head=String.fromCharCode(...new Uint8Array(await file.slice(0,80).arrayBuffer()))
 if(revision!==version)return
 if(!Object.hasOwn(signatures,ext)||!signatures[ext].test(head))return reject('Проверьте содержимое и формат файла '+file.name)
 }
 validated=files
 const can=files.length&&navigator.share&&navigator.canShare?.({files})
 $('#share').hidden=!can
 feedback.textContent=files.length?(can?'Выберите «Поделиться с файлами» и проверьте получателя +7 706 604 41 36.':'На этом устройстве файлы нужно прикрепить в чате вручную.'):''
}
form.onsubmit=async e=>{
 e.preventDefault()
 const entries=[...new FormData(form)].filter(([k,v])=>k&&typeof v==='string'&&v.trim()&&(k!=='Количество'||form.elements['Оборудование'].value.trim()))
 const err=m=>form.querySelector('output').textContent=m
 if(!form.elements['Контактное лицо'].value.trim()||!(/^\+?[\d ()-]+$/.test(form.elements['Телефон'].value)&&/^\d{7,15}$/.test(form.elements['Телефон'].value.replace(/\D/g,''))))return err('Проверьте имя и номер телефона.')
 if(!lines.length&&!form.elements['Оборудование'].value.trim()&&!form.querySelector('textarea').value.trim()&&!validated.length)return err('Укажите оборудование или опишите задачу.')
 if(validated.length!==f.files.length)return err('Дождитесь проверки выбранных файлов.')
 const msg=['Прошу подготовить КП',...entries.map(pair=>pair.join(': ')),...data().map(row=>row.join(' | ')),...validated.map(x=>'Файл для передачи: '+x.name)].join('\n')
 if(e.submitter?.id==='share'){
 try{await navigator.share({text:msg,files:validated});window.dataLayer.push({event:'share_sheet_closed'})}
 catch{err('Передача отменена или недоступна. Прикрепите файлы вручную в чате.')}
 return
 }
 const href='https://wa.me/77066044136?text='+encodeURIComponent(msg)
 if(href.length>8000)return err('Слишком длинное сообщение. Скачайте спецификацию в разделе «Спецификация» и приложите её в WhatsApp через ссылку в шапке.')
 window.dataLayer.push({event:'whatsapp_draft',files:validated.length})
 location.assign(href)
}
}
if($('#workbook'))$('#workbook').onclick=async()=>{
 if(!lines.length)return
 const {workbook}=await import('./exports.js')
 await workbook([columns,...data()])
}
