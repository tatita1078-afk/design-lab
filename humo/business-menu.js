(()=>{
 const trigger=document.querySelector('header nav > a')
 const desktop=matchMedia('(min-width:1200px)')
 const panel=document.createElement('div')
 panel.id='business-menu'
 panel.inert=true
 panel.innerHTML=`
 <div class="business-panel">
  <div>
   <strong>Продукты для бизнеса</strong>
   <a href="payments.html">Приём платежей</a>
   <a href="https://humocard.uz/ru/business/terminals/">Терминалы</a>
   <a href="https://humocard.uz/ru/business/onlayn-nkm/">Онлайн-ККМ</a>
   <span>Корпоративные карты</span>
   <a href="https://humotech.uz/">HumoTech</a>
  </div>
  <div>
   <strong>Популярные действия</strong>
   <a href="payments.html#pick">Подобрать терминал</a>
   <a href="payments.html#banks">Выбрать банк-партнёр</a>
   <a href="payments.html#docs">Подготовить документы</a>
   <a href="payments.html#videos">Посмотреть инструкции</a>
   <a href="https://humocard.uz/ru/services/citizens/send/">Поддержка бизнеса</a>
  </div>
  <a class="business-promo" href="payments.html">
   <b>Приём платежей HUMO</b>
   <span>Терминалы для кассы и выездной торговли</span>
   <em>Подробнее <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg></em>
  </a>
 </div>`
 trigger.after(panel)
 let timer
 function toggle(open){
  clearTimeout(timer)
  panel.inert=!open
  trigger.setAttribute('aria-expanded',String(open))
 }
 function sync(){
  toggle(false)
  if(desktop.matches)trigger.setAttribute('aria-controls',panel.id)
  else {
   trigger.removeAttribute('aria-controls')
   trigger.removeAttribute('aria-expanded')
  }
 }
 sync()
 desktop.addEventListener('change',sync)
 trigger.addEventListener('pointerenter',e=>{
  if(desktop.matches&&e.pointerType==='mouse')toggle(true)
 })
 trigger.addEventListener('click',e=>{
  if(!desktop.matches)return
  e.preventDefault()
  toggle(e.pointerType==='mouse'||panel.inert)
 })
 trigger.addEventListener('keydown',e=>{
  if(desktop.matches&&e.key==='ArrowDown'){
   e.preventDefault()
   toggle(true)
   panel.querySelector('a').focus()
  }
 })
 panel.addEventListener('pointerenter',()=>clearTimeout(timer))
 for(const el of [trigger,panel])el.addEventListener('pointerleave',()=>{
  if(!panel.inert)timer=setTimeout(()=>toggle(false),240)
 })
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!panel.inert){toggle(false);trigger.focus({preventScroll:true})}
 })
 for(const type of ['pointerdown','focusin'])document.addEventListener(type,e=>{
  if(!panel.inert&&!panel.contains(e.target)&&e.target!==trigger)toggle(false)
 })
 panel.addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)})
})()
