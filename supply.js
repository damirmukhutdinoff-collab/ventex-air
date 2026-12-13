import {I,link} from './components.js'
import {categories} from './data.js'
export const supplyBanner=`<div class="offers"><a href="wholesale.html"><small>Для снабжения</small><strong>Оптовый расчёт по ведомости</strong><span>Запросить цены и сроки</span><img src="assets/hero.webp" alt=""></a><a href="custom.html"><small>Замена оборудования</small><strong>Подбор по фото шильдика</strong><span>Приложить фото</span><img src="assets/shop/fan-0.webp" alt=""></a></div>`
const catalogPrice=`<a href="assets/ventex-catalog.xlsx" download>${I('Download')}Номенклатура без цен · Excel</a>`
export const wholesale=`<div class="trade"><div><div class="kicker">Для закупок и монтажа</div><h2>Цена и срок под ваш заказ</h2><p>Укажите город, направление и объём партии. Добавьте перечень позиций или приложите ведомость на следующем шаге. Если вы уже собрали спецификацию, добавим её к запросу.</p><p>Менеджер уточнит наличие, цену в тенге, условия оплаты и стоимость доставки.</p>${catalogPrice}<div class="tradeLinks">${link('spec',I('ClipboardList')+'Собрать спецификацию')}${link('delivery',I('Truck')+'Доставка и оплата')}<a href="tel:+77066044136">${I('Phone')}+7 706 604 41 36</a></div></div>
<form id="priceRequest" action="quote.html"><h2>Запросить оптовый прайс</h2>
<label>Город поставки<input name="city" required maxlength="90" list="cities" placeholder="Например, Алматы"></label><datalist id="cities">${['Алматы','Астана','Шымкент','Караганда','Актобе','Атырау','Павлодар','Усть-Каменогорск','Костанай','Актау'].map(t=>'<option>'+t+'</option>').join('')}</datalist>
<label>Направление<select name="branch"><option value="">Все направления</option>${categories.map(c=>`<option value="${c.id}">${c.name}</option>`).join('')}</select></label>
<label>Состав партии<textarea name="batch" maxlength="650" placeholder="Например, КСк 3-5 — 2 шт., ВР 80-75 №5 — 2 шт."></textarea></label>
<label class="consent"><input type="checkbox" name="analogs">Рассмотреть аналоги</label>
<button class="btn">Продолжить заявку</button><small>Контакты и файл можно добавить перед отправкой через WhatsApp.</small></form></div>`
