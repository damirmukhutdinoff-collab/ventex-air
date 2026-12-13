import {categories,children,byId,lineage,series} from './data.js'
import {link,photo} from './components.js'
export function access(x){
 if(!['category','group','series'].includes(x.kind))return ''
 const cat=categories[x.i],options=series.filter(y=>lineage(y).includes(x))
 const to='catalog.html?section='+cat.id+(['series','group'].includes(x.kind)?'&line='+x.id:'')+'#finder'
 return `<div class="access">${x.kind==='category'?photo(x):''}<div>${x.count?`<a class="btn" href="${to}">Фильтры · ${x.count} исполнений</a>`:`<a href="quote.html?item=${x.id}">Подбор по заданию →</a>`}${options.length?`<label>Серия<select id="jump"><option value="">Выберите из списка</option>${options.map(y=>'<option value="'+y.id+'">'+y.name+'</option>').join('')}</select></label>`:''}<a href="${cat.id}.txt" download>Опросный лист ↓</a></div></div>`
}
export function scope(x,parts){
 if(x.kind==='category')return `<h2>Условия заказа</h2><div class="guide">${link('production','Собственное производство','tile')}${link('custom','Изготовление по чертежам','tile')}${link('dealers','Поставка оборудования партнёров','tile')}</div><p>В Алматы изготавливаем калориферы. Для других изделий способ изготовления или поставки и завод уточняем при согласовании заказа. Справочные характеристики относятся к указанным источникам.</p>`
 if(!x.specs&&x.kind!=='size')return ''
 const ask=(title,msg)=>'<a class="tile" href="quote.html?item='+x.id+'&calc='+encodeURIComponent(msg)+'">'+title+' →</a>'
 const types=(children.get(parts)||[]).slice(0,12)
 return `<h2>Комплектация и запасные части</h2><p>Для ${x.name} согласуйте состав поставки, присоединительные размеры и исполнение. Для замены узла приложите фото шильдика и чертёж. Совместимость проверяется отдельно.</p><div class="guide">${ask('Состав поставки','Прошу указать состав поставки, материалы, исполнение и опции')}${ask('Документы','Прошу предоставить паспорт, габаритный чертёж и рабочие характеристики по выбранному исполнению')}${ask('Подобрать запчасть','Прошу проверить совместимость и подобрать запасную часть. Наименование узла — ')}</div><div class="sizes">${link(parts,'Раздел комплектующих →')}${types.map(t=>link(t.id,t.name)).join('')}</div>`
}
const steps={
 export:[['Маршрут','Укажите страну, город, адрес склада и ограничения для разгрузки.'],['Условия поставки','Согласуйте базис Incoterms, валюту, перевозчика, упаковку и распределение расходов.'],['Документы','Уточните требования к инвойсу, упаковочному листу, подтверждению происхождения и документам соответствия для страны ввоза.']],
 dealers:[['Ассортимент','Подберите серии и добавьте объёмы в спецификацию. Для повторных поставок укажите график.'],['Условия работы','Сообщите регион, формат продаж и требования к маркировке. Скидки, минимальную партию и сроки согласуем по заявке.'],['Первая закупка','Проверьте в предложении производителя каждой позиции, комплектность, оплату и порядок отгрузки.']],
 service:[['Идентификация','Пришлите номер заказа, обозначение изделия, серийный номер и фото заводской таблички.'],['Обращение','Опишите проявление проблемы и условия эксплуатации. Для замены укажите узел и присоединительные размеры.'],['Согласование','После сверки с документацией согласуем возможный формат помощи, сроки и стоимость. Гарантийные условия определяются договором.']]
}
export function services(id){
 return '<div class="guide">'+steps[id].map(([t,p],i)=>'<section class="tile"><small>0'+(i+1)+'</small><h3>'+t+'</h3><p>'+p+'</p></section>').join('')+'</div><div class="row tools">'+link('spec','Собрать спецификацию →')+link(id==='service'?'parts':'delivery',id==='service'?'Запасные части →':'Доставка и оплата →')+link('documents','Документы →')+'</div>'
}
