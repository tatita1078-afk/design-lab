(()=>{
const get=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
document.title='HUMO — Главная'
get('main').id='top'
const hero=get('main'), bar=get('header'), space=get('.header-space')
function positionHeader(){
 const inset=innerWidth<768?10:14
 const top=Math.max(inset,space.getBoundingClientRect().top)
 bar.style.setProperty('--header-top',top+'px')
 bar.classList.toggle('pinned',scrollY>24)
 bar.classList.toggle('light',hero.getBoundingClientRect().bottom<=top+bar.offsetHeight+12)
}
positionHeader()
window.addEventListener('scroll',positionHeader,{passive:true})
window.addEventListener('resize',positionHeader)
window.addEventListener('pageshow',positionHeader)
bar.querySelector('nav').addEventListener('click',()=>toggleNav(false))
document.addEventListener('click',e=>{
 if(bar.classList.contains('open')&&!e.composedPath().includes(bar))toggleNav(false)
})
window.onkeydown=null
const banners=all('.banner'), promo=get('#promo')
let index=0
banners.forEach((b,i)=>{b.inert=i!==0;b.hidden=false})
const promoNav=document.createElement('div')
promoNav.className='slide-nav'
promo.append(promoNav)
const promoDots=banners.map((banner,i)=>{
 const dot=document.createElement('button')
 dot.type='button'
 dot.setAttribute('aria-label','Слайд '+(i+1)+' из '+banners.length)
 dot.disabled=i===index
 dot.onclick=()=>show(i)
 promoNav.append(dot)
 return dot
})
function show(i){
 const old=index
 index=(i+banners.length)%banners.length
 promoDots.forEach((dot,j)=>dot.disabled=j===index)
 banners.forEach((b,j)=>{
  b.classList.toggle('previous',j===old&&old!==index)
  b.inert=j!==index
 })
 get('.pager b').textContent='0'+(index+1)
}
all('.pager button').forEach((b,i)=>b.onclick=()=>show(index+(i?1:-1)))
promo.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
 e.preventDefault()
 show(index+(e.key==='ArrowLeft'?-1:1))
 }
}
const slides=promo.querySelector('.slides')
let swipe=null, skipClick=false
slides.addEventListener('dragstart',e=>e.preventDefault())
slides.addEventListener('pointerdown',e=>{
 skipClick=false
 if(!e.isPrimary||e.button!==0){swipe=null;return}
 swipe={id:e.pointerId,x:e.clientX,y:e.clientY}
 e.target.setPointerCapture(e.pointerId)
})
slides.addEventListener('pointercancel',()=>{swipe=null})
slides.addEventListener('pointerup',e=>{
 if(!swipe||swipe.id!==e.pointerId)return
 const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y
 swipe=null
 if(Math.abs(dx)<36||Math.abs(dx)<Math.abs(dy)*1.25)return
 skipClick=true
 show(index-Math.sign(dx))
})
slides.addEventListener('click',e=>{
 if(skipClick&&e.detail){e.preventDefault();e.stopPropagation()}
 skipClick=false
},true)
function jump(){
 if(/^#promo[123]?$/.test(location.hash)){
 show(Number(location.hash.slice(6)||1)-1)
 promo.scrollIntoView()
 }
}
window.addEventListener('hashchange',jump)
if(location.hash) document.fonts.ready.then(jump)
const tabs=all('.filters button'), more=get('#news .more')
const newsURL=more.href
tabs.forEach(tab=>tab.disabled=tab.getAttribute('aria-pressed')==='true')
tabs.forEach((tab,i)=>tab.onclick=()=>{
 if(tab.disabled)return
 tabs.forEach(t=>{
  t.disabled=t===tab
  t.setAttribute('aria-pressed',String(t.disabled))
 })
 const cards=all('[data-category]')
 cards.forEach(a=>a.hidden=!!i&&a.dataset.category!==String(i))
 get('#empty').hidden=cards.some(a=>!a.hidden)
 get('.stories').classList.toggle('filtered',!!i)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
  get('.stories').animate([{opacity:.45,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:420,easing:'ease-out'})
 more.firstChild.textContent=i===4?'Все тендеры':'Все новости'
 more.href=i===4?'https://humocard.uz/ru/about/tender/':newsURL
})
get('#empty button').onclick=()=>tabs[0].click()
all('.columns>div')[5].querySelectorAll('a').forEach((a,i)=>{if(i<3)a.onclick=()=>tabs[i+1].click()})
const widget=get('#widget'), dialog=get('.home dialog'), panel=get('.panel')
function openPanel(html,video=false){
 if(dialog.classList.contains('closing'))return
 dialog.classList.toggle('video',video)
 const height=panel.offsetHeight
 panel.innerHTML=html
 if(!dialog.open)dialog.showModal()
 else if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  panel.animate([{height:height+'px',opacity:.2},{height:panel.offsetHeight+'px',opacity:1}],{duration:360,easing:'ease-out'})
 }
}
async function closePanel(){
 if(!dialog.open||dialog.classList.contains('closing'))return
 dialog.classList.add('closing')
 await Promise.allSettled(dialog.getAnimations().map(a=>a.finished))
 dialog.close()
 dialog.classList.remove('closing')
}
get('.close').onclick=closePanel
dialog.oncancel=e=>{e.preventDefault();closePanel()}
dialog.onclose=()=>{widget.setAttribute('aria-expanded','false');panel.replaceChildren()}
dialog.onclick=e=>{
 const r=dialog.getBoundingClientRect()
 if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))closePanel()
}
widget.onclick=()=>{
 widget.setAttribute('aria-expanded','true')
 openPanel('<h3>Чем можем помочь?</h3>'+get('#help .choices').outerHTML+'<a class="line" href="tel:1114">Позвонить 1114</a>')
}
get('.home').addEventListener('click',e=>{
 if(!e.target.closest('.status'))return
 openPanel('<h3>Статус обращения</h3><p>Введите номер из подтверждения, которое вы получили после отправки</p><form><label>Номер обращения<input required placeholder="Например, HM-24816" autocomplete="off"></label><button class="btn primary">Проверить</button></form><div role="status"></div><p>Демо · Для проверки используйте HM-24816</p>')
 panel.querySelector('input').focus()
 panel.querySelector('form').onsubmit=ev=>{
 ev.preventDefault()
 const valid=panel.querySelector('input').value.trim().toUpperCase()==='HM-24816'
 panel.querySelector('[role=status]').innerHTML=valid?'<h3>Обращение HM-24816</h3>Принято · <mark>В работе</mark> · Исполнено<p>Специалист рассматривает ваше обращение</p>':'<p>Обращение с таким номером не найдено. Проверьте номер и попробуйте ещё раз</p>'
 panel.querySelector('form button').textContent=valid?'Проверить':'Повторить'
 }
})
function updateWidget(){
 widget.hidden=scrollY<80
 get('#toTop').hidden=scrollY<80
 widget.classList.toggle('compact',get('#help').getBoundingClientRect().top<innerHeight*.7||innerWidth<1740)
}
window.addEventListener('scroll',updateWidget,{passive:true})
window.addEventListener('resize',updateWidget)
updateWidget()
get('.film').onclick=()=>openPanel('<h3>Путь одного платежа</h3><p>Видеопрезентация · 02:15</p><p>В макете показана обложка. Ролик HUMO пока не подключён</p><a class="btn" href="https://humocard.uz/ru/card-holders/video/">Видеоинструкции HUMO</a>',true)
get('.product-card:nth-child(2) button').onclick=()=>location.href='https://humocard.uz/ru/banks/'
get('#vision').onclick=()=>document.documentElement.classList.toggle('contrast')
})()

document.querySelector('.product-card:first-child button').onclick=()=>location.href='payments.html#pick'
document.querySelector('.actions .tile:nth-child(3)').onclick=()=>location.href='payments.html#steps'
document.querySelectorAll('a[href="https://humocard.uz/ru/business/terminals/"]').forEach(a=>{if(a.textContent.includes('Получить'))a.href='payments.html#steps'})
document.querySelectorAll('a[href="https://humocard.uz/ru/business/"]').forEach(a=>{if(a.textContent.includes('Приём'))a.href='payments.html'})
