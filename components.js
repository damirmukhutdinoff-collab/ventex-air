import icons from './icons.json' with {type:'json'}
import {categories,series,items,models} from './data.js'
export const I=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`
export const link=(id,title,cls='')=>`<a class="${cls}" href="${id}.html">${title}</a>`
export const photo=x=>`<img loading="lazy" src="assets/${x.image||x.i+'.webp'}" alt="Иллюстрация · ${x.name}">`
export const action=(k,id,label)=>`<button data-${k}="${id}" title="${label}" aria-label="${label}">${I({fav:'Heart',compare:'ChartNoAxesColumn',add:'ClipboardList'}[k])}</button>`
export const actions=x=>`<div class="actions">${action('fav',x.id,'В избранное')+action('compare',x.id,'Сравнить')+action('add',x.id,'В спецификацию')}</div>`
export const card=x=>`<article>${link(x.id,photo(x)+'<h3>'+x.name+I('ArrowUpRight')+'</h3><p>'+x.desc+'</p>')}${x.types?`<small>${x.types.join(' · ')}${x.types.length?' · ':''}Моделей с паспортом — ${models.filter(m=>m.i===x.i).length}</small>`:''}${actions(x)}</article>`
export const grid=a=>'<div class="grid">'+a.map(card).join('')+'</div>'
export const table=rows=>'<div class="scroll"><table>'+rows.map((r,i)=>'<tr class="'+(i&&new Set(r.slice(1)).size>1?'diff':'')+'">'+r.map((v,j)=>j&&i?'<td>'+v+'</td>':'<th>'+v+'</th>').join('')+'</tr>').join('')+'</table></div>'
export const menu={catalog:'Каталог продукции',about:'О предприятии',production:'Производство',engineering:'Инженерам',documents:'Документация',delivery:'Доставка и оплата',partners:'Сотрудничество',contacts:'Контакты',fav:'Избранное',compare:'Сравнение',spec:'Спецификация',quote:'Запросить КП'}
export const field=(title,attrs='')=>`<label>${title}<input name="${title}" ${attrs}></label>`
export const quote=`<form id="quote"><div class="formgrid">${['Организация','Контактное лицо','Телефон','Электронная почта','Город доставки','Срок поставки','Оборудование','Количество'].map((s,i)=>field(s,['','required maxlength="80"','required type="tel" pattern="[+]?[0-9 ()\\-]{7,22}"','type="email"','','type="date"','maxlength="240"','type="number" min="1" max="99999" value="1"'][i])).join('')}</div><label>Комментарий и технические требования<textarea name="Комментарий" maxlength="1200"></textarea></label><p id="summary"></p><p>Имя и телефон обязательны. Проверьте сообщение в WhatsApp, приложите чертёж или спецификацию в чате и нажмите «Отправить».</p><button class="btn">Перейти в WhatsApp ${I('ArrowUpRight')}</button><output></output></form>`
