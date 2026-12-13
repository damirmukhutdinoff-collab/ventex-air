import {I,link,photo} from './components.js'
import {categories,models,byId,lineage} from './data.js'
export const supplyBanner=`<div class="supplyBanner"><div><div class="kicker">Комплектация объекта</div><h2>Обвязка калориферов и теплообменников</h2><p>Соберите запрос на оборудование и арматуру для одного объекта. Подберём позиции по вашей ведомости и уточним условия поставки.</p><div class="row">${link('piping','Арматура и насосы','btn')}${link('wholesale','Запросить оптовый прайс')}</div></div><div>${['shutoff','water-pumps','strainers'].map(k=>link(k,photo(byId.get(k))+'<span>'+byId.get(k).name+'</span>')).join('')}</div></div>`
const catalogPrice=`<a href="assets/ventex-catalog.xlsx" download>${I('Download')}Номенклатура без цен · Excel</a>`
export const wholesale=`<div class="trade"><div><div class="kicker">Для закупок и монтажа</div><h2>Цена и срок под ваш заказ</h2><p>Укажите город, направление и объём партии. Добавьте перечень позиций или приложите ведомость на следующем шаге. Если вы уже собрали спецификацию, добавим её к запросу.</p><p>Менеджер уточнит наличие, цену в тенге, условия оплаты и стоимость доставки.</p>${catalogPrice}<div class="tradeLinks">${link('spec',I('ClipboardList')+'Собрать спецификацию')}${link('delivery',I('Truck')+'Доставка и оплата')}<a href="tel:+77066044136">${I('Phone')}+7 706 604 41 36</a></div></div>
<form id="priceRequest" action="quote.html"><h2>Запросить оптовый прайс</h2>
<label>Город поставки<input name="city" required maxlength="90" list="cities" placeholder="Например, Алматы"></label><datalist id="cities">${['Алматы','Астана','Шымкент','Караганда','Актобе','Атырау','Павлодар','Усть-Каменогорск','Костанай','Актау'].map(t=>'<option>'+t+'</option>').join('')}</datalist>
<label>Направление<select name="branch"><option value="">Все направления</option>${categories.map(c=>`<option value="${c.id}">${c.name}</option>`).join('')}</select></label>
<label>Состав партии<textarea name="batch" maxlength="650" placeholder="Например, КСк 3-5 — 2 шт., фильтр GL41H-16 DN 32 — 2 шт."></textarea></label>
<label class="consent"><input type="checkbox" name="analogs">Рассмотреть аналоги</label>
<button class="btn">Продолжить заявку</button><small>Контакты и файл можно добавить перед отправкой через WhatsApp.</small></form></div>`
const water=models.filter(x=>x.i===15)
function selector(k,label){
 const v=[...new Set(water.map(x=>x.specs[k]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ru',{numeric:true}))
 return `<label>${label}<select name="${k}"><option value="">Все</option>${v.map(n=>`<option>${n}</option>`).join('')}</select></label>`
}
export const waterFilter=`<form class="waterFilter" action="catalog.html#finder"><input type="hidden" name="section" value="piping"><div class="waterTop"><strong>Подбор арматуры</strong>${link('wholesale','Запросить оптовый прайс')}</div><div class="waterOptions">${selector('DN','Диаметр DN')+selector('PN','Давление PN')+selector('Присоединение','Присоединение')+selector('Материал','Материал')}<button class="btn">Подобрать</button></div><small>Если выбрано несколько параметров, покажем позиции, которые подходят по всем сразу.</small></form>`
export const finderWater=`<div id="pipeOptions" hidden>${selector('DN','Диаметр DN')+selector('PN','Давление PN')+selector('Присоединение','Присоединение')+selector('Материал','Материал')}</div>`
export function bundle(x){
 if(x.id==='piping')return waterFilter
 if(x.i===15){
 const dn=x.specs?.DN
 return `<div class="supplyNote"><div><strong>${dn?'Другие позиции DN '+dn:'Комплектация объекта'}</strong><p>Сверьте рабочую среду, температуру, давление и присоединение. Одинаковый DN не гарантирует совместимость.</p></div><div>${dn?`<a href="catalog.html?section=piping&DN=${dn}#finder">Подобрать по DN ${dn}</a>`:link('piping','Подбор по DN и PN')}<a href="wholesale.html?item=${x.id}">Оптовый запрос</a></div></div>`
 }
 if(![0,5,6].includes(x.i)||x.id.startsWith('sfo')||/электр/i.test(x.name)||lineage(x).some(t=>['sfo','sfots'].includes(t.id)))return ''
 const dn=x.specs?.['Диаметр патрубков, Ду мм']||x.specs?.['dy, мм']
 const has=dn&&water.some(t=>t.specs.DN===dn)
 return `<div class="supplyNote"><div><strong>Обвязка и арматура${has?' · DN '+dn:''}</strong><p>${has?'Диаметр взят из характеристик патрубка. ':''}Проверьте давление, температуру и тип соединения перед заказом.</p></div><div>${has?`<a href="catalog.html?section=piping&DN=${dn}#finder">Позиции DN ${dn}</a>`:link('piping','Арматура и насосы')}<a href="quote.html?item=${x.id}&calc=${encodeURIComponent('Прошу подобрать комплект обвязки с учётом рабочей среды, температуры и давления.')}">Запросить комплект</a></div></div>`
}

