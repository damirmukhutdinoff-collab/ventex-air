import {field} from './components.js'
const $=s=>document.querySelector(s),s=$('#method'),form=$('#calc')
if(form){
const L='Расход воздуха, м³/ч',T='Температура входа, °C',U='Температура выхода, °C',Q='Мощность, кВт',c=1.2*1.005/3600
const tasks=[
[[L,T,U],'Q = ρ · cₚ · L · (t₂ − t₁) / 3600','кВт',(l,t,u)=>c*l*(u-t)],
[[L,T,Q],'t₂ = t₁ + 3600 · Q / (ρ · cₚ · L)','°C',(l,t,q)=>t+q/(c*l)],
[[L,'Скорость, м/с'],'A = L / (3600 · v), по свободному сечению','м²',(l,v)=>l/3600/v],
[[L,'Площадь, м²'],'v = L / (3600 · A), средняя по сечению','м/с',(l,a)=>l/3600/a],
[[L,'Требуемое полное давление, Па'],'Полезная мощность потока P = L · Δp / 3600. Для подбора двигателя и модели нужны КПД и кривая вентилятора.','Вт',(l,p)=>l*p/3600],
[[Q,T,U],'L = 3600 · Q / (ρ · cₚ · (t₂ − t₁))','м³/ч',(q,t,u)=>q/c/(u-t)]]
const clear=()=>{$('#transfer').hidden=true;$('#answer').textContent='Введите исходные данные.'}
s.onchange=()=>{
const [fields,formula,unit,fn]=tasks[s.selectedIndex]
form.innerHTML=fields.map(f=>field(f,'required type="number" step="any" max="'+([T,U].includes(f)?'250" min="-80"':'10000000" min="0.000001"'))).join('')+'<button class="btn">Рассчитать</button>'
$('#formula').textContent=formula
clear();form.oninput=clear
form.onsubmit=e=>{
e.preventDefault();clear()
const vals=[...new FormData(form).values()].map(Number),r=fn(...vals)
if(fields.includes(U)&&vals[1]>=vals[2])return $('#answer').textContent='На выходе температура должна быть выше входной.'
const result=(s.selectedIndex===4?vals[0]+' м³/ч при '+vals[1]+' Па · мощность потока ':'')+r.toLocaleString('ru',{maximumSignificantDigits:6})+' '+unit
$('#answer').textContent=result
$('#transfer').href='quote.html?calc='+encodeURIComponent([s.value,...fields.map((f,i)=>f+' = '+vals[i]),result].join('\n'))
$('#transfer').hidden=false
}
}
s.onchange()
}
