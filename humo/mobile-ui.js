(()=>{
const find=s=>document.querySelector(s),many=s=>Array.from(document.querySelectorAll(s))
const homePage=!!find('#solutions'),small=matchMedia('(max-width:767px)')
const root=document.documentElement
root.classList.add(homePage?'front':'payments')
const svg=d=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
const icons={
 products:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 banks:'M2 9V7l10-5 10 5v2H2ZM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20',
 docs:'M14 2H5q-2 0-2 2v16q0 2 2 2h13q2 0 2-2V8l-6-6v6h6M7 12h9m-9 4h7',
 apply:'M14 4H5Q3 4 3 6v13q0 2 2 2h13q2 0 2-2v-7M10 15l1-4 9-9 3 3-9 9-4 1z',
 close:'M5 5l14 14M5 19L19 5'
}
const tools=many('header .tools>svg')
const top=document.createElement('div')
top.className='app-head'
const tool=(key,label,inner)=>'<button data-app="'+key+'" aria-label="'+label+'">'+inner+'</button>'
top.innerHTML=find('header .hotline').outerHTML+tool('search','Поиск',tools[0].outerHTML)+tool('vision','Версия для слабовидящих',tools[1].outerHTML)+tool('language','Язык','RU'+svg('M5 9l7 7 7-7'))+tool('menu','Меню',svg('M3 5h18M3 12h18M3 19h18'))
const base=homePage?'':'index.html'
const bankUrl=base+'#partners',docsUrl='https://humocard.uz/ru/banks/documents/'
const bottom=document.createElement('nav')
bottom.className='app-nav'
bottom.setAttribute('aria-label','Быстрые действия')
bottom.innerHTML=tool('products','Продукты',svg(icons.products)+'Продукты')+'<span>'+svg(icons.banks)+'Банки</span><a class="app-logo" href="'+(homePage?'#top':'index.html')+'" aria-label="Главная"><img alt="HUMO" src="logo.png"></a><span>'+svg(icons.docs)+'Документы</span>'+tool('apply','Заявка',svg(icons.apply)+'Заявка')
const floating=document.createElement('div')
floating.className='app-float'
floating.innerHTML='<button disabled aria-label="Смена темы">'+svg('M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z')+'</button>'+tool('help','Помощь',find('#widget svg').outerHTML)
const sheet=document.createElement('dialog')
sheet.className='app-sheet'
sheet.setAttribute('aria-labelledby','app-title')
document.body.append(top,bottom,floating,sheet)
const catalog=[
 ['Бизнесу',[['Приём платежей','payments.html'],['Терминалы','payments.html#pick'],['Онлайн-ККМ','https://humocard.uz/ru/business/onlayn-nkm/'],['Корпоративные карты','https://humocard.uz/ru/business/'],['HumoTech','https://humotech.uz/']]],
 ['Банкам и партнёрам',[['Подключение к HUMO','https://humocard.uz/ru/banks/'],['Выпуск карт',bankUrl],['Технические решения','https://humocard.uz/ru/banks/technical/']]],
 ['Держателям карт',[['Карты HUMO','https://humocard.uz/ru/card-holders/'],['HUMOPay','https://humocard.uz/ru/card-holders/humopay/'],['Кольца и стикеры',base+'#accessories'],['SMS-информирование','https://humocard.uz/ru/card-holders/sms/']]]
]
const rest=['Новости','Безопасность','О компании'].map(name=>{
 const link=many('header nav a').find(a=>a.textContent===name)
 return [name,link.getAttribute('href')]
})
const items=[...catalog.flatMap(g=>g[1]),...rest,['Банки-партнёры',bankUrl],['Документы и тарифы',docsUrl],['Вопросы о подключении','payments.html#faq'],['Инструкции','payments.html#videos'],['Как подключиться','payments.html#steps'],['Контакты','https://humocard.uz/ru/contacts/']]
const links=rows=>rows.map(([title,url])=>'<a href="'+url+'">'+title+svg('M8 5l7 7-7 7')+'</a>').join('')
function show(title,content){
 sheet.innerHTML='<div class="handle"></div>'+tool('close','Закрыть',svg(icons.close))+'<h2 id="app-title">'+title+'</h2>'+content
 sheet.showModal()
 sheet.scrollTop=0
}
let drag
sheet.ontouchstart=e=>drag=e.target.closest('.handle')?e.touches[0].clientY:null
sheet.ontouchend=e=>{if(drag!=null&&e.changedTouches[0].clientY-drag>70)sheet.close()}
sheet.onclick=e=>{
 if(e.target.closest('a,[data-app=close]')||e.clientY<sheet.getBoundingClientRect().top)sheet.close()
}
function setReadable(on){
 root.classList.toggle('readable',on)
 find('[data-app=vision]').setAttribute('aria-pressed',on)
 try{localStorage.setItem('humo-readable',String(on))}catch{}
}
try{setReadable(localStorage.getItem('humo-readable')==='true')}catch{setReadable(false)}
const copyText=[["Поможем подключить HUMO"],["Оставьте номер телефона. Специалист перезвонит, поможет выбрать терминал и подскажет, что уточнить в банке"],["Ваше имя","Как к вам обращаться?"],["Телефон","+998 __ ___ __ __"],["Компания","Название компании или ИП"],["Регион","Выберите регион"],["Сфера бизнеса","Выберите сферу бизнеса"],["Кафе · Магазин одежды · Рынок · Автосервис · Доставка · Другое"],["Обязательны только имя, телефон и согласие на обработку данных"],["Я соглашаюсь на обработку персональных данных для обратной связи"],["Заказать звонок"],["Отправляем заявку…"],["Укажите имя · Проверьте номер телефона · Подтвердите согласие на обработку данных"],["Не удалось отправить заявку. Данные остались в форме. Попробуйте ещё раз или позвоните по номеру 1114","Повторить отправку"],["Заявку получили","Специалист свяжется с вами по указанному номеру"]]
function bindCallback(form){
const [person,tel,company,agree]=form.querySelectorAll('input')
tel.oninput=()=>{
 let digits=tel.value.replace(/\D/g,'').replace(/^998/,'').slice(0,9)
 tel.value=digits?'+998 '+[digits.slice(0,2),digits.slice(2,5),digits.slice(5,7),digits.slice(7)].filter(Boolean).join(' '):''
}
const valid=()=>[person.value.trim().length>0,tel.value.replace(/\D/g,'').length===12,agree.checked]
form.addEventListener('input',e=>{
 const field=e.target
 if(valid()[[person,tel,agree].indexOf(field)]){
  field.removeAttribute('aria-invalid')
  field.parentNode.querySelector('small').textContent=''
 }
})
form.onsubmit=e=>{
 e.preventDefault()
 let first
 ;[person,tel,agree].forEach((field,i)=>{
 const ok=valid()[i]
 field.setAttribute('aria-invalid',String(!ok))
 field.parentNode.querySelector('small').textContent=ok?'':copyText[12][0].split(' · ')[i]
 if(!ok&&!first)first=field
 })
 if(first)return first.focus()
 let b=form.querySelector('button')
 if(b.disabled)return
 b.disabled=true;b.textContent=copyText[11][0]
 setTimeout(()=>{
 if(!navigator.onLine){form.querySelector('output').textContent=copyText[13][0];b.disabled=false;b.textContent=copyText[13][1];return}
 form.innerHTML='<div role="status"><h3>'+copyText[14][0]+'</h3><p>'+copyText[14][1]+'</p><p>Демо · данные не отправлены</p></div>'
 },750)
}

}

function run(key){
 if(key==='vision')setReadable(!root.classList.contains('readable'))
 if(key==='products')show('Продукты',catalog.map(([name,rows],i)=>'<details name="audience" '+(i?'':'open')+'><summary>'+name+'</summary>'+links(rows)+'</details>').join(''))
 if(key==='menu')show('Меню',links(rest))
 if(key==='language')show('Язык',links([['O‘zbekcha','https://humocard.uz/uz/'],['Русский',homePage?'index.html':'payments.html'],['English','https://humocard.uz/en/']]))
 if(key==='search'){
  show('Поиск','<input type="search" aria-label="Поиск" placeholder="Что вы ищете?"><div class="matches"></div>')
  const input=sheet.querySelector('input')
  const norm=s=>s.toLowerCase().replaceAll('ё','е').replaceAll(' ',' ')
  input.oninput=()=>sheet.querySelector('.matches').innerHTML=links(items.filter(([name])=>norm(name).includes(norm(input.value.trim()))))||'<p>Ничего не найдено</p>'
  input.oninput()
  input.focus()
 }
 if(key==='help'){
  find('#widget').click()
  const panel=find('.home dialog .panel')
  const status=panel.querySelector('.status,[data-do=status]')
  const issue=panel.querySelector('[data-do=issue]')
  const content=document.createElement('div')
  content.className='quick-help'
  content.innerHTML=links([['Найти документ',docsUrl],['Получить терминал','payments.html#steps'],['Посмотреть инструкции','payments.html#videos'],['Отправить обращение','https://humocard.uz/ru/services/citizens/send/']])
  if(issue)content.append(issue)
  if(status)content.append(status)
  content.insertAdjacentHTML('beforeend',links([['Позвонить 1114','tel:1114']]))
  panel.replaceChildren(panel.querySelector('h3'),content)
 }
 if(key==='apply'){
  if(!homePage)return find('#apply').click()
  show('Заказать звонок','<p>Обязательные поля для заполнения — имя и телефон</p>'+"<form novalidate id=\"home-callback\" class=\"fields callback\"><label>Ваше имя<input required autocomplete=\"name\" placeholder=\"Как к вам обращаться?\"><small></small></label>\n<label>Телефон<input required type=\"tel\" autocomplete=\"tel\" placeholder=\"+998 __ ___ __ __\"><small></small></label>\n<label>Компания<input autocomplete=\"organization\" placeholder=\"Название компании или ИП\"><small></small></label>\n<label>Регион<select><option value=\"\">Выберите регион</option><option>Ташкент</option><option>Самаркандская область</option><option>Ферганская область</option></select><small></small></label>\n<label>Сфера бизнеса<select><option value=\"\">Выберите сферу бизнеса</option><option>Кафе</option><option>Магазин одежды</option><option>Рынок</option><option>Автосервис</option><option>Доставка</option><option>Другое</option></select><small></small></label><label><input type=\"checkbox\" required>Я соглашаюсь на обработку персональных данных для обратной связи.<small></small></label><button class=\"btn primary\">Заказать звонок<svg class=\"go\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M3 12h17m-7-7 7 7-7 7\"/></svg></button><output></output></form>")
  bindCallback(find('#home-callback'))
 }
}
for(const zone of [top,bottom,floating])zone.onclick=e=>run(e.target.closest('button')?.dataset.app)
const sync=()=>{
 if(!small.matches&&sheet.open)sheet.close()
 const light=!homePage||find('main').getBoundingClientRect().bottom<80
 top.classList.toggle('light',light)

}
addEventListener('scroll',sync,{passive:true})
addEventListener('resize',sync)
sync()

if(homePage){
 const cards=many('.product-card')
 cards[3].id='accessories'
 const catalogue=find('.catalogue')
 const dots=document.createElement('div')
 dots.className='slide-nav'
 catalogue.after(dots)
 function update(){
  const i=Math.round(catalogue.scrollLeft/(cards[1].offsetLeft-cards[0].offsetLeft))||0
  Array.from(dots.children).forEach((dot,n)=>dot.disabled=i===n)
 }
 cards.forEach((card,i)=>{
  const dot=document.createElement('button')
  dot.setAttribute('aria-label',card.querySelector('h3').textContent)
  dot.onclick=()=>card.scrollIntoView({block:'nearest',inline:'center'})
  dots.append(dot)
 })
 catalogue.addEventListener('scroll',update)
 update()
 const go=href=>()=>{location.href=href}
 find('.cta button+button').onclick=go(bankUrl)
 const shortcuts=[docsUrl,docsUrl,'payments.html#steps','https://humocard.uz/ru/services/citizens/send/']
 many('.actions .tile').forEach((b,i)=>b.onclick=go(shortcuts[i]))
 const routes=['payments.html','https://humocard.uz/ru/banks/','https://humocard.uz/ru/card-holders/','https://humocard.uz/ru/card-holders/','https://humocard.uz/ru/card-holders/humopay/','https://humotech.uz/']
 cards.forEach((el,i)=>{if(i>1)el.querySelector('button').onclick=go(routes[i])})

 if(location.hash==='#accessories')requestAnimationFrame(()=>cards[3].scrollIntoView({inline:'center'}))
}
})()
