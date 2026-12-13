import {children} from './data.js'
import {link as a,photo} from './components.js'
const root='fans-radial-nye',kids=x=>children.get(x.id)||[]
function row(x){
 const sizes=kids(x).filter(y=>y.kind==='size').sort((a,b)=>parseFloat(a.name.split('№')[1].replace(',','.'))-parseFloat(b.name.split('№')[1].replace(',','.')))
 return `<div class="sizes">${a(x.id,x.name)}${sizes.length?sizes.map(y=>a(y.id,'№'+y.name.split('№').at(-1))).join(''):'<small>Подбор по запросу</small>'}</div>`
}
export function selection(x,groups){
 if(x.id===root)return '<div class="pressures">'+groups.map((g,i)=>`<div>${a(g.id,`<img src="assets/fan-${i}.webp" alt="">${g.name.replace('Радиальные н','Н').replace('Радиальные с','С').replace('Радиальные в','В')}`)}${kids(g).map(row).join('')}</div>`).join('')+'</div><small>Иллюстрации категорий. Выберите номер для перехода к типоразмеру.</small>'
 if(x.parent===root)return `<div class="pressure">${photo(x)}<div>${groups.map(row).join('')}</div></div>`
 return ''
}
