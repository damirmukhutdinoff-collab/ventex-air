import {comparison} from './compare.js'
import {items,categories,series} from './data.js'
import {grid,link,actions,photo,table,I} from './components.js'
import {add,state,save} from './commerce.js'
import './engineering.js'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const find=id=>items.find(x=>x.id===id)
import {norm,matches,suggestions,start} from './catalog.js'
suggestions()
let timer
function sync(){
 for(const k of ['fav','compare']){
 const list=state[k].map(find).filter(Boolean)
 if($('#'+k)){
 if(k==='compare')comparison($('#compare'),list)
 else $('#fav').innerHTML=list.length?grid(list):'<p>Добавьте оборудование из каталога.</p>'
 }
 }
 for(const k of ['fav','compare'])for(const b of all('[data-'+k+']'))b.setAttribute('aria-pressed',state[k].includes(b.dataset[k]))
}
sync()
document.addEventListener('click',e=>{
const b=e.target.closest('[data-fav],[data-compare],[data-add]')
if(!b)return
const [k]=Object.keys(b.dataset),id=b.dataset[k],x=find(id)
let msg='Добавлено'
if(k==='add'){
 const qty=b.closest('.focus')?.querySelector('[data-order-qty]')
 if(qty&&!qty.reportValidity())return
 add(x,Number(qty?.value||1))
}
else{
 const l=state[k]
 if(l.includes(id)){l.splice(l.indexOf(id),1);msg='Удалено'}else l.push(id)
 save();sync()
}
const t=$('#toast');t.hidden=false;t.innerHTML=msg+' · '+link(k==='add'?'spec':k,({fav:'Избранное',compare:'Сравнение',add:'Спецификация'})[k]+' →')
clearTimeout(timer);timer=setTimeout(()=>t.hidden=true,4200)
})
if($('#zoom')){
 $('#zoom').onclick=()=>$('dialog').showModal()
 $('#dismiss').onclick=()=>$('dialog').close()
}
if($('#type')){
 const s=$('#type'),a=$('#request'),base=a.href
 s.onchange=()=>a.href=base+'&type='+encodeURIComponent(s.value);s.onchange()
}
start(sync)
document.querySelector('.print')?.addEventListener('click',()=>window.print())

import {children,byId,lineage} from './data.js'
if($('#branches')){
 const here=byId.get(location.pathname.split('/').pop().replace('.html',''))
 const path=here?[...lineage(here),here]:[]
 function build(nodes){
 return nodes.map(x=>{
 const sub=(children.get(x.id)||[]).filter(y=>!y.specs)
 const a=`<a href="${x.id}.html" ${x===here?'aria-current="page"':path.includes(x)?'class="trail"':''}>${x.parent?'':photo(x)}<span>${x.name.replace("воздухораспределители","воздухо&shy;распределители")}</span></a>`
 return sub.length?`<details ${path.includes(x)?'open':''}><summary>${a}</summary>${build(sub)}</details>`:a
 }).join('')
 }
 $('#branches').innerHTML=build(categories)
 const desktop=matchMedia('(min-width:1050px)')
 function resizeTree(){$('.tree').open=desktop.matches}
 desktop.onchange=resizeTree;resizeTree()
 const current=here
 const end=all('#branches [aria-current],#branches .trail').at(-1)
 if(current&&end&&desktop.matches) $('.tree').scrollTop=Math.max(0,end.getBoundingClientRect().top-420)
}

const price=$('#priceRequest')
if(price){
 const params=new URLSearchParams(location.search)
 const item=find(params.get('item')),qty=params.get('qty')
 const {city,branch,batch,analogs}=price.elements
 if(item){branch.value=categories[item.i].id;batch.value=item.name+(/^[1-9][0-9]{0,4}$/.test(qty)?' — '+qty+' шт.':'')}
 price.onsubmit=e=>{
  e.preventDefault()
  if(!city.value.trim()){city.focus();return}
  const calc=['Запрос оптового прайса. '+branch.selectedOptions[0].textContent,batch.value.trim(),analogs.checked?'Можно предложить аналоги.':'Замены только по согласованию.','Прошу указать цену в тенге, НДС, наличие, срок и стоимость доставки.'].filter(Boolean).join('\n')
  sessionStorage.setItem('ventexTrade',JSON.stringify({city:city.value.trim(),calc}))
  location.assign('quote.html?wholesale=1')
 }
}
