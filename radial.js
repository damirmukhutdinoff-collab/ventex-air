import {children,lineage,metrics} from './data.js'
import {link as a,table,actions} from './components.js'
const root='fans-radial-nye',kids=x=>children.get(x.id)||[]
const index=x=>children.get(root).findIndex(g=>[...lineage(x),x].includes(g))
const img=i=>'assets/fan-'+i+'.webp'
export function gallery(x){
 const n=index(x)
 if(n<0&&!x.id.startsWith('wheel-')&&!x.id.startsWith('vtsp-7-40'))return ''
 const ids=x.id.startsWith('vtsp-7-40')?[5,3]:n<0?[3,0]:[n,3,4]
 return `<figure class="views"><img src="${img(ids[0])}" alt="${x.name} · иллюстрация"><div>${ids.map(i=>`<button title="${['Низкое давление','Среднее давление','Высокое давление','Рабочее колесо','Привод','Пылевой вентилятор'][i]}" data-view="${img(i)}" aria-pressed="${i===ids[0]}"><img src="${img(i)}" alt=""></button>`).join('')}</div><figcaption>Визуализации типовых узлов. Внешний вид исполнения может отличаться.</figcaption></figure>`
}
function row(x){
 const sizes=kids(x).filter(y=>y.kind==='size').sort((a,b)=>parseFloat(a.name.split('№')[1].replace(',','.'))-parseFloat(b.name.split('№')[1].replace(',','.')))
 return `<div class="sizes">${a(x.id,x.name+' →')}${sizes.length?sizes.map(y=>a(y.id,'№'+y.name.split('№').at(-1))).join(''):'<small>Подбор по запросу</small>'}</div>`
}
export function selection(x,groups,variants){
 if(x.id===root)return '<div class="pressures">'+groups.map((g,i)=>`<div>${a(g.id,`<img src="${img(i)}" alt="">${g.name.replace('Радиальные н','Н').replace('Радиальные с','С').replace('Радиальные в','В')} →`)}${kids(g).map(row).join('')}</div>`).join('')+'</div><small>Иллюстрации категорий. Выберите номер для перехода к типоразмеру.</small>'
 if(x.parent===root)return `<div class="pressure">${gallery(x)}<div>${groups.map(row).join('')}</div></div>`
 if(x.specs||index(x)<0&&!x.id.startsWith('wheel-')&&!x.id.startsWith('vtsp-7-40'))return ''
 const models=variants.length?variants:groups.flatMap(kids).filter(y=>y.specs)
 const ref=x.ref||lineage(x).at(-1).ref
 const vr=x.id.startsWith('vr-80-75')
 return `<div class="pressure">${gallery(x)}<div>${groups.length?row(x):''}<p>${x.kind==='part'?x.detail:'Укажите расход воздуха и давление в рабочей точке, температуру среды и положение корпуса.'}</p><a class="btn" href="quote.html?item=${x.id}">Запросить КП</a>${actions(x)}${ref?`<p><a href="${ref}">Типоразмеры у производителя ↗</a></p>`:''}${vr&&x.kind==='size'?a('wheel-'+x.id,'Подобрать рабочее колесо →'):''}</div></div>`+(models.length?'<h2>Исполнения по типоразмерам</h2>'+table([['Маркировка','Расход, м³/ч',vr?'Макс. напор, Па':'Давление или макс. напор, Па','кВт','об/мин','Масса, кг'],...models.map(y=>{
 const [flow,p,w,m]=metrics(y)
 return [a(y.id,y.id.startsWith('rowen-')?y.sku:y.name),flow||'—',p||(y.specs['Максимальный напор, Па']?'макс. '+y.specs['Максимальный напор, Па']:'—'),w||'—',Object.entries(y.specs).find(([k])=>k.includes('об/мин'))?.[1]||'—',m||'—']
 })])+'<p>Расход и давление могут относиться к разным режимам. Сверьте рабочую точку с аэродинамической кривой. Источник указан в карточке исполнения.</p>':'<p>Параметры двигателя и рабочую кривую уточняем при подборе.</p>')
}
