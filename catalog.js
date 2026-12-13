import {entryCard} from './showroom.js'
import {items,categories,models,metrics,units,byId,lineage,summary,kinds} from './data.js'
import {link,table,actions,photo,I} from './components.js'
const $=s=>document.querySelector(s)
export const norm=v=>String(v).toLowerCase().replace(/(\d)[.,]0(?=\s*$)/,'$1').replace(/^(?:дымосос|циклон|калорифер|вентилятор)\s+(?=\S)/,'').replace(/^рабоч(?:ее|ие) кол[её]с[оа] (дымосос|вентилятор)(а|ов)?$/,'parts-$1ы-rabochie-kolesa').replace('parts-дымососы','parts-dymososy').replace('parts-вентиляторы','parts-ventilyatory').replace(/^vc(?=\s*\d)/,'вц').replace(/ё/g,'е').replace(/×/g,'х').replace(/ts/g,'ц').replace(/[a-z]/g,l=>'абцдефгхийклмнопкрстуввхыз'['abcdefghijklmnopqrstuvwxyz'.indexOf(l)]).replace(/[^а-я0-9]/g,'')
const map=new Map()
export function matches(x,v){
 if(!v.trim())return true
 if(x.i===15&&x.specs){
  const dn=v.match(/(?:dn|ду|дн)\s*=?\s*(\d+)/i),pn=v.match(/(?:pn|ру|пн)\s*=?\s*(\d+)/i)
  if(dn||pn){
   if(dn&&dn[1]!==x.specs.DN||pn&&pn[1]!==x.specs.PN)return false
   const rest=v.replace(dn?.[0]||'','').replace(pn?.[0]||'','').trim()
   return !rest||matches(x,rest)||rest.split(/\s+/).every(t=>norm(x.name).includes(norm(t)))
  }
 }
 if(!map.has(x))map.set(x,[x.name,x.id,x.desc,x.sku||'',...Object.entries(x.specs||{}).map(pair=>pair.join(' '))].map(norm))
 const key=norm(v.replace(/купить|черт[её]ж|характеристики|радиальный вентилятор|вентилятор |дымосос |калорифер /gi,'').trim())||norm(v)
 if(x.kind==='model'&&norm(x.name).includes(key))return true
 return map.get(x).some(part=>part.includes(key))||norm(x.name).replace(/^.*?№/,'')===key||x.kind==='series'&&key.startsWith(norm(x.name))&&/^\d+$/.test(key.slice(norm(x.name).length))
}
const none='Совпадений нет. Проверьте маркировку или '+link('quote','запросите подбор')+'.'
export function suggestions(){
 const search=$('#search input')
 search.oninput=()=>{
 const q=search.value.trim()
 const exact=items.filter(x=>norm(x.name)===norm(q)||norm(x.id)===norm(q)||x.sku&&norm(x.sku)===norm(q))
 const groups=q?[exact,models.filter(x=>!exact.includes(x)),items.filter(x=>x.parent&&!x.specs&&!exact.includes(x)),categories.filter(x=>!exact.includes(x))]:[[],[],[],categories]
 $('#results').innerHTML=groups.map((group,i)=>{
 const a=group.filter(x=>matches(x,q)).sort((a,b)=>Number(norm(b.name)===norm(q))-Number(norm(a.name)===norm(q)))
 return a.length?'<h3>'+['Точное совпадение','Модели','Серии и группы','Разделы'][i]+' · '+a.length+'</h3><div class="links">'+a.slice(0,12).map(x=>link(x.id,photo(x)+'<span>'+x.name+'<small>'+(x.specs?summary(x):kinds[x.kind]+' · '+categories[x.i].name)+'</small></span>')).join('')+'</div>':''
 }).join('')||none
 }
 search.oninput()
}
export const recents=()=>JSON.parse(localStorage.getItem('recentItems')||'[]').map(id=>byId.get(id)).filter(Boolean)
export function start(sync){
 const here=byId.get(location.pathname.split('/').pop().replace('.html',''))
 if(here?.parent)localStorage.setItem('recentItems',JSON.stringify([here,...recents().filter(x=>x!==here)].slice(0,10).map(x=>x.id)))
 if($('#recent')&&recents().length)$('#recent').innerHTML='<h2>Недавно просмотренные</h2><div class="links">'+recents().map(x=>link(x.id,photo(x)+x.name)).join('')+'</div>'
 if($('#duct'))$('#duct').onsubmit=e=>{
 e.preventDefault()
 const [w,h,l,t]=[...new FormData(e.target).values()]
 const msg='Воздуховод '+w+' × '+h+' мм, длина '+l+' мм, толщина '+t+' мм'
 $('#duct output').textContent=msg+' · Сечение '+(w*h/1e6).toLocaleString('ru',{maximumFractionDigits:6})+' м²'
 $('#duct a').hidden=false;$('#duct a').href='quote.html?calc='+encodeURIComponent(msg)
 }
 if($('#duct'))$('#duct').oninput=()=>{$('#duct a').hidden=true;$('#duct output').textContent=''}
 if(!$('#finder'))return
 const form=$('#finder'),q=$('#query'),cat=$('#filter'),sort=$('#sort'),b=$('#layout'),out=$('#list')
 let page=0,rows=true,arr=[]
 const seen=new Map(models.map(x=>[x,metrics(x)]))
 function show(){
 const slice=arr.slice(page*24,page*24+24)
 out.innerHTML=!arr.length?none:rows&&cat.value==='piping'?table([['Модель','DN','PN','Присоединение','Материал','Действия'],...slice.map(x=>[link(x.id,photo(x)+x.name,'miniModel'),...['DN','PN','Присоединение','Материал'].map(k=>x.specs[k]||'—'),actions(x)])]):rows?table([['Модель','Расход, м³/ч','Давление, Па','Мощность, кВт','Действия'],...slice.map(x=>[link(x.id,photo(x)+x.name,'miniModel'),...seen.get(x).slice(0,3).map(v=>v||'—'),actions(x)])]):'<div class="stockGrid">'+slice.map(entryCard).join('')+'</div>'
 $('#counter').textContent='Найдено моделей и исполнений — '+arr.length
 $('#paging').hidden=arr.length<=24
 $('#back').disabled=page===0;$('#more').disabled=(page+1)*24>=arr.length
 $('#pageno').textContent=(page+1)+' / '+Math.ceil(arr.length/24)
 sync()
 }
 function filter(){
 page=0
 let hit=$('#direct')
 if(!hit){hit=document.createElement('div');hit.id='direct';form.after(hit)}
 hit.innerHTML=q.value?items.filter(x=>norm(x.name)===norm(q.value)||norm(x.id)===norm(q.value)).map(x=>link(x.id,x.name+' →','btn')).join(''):''
 const pipe=cat.value==='piping'
 $('#pipeOptions').hidden=!pipe
 form.querySelector('.metrics').hidden=pipe
 for(const o of sort.options)if(o.value==='0'||o.value==='2')o.hidden=pipe
 if(pipe&&['0','2'].includes(sort.value))sort.value=''
 const attrs=[...$('#pipeOptions').querySelectorAll('select')].filter(el=>pipe&&el.value)
 const tests=[...form.querySelectorAll('[data-metric]')].filter(el=>el.value&&!pipe)
 const branch=byId.get(cat.value)
 const sub=$('#series').value,size=$('#size').value
 if(branch||sub||size){$('#advanced').classList.add('open');$('#filterButton').setAttribute('aria-expanded','true')}
 arr=models.filter(x=>(!branch||x.i===branch.i)&&(!sub||lineage(x).some(t=>t.id===sub))&&(!size||x.id===size||x.parent===size)&&attrs.every(el=>x.specs[el.name]===el.value)&&matches(x,q.value)&&tests.every(el=>{
 const v=seen.get(x)[+el.dataset.metric]
 if(!v)return false
 if(el.dataset.metric==='5')return v===el.value
 const nums=v.replaceAll(',','.').split(/[–-]/).map(Number)
 return +el.value>=Math.min(...nums)&&+el.value<=Math.max(...nums)
 }))
 if(sort.value==='name')arr.sort((a,b)=>a.name.localeCompare(b.name,'ru',{numeric:true}))
 else if(sort.value!=='')arr.sort((a,b)=>(parseFloat(seen.get(a)[+sort.value].replace(',','.'))||Infinity)-(parseFloat(seen.get(b)[+sort.value].replace(',','.'))||Infinity))
 show()
 }
 const ser=$('#series'),size=$('#size')
 function fillSizes(){
 const branch=byId.get(cat.value)
 for(const o of ser.options)o.hidden=!!(o.value&&branch&&byId.get(o.value).i!==branch.i)
 const list=items.filter(t=>(t.kind==='size'&&t.count||t.specs&&byId.get(t.parent).kind!=='size')&&(!branch||t.i===branch.i)&&(!ser.value||lineage(t).some(x=>x.id===ser.value)))
 size.replaceChildren(new Option('Все типоразмеры',''),...list.map(t=>new Option(t.name,t.id)))
 }
 const params=new URLSearchParams(location.search)
 if(byId.get(params.get('section'))?.kind==='category')cat.value=params.get('section')
 const line=byId.get(params.get('line'))
 if(line?.kind==='group')ser.add(new Option(line.name,line.id))
 if(line&&['group','series'].includes(line.kind))ser.value=line.id
 fillSizes()
 for(const el of $('#pipeOptions').querySelectorAll('select')){
  if([...el.options].some(o=>o.value===params.get(el.name)))el.value=params.get(el.name)
 }
 $('#filterButton').onclick=()=>$('#filterButton').setAttribute('aria-expanded',$('#advanced').classList.toggle('open'))
 form.oninput=e=>{if(e.target===cat)ser.value='';if([cat,ser].includes(e.target))fillSizes();filter()};form.onsubmit=e=>e.preventDefault();form.onreset=()=>setTimeout(()=>{fillSizes();filter()})
 b.onclick=()=>{rows=!rows;b.innerHTML=rows?'Карточки':'Таблица';show()}
 for(const id of ['back','more'])$('#'+id).onclick=()=>{page+=id==='back'?-1:1;show();$('#counter').scrollIntoView()}
 filter()
}
