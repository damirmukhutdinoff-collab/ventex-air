import './reel.js'
window.dataLayer ??= []
const $=s=>document.querySelector(s)
const load=()=>import('./app.js')
let active
const input=$('#search input'),results=$('#results')
input.onfocus=()=>{close();results.hidden=false;load()}
input.addEventListener('input',()=>{results.hidden=false})
input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();load().then(()=>results.querySelector('a')?.click())}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){results.hidden=true;input.blur()}})
document.addEventListener('click',e=>{if(!e.target.closest('#search'))results.hidden=true})
function close(){results.hidden=true;for(const b of document.querySelectorAll('[data-panel]')){b.setAttribute('aria-expanded','false');$('#'+b.dataset.panel).hidden=true}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active){close();active.focus();active=null}})
document.addEventListener('click',e=>{if(!e.target.closest('header')){close();active=null}})
for(const b of document.querySelectorAll('[data-panel]'))b.onclick=()=>{
 const p=$('#'+b.dataset.panel),open=p.hidden
 close()
 if(open){active=b;p.hidden=false;b.setAttribute('aria-expanded','true');p.querySelector('input')?.focus();if(p.id==='search')load()}
}
if($('#finder')){load()
}else if($('.hero')){
 $('#quote').addEventListener('focusin',load,{once:true})
 new IntersectionObserver(([e],o)=>{if(e.isIntersecting){load();o.disconnect()}},{rootMargin:'400px'}).observe($('#quote'))
}else load()
function counts(){
 const s=JSON.parse(localStorage.getItem('ventex1')||'{}')
 for(const b of document.querySelectorAll('[data-count]')){
 const n=s[b.dataset.count==='spec'?'lines':b.dataset.count]?.length||0
 b.hidden=!n;b.textContent=n
 }
}
counts()
const track=(event,extra={})=>(window.dataLayer??=[]).push({event,page:location.pathname,channel:new URLSearchParams(location.search).get('utm_source')?.replace(/[^a-z0-9_-]/gi,'').slice(0,35)||'direct',...extra})
if($('.model'))track('model_view')
document.addEventListener('click',e=>{
 const a=e.target.closest('a,button');if(!a)return
 const h=a.getAttribute('href')||''
 const ev=h.includes('wa.me')?'whatsapp_open':h.startsWith('tel:')?'phone':h.startsWith('quote.html')?'quote_start':h.endsWith('.pdf')?'pdf_download':a.matches('.svgSave')?'scheme_download':a.hasAttribute('data-add')?'spec_add':null
 if(ev)track(ev)
 setTimeout(counts)
})
document.addEventListener('submit',e=>{setTimeout(counts);if(e.target.id==='calc')track('calculate')})
let timer
document.addEventListener('input',e=>{if(e.target.type==='search'){clearTimeout(timer);timer=setTimeout(()=>track($('#results').textContent.includes('Совпадений нет')||$('#counter')?.textContent.endsWith('— 0')?'search_empty':'search',{length:e.target.value.length}),450)}})
if($('.enlarge')){
 $('#art').onclick=()=>$('.enlarge').click()
 $('.enlarge').onclick=()=>{
 const d=document.createElement('dialog')
 d.className='viewer'
 d.innerHTML='<button autofocus>Закрыть</button>'+$('#art').innerHTML
 document.body.append(d);d.querySelector('button').onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal();d.onclick=e=>{if(e.target===d)d.close()}
 }
 if($('.svgSave'))$('.svgSave').onclick=()=>{
 const svg=$('#art svg').cloneNode(true);svg.setAttribute('xmlns','http://www.w3.org/2000/svg');svg.setAttribute('width',1080);svg.setAttribute('height',735)
 const a=document.createElement('a');a.download=location.pathname.split('/').pop().replace('.html','-scheme.svg');a.href='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.outerHTML);a.click()
 }
}
if($('#doc')){
 const list=await fetch('library.json').then(r=>r.json()).catch(()=>null)
 if(list){
 let limit=30
 const render=()=>{
 const normal=t=>t.toLowerCase().replace(/[^a-zа-яё0-9]/g,'')
 const q=normal($('#doc').value),kind=$('#kind').value
 const arr=list.filter(x=>(!kind||x.type===kind)&&normal(x.name).includes(q)&&(!$('#ds').value||x.branch.includes($('#ds').value)))
 $('#docs').innerHTML=arr.slice(0,limit).map(x=>`<a href="${x.href}" target="_blank" rel="noopener"><span>${x.name}<small>${x.type} · ${x.format} · ${x.size} · ${x.date}</small></span>↗</a>`).join('')||'<p>Совпадений нет. Отправьте обозначение инженеру для уточнения.</p>'
 $('#showDocs').hidden=arr.length<=limit
 }
 $('#showDocs').onclick=()=>{limit+=30;render()}
 $('#doc').oninput=$('#kind').onchange=$('#ds').onchange=()=>{limit=30;render()}
 render()
 }else $('#docs').textContent='Библиотека недоступна. Обновите страницу или запросите документ у инженера.'
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-view]')
 if(!btn)return
 const fig=btn.closest('figure'),pic=fig.querySelector('img')
 pic.src=btn.dataset.view;pic.alt=btn.title
 for(const b of fig.querySelectorAll('button'))b.setAttribute('aria-pressed',b===btn)
})
if($('#jump'))$('#jump').onchange=e=>{if(e.target.value)location.assign(e.target.value+'.html')}
if($('.quick')&&$('.catalogBody')){
 const ask=$('.catalogBody a[href^="quote.html?item="]')
 if(ask)$('.quick a:last-child').href=ask.href.split('&')[0]
}

const qty=$('[data-order-qty]')
if(qty){
 const links=document.querySelectorAll('.orderBtns a,.quick a:last-child,.supplyNote a[href^="quote.html"],.supplyNote a[href^="wholesale.html"]')
 for(const a of links)a.addEventListener('click',e=>{if(!qty.reportValidity())e.preventDefault()})
 qty.oninput=()=>{for(const a of links){
  const u=new URL(a.href)
  u.searchParams.set('qty',qty.value)
  a.href=u.pathname.split('/').pop()+u.search
 }}
}
