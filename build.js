import fs from 'node:fs'
import {categories as cats,series,items,models,children,lineage,byId,origin,kinds} from './data.js'
import {I,link as a,photo,grid,actions,menu,quote,table,field} from './components.js'
const url='https://damirmukhutdinoff-collab.github.io/ventex-air/'
const write=(name,data)=>fs.writeFileSync('docs/'+name,data)
fs.mkdirSync('docs',{recursive:true})
fs.cpSync('assets','docs/assets',{recursive:true})
import {build,transform} from 'esbuild'
await build({entryPoints:['entry.js','app.js'],bundle:true,splitting:true,format:'esm',outdir:'docs',chunkNames:'runtime-[name]',minify:true,target:'es2022',charset:'utf8'})
write('style.css',(await transform(fs.readFileSync('style.css','utf8'),{loader:'css',minify:true})).code)
write('.nojekyll','')
for(const f of ['models.json','tree.json'])write(f,JSON.stringify(JSON.parse(fs.readFileSync(f))))
if(items.length!==byId.size)throw Error('Повторный адрес')
for(const x of items){
 if(!/^[a-z0-9-]+$/.test(x.id)||menu[x.id]&&x.id!=='parts')throw Error(x.id)
 if(/[<>]/.test(JSON.stringify(x))||x.specs&&(!Object.keys(x.specs).length||![x.source,...x.pdf||[]].every(u=>/^https:\/\/[^"<> ]+$/.test(u))))throw Error('Проверьте данные '+x.id)
}
const brand=a('index',`<svg viewBox="0 0 52 46" fill="currentColor" stroke="none"><path d="M0 4h12l14 26L40 4h12L30 44h-8z"/><path fill="#0081ed" d="M17 4h18l-9 17z"/></svg><b>VENTEX <em>AIR</em><small>K A Z A K H S T A N</small></b>`,'brand')
const tel='<a class="tel" href="tel:+77066044136">'+I('Phone')+'+7 706 604 41 36</a>',wa='<a class="btn light" href="https://wa.me/77066044136">WhatsApp '+I('ArrowUpRight')+'</a>'
const btn=(id,label,cl='')=>a(id,label+' '+I('ArrowRight'),'btn '+cl)
const nav=Object.entries(menu).map(([k,v])=>a(k,v))
import {top,headline,home,factoryPages} from './factory.js'
const header=top(brand,tel)


const contacts=`<div class="row">${tel}${wa}<a href="https://2gis.kz/almaty/search/Емцова%2026А">${I('MapPin')} Алматы, ул. Емцова, 26А ${I('ArrowUpRight')}</a></div>`
const footer=`<footer><div class="wrap">${brand}<div class="links">${nav.join('')}</div>${contacts}<hr><small>© VENTEX AIR KAZAKHSTAN · Изображения оборудования — иллюстрации. Исполнение уточняется при заказе.</small></div></footer>
<div id="toast" hidden role="status"></div><script type="module" src="entry.js"></script>`
let paths=[]
function page(id,title,body,desc=title+' — подбор оборудования и поставка по Казахстану и СНГ. Алматы, ул. Емцова, 26А.',parent){
const home=id==='index',path=url+(home?'':id+'.html')
if(!['404','spec','fav','compare'].includes(id))paths.push(path)
const item=byId.get(id)
const structured=parent?[{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{name:'Главная',id:'index'},{name:'Каталог',id:'catalog'},...parent,item].map((t,i)=>({'@type':'ListItem',position:i+1,name:t.name,item:url+(i?t.id+'.html':'')}))},...item?.specs?[{'@context':'https://schema.org','@type':'Product',name:item.name,sku:item.sku,url:path,description:desc,additionalProperty:Object.entries(item.specs).map(([name,value])=>({'@type':'PropertyValue',name,value}))}]:[]]:[]
const layout=item||id==='catalog'
const full=title+' | VENTEX AIR Kazakhstan'
write(id+'.html',`<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${full}</title><meta name="description" content="${desc}"><link rel="canonical" href="${path}"><meta property="og:title" content="${full}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${url}assets/hero.webp"><meta property="og:url" content="${path}"><meta property="og:type" content="website">${id==='404'?'<base href="'+url+'">':''}<link rel="icon" href="assets/icon.svg"><link rel="stylesheet" href="style.css"><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:'VENTEX AIR KAZAKHSTAN',url,telephone:'+77066044136',address:{'@type':'PostalAddress',addressLocality:'Алматы',streetAddress:'ул. Емцова, 26А',addressCountry:'KZ'}})}</script><script type="application/ld+json">${JSON.stringify(structured)}</script></head><body>${header}<main id="content">${home?body:`<section class="wrap">${layout?'<div class="catalogLayout"><details class="tree"><summary>Каталог продукции</summary><div id="branches"></div></details><div class="catalogBody">':''}<div class="crumb">${a('index','Главная')} / ${parent?a('catalog','Каталог')+' / '+(parent.map(t=>a(t.id,t.name)+' / ').join('')):''}${title}</div>${item?.specs?"":"<h1>"+title+"</h1>"}${body}${layout?'</div></div>':''}</section>`}</main>${footer}</body></html>`)
}

const desc='VENTEX AIR KAZAKHSTAN — производство калориферов в Алматы, инженерный подбор и комплексная поставка вентиляционного оборудования для промышленных объектов.'

const plant=`<div class="split"><div><h2>Производство в Алматы</h2><p>Изготавливаем промышленные калориферы для приточной вентиляции и воздушного отопления. При замене существующего узла начинаем с установочных размеров и режима работы.</p>${btn('production','О производстве')}</div><div><h2>Изготовление по ТЗ</h2><p>Укажите расход воздуха, температуры, теплоноситель и количество. Габаритный чертёж, фото шильдика и спецификацию можно передать инженеру в WhatsApp.</p>${btn('quote','Передать задание','light')}</div></div>`
const industries=`<h2>Отрасли применения</h2>${table([['Объекты','Что учесть при подборе'],['Металлургия, горнодобывающая промышленность','Запылённость, абразивность частиц, температура потока'],['Энергетика и нефтегазовая отрасль','Состав среды и требования к специальному исполнению'],['Сельское хозяйство и пищевая промышленность','Влажность, санитарные требования и режим очистки'],['Склады, цеха, логистические центры','Высота помещений, открывание ворот и теплопотери'],['Строительство и коммерческие здания','Шум, монтажные проёмы и доступ к обслуживанию']])}`
const tools=`<div class="row tools">${btn('engineering','Инженерные расчёты')+btn('documents','Опросные листы','light')+btn('spec','Составить спецификацию','light')}</div>`
page('index',headline,home(contacts,industries),desc)





const shelf=`<div class="row tools">${[8,9,10].map(i=>a(Object.keys(menu)[i],I(['Heart','ChartNoAxesColumn','ClipboardList'][i-8])+Object.values(menu)[i],'btn light')).join('')}</div>`

const directory=list=>'<div class="directory">'+list.map(x=>a(x.id,(x.kind==='category'?photo(x):'')+`<span>${x.name}<small>${x.count?x.count+' моделей и исполнений':x.kind==='model'?x.desc:x.kind==='category'?'Подбор по заданию':x.desc===x.name?kinds[x.kind]:x.desc}</small></span>${I('ChevronRight')}`)).join('')+'</div>'
const select=(list,placeholder)=>'<option value="">'+placeholder+'</option>'+list.map(x=>`<option value="${x.id}">${x.name}</option>`).join('')
const finder=`<h2>Подбор по характеристикам</h2><p>Введите значение в нужных единицах. Если указан диапазон, в выборку попадут исполнения, в которые входит заданное значение. Для установок с режимами L, M и H приведена точка H. Мощность нагрева и мощность двигателя сравнивайте в пределах одной группы.</p><form id="finder"><div class="formgrid"><label>Маркировка или артикул<input type="search" id="query" placeholder="КСк 3-5, ДН-19, 8417"></label><label>Раздел<select id="filter">${select(cats.filter(x=>x.count),'Все модели')}</select></label></div><button type="button" id="filterButton" aria-expanded="false" class="mobile btn">${I('ListFilter')} Фильтры</button><div id="advanced"><div class="formgrid"><label>Серия<select id="series">${select(series.filter(x=>x.count),'Все серии')}</select></label><label>Типоразмер<select id="size"></select></label></div><div class="metrics">${['Расход, м³/ч','Давление, Па','Мощность, кВт','Масса, кг','Диаметр или L, мм','Исполнение'].map((l,i)=>`<label>${l}<input data-metric="${i}" ${i===5?'':'type="number" step="any" min="0"'}></label>`).join('')}</div></div><div class="row"><select id="sort" aria-label="Сортировка"><option value="">По серии</option><option value="name">По названию</option><option value="0">По расходу</option><option value="2">По мощности</option></select><button type="button" id="layout">Карточки</button><button type="reset">Сбросить</button></div></form><h3 id="counter"></h3><div id="list"></div><div id="paging" class="row"><button id="back">← Назад</button><span id="pageno"></span><button id="more">Далее →</button></div>`
page('catalog',menu.catalog,`<p>${cats.length} направлений · ${series.length} серий · ${models.length} справочных карточек. Модели из сторонних каталогов приведены для подбора и запроса аналогов. Производителя, наличие и условия поставки согласуем в предложении.</p><div class="row"><a class="btn" href="#finder">Подбор по параметрам ↓</a>${a('spec','Моя спецификация →')}<a href="catalogue.pdf" download>${I('Download')} Каталог PDF</a></div><h2>Разделы каталога</h2>${directory(cats)}${finder}<div id="recent"></div>`)
const duct=`<h2>Прямоугольный воздуховод</h2><form id="duct" class="panel"><div class="formgrid">${['Ширина','Высота','Длина','Толщина металла'].map(s=>field(s+', мм','type="number" required min="0.01" step="any" max="100000"')).join('')}</div><button class="btn">Рассчитать сечение</button><output></output><a hidden>Запросить изготовление →</a></form><p>Круглые сечения для запроса, мм — 100, 125, 160, 200, 250, 280, 315, 355, 400, 450, 500, 560, 630, 710, 800, 900, 1000, 1120, 1250, 1400, 1600. Доступность уточните у инженера.</p>`
const notes=['Передайте график теплоносителя или параметры питания, температуры воздуха до и после нагрева. Для замены проверьте сторону подключения и габариты рамы.','Укажите рабочую точку, направление вращения, положение корпуса и свойства среды. Крайние значения расхода и давления могут соответствовать разным точкам кривой.','Измерьте проём в свету и уточните допустимый уровень шума. Для наружной установки укажите защиту от осадков.','Укажите размеры по внутреннему сечению, материал и способ соединения. Для фасонных деталей приложите эскиз с ориентацией отводов.','Опишите состав секций в направлении потока. Укажите свободный напор и пространство для обслуживания.','Уточните высоту подвеса и длину струи. Мощность зависит от температуры воздуха в зоне забора.','Задайте температуры и расходы обеих сред. Для проверки потерь давления нужны допустимые значения по обоим контурам.','Укажите сечение и привод. Для противопожарного исполнения запросите сертификат на конкретную модификацию и проверьте предел огнестойкости.','Укажите класс вместе со стандартом ISO 16890 или EN 1822. Для обозначений G, M, F приложите исходную спецификацию.','Для подбора нужны октавные уровни шума до глушителя и требуемое снижение по каждой полосе.','Уточните дисперсность и концентрацию пыли, способ выгрузки и наличие бункера. Сравнивайте эффективность только для одинакового состава частиц.','Пришлите фото шильдика машины, обозначение узла, эскиз посадочных мест и материал. Совместимость проверяется по документации конкретного исполнения.','Укажите фактическую температуру газа, запылённость и требуемое разрежение. Для замены согласуйте вращение и положение выходного патрубка.','Для расчёта укажите источники выделений, одновременность работы и требования к остаточной запылённости.','Приложите функциональную схему, перечень сигналов и характеристики нагрузок. Уточните интерфейс диспетчеризации.']
const partMap={0:'parts-kalorifery',1:'parts-ventilyatory',12:'parts-dymososy',10:'parts-tsiklony',13:'parts-aspiratsiya'}
const modelTable=list=>table([['Модель / исполнение','Характеристики','Источник','Действия'],...list.map(x=>[a(x.id,x.name),x.desc,origin(x),actions(x)])])
function sheet(x){
 const s=x.specs
 const label=origin(x)
 const src=`<a target="_blank" rel="noopener" href="${x.source}">${label} ↗</a>`
 const dims=s['L, мм']&&s['H, мм']?['L','H']:s['B, мм']&&s['H, мм']?['B','H']:s['H и B, мм']?['H и B','H и B']:s['Диаметр, мм']?['Диаметр','Высота']:null
 const scheme=dims?`<figure class="diagram"><svg viewBox="0 0 360 245" role="img" aria-label="Схема основных размеров"><g fill="#e4eefb" stroke="#245284" stroke-width="1.5">${x.i===10?'<path d="M140 50H245V122L202 195H183L140 122Z"/>':'<rect x="87" y="50" width="212" height="145"/><rect x="96" y="59" width="194" height="127" fill="white"/>'+Array.from({length:22},(_,i)=>'<path d="M'+(105+i*8)+' 60v125"/>').join('')}<path d="M${x.i===10?140:87} 42V20m0 10H${x.i===10?245:299}m0 -10v22M75 50H50m12 0v145m-12 0h25" fill="none"/></g><g text-anchor="middle" font-size="13" fill="#132d52"><text x="193" y="17">${dims[0]} = ${s[dims[0]+', мм']} мм</text><text transform="translate(48 124) rotate(-90)">${dims[1]} = ${s[dims[1]+', мм']} мм</text></g></svg><figcaption>Схема без масштаба. Для монтажа запросите заводской чертёж.</figcaption></figure>`:''
 const media=scheme||gallery(x)||`<figure><img src="assets/${x.i}.webp" alt="Иллюстрация категории ${cats[x.i].name}"><figcaption>Иллюстрация категории. Конструкция модели может отличаться.</figcaption></figure>`
 return `<div class="product model"><div class="media"><div id="art">${media}</div><button class="enlarge" type="button">${I('Search')} Увеличить</button>${scheme?'<button class="svgSave">Скачать схему SVG</button>':''}</div><div><div class="kicker">Поставка по запросу</div><h1>${x.name}</h1><p>Каталог · ${label} ${x.sku?' · Код '+x.sku:''}</p><strong>${x.desc}</strong><p>${cats[x.i].desc}</p><div class="row tools"><a class="btn" href="quote.html?item=${x.id}">Запросить стоимость</a><button class="btn light" data-add="${x.id}">В спецификацию</button></div><div class="row">${actions(x)}<a href="sheets/${x.id}.pdf" download>${I('Download')} Скачать PDF</a></div></div></div><div class="row tools"><a href="#specs">Характеристики</a><a href="#manuals">Документация</a>${a('delivery','Доставка')}<a href="quote.html?item=${x.id}&calc=Уточните%20срок%20поставки">Узнать срок</a></div><h2 id="specs">Технические характеристики</h2><p>${notes[x.i]}</p>
 <p>Источник всех значений — ${src}. Условия измерения и режим работы проверьте по документации изготовителя. Поставка и комплектация VENTEX AIR уточняются при техническом подборе.</p>
 ${table([['Параметр','Значение'],...Object.entries(s)])}
 <h2 id="manuals">Документация</h2> <div class="row">${(x.pdf||[]).map(u=>`<a href="${u}" target="_blank" rel="noopener">${I('FileText')} ${u.includes('katalog')?'Каталог':'Документ'} ${label} · PDF</a>`).join('')}<a href="quote.html?item=${x.id}&calc=Прошу%20предоставить%20чертёж%20и%20паспорт">Запросить чертёж и паспорт →</a></div>`
}
import {gallery,selection} from './radial.js'
for(const x of items){
 const cat=cats[x.i],sub=children.get(x.id)||[],variants=sub.filter(t=>t.specs),groups=sub.filter(t=>!t.specs)
 const branch=lineage(x),parent=branch.at(-1)
 const title=x.id==='fans-radial-nye'?'Радиальные вентиляторы':x.specs?x.name:x.kind==='category'?x.name:x.kind==='series'||x.kind==='size'?x.name+' — '+cat.name:x.name+' · '+parent.name
 const peers=x.specs?children.get(x.parent).filter(t=>t!==x&&t.specs):[]
 const peers2=(x.kind==='size'||parent?.kind==='size')?children.get(x.kind==='size'?x.parent:parent.parent).filter(t=>t.kind==='size'&&t!==x&&t!==parent):[]
 const detail=x.specs?sheet(x):`<div class="product"><div><small>${kinds[x.kind]} · ${x.count?x.count+' справочных карточек':'Подбор по техническому заданию'}</small><p>${x.detail&&x.detail!==parent?.name?x.detail+'. ':''}${cat.desc} ${notes[x.i]}</p>${actions(x)}<div class="row tools"><a class="btn" href="quote.html?item=${x.id}">Запросить КП</a><a download href="${cat.id}.txt">Опросный лист ↓</a></div></div>${x===cat?`<figure><button id="zoom" aria-label="Увеличить изображение">${photo(x)}</button><dialog><button id="dismiss">Закрыть</button>${photo(x)}</dialog><figcaption>Визуализация категории</figcaption></figure>`:`<aside class="panel"><h3>Данные для подбора</h3><ul>${cat.fields.map(f=>'<li>'+f+'</li>').join('')}</ul><small>Производитель, доступность и исполнение уточняются при техническом подборе.</small></aside>`}</div>`
 page(x.id,title,(selection(x,groups,variants)||((groups.length?'<h2>Номенклатура</h2>'+directory(groups):'')+(variants.length?'<h2>Модели и исполнения</h2>'+modelTable(variants):'')+detail))+(x.id==='ducts'?duct:'')+(peers.length?'<h2>Другие исполнения и типоразмеры</h2>'+directory(peers):'')+(peers2.length?'<h2>Типоразмеры серии</h2>'+directory(peers2):'')+`<div class="row tools">${a(partMap[x.i]||'parts','Запасные части →')}<a href="quote.html?item=${x.id}&calc=Прошу%20подобрать%20аналог">Подобрать аналог →</a>${a('engineering','Инженерный подбор →')}</div>`+shelf,title+'. '+x.desc+'. '+cat.desc,branch)
 if(x!==cat)continue
 write(cat.id+'.txt','\uFEFFVENTEX AIR KAZAKHSTAN · +7 706 604 41 36\r\nОпросный лист — '+cat.name+'\r\n'+['Компания','Контакт и телефон','Серия / модель',...cat.fields,'Количество','Условия эксплуатации','Монтажные ограничения','Город и срок поставки','Приложения'].join(': ___________________\r\n')+': ___________________')
}
write('brief.txt','VENTEX AIR KAZAKHSTAN · Техническое задание на изготовление\n'+['Предприятие и контакты','Объект и город','Назначение','Обозначение и количество','Расход воздуха, м³/ч','Температуры воздуха, °C','Тепловая нагрузка, кВт','Теплоноситель и режим','Максимальные потери давления, Па','Габариты рамы, мм','Сторона подключения','Условия эксплуатации','Специальные требования','Комплектность и приёмка','Перечень приложенных чертежей','Желаемый срок'].join(': ___________________\n')+': ___________________')
page('documents','Техническая документация',library())
page('engineering','Инженерный центр',`<div class="detail"><div><label>Задача<select id="method">${['Тепловая мощность калорифера','Температура после нагрева','Площадь сечения воздуховода','Скорость воздуха','Рабочая точка вентилятора','Расход по мощности нагревателя','Расход воды через калорифер','Расход пара по перепаду энтальпии','Подбор водяного калорифера','Подбор парового калорифера'].map(t=>'<option>'+t+'</option>').join('')}</select></label><form id="calc"></form></div><div class="panel"><h3>Предварительный расчёт</h3><output id="answer" aria-live="polite"></output><p id="formula"></p><p>Сухой воздух, плотность 1,2 кг/м³, теплоёмкость 1,005 кДж/(кг·К). Без поправок на высоту, влажность и потери. Для Алматы уточните фактическую плотность.</p><a hidden id="transfer" class="btn">Передать инженеру</a><div id="calcExport" hidden><button class="print">Печать / PDF</button><button id="excel">Скачать Excel</button><div id="choices"></div></div></div></div><h2>Справочные величины</h2>${table([['Величина','Пересчёт'],['Объёмный расход','1 м³/с = 3600 м³/ч'],['Мощность','1 кВт = 1000 Вт'],['Давление','1 кПа = 1000 Па']])}<h2>Подбор аналога</h2><p>Укажите в заявке исходную маркировку, рабочий режим и присоединительные размеры. Для проверки совместимости инженер сверит паспорт и чертёж.</p>${btn('quote','Подобрать аналог')+shelf+btn('documents','Документация','light')}`)
page('about',menu.about,'<p>'+desc+'</p><h2>Производство, сборка и поставка</h2><p>В Алматы производим калориферы. Возможность сборки узлов согласуем по проекту. Для оборудования сторонних производителей указываем изготовителя и комплектацию в коммерческом предложении.</p>'+plant+industries+'<h2>Качество и гарантия</h2><p>До заказа согласуйте критерии приёмки, состав документации и гарантийные условия. При получении сверьте маркировку, комплектность и состояние упаковки с договором.</p>'+contacts)
factoryPages(page,contacts)
page('delivery',menu.delivery,'<p>Поставки по Казахстану и СНГ. Укажите город, адрес объекта, ограничения для въезда и желаемую дату получения. Для нескольких площадок разделите объёмы по адресам.</p><h2>Стоимость и расчёты</h2><p>Запросите цену оборудования и перевозки отдельными строками. Валюту, налоги, этапы оплаты и срок действия предложения согласуйте до выставления счёта.</p>'+btn('quote','Запросить расчёт'))
page('partners',menu.partners,'<p>Для проектных институтов, монтажных организаций, подрядчиков и дилеров.</p>'+table([['Задача','Что передать'],['Проектирование','Расчётные режимы, доступное пространство и требования к документации.'],['Комплектация объекта','Ведомость с количеством, допустимыми аналогами и графиком поставки.'],['Регулярные закупки','Регионы, номенклатуру и планируемую периодичность заказов.']])+tools+contacts)
page('contacts','Контакты',contacts+'<h2>Производство в Алматы</h2><p>Республика Казахстан, г. Алматы, ул. Емцова, 26А. Перед визитом согласуйте время по телефону. По ссылке с адресом откроется карта 2ГИС.</p>'+quote)
page('recent','Недавно просмотренные','<p>Здесь сохраняются последние открытые позиции в этом браузере.</p><div id="recent"></div>'+btn('catalog','Перейти в каталог'))
for(const [id,copy] of Object.entries({

dealers:'Для расчёта партии укажите регион продаж, состав заказа и периодичность закупок. Отдельно отметьте позиции, для которых допустимы аналоги. Условия сотрудничества согласуются индивидуально.',
export:'Для поставки из Казахстана укажите страну, пункт назначения, получателя и требования к упаковке. До заключения договора согласуйте базис поставки, валюту и перечень сопроводительных документов.',
service:'Для запроса по обслуживанию укажите номер поставки, маркировку и дату ввода в эксплуатацию. Приложите фото шильдика и описание проблемы. Возможность выезда и сроки согласуются после рассмотрения обращения.'}))page(id,menu[id],'<p>'+copy+'</p>'+tools+quote)
page('quote','Запрос коммерческого предложения',quote)
for(const k of ['fav','compare'])page(k,menu[k],'<div id="'+k+'"></div>'+btn('catalog','Перейти в каталог'))
page('spec',menu.spec,`<div id="lines"></div><form id="manual" class="row">${field('Наименование','required maxlength="120"')}${field('Маркировка','maxlength="80"')}<button class="btn">Добавить позицию</button></form><p>Позиции сохраняются в этом браузере. Укажите технические требования в комментарии к каждой строке.</p><div class="row"><button id="csv" class="btn light">Скачать CSV</button><button id="workbook" class="btn light">Скачать Excel</button>${btn('quote','Запросить КП')+a('catalog','В каталог')}</div>`)
page('404','Страница не найдена',btn('index','На главную'))
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+url+'sitemap.xml')
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>'+p+'</loc></url>').join('')+'</urlset>')
function library(){
const docs=[],ext=JSON.parse(fs.readFileSync('sources.json'))
function record(name,type,href,branch=[]){
 const external=href.startsWith('https:'),bytes=external?ext[href]:fs.statSync('docs/'+href).size
 if(!bytes)return
 docs.push({name,type,href,branch,format:href.split('.').at(-1).toUpperCase(),size:bytes<1024?bytes+' Б':Math.ceil(bytes/1024)+' КБ',date:external?'Ссылка проверена 13.12.2026':'Выпуск 13.12.2026'})
}
record('Общий справочник оборудования','Каталог','catalogue.pdf')
record('Техническое задание на изготовление','Форма ТЗ','brief.txt')
for(const c of cats)record(c.name,'Опросный лист',c.id+'.txt',series.filter(s=>s.i===c.i).map(t=>t.id))
for(const u of Object.keys(ext)){
 const group=models.filter(x=>x.pdf?.includes(u))
 record('Т.С.Т. · '+(group.length>1?[...new Set(group.map(x=>byId.get(x.parent).name))].join(', '):group[0].name),'Документ производителя',u,group.flatMap(x=>lineage(x).map(y=>y.id)))
}
for(const x of models)record(x.name,'Справочный лист','sheets/'+x.id+'.pdf',lineage(x).map(y=>y.id))
write('library.json',JSON.stringify(docs))
return `<div class="row"><a class="btn" href="catalogue.pdf" download>${I('Download')} Справочник PDF</a>${a('quote','Запросить паспорт или сертификат →')}</div><p>Справочные листы подготовлены по данным сторонних каталогов. Заводской паспорт, сертификат и монтажный чертёж запрашивайте для конкретного исполнения.</p><div class="row filters"><input id="doc" type="search" placeholder="Название или маркировка" aria-label="Поиск документа"><select id="ds" aria-label="Серия">${select(series.filter(x=>x.count),'Все серии')}</select><select id="kind" aria-label="Тип"><option value="">Все документы</option>${[...new Set(docs.map(x=>x.type))].map(t=>'<option>'+t+'</option>').join('')}</select></div><div id="docs" aria-live="polite"></div><button id="showDocs" hidden>Загрузить ещё ↓</button>`
}
