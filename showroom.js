import {categories,byId,lineage,children,metrics,kinds,origin} from './data.js'
import {I,link as a,photo,actions,action} from './components.js'
import {picture,isCoil} from './visuals.js'
const req=(x,msg,label,c='')=>`<a class="${c}" href="quote.html?item=${x.id}&calc=${encodeURIComponent(msg)}">${label}</a>`
const offer=encodeURIComponent('Прошу согласовать новогоднюю скидку 5% или 6% и рассчитать стоимость поставки.')
export const slides=`<div class="hero theatre" role="region" aria-label="Предложения завода" aria-roledescription="карусель">
<div class="sr"><h1>VENTEX AIR Kazakhstan — завод вентиляционного и теплообменного оборудования</h1></div>
<div class="scene frost" data-until="2027-01-01T00:00:00+05:00">
<img alt="" src="assets/winter.webp" fetchpriority="high">
<div class="wrap"><div class="eyeline">Новогоднее предложение</div><h2>Скидка <em>5%</em> или <em>6%</em><br>на оборудование</h2><p>До 31 декабря 2026 года. Размер скидки согласуем при расчёте вашей заявки.</p><a class="btn" href="quote.html?calc=${offer}">Запросить скидку</a></div></div>
<div class="scene blower" inert><img src="assets/bluefan.webp" alt="">
<div class="wrap"><div class="eyeline">Промышленная вентиляция</div><h2>Вентилятор<br>на замену</h2><p>Знаете маркировку? Найдите свой типоразмер и сравните варианты двигателя.</p>${a('fans-radial-nye','Выбрать вентилятор','btn')}</div></div>
<div class="scene plantview" inert><img src="assets/industrial.webp" alt="">
<div class="wrap"><div class="eyeline">Собственное производство · Алматы</div><h2>Калориферы<br>по вашим размерам</h2><p>Пришлите чертёж или фото шильдика. Проверим размеры рамы, патрубки и параметры теплоносителя.</p>${a('custom','Передать чертёж','btn')}</div></div>
<div class="scene bulk" inert><img src="assets/hero.webp" alt=""><div class="wrap"><div class="eyeline">Для монтажных организаций</div><h2>Весь объект<br>в одном КП</h2><p>Пришлите ведомость оборудования. Уточним цены на партию и сроки доставки в ваш город.</p><a class="btn" href="wholesale.html">Рассчитать партию</a></div></div>
<div class="wrap reel"><button class="motion" aria-label="Пауза"></button>${['Новогодняя скидка','Вентиляторы','Калориферы','Оптовый расчёт'].map((x,i)=>`<button data-frame="${i}" aria-label="${x}" aria-current="${i===0}"></button>`).join('')}<span class="position"></span><span class="legend">Визуализация оборудования</span></div></div>`
const text={
 'vts-14-46':'Радиальный вентилятор среднего давления для приточных и вытяжных сетей. При замене сверьте положение выходного патрубка и направление вращения.',
 'vts-4-75':'Радиальный вентилятор низкого давления для воздухообмена в производственных помещениях. Подберите двигатель по сопротивлению сети и расходу воздуха.',
 'vr-80-75':'Радиальный вентилятор низкого давления для приточных и вытяжных систем. Максимальный напор и расход могут относиться к разным режимам работы.',
 'vts-6-28':'Радиальный вентилятор высокого давления для сетей с большим сопротивлением. Для проверки рабочей точки нужна аэродинамическая кривая.',
 'vtsp-7-40':'Пылевой вентилятор для перемещения запылённого воздуха. Уточните состав, размер частиц и допустимую концентрацию пыли.',
 'vkr':'Крышный вентилятор для вытяжки через кровлю. Сверьте размеры монтажного стакана и присоединительного фланца.',
 'vo-06-300':'Осевой вентилятор для подачи и удаления воздуха. Проверьте направление потока и свободное сечение проёма.',
 dn:'Дымосос для удаления дымовых газов из котельной установки. При подборе учитывают температуру газов и сопротивление газохода.',
 vdn:'Дутьевой вентилятор для подачи воздуха в топку котла. Для выбора привода нужны рабочие режимы горелок и сопротивление воздушного тракта.',
 ksk:'Водяной калорифер для нагрева приточного воздуха. Для проверки мощности нужны температуры воды на входе и выходе и температура поступающего воздуха.',
 kpsk:'Паровой калорифер для нагрева воздуха в приточных системах. Для подбора укажите давление пара и условия отвода конденсата.',
 sfo:'Электрический калорифер нагревает проходящий воздушный поток. Для подключения проверьте доступную электрическую мощность и напряжение сети.',
 sfots:'Электрический агрегат для воздушного отопления. Согласуйте питание, режимы управления и защиту от перегрева.',
 ao2:'Воздушно-отопительный агрегат для обогрева цехов и складов. Вентилятор подаёт воздух через теплообменник в рабочую зону.',
 'std-300':'Агрегат для воздушного отопления промышленных помещений. При подборе учитывают высоту установки и направление воздушной струи.'
}
function narrative(x){
 if(x.i===15)return '<p>'+((x.specs?byId.get(x.parent).detail:x.detail)||categories[x.i].desc)+'</p>'
 const keys=[x,...lineage(x).reverse()].map(t=>t.id)
 const s=x.specs||{}
 let intro=text[keys.find(k=>text[k])]
 if(x.i===10)intro='Циклон отделяет твёрдые частицы из воздушного потока. Для проверки эффективности очистки укажите фракцию пыли и её концентрацию на входе.'
 if(x.i===4&&x.specs)intro='Приточно-вытяжная установка с рекуперацией тепла. При выборе места монтажа оставьте доступ к фильтрам и теплообменнику для обслуживания.'
 if(!intro)intro=categories[x.i].desc
 if(x.specs){
 const [q,p,w,m]=metrics(x)
 const size=s['H и B, мм']
 const span=s['L, мм']||s['B, мм']
 let facts=''
 if(x.i===0&&span&&s['H, мм'])facts=`Размер теплообменной части ${span} × ${s['H, мм']} мм. При подборе замены проверьте также размер рамы и расположение патрубков.`
 else if(size)facts=`Сечение ${size} × ${size} мм. Площадь теплообмена и масса зависят от числа рядов трубок.`
 else if(x.i===10&&s['Диаметр, мм'])facts=`Диаметр циклона ${s['Диаметр, мм']} мм. ${s['Высота, мм']?'При высоте '+s['Высота, мм']+' мм оставьте место для выгрузки пыли.':''}`
 else if(x.i===5&&s['Установленный вентилятор'])facts='Вентилятор в комплектации — '+s['Установленный вентилятор']+'.'
 else if(q)facts=`Расход воздуха по каталогу — ${q} м³/ч.${m?' Масса — '+m+' кг.':''}`
 if(facts)intro+=' '+facts
}
 const pair=Object.entries(s).filter(([k])=>/Количество рядов|Число ходов|Установленный водяной калорифер|Диаметр патрубков|Температура перемещаемой среды|Присоединительный размер|Температурная эффективность|Установочный диаметр/.test(k)).slice(0,3)
 return `<p>${intro}</p>${pair.length?specs(pair):''}`
}
function specs(entries){
 return '<dl class="facts">'+entries.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')+'</dl>'
}
export function quickData(x,n=3){
 const s=x.specs
 if(!s)return ''
 if(x.i===15)return specs(Object.entries(s).slice(0,n))
 const [flow,powerHead,power,mass]=metrics(x)
 const entries=[['Расход воздуха',flow,'м³/ч'],[s['Максимальный напор, Па']?'Макс. напор':'Давление',powerHead||s['Максимальный напор, Па'],'Па'],[x.i===5||x.i===0?'Мощность':x.i===4?'Потребление':'Двигатель',power,'кВт'],['Масса',mass||s['Масса нетто, кг'],'кг'],['Диаметр',s['Диаметр, мм'],'мм'],['Уровень шума',s['Шум, дБ(А)'],'дБ(А)']]
 return specs(entries.filter(t=>t[1]).slice(0,n).map(([k,v,u])=>[k,v+' '+u]))
}
export const family=x=>lineage(x).reverse().find(t=>t.kind==='series')||byId.get(x.parent)||x
export function entryCard(x){
 const label=x.specs?origin(x):kinds[x.kind]
 return `<article class="stock" data-sku="${x.sku||''}"><div class="topline"><small>${label}</small>${action('fav',x.id,'В избранное')}</div><a class="portrait" href="${x.id}.html">${photo(x)}<h3>${x.name}</h3></a>${quickData(x)||'<p>'+x.desc+'</p>'}<div class="bar"><button data-add="${x.id}">${I('Plus')}В спецификацию</button>${action('compare',x.id,'Сравнить')}</div></article>`
}
export function assortment(list,title='Исполнения'){
 const groups=new Map()
 for(const y of list){const k=byId.get(y.parent);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(y)}
 return `<div class="stockList"><div class="stockHeading"><h2>${title} <sup>${list.length}</sup></h2>${list.length>5?'<label class="within">'+I('Search')+'<input aria-label="Найти в списке" placeholder="Модель или артикул" type="search"></label>':''}</div><small>Иллюстрации серий. Выберите исполнение для просмотра всех параметров.</small><p class="emptyStock" hidden>Ничего не найдено. Измените запрос.</p>${[...groups].map(([k,l])=>`<div class="stockGroup">${groups.size>1?'<h3>'+a(k.id,k.name)+'</h3>':''}<div class="stockGrid">${l.map(entryCard).join('')}</div></div>`).join('')}</div>`
}
export function directory(list){
 if(list[0]?.specs)return assortment(list,'Варианты')
 return '<div class="directory showroom">'+list.map(x=>{
 const names=(children.get(x.id)||[]).filter(y=>y.kind==='series').slice(0,3).map(y=>y.name)
 return `<a href="${x.id}.html">${photo(x)}<strong>${x.name}</strong>${names.length?'<span>'+names.join(' · ')+'</span>':''}<small>${x.count?'Исполнений · '+x.count:x.kind==='size'?'Уточнить параметры':'По запросу'}</small></a>`
 }).join('')+'</div>'
}
function art(x,scheme=''){
 const extra=x.i===1&&[...lineage(x),x].some(y=>['fans-radial-nye','vtsp-7-40'].includes(y.id))
 const views=[[picture(x),isCoil(x)?'Пропорции по размерам из каталога':'Общий вид'],...(isCoil(x)?[[picture(family(x)),'Пример конструкции серии']]:[]),...(extra?[['ahu-8','Пример рабочего колеса'],['ahu-11','Пример двигателя']]:[])]
 const src=(p)=>'assets/'+(p.includes('.')?p:'shop/'+p+'.webp')
 return `<div class="media studio"><div id="art"><figure class="photoStage"><img src="${src(views[0][0])}" alt="Иллюстрация · ${x.name}" fetchpriority="high"><figcaption>${x.specs?'Визуализация серии':'Иллюстрация раздела'} · ${views[0][1]}</figcaption></figure>${scheme?'<div class="sketch" hidden>'+scheme+'</div>':''}</div><div class="film">${views.length>1||scheme?views.map(([p,t],i)=>`<button title="${t}" data-photo="${src(p)}" aria-pressed="${i===0}"><img src="${src(p)}" alt="${t}"></button>`).join(''):''}${scheme?'<button data-photo="" title="Схема размеров" aria-pressed="false">'+I('DraftingCompass')+'Схема</button>':''}<button class="enlarge">${I('Search')} Увеличить</button></div>${scheme?'<button class="svgSave" hidden>Скачать схему SVG</button>':''}</div>`
}
export function detail(x,scheme=''){
 const model=!!x.specs,cat=categories[x.i],sub=children.get(x.id)||[]
 const series=family(x),label=model?origin(x):kinds[x.kind]
 const overview=`<div class="product model focus">${art(x,scheme)}<div class="order"><div class="sourceLine">${x.i===15&&model?'Справочная модель · ':''}${label}${x.sku?' · Арт. '+x.sku:''}</div>${model?'<h1>'+x.name+'</h1>':''}${model?quickData(x,4):narrative(x)}${!model&&x.kind==='part'?'<p>Пришлите маркировку оборудования и размеры узла для проверки совместимости.</p>':''}${model?'<label class="orderQty">Количество <input type="number" min="1" max="99999" step="1" value="1" required data-order-qty> шт.</label>':''}<div class="orderBtns"><a class="btn" href="quote.html?item=${x.id}">Запросить КП</a><button class="btn light" data-add="${x.id}">${I('Plus')}В спецификацию</button></div><div class="secondary"><button data-compare="${x.id}">${I('ChartNoAxesColumn')}Сравнить</button><button data-fav="${x.id}">${I('Heart')}В избранное</button></div>${model?`<a class="pdfLink" download href="sheets/${x.id}.pdf">${I('Download')}Карточка модели · PDF</a>`:`<a class="pdfLink" download href="${cat.id}.txt">${I('Download')}Опросный лист</a>`}</div></div>`
 if(!model){
 const ref=x.ref||series?.ref
 return overview+(ref?`<a class="ref" href="${ref}" rel="noopener" target="_blank">Типоразмеры у производителя ${I('ArrowUpRight')}</a>`:'')+(x.id.startsWith('vr-80-75-no-')?a('wheel-'+x.id,'Подобрать рабочее колесо','ref'):'')
 }
 const doc=(x.pdf||[]).map((u,i)=>`<a href="${u}" target="_blank" rel="noopener">${I('FileText')}${u.includes('katalog')?'Каталог':'Документ'} ${label} · PDF ${x.pdf.length>1?i+1:''}</a>`).join('')
 return overview+`<div class="chapter"><a href="#specs">Характеристики</a><a href="#manuals">Документы</a>${a(series.id,'Серия '+series.name)}${a('delivery','Доставка')}</div><div class="reading"><div><h2 id="specs">Характеристики</h2>${specs(Object.entries(x.specs))}</div><aside><h2>О модели</h2>${narrative(x)}<p class="attribution">Справочные данные · <a href="${x.source}" target="_blank" rel="noopener">${label} ${I('ArrowUpRight')}</a>${x.i===15?'<br>Цены в источнике относятся к поставщику. Стоимость и наличие для вашего заказа уточним в КП.':''}</p><h2 id="manuals">Документация</h2><div class="packet">${doc}${req(x,'Прошу предоставить паспорт и чертёж изделия',I('FileText')+'Паспорт и чертёж по запросу')}${req(x,'Прошу указать изготовителя и предоставить применимые документы о соответствии',I('ShieldCheck')+'Запросить документы о соответствии')}${a('documents','Библиотека документов')}</div></aside></div>`
}
export function paperwork(){
 const docs=[['Сертификат соответствия','Проверка требований к изделию, области действия и срока документа.'],['Декларация о соответствии','Для сверки обозначения модели, изготовителя и применимых регламентов.'],['Подтверждение происхождения','Для закупок, где требуется установить страну изготовления партии.'],['Подтверждение производителя','Для проверки сведений о заводе и производственной площадке.'],['Паспорт изделия','Характеристики, заводской номер и отметка о приёмке конкретной единицы.'],['Протокол испытаний','Методика, режимы и фактические результаты проведённых проверок.'],['Сертификат на материал','Для сверки марки, партии и показателей материала с требованиями проекта.']]
 return `<div class="proof"><div><div class="kicker">Для отдела закупок</div><h2>Документы на оборудование</h2><p>Выберите, что нужно для вашей закупки. В заявке укажите модель и страну поставки. Инженер уточнит, какие документы применимы и доступны у изготовителя.</p></div><div>${docs.map(([t,p])=>`<details><summary>${I('FileText')}${t}</summary><p>${p}</p><a href="quote.html?calc=${encodeURIComponent('Прошу проверить наличие и предоставить документ «'+t+'» для модели ')}">Запросить документ</a></details>`).join('')}</div></div>`
}
