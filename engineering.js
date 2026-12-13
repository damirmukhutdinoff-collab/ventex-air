import {models,metrics} from './data.js'
import {field,link} from './components.js'
const $=s=>document.querySelector(s),s=$('#method'),form=$('#calc')
if(form){
const L='Расход воздуха, м³/ч',T='Температура входа, °C',U='Температура выхода, °C',Q='Мощность, кВт',c=1.2*1.005/3600
const tasks=[
[[L,T,U],'Q = ρ · cₚ · L · (t₂ − t₁) / 3600','кВт',(l,t,u)=>c*l*(u-t)],
[[L,T,Q],'t₂ = t₁ + 3600 · Q / (ρ · cₚ · L)','°C',(l,t,q)=>t+q/(c*l)],
[[L,'Скорость, м/с'],'A = L / (3600 · v), по свободному сечению','м²',(l,v)=>l/3600/v],
[[L,'Площадь, м²'],'v = L / (3600 · A), средняя по сечению','м/с',(l,a)=>l/3600/a],
[[L,'Требуемое полное давление, Па'],'Полезная мощность потока P = L · Δp / 3600. Для подбора двигателя и модели нужны КПД и кривая вентилятора.','Вт',(l,p)=>l*p/3600],
[[Q,T,U],'L = 3600 · Q / (ρ · cₚ · (t₂ − t₁))','м³/ч',(q,t,u)=>q/c/(u-t)],
[[Q,'Температура подачи, °C','Температура обратной воды, °C'],'G = 3600 Q / (4,186 · Δt). Вода без гликоля, теплоёмкость 4,186 кДж/(кг·К).','кг/ч',(q,t,u)=>3600*q/4.186/(t-u)],
[[Q,'Перепад энтальпии пара и конденсата, кДж/кг'],'G = 3600 Q / Δh. Укажите фактическую разность энтальпий на входе и выходе.','кг/ч',(q,d)=>3600*q/d],
...[0,1].map(()=>[[L,T,U],'Q = ρ · cₚ · L · (t₂ − t₁) / 3600. Список по ближайшему расходу и справочной мощности. Требуется проверка по режиму теплоносителя.','кВт',(l,t,u)=>c*l*(u-t)])]
const clear=()=>{$('#calcExport').hidden=true;$('#choices').replaceChildren();$('#transfer').hidden=true;$('#answer').textContent='Введите исходные данные.'}
s.onchange=()=>{
const [fields,formula,unit,fn]=tasks[s.selectedIndex]
form.innerHTML=fields.map(f=>field(f,'required type="number" step="any" max="'+([T,U].includes(f)?'250" min="-80"':'10000000" min="0.000001"'))).join('')+'<button class="btn">Рассчитать</button>'
$('#formula').textContent=formula
clear();form.oninput=clear
form.onsubmit=e=>{
e.preventDefault();clear()
const vals=[...new FormData(form).values()].map(Number),r=fn(...vals)
if(fields.includes(U)&&vals[1]>=vals[2])return $('#answer').textContent='На выходе температура должна быть выше входной.'
if(s.selectedIndex===6&&(vals[1]<=vals[2]||vals[1]>200))return $('#answer').textContent='Подача должна быть выше обратной температуры и не более 200 °C.'
if(!Number.isFinite(r)||s.selectedIndex===1&&r>250)return $('#answer').textContent='Результат выходит за пределы расчётной области. Уточните параметры.'
const result=(s.selectedIndex===4?vals[0]+' м³/ч при '+vals[1]+' Па · мощность потока ':'')+r.toLocaleString('ru',{maximumSignificantDigits:6})+' '+unit
$('#answer').textContent=result
$('#transfer').href='quote.html?calc='+encodeURIComponent([s.value,...fields.map((f,i)=>f+' = '+vals[i]),result].join('\n'))
$('#transfer').hidden=false
$('#calcExport').hidden=false
$('#excel').onclick=async()=>{const {workbook}=await import('./exports.js');await workbook([['Расчёт',s.value],...fields.map((f,i)=>[f,vals[i]]),['Результат',result],['Условия',formula]])}
if([4,8,9].includes(s.selectedIndex)){
 const within=(a,v)=>{const arr=a.replace(',','.').split(/[-–]/).map(Number);return !!a&&v>=Math.min(...arr)&&v<=Math.max(...arr)}
 const fans=s.selectedIndex===4
 const list=fans?models.filter(x=>x.i===1&&within(metrics(x)[0],vals[0])&&within(metrics(x)[1],vals[1])):models.filter(x=>x.parent.startsWith(s.selectedIndex===8?'ksk-':'kpsk-')&&+metrics(x)[2]>=r&&+metrics(x)[0]>=vals[0]).sort((a,b)=>+metrics(a)[0]-metrics(b)[0]||+metrics(a)[2]-metrics(b)[2])
 $('#choices').innerHTML=list.length?'<h3>Для проверки инженером</h3><p>'+(fans?'Совпадают диапазоны. Точку проверьте по кривой вентилятора.':'Справочные значения не ниже заданных. Сверьте температурный график и потери давления.')+'</p>'+list.slice(0,4).map(x=>link(x.id,x.name+' · '+x.desc)).join('<br>'):'Нет подходящих справочных значений. Передайте задачу инженеру.'
}
}
}
s.onchange()
}
