// Мобильные элементы используют те же данные и обработчики, что и основная страница.
;(() => {
 const launch=(title,html)=>{
  dialog.setAttribute('aria-labelledby','sheet-title')
  openPanel('<div class="business"><h3 id="sheet-title">'+title+'</h3>'+html+'</div>')
  dialog.scrollTop=0
 }
 const fields=get('#banks .fields')
 const filter=document.createElement('button')
 filter.className='phone-filter'
 filter.setAttribute('aria-haspopup','dialog')
 fields.before(filter)
 function filterLabel(){
  const labels=[region,query,terminal].filter(el=>el.selectedIndex>0).map(el=>el.value)
  filter.innerHTML=icon('M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm5 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z')+'<span>Фильтры<small></small></span>'+icon('M9 5l7 7-7 7')
  filter.querySelector('small').textContent=labels.join(' · ')||'Регион, банк и терминал'
 }
 filterLabel()
 filter.onclick=()=>{
  launch('Фильтры','<button class="btn primary" id="see-banks">Показать банки</button>')
  const show=get('#see-banks')
  show.before(fields)
  show.onclick=closePanel
 }
 dialog.addEventListener('close',()=>{
  if(!fields.isConnected||dialog.contains(fields))filter.after(fields)
  filterLabel()
 })
 const apply=get('#apply').cloneNode(true)
 apply.removeAttribute('id')
 apply.classList.add('phone-apply')
 apply.onclick=()=>openApplication()
 
 // Свайп и индикатор позиции. Все карточки доступны также с клавиатуры.
 for(const track of all('.benefits,.others,.resources')){
  const dots=document.createElement('div')
  dots.className='rail-dots'
  track.after(dots)
  const cards=Array.from(track.children)
  cards.forEach((card,i)=>{
   const b=document.createElement('button')
   b.setAttribute('aria-label',card.querySelector('h3').textContent)
   b.onclick=()=>track.scrollTo({left:i*(cards[1].offsetLeft-cards[0].offsetLeft),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
   dots.append(b)
  })
  const update=()=>{
   const n=track.scrollLeft>0&&track.scrollWidth-track.clientWidth-track.scrollLeft<2?cards.length-1:Math.round(track.scrollLeft/(cards[1].offsetLeft-cards[0].offsetLeft))||0
   Array.from(dots.children).forEach((b,i)=>b.disabled=i===n)
  }
  track.addEventListener('scroll',update,{passive:true})
  update()
 }
 const machine=get('#machine')
 const models=all('#thumbs button')
 let touchX
 machine.addEventListener('pointerdown',e=>{
  if(!mobile.matches||!e.isPrimary)return
  touchX=e.clientX
  machine.setPointerCapture(e.pointerId)
 })
 machine.addEventListener('pointerup',e=>{
  if(!mobile.matches||!machine.hasPointerCapture(e.pointerId)||Math.abs(e.clientX-touchX)<44)return
  const next=models.findIndex(b=>b.disabled)+Math.sign(touchX-e.clientX)
  models[next]?.click()
 })
 get('#thumbs').addEventListener('click',e=>{
  if(mobile.matches)e.target.closest('button')?.scrollIntoView({block:'nearest',inline:'center'})
 })
 const compare=get('.compare')
 const compactTable=document.createElement('div')
 compactTable.className='mobile-table'
 const rows=Array.from(compare.children).slice(1)
 const headings=Array.from(compare.firstElementChild.children)
 headings.forEach((title,i)=>{
  const group=document.createElement('div')
  group.innerHTML='<b>'+title.textContent+'</b>'
  rows.forEach(row=>{
   const cell=document.createElement('span')
   cell.textContent=row.children[i].lastChild.textContent.replace(/Экран для\sпокупателя/,'Второй экран').replace('Интеграция с кассой','Связь с кассой')
   group.append(cell)
  })
  compactTable.append(group)
 })
 compare.after(compactTable)
 const lessons=document.createElement('div')
 lessons.className='phone-lessons'
 get('.lesson').after(lessons)
 all('#chapters button').forEach((button,i)=>{
  const card=document.createElement('article')
  const video=get('#cover').cloneNode(true)
  video.removeAttribute('id')
  video.className='lesson-preview '+lessonVideos[i].image
  video.href=lessonVideos[i].url
  video.setAttribute('aria-label','Смотреть видео · '+button.querySelector('b').textContent)
  const title=document.createElement('h3')
  title.textContent=button.querySelector('b').textContent
  const text=document.createElement('p')
  text.textContent=button.querySelector('span').textContent.replace(/\.$/,'')
  card.append(title,button.querySelector('time').cloneNode(true),text,video)
  lessons.append(card)
 })
 const grip=document.createElement('div')
 grip.className='grip'
 dialog.prepend(grip)
 let startY=0
 grip.onpointerdown=e=>{
  startY=e.clientY
  grip.setPointerCapture(e.pointerId)
 }
 grip.onpointermove=e=>{
  if(grip.hasPointerCapture(e.pointerId))dialog.style.translate='0 '+Math.max(0,e.clientY-startY)+'px'
 }
 grip.onpointerup=async e=>{
  if(e.clientY-startY>70)await closePanel()
  dialog.style.translate=''
 }
 grip.onpointercancel=()=>dialog.style.translate=''
 const sync=()=>{
  if(!mobile.matches&&dialog.open&&get('#sheet-title'))closePanel()
  if(mobile.matches)inlineForm.before(apply)
  else apply.remove()

 }
 mobile.addEventListener('change',sync)
 sync()
})()
