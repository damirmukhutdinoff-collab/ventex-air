import {categories,origin,models,byId} from './data.js'
import {link,I,photo} from './components.js'
import {family} from './showroom.js'
let differences=false
function choices(list){
 const recent=JSON.parse(localStorage.getItem('recentItems')||'[]').map(id=>byId.get(id)).filter(x=>x?.specs)
 const first=list[0]||recent[0]||byId.get('kalorifer-ksk-3-5')
 const group=family(first)
 const adjacent=models.filter(x=>x.parent===first.parent||x.parent===first.id||family(x)===group)
 const pool=[...new Set([first,...recent,...adjacent,...models.filter(x=>x.i===first.i),...models])].filter(x=>x.specs&&!list.includes(x))
 return `<aside class="alternatives"><h3>Добавить к сравнению</h3>${pool.slice(0,4).map(x=>`<button data-compare="${x.id}">${photo(x)}<span>${x.name}<small>${x.desc}</small></span>${I('Plus')}</button>`).join('')}</aside>`
}
function info(x){
 const summary=[['Направление',categories[x.i].name],['Серия или группа',family(x).name]]
 if(!x.specs)return new Map([...summary,['Применение',x.desc],['Что указать в заявке',categories[x.i].fields.join(', ')]])
 return new Map([...summary,['Источник',origin(x)],...Object.entries(x.specs)])
}
export function comparison(el,list){
 if(!list.length){
 el.innerHTML=`<div class="withOptions"><div class="compareStart"><div><h2>Какая модель подойдёт?</h2><p>Нажмите значок сравнения у нужных позиций в каталоге. Здесь можно будет сопоставить исполнения и оставить только различия.</p>${link('catalog','Выбрать оборудование','btn')}</div><img src="assets/shop/fan-0.webp" alt="Иллюстрация вентилятора"></div>${choices([])}</div>`
 return
 }
 const values=list.map(info)
 const keys=[...new Set(values.flatMap(m=>[...m.keys()]))]
 const rows=keys.map(k=>[k,values.map(m=>m.get(k)||'—')])
 const diff=rows.filter(([,v])=>new Set(v).size>1)
 const shown=differences&&list.length>1?diff:rows
 const grid=`style="--n:${list.length}"`
 const pane=el.querySelector('.compPane')
 const sx=pane?.scrollLeft||0
 const sy=pane?.scrollTop||0
 el.innerHTML=`<div class="compareBar"><span>Выбрано <b>${list.length}</b></span>${list.length>1?`<label><input type="checkbox" ${differences?'checked':''}>Только различия (${diff.length})</label>`:'<span>Добавьте ещё одну позицию</span>'}${link('catalog',I('Plus')+'Добавить позицию','btn light')}</div>
 <div class="${list.length<3?'withOptions':''}"><div class="compPane" tabindex="0" aria-label="Сопоставление выбранных позиций"><div class="compDeck" ${grid}>
 <div class="compRow compHead">${list.map(x=>`<div><button data-compare="${x.id}" aria-label="Убрать из сравнения" title="Убрать из сравнения">${I('X')}</button><a href="${x.id}.html">${photo(x)}<strong>${x.name}</strong></a><button data-add="${x.id}">${I('Plus')}В спецификацию</button></div>`).join('')}</div>
 ${shown.map(([k,v])=>`<div class="compSpec"><span>${k}</span><div class="compRow">${v.map(n=>`<b>${n}</b>`).join('')}</div></div>`).join('')||'<p>Значения характеристик совпадают.</p>'}
 </div></div>${list.length<3?choices(list):''}</div><div class="compareEnd"><small>Прочерк означает, что значение не указано. Изображения иллюстрируют серии.</small>${link('spec','Открыть спецификацию','btn')}</div>`
 const next=el.querySelector('.compPane')
 next.scrollLeft=sx;next.scrollTop=sy
 const input=el.querySelector('input')
 if(input)input.onchange=()=>{differences=input.checked;comparison(el,list);el.querySelector('input').focus({preventScroll:true})}
}
