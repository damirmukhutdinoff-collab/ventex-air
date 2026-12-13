const box=document.querySelector('.theatre')
if(box){
 const frames=[...box.querySelectorAll('.scene')],dots=[...box.querySelectorAll('[data-frame]')],motion=box.querySelector('.motion')
 let pos=0,timer,start
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let paused=reduce.matches
 function show(n){
 const visible=frames.map((s,i)=>i).filter(i=>!frames[i].dataset.until||Date.now()<Date.parse(frames[i].dataset.until))
 pos=visible.includes(n)?n:visible.find(i=>i>n)??visible[0]
 frames.forEach((s,i)=>{
 s.inert=i!==pos
 s.classList.toggle('current',i===pos)
 dots[i].hidden=s.hidden=!visible.includes(i)
 dots[i].setAttribute('aria-current',String(i===pos))
 })
 box.querySelector('.position').textContent=`0${visible.indexOf(pos)+1}   /   0${visible.length}`
 motion.setAttribute('aria-label',paused?'Включить смену слайдов':'Остановить смену слайдов')
 motion.classList.toggle('still',paused)
 clearTimeout(timer)
 if(!paused&&!document.hidden)timer=setTimeout(()=>show((pos+1)%frames.length),7500)
 }
 dots.forEach((b,i)=>b.onclick=()=>show(i))
 motion.onclick=()=>{paused=!paused;show(pos)}
 box.addEventListener('focusin',e=>{if(e.target.closest('.scene'))clearTimeout(timer)})
 box.addEventListener('focusout',e=>{if(e.target.closest('.scene'))show(pos)})
 box.addEventListener('touchstart',e=>start=e.touches[0].clientX,{passive:true})
 box.addEventListener('touchend',e=>{
 const dx=e.changedTouches[0].clientX-start
 if(Math.abs(dx)>60){
 let n=pos
 do{n=(n+(dx>0?-1:1)+frames.length)%frames.length}while(frames[n].hidden)
 show(n)
 }
 },{passive:true})
 document.addEventListener('visibilitychange',()=>show(pos))
 reduce.onchange=()=>{paused=reduce.matches;show(pos)}
 show(pos)
 const expires=Date.parse(frames[0].dataset.until)-Date.now()
 if(expires>0&&expires<2147483647)setTimeout(()=>show(pos),expires+50)
}
for(const el of document.querySelectorAll('.stockList')){
 const field=el.querySelector('input')
 if(!field)continue
 const norm=s=>s.toLowerCase().replace(/[^а-яёa-z0-9]/g,'')
 field.oninput=()=>{
 const query=norm(field.value)
 for(const card of el.querySelectorAll('.stock'))card.hidden=!norm(card.querySelector('h3').textContent+' '+card.dataset.sku).includes(query)
 for(const g of el.querySelectorAll('.stockGroup'))g.hidden=!g.querySelector('.stock:not([hidden])')
 el.querySelector('.emptyStock').hidden=!!el.querySelector('.stock:not([hidden])')
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-photo]')
 if(!b)return
 const root=b.closest('.studio'),pic=root.querySelector('.photoStage'),sketch=root.querySelector('.sketch')
 pic.hidden=!b.dataset.photo
 if(sketch){sketch.hidden=!pic.hidden;root.querySelector('.svgSave').hidden=!pic.hidden}
 if(!pic.hidden){
 const img=pic.querySelector('img')
 img.src=b.dataset.photo
 img.alt='Иллюстрация · '+b.title
 pic.querySelector('figcaption').textContent='Визуализация · '+b.title
 }
 for(const v of root.querySelectorAll('[data-photo]'))v.setAttribute('aria-pressed',b===v)
})
