const icon=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
const phone='M5 3h3l2 5-2.3 2.3a15 15 0 0 0 6 6L16 14l5 2v3c0 1.3-1 2-2 2C11 21 3 13 3 5c0-1 1-2 2-2ZM15 3h6v6m0-6-6 6'
document.querySelector('.tools').innerHTML='<a class="hotline" href="tel:1114" aria-label="Позвонить 1114">'+icon(phone)+'1114</a>'+icon('M17.5 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5')+icon('M1 12Q12-5 23 12Q12 29 1 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0')+icon('M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z')+'<span>RU'+icon('M5 9l7 7 7-7')+'</span>'
const header=document.querySelector('header'), menu=document.createElement('button')
menu.className='burger';menu.setAttribute('aria-label','Меню');header.append(menu)
function toggleNav(open){header.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.innerHTML=icon(open?'M5 5L19 19M5 19L19 5':'M2 5H22M2 12H22M2 19H22')}
toggleNav(false);menu.onclick=()=>toggleNav(!header.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleNav(false)})

const get=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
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
 openPanel('<h3>Чем можем помочь?</h3>'+btn('Сообщить о проблеме','issue')+btn('Проверить статус','status')+'<a class="line" href="tel:1114">Позвонить 1114</a>')
}
get('.home').addEventListener('click',e=>{
 if(!e.target.closest('[data-do=status]'))return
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
 widget.classList.toggle('compact',true)
}
window.addEventListener('scroll',updateWidget,{passive:true})
window.addEventListener('resize',updateWidget)
updateWidget()

const d=[
 [
  [
   "# HUMO · Приём платежей HUMO"
  ],
  [
   "Русская версия для Figma · 1.0"
  ],
  [
   "Десктоп 1920 px · рабочая область 1368 px · 12 колонок. Мобильный макет 360 px · 4 колонки. На первом экране — фотография кофейни. В подборщике показан SUNMI P3. Варианты и ошибки демонстрируются отдельно"
  ],
  [
   "Подписи полей и сценариев выделены жирным. Между отдельными элементами интерфейса стоит точка «·». Рекомендации по композиции и поведению в макет не переносятся"
  ]
 ],
 [
  [
   "Контакт-центр 1114 · Поиск · Версия для слабовидящих · Тёмная тема · UZ / RU / EN"
  ],
  [
   "Держателям карт · Банкам и партнёрам · Бизнесу · Безопасность · Новости · О компании"
  ],
  [
   "Главная · Бизнесу · Приём платежей"
  ],
  [
   "Приём платежей · Терминалы · Онлайн-ККМ · Корпоративные карты · HumoTech · Поддержка бизнеса"
  ],
  [
   "Подбор терминала · Как подключиться · Банки и тарифы · Документы · Инструкции"
  ],
  [
   "Оставить заявку"
  ],
  [
   "Назад в раздел «Бизнесу» · Все разделы для бизнеса · На этой странице"
  ]
 ],
 [
  [
   "Принимайте платежи HUMO в своём бизнесе"
  ],
  [
   "Подберите подходящее решение для вашей торговой точки и узнайте, как подключиться"
  ],
  [
   "Оставить заявку"
  ]
 ],
 [
  [
   "Оплата на кассе и на выезде"
  ],
  [
   "Картой или смартфоном",
   "Покупатель может приложить бесконтактную карту или телефон с HUMOPay. Карту с чипом можно вставить в терминал"
  ],
  [
   "Сумма перед глазами",
   "На терминале со вторым экраном покупатель видит сумму и результат оплаты"
  ],
  [
   "Терминал под рукой",
   "Модель с аккумулятором и 4G можно взять к столику или на доставку"
  ],
  [
   "Чек на месте",
   "Терминал со встроенным принтером напечатает чек об оплате сразу после операции"
  ],
  [
   "Возможности зависят от модели терминала"
  ],
  [
   "Сравнить терминалы"
  ]
 ],
 [
  [
   "HUMO в Узбекистане"
  ],
  [
   "35 млн+",
   "карт HUMO выпущено"
  ],
  [
   "≈ 200 000",
   "платёжных терминалов"
  ],
  [
   "30",
   "банков-партнёров"
  ],
  [
   "14",
   "регионов Узбекистана"
  ],
  [
   "Найти банк в своём регионе"
  ]
 ],
 [
  [
   "Какой терминал вам подойдёт?"
  ],
  [
   "Выберите, где принимаете оплату. Мы покажем модели для вашего формата работы"
  ],
  [
   "На кассе · В зале · На выезде · В нескольких точках"
  ],
  [
   "Для оплаты за столиком",
   "SUNMI P3 легко перенести от стойки к гостю. Чек можно напечатать сразу"
  ],
  [
   "Для постоянной кассы",
   "Ingenico Lane/3600 подключается к кассовой системе и подходит для потока покупателей"
  ],
  [
   "Для выездной торговли",
   "У SUNMI P3 есть аккумулятор, мобильная связь и принтер чеков"
  ],
  [
   "Для оплаты при выдаче автомобиля",
   "На втором экране SUNMI P3H Dual клиент увидит сумму до оплаты"
  ],
  [
   "Для разных точек можно выбрать разные модели",
   "Сравните оборудование для кассы и выезда. Расскажите специалисту, сколько терминалов вам нужно"
  ],
  [
   "SUNMI P3",
   "Мобильный терминал с принтером",
   "4G и Wi-Fi · Бесконтактная оплата · Чековая лента 58 мм"
  ],
  [
   "Ingenico Lane/3600",
   "Терминал для подключения к кассе",
   "Ethernet и USB · Бесконтактная оплата · Экран 3,5″"
  ],
  [
   "SUNMI P3H Dual",
   "Два экрана для продавца и покупателя",
   "4G и Wi-Fi · Сканер штрихкодов · Встроенный принтер"
  ],
  [
   "Выбрать терминал · Характеристики · Сравнить модели"
  ],
  [
   "Вы выбрали SUNMI P3",
   "Изменить выбор · Посмотреть условия банков"
  ],
  [
   "Сравнение терминалов"
  ],
  [
   "Модель · Где использовать · Подключение · Особенность"
  ],
  [
   "SUNMI P3 · Зал и доставка · 4G, Wi-Fi, Bluetooth · Печать чеков"
  ],
  [
   "Ingenico Lane/3600 · Касса · Ethernet, USB, RS232 · Интеграция с кассой"
  ],
  [
   "SUNMI P3H Dual · Касса и зал · 4G, Wi-Fi, Bluetooth · Экран для покупателя"
  ],
  [
   "Скрыть сравнение"
  ]
 ],
 [
  [
   "Как начать принимать HUMO"
  ],
  [
   "Если у вас уже есть касса или терминал, сообщите об этом банку. Возможно, оборудование можно использовать и дальше"
  ],
  [
   "Подберите оборудование",
   "Решите, где будете принимать оплату и нужен ли вам встроенный принтер",
   "Подобрать терминал"
  ],
  [
   "Выберите банк",
   "Уточните комиссию за платежи, стоимость обслуживания и условия выдачи терминала",
   "Посмотреть банки"
  ],
  [
   "Подготовьте документы",
   "Запросите у банка список документов для вашего бизнеса и передайте их вместе с заявкой",
   "Что подготовить"
  ],
  [
   "Подключите терминал",
   "Согласуйте с банком получение оборудования и настройку связи с кассой"
  ],
  [
   "Примите первый платёж",
   "Проверьте сумму на экране и предложите покупателю приложить карту. Дождитесь подтверждения оплаты",
   "Посмотреть видео"
  ],
  [
   "Уже выбрали банк? Уточните у него порядок подключения и сроки выдачи терминала"
  ]
 ],
 [
  [
   "Выберите банк-партнёр"
  ],
  [
   "Найдите банк в своём регионе и сравните условия приёма платежей. Комиссию и стоимость оборудования уточните в банке"
  ],
  [
   "Регион · Все регионы · Ташкент · Самаркандская область · Ферганская область"
  ],
  [
   "Название банка",
   "Введите название банка"
  ],
  [
   "Терминал — SUNMI P3",
   "Изменить"
  ],
  [
   "Найдено 3 банка"
  ],
  [
   "Kapitalbank · Hamkorbank · Ipak Yo‘li Bank"
  ],
  [
   "Условия подключения · Перейти на сайт банка · Выбрать банк"
  ],
  [
   "Что уточнить перед подключением"
  ],
  [
   "Комиссия за приём платежей",
   "Какой процент банк удерживает с каждой оплаты?"
  ],
  [
   "Стоимость терминала",
   "Можно ли взять устройство в аренду и сколько стоит обслуживание в месяц?"
  ],
  [
   "Сроки",
   "Когда можно получить терминал и как быстро деньги поступают на счёт?"
  ],
  [
   "Оборудование",
   "Есть ли выбранная модель и совместима ли она с вашей кассой?"
  ],
  [
   "Вы выбрали Kapitalbank",
   "Обсудить подключение · Изменить банк"
  ],
  [
   "По вашему запросу банков не найдено. Попробуйте другой регион или проверьте название",
   "Сбросить фильтры"
  ],
  [
   "Не знаете, какой банк выбрать?",
   "Заказать звонок"
  ]
 ],
 [
  [
   "Что подготовить для подключения"
  ],
  [
   "Точный список документов выдаст банк. Здесь можно подготовиться к разговору со специалистом и скачать материалы для торговой точки"
  ],
  [
   "Подключение · Технические документы · Правила и требования · Логотип и наклейки"
  ],
  [
   "Сведения о торговой точке",
   "Подготовьте название компании, адрес каждой точки, количество касс и модели оборудования",
   "Открыть список"
  ],
  [
   "Подключение терминала к кассе",
   "Что проверить вместе со специалистом перед установкой оборудования",
   "Скачать PDF"
  ],
  [
   "Правила приёма карт HUMO",
   "Требования к работе с картами и оформлению операций",
   "Смотреть документы"
  ],
  [
   "Как разместить логотип HUMO",
   "Проверьте фон, отступы и расположение знака на кассе и входной двери",
   "Скачать руководство"
  ],
  [
   "Здесь принимают HUMO",
   "Скачайте макет наклейки для витрины или кассовой зоны",
   "Скачать для печати"
  ],
  [
   "Действует · 12 декабря 2026 · Версия 1.2 · PDF, 1,4 МБ"
  ],
  [
   "O‘zbekcha · Русский · English"
  ],
  [
   "Перевод пока недоступен. Оригинал на узбекском языке",
   "Открыть оригинал"
  ],
  [
   "Все документы для бизнеса"
  ]
 ],
 [
  [
   "Вопросы о подключении"
  ],
  [
   "Сколько стоит подключение?",
   "Условия устанавливает банк. Спросите отдельно о выдаче терминала, ежемесячном обслуживании и комиссии за каждый платёж",
   "Выбрать банк"
  ],
  [
   "Как получить терминал HUMO?",
   "Выберите банк и расскажите, где будете принимать платежи. Банк уточнит, какие модели доступны и какие документы понадобятся",
   "Как подключиться"
  ],
  [
   "Можно ли оставить свой терминал?",
   "Сообщите банку модель терминала и кассы. Специалист проверит совместимость и подскажет, нужна ли замена"
  ],
  [
   "Нужен ли Wi-Fi для работы на выезде?",
   "У SUNMI P3 и SUNMI P3H Dual есть поддержка 4G. Уточните у банка условия подключения мобильной связи"
  ],
  [
   "Что делать, если у меня несколько точек?",
   "Подготовьте список адресов и количество касс в каждой точке. Укажите, где нужны мобильные терминалы, а где оборудование подключается к кассе"
  ],
  [
   "Что делать, если терминал не работает?",
   "Обратитесь в обслуживающий банк или отправьте обращение в HUMO. Укажите адрес точки, опишите проблему и при необходимости приложите фото без данных карты",
   "Сообщить о проблеме"
  ],
  [
   "Как узнать статус обращения в поддержку?",
   "В меню «Помощь» выберите «Проверить статус» и введите номер обращения из подтверждения",
   "Проверить статус"
  ],
  [
   "Не нашли ответ?",
   "Заказать звонок"
  ]
 ],
 [
  [
   "Как пользоваться терминалом"
  ],
  [
   "Посмотрите, как принять оплату и сверить итоги в конце смены. Сохраните руководство для сотрудников"
  ],
  [
   "Бесконтактная оплата",
   "Как принять платёж, если покупатель прикладывает карту или смартфон",
   "Смотреть видео"
  ],
  [
   "Оплата картой с чипом",
   "Когда вставить карту в терминал и как проверить результат операции"
  ],
  [
   "Закрытие смены",
   "Как выполнить сверку итогов на терминале HUMO"
  ],
  [
   "Памятка для кассира",
   "Приём оплаты, проверка результата и закрытие смены в одном файле",
   "Скачать памятку",
   "PDF, 2,1 МБ"
  ],
  [
   "Все видеоинструкции · Поддержка бизнеса"
  ],
  [
   "Видео не загрузилось. Попробуйте ещё раз или скачайте памятку",
   "Повторить"
  ]
 ],
 [
  [
   "Поможем подключить HUMO"
  ],
  [
   "Оставьте номер телефона. Специалист перезвонит, поможет выбрать терминал и подскажет, что уточнить в банке"
  ],
  [
   "Ваше имя",
   "Как к вам обращаться?"
  ],
  [
   "Телефон",
   "+998 __ ___ __ __"
  ],
  [
   "Компания",
   "Название компании или ИП"
  ],
  [
   "Регион",
   "Выберите регион"
  ],
  [
   "Сфера бизнеса",
   "Выберите сферу бизнеса"
  ],
  [
   "Кафе · Магазин одежды · Рынок · Автосервис · Доставка · Другое"
  ],
  [
   "Обязательны только имя, телефон и согласие на обработку данных"
  ],
  [
   "Я соглашаюсь на обработку персональных данных для обратной связи"
  ],
  [
   "Заказать звонок"
  ],
  [
   "Отправляем заявку…"
  ],
  [
   "Укажите имя · Проверьте номер телефона · Подтвердите согласие на обработку данных"
  ],
  [
   "Не удалось отправить заявку. Данные остались в форме. Попробуйте ещё раз или позвоните по номеру 1114",
   "Повторить отправку"
  ],
  [
   "Заявку получили",
   "Специалист свяжется с вами по указанному номеру"
  ]
 ],
 [
  [
   "Что ещё пригодится вашему бизнесу"
  ],
  [
   "Корпоративные карты",
   "Узнайте, как оплачивать расходы компании картой HUMO и где её оформить",
   "О корпоративных картах"
  ],
  [
   "Онлайн-ККМ",
   "Проверьте, какие решения для кассы можно использовать вместе с платёжным терминалом",
   "Посмотреть решения"
  ],
  [
   "Оборудование для торговой точки",
   "Сравните устройства для работы на кассе, в зале и на выезде",
   "В каталог HumoTech"
  ],
  [
   "Зарплатный проект для команды",
   "Как работает программа Baxtli oylik и какие возможности она даёт работодателям и сотрудникам",
   "Читать статью"
  ]
 ]
]
const arrow="<svg class=\"go\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M3 12h17m-7-7 7 7-7 7\"/></svg>"
const link=(t,u,c='line')=>'<a class="'+c+'" href="'+u+'">'+t+(c==='btn'?'':arrow)+'</a>',btn=(t,id,c='line')=>'<button class="'+c+'" data-do="'+id+'">'+t+(c==='btn'?'':arrow)+'</button>',list=(i,j)=>d[i][j][0].split(' · '),options=a=>a.map(t=>'<option>'+t+'</option>').join('')

const sub=get('.sub'),dock=get('.dock'),request=get('#request')
sub.querySelector('[data-preview]').addEventListener('click',event=>event.preventDefault())
function pin(){
 dock.classList.toggle('nocta',request.getBoundingClientRect().top<innerHeight&&request.getBoundingClientRect().bottom>0||get('footer').getBoundingClientRect().top<innerHeight)
}
for(const ev of ['resize','scroll','pageshow'])addEventListener(ev,pin,{passive:true})
pin()
for(const el of [sub,dock]){
 let b=el.querySelector('button')
 b.setAttribute('aria-expanded','false')
 b.onclick=()=>b.setAttribute('aria-expanded',String(el.classList.toggle('expanded')))
}
document.addEventListener('click',e=>{
 for(const el of [sub,dock])if(!el.querySelector('button').contains(e.target)){el.classList.remove('expanded');el.querySelector('button').setAttribute('aria-expanded','false')}
 if(!e.composedPath().includes(menu))toggleNav(false)
})
get('#vision').onclick=()=>document.body.classList.toggle('large')
function tabs(sel,fn,initial=0){
 const buttons=all(sel+' button')
 function change(i){
 buttons.forEach((b,k)=>{b.disabled=k===i;b.setAttribute('aria-pressed',String(k===i))})
 fn(i)
 }
 buttons.forEach((b,i)=>b.onclick=()=>change(i))
 change(initial)
 return change
}
let scenario=1
const comp=get('#comp')
function showModel(i,manual=false){

 const [name,desc,features]=d[5][8+i],rec=d[5][[4,3,5,7][scenario]]
 get('#model').textContent=name
 get('#machine').className='unit u'+i
 all('#thumbs button').forEach((b,k)=>{b.disabled=k===i;b.onclick=()=>showModel(k,true)})
 const specs=list(5,15+i)
 get('#advice').innerHTML=(manual?'':'<h4>'+rec[0]+'</h4><p>'+rec[1]+'</p>')+'<p>'+desc+'</p><ul>'+features.split(' · ').map(v=>'<li>'+v+'</li>').join('')+'</ul><details><summary>Характеристики</summary><dl>'+list(5,14).slice(1).map((v,j)=>'<dt>'+v.replaceAll(' ',' ')+'</dt><dd>'+specs[j+1]+'</dd>').join('')+'</dl></details><div class="bar">'+link('Посмотреть условия банков','#banks')+'<button class="line" data-do="compare">Сравнить модели</button>'+'</div>'

}
tabs('#usage',i=>{scenario=i;showModel([1,0,0,0][i]);comp.hidden=i!==3},1)
let bank=0
const names=list(7,6),query=get('#query'),region=get('#region'),terminal=get('#terminal')
const sites=['https://kapitalbank.uz/','https://hamkorbank.uz/','https://ipakyulibank.uz/']
function conditions(i){
 return '<div class="conditions"><small>'+names[i]+'</small><h4>'+d[7][8]+'</h4>'+
 d[7].slice(9,13).map(([t,p])=>'<p><b>'+t+'</b><br>'+p+'</p>').join('')+
 '<div class="bank-buttons">'+btn('Обсудить подключение','consult','btn primary')+
 '<a class="line" href="'+sites[i]+'">Перейти на страницу банка</a>'+'</div></div>'
}
function banks(){
 const ids=availableBanks().filter(i=>!query.value||names[i]===query.value)
 if(!ids.includes(bank))bank=ids[0]
 get('#count').textContent=ids.length?('Найдено '+ids.length+(ids.length===1?' банк':' банка')):d[7][14][0]
 get('#results').innerHTML=ids.length?ids.map(i=>{
  const active=i===bank
  return '<button class="bankrow" data-do="bank'+i+'" aria-expanded="'+active+'"'+(active?' disabled':'')+'><img src="bank-'+[0,15,5][i]+'.png" alt="">'+names[i]+(active?arrow:'')+'</button>'+(active?conditions(i):'')
 }).join(''):btn('Сбросить фильтры','clear')
}
function availableBanks(){
 return names.map((_,i)=>i).filter(i=>region.selectedIndex<2||region.selectedIndex!==i+1)
}
function updateBankList(){
 const previous=query.value
 query.options.length=1
 for(const i of availableBanks())query.add(new Option(names[i],names[i]))
 query.value=names.some((name,i)=>name===previous&&availableBanks().includes(i))?previous:''
 banks()
}
region.onchange=updateBankList
query.onchange=banks
updateBankList()
const downloadLink=(title,url)=>link(title,url).replace(arrow,icon('M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4'))

const category=get('.category select')
const docs=tabs('#categories',i=>{
 category.selectedIndex=i
 const [t,p,c]=d[8][3+i]
 if(i===0){
  get('.record').innerHTML='<h3>'+t+'</h3><ul><li>Название компании</li><li>Адрес каждой торговой точки</li><li>Количество касс</li><li>Модели оборудования</li></ul>'
  return
 }
 get('.record').innerHTML='<h3>'+t+'</h3><p>'+p+'</p><label>Язык файла<select>'+options(list(8,9))+'</select></label><div id="file"></div>'
 const lang=get('.record select');lang.selectedIndex=1
 lang.onchange=()=>get('#file').innerHTML=lang.selectedIndex!==1?'<p>Перевод пока недоступен</p>'+link('Открыть раздел HUMO','https://humocard.uz/uz/banks/documents/'):i===1?downloadLink(c,'connection.pdf'):i===2?link(c,'https://humocard.uz/ru/banks/documents/'):link('Руководство HUMO','https://humocard.uz/ru/payment-organizations/logo/')+downloadLink('Скачать для печати','sticker.pdf')
 lang.onchange()
},0)
category.onchange=()=>docs(category.selectedIndex)
const lessonVideos=['tap','hand','paper'].map((image,i)=>({image,url:'https://www.youtube.com/watch?v='+['HEnHfXRhInw','_NGw2NGCIdY','tmgJi9XC4fc'][i]}))
const chapter=tabs('#chapters',i=>{
 const cover=get('#cover')
 cover.className=lessonVideos[i].image
 cover.href=lessonVideos[i].url
 cover.setAttribute('aria-label','Смотреть видео · '+d[10][2+i][0])
})
document.addEventListener('click',e=>{
 const action=e.target.closest('[data-do]')?.dataset.do
 if(!action)return
 if(action.startsWith('bank')){bank=Number(action.slice(-1));banks()}
 switch(action){
 case 'compare':comp.hidden=false;comp.scrollIntoView();break
 case 'hide':comp.hidden=true;get('#pick').scrollIntoView();break
 case 'consult':openApplication(e.target.closest('.conditions')?names[bank]:'',terminal.value);break
 case 'clear':region.selectedIndex=0;query.value='';updateBankList();break

 case 'issue':
 openPanel('<h3>Проблема с терминалом</h3><form><label>Адрес точки<input required></label><label>Тип проблемы<select>'+options(['Нет связи','Ошибка оплаты','Не печатается чек','Другое'])+'</select></label><label>Описание<textarea required></textarea></label><label>Добавить фото<input type="file" accept="image/*"></label><p>Демо · данные не отправляются</p><button class="btn">Отправить обращение</button></form>')
 panel.querySelector('form').onsubmit=ev=>{ev.preventDefault();openPanel('<h3>Обращение HM-24816</h3><p>Демонстрационный пример</p>'+btn('Проверить статус','status'))}
 }
})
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
 field.parentNode.querySelector('small').textContent=ok?'':list(11,12)[i]
 if(!ok&&!first)first=field
 })
 if(first)return first.focus()
 let b=form.querySelector('button')
 if(b.disabled)return
 b.disabled=true;b.textContent=d[11][11][0]
 setTimeout(()=>{
 if(!navigator.onLine){form.querySelector('output').textContent=d[11][13][0];b.disabled=false;b.textContent=d[11][13][1];return}
 form.innerHTML='<div role="status"><h3>'+d[11][14][0]+'</h3><p>'+d[11][14][1]+'</p><p>Демо · данные не отправлены</p></div>'
 },750)
}

}
const inlineForm=get('#callback')
const template=inlineForm.cloneNode(true)
template.removeAttribute('id')
bindCallback(inlineForm)
get('#apply').onclick=()=>openApplication()
function openApplication(bankName='',device=''){
 dialog.classList.add('application')
 dialog.setAttribute('aria-labelledby','apply-title')
 openPanel('<div class="business"><h3 id="apply-title">Поможем подключить HUMO</h3><p class="required-note">'+get('#request .required-note').textContent+'</p></div>')
 const copy=template.cloneNode(true)
 if(bankName||device){
  const context=document.createElement('p')
  context.textContent=[bankName,device].filter(Boolean).join(' · ')
  panel.querySelector('h3').after(context)
 }
 panel.firstElementChild.append(copy)
 bindCallback(copy)
 dialog.scrollTop=0
}
dialog.addEventListener('close',()=>{dialog.classList.remove('application');dialog.removeAttribute('aria-labelledby')})
const mobile=matchMedia('(max-width: 767px)')
get('#steps a[href="#videos"]').onclick=()=>chapter(0)
document.addEventListener('click',e=>{const pdf=e.target.closest('a[href$=".pdf"]');if(pdf&&!pdf.download)pdf.download=pdf.getAttribute('href')},true)

// При открытии с диска браузер игнорирует download для локальных PDF.
if(location.protocol==='file:')get('#memo').href='data:application/pdf;base64,JVBERi0xLjQKJdPr6eEKMSAwIG9iago8PC9UaXRsZSA8RkVGRjA0MUYwNDQwMDQzODA0NTEwNDNDMDAyMDA0M0YwNDNCMDQzMDA0NDIwNDM1MDQzNjA0MzUwNDM5MDAyMDAwNDgwMDU1MDA0RDAwNEY+Ci9DcmVhdG9yIChNb3ppbGxhLzUuMCBcKFdpbmRvd3MgTlQgMTAuMDsgV2luNjQ7IHg2NFwpIEFwcGxlV2ViS2l0LzUzNy4zNiBcKEtIVE1MLCBsaWtlIEdlY2tvXCkgSGVhZGxlc3NDaHJvbWUvMTU5LjAuMC4wIFNhZmFyaS81MzcuMzYgRWRnLzE1OS4wLjAuMCkKL1Byb2R1Y2VyIChTa2lhL1BERiBtMTU5KQovQ3JlYXRpb25EYXRlIChEOjIwMjYxMjI0MTUzODQ3KzAwJzAwJykKL01vZERhdGUgKEQ6MjAyNjEyMjQxNTM4NDcrMDAnMDAnKT4+CmVuZG9iagozIDAgb2JqCjw8L2NhIDEKL0JNIC9Ob3JtYWw+PgplbmRvYmoKNSAwIG9iago8PC9OIDMKL0ZpbHRlciAvRmxhdGVEZWNvZGUKL0xlbmd0aCAyOTM+PiBzdHJlYW0KeJx9kL1KwwAUhb/UgiiKgw4dHDI4uGiTpmlScGkiFtdWoalTkqZB7E9IU/QBdHNwdSsuvoDoYygIDuLgI4igs6RBUpB44MLH4cC990CuAJCXoD+IwkbdEFtWW5x/R0BgKtsdBWRLgO+XJPu89U8uSwsdb+QCH0AUtqw2CB1gzU/4LGYn4cuYT6MgAmESc3jQMEG4Azb9GXZm2A3COP8G7PR7Yze9myVvcNgEWsA6dYYM8enhUaTJCcfYFNEwUdmjRgkZFRmFKhrl6dSQKKNTwcDAxERHQUNBYReVatxnsnJ4A/oXzF2lnnMNDxdQeE29jQmsnMP9Y+qlHQd2aE+tPJDrduHzFpYtWH2CxaPfYjN+Ff/8KrLPAJdtREpIyFR+AIXNS70KZW5kc3RyZWFtCmVuZG9iago0IDAgb2JqCjw8L1R5cGUgL1hPYmplY3QKL1N1YnR5cGUgL0ltYWdlCi9XaWR0aCA0NTMKL0hlaWdodCAyNzMKL0NvbG9yU3BhY2UgWy9JQ0NCYXNlZCA1IDAgUl0KL0JpdHNQZXJDb21wb25lbnQgOAovRmlsdGVyIC9GbGF0ZURlY29kZQovTGVuZ3RoIDQzMzMzPj4gc3RyZWFtCnic7J2HWxPZ+sf/lF2y5W69d+9dibrqrkIaIE3EjhV7BWxYsaDYFQsWlNB7EURCkd577713kF7D73fOmZkkZOYkCijozPN99mEhZtLmk7e/i7R0Fylrleznv4SGhpt3btlz2GzfEVasWLH62rRl72FjM/PlOsYEGxEeV+nIc5JRq3Q1tXQNNu1weOWSlZs3ODQ0NTUllUqn2IM92IM9vspDKpWOjIwUFpeK3b3X7djH1dZTi6VaOoabdoaGR42OjkrhMSWdYnHKHuzBHl/hQXGPgCH8YXxiIj4pZZP5QWVfXl6aq3Rs7O70vu9j4cke7MEe7MF0SKXSoeGhh89eLebpM+H0pYvH5MQky1L2YA/2YA/MgRAplUrfSCKX8CFRV+nIjNVVOo+ev5qcZFnKHuzBHuyh1oEiAP7BoYu0dAicwvzUfsvT4+PjVHyAPdiDPdiDPVQcEJiTk5M2dneIjP8q3eUio6qaOhak7MEe7IEOlgYfdHR19wjWbIRBVJ1LN+7KUvgMh3xia2RktKGpJTkzJyw6PvBtlGdgqEfAG3f/N+7+IVBvyP/K/zLE3Q/KP8QNSvYbv2DqBzeZQkjJ/ybYbfptZP/r6hcCFewq+438zwp/AvIlbkDIV/YbN/mfgV67+hI3ICR/5+SNZb/E3RXNY0PPxVXpr6SIl4L8J+jnEFfi6ct+YHp95M6lfBvZGeVfSfl/y/RPlOUuL/J9l73dQLLfu/u/8fB/4xEQIqc3lDwDQ4GoHwJDvYDeegfh5PM6TFm+wWE+QBKfYPAzlOSjBP6hT3CYd/C0U7z1eT3tkYBHSz7yN56B5POiLgf5z7Yv+nS9dvV57eIT5OId5EwoUOwV6AQU8Mor4KWnv6OHn6O73wt33+duPi9cfZ67eD9z8X7q7OXg7OUg9nzi5PnYyePxK/dHr9wfvXS3f+lm7+hq7+j64IXL/ecu954533smvvPU6c5Tp9tPXt1+8vLW45e3HjnefPTixsMXdg+fX7d/fu3+06v3nly5+/jS7cc2tx5evGF/4caDK3ef2Du6BYVFlVfVTkxMqO/AdrcWVOS4VuV7NldF93SUjo0OwH8olT9mj2ef+5BOvXB2X7RKR1Nbr6C4VJ1/0dXd4+YXvOOo9WKd9ZzF/G8XaWto8jhcHofLJ8WTk4CU/F/5ir+X/+fyt5wmHvZ/1ZHCg/xusexP036mFQdI9lBlv592CnhLxjv54MeJf03U0Uf8c57iP+Qpvke0t+cpvZX4O1e+Ge1HSPmvtL+kfSS0H0i+4kPlMT9ZntJtmP6t8i+V/4R5FrLzTvuo0H5+lH6j/A95zB+/6TeW/1gq/V5A/knhWRhuO/guPgVkWLCm19TU1OTEWJS7sUQskoiFErEgzEkQ5W6UHHK4KNm+tTZpZKj7i2IpPFra2pcJDXXXmY2MjDLdBn2JDA0P33sm/reWofInFv8mftlSeBEWy/77eR/SZ39Z5ok+5ccSXREzu4c5eTwq75ZCOsOfeHJ3CO9zieDBCxeVMJyYGItw0ZeIReHOIghVUbiY+EEiFka4GmREnGkoe4tM1i/DWJ2cnNxx0OL4+cuYJyKVSts6Oo22H2T6dpszCT7hub6Gx8mK1SwIMTY4PBrPPqlUmhRyEOJUJ9xZ/r9QwGQFXI1yNy5KfdTfU/cF4HRqauq+w4sHTx2ZnohUKh0cGl69Za8GMkc/91vJihWr+aC/Vm8cHh7BkUU6VZL+lMSpIksBTilLFRquLnp58TeH+ttUZnDm+eHuG/jC2QOD06v3HL5aX54VK1a04nB5fm/CMWCRTk11txWHOQkUKDpdslAAjACsrshxnRjHUnp+Hz5BIY4uHrR/kkqlza3tPy3XZcNxrFixkheHy992+BTGQ5fC8GmMz2aJWBguc/nlJcNpuLMOBdXEoD29HWUL1Pf3DXrDgFPwdB69cmdNU1asWE0Th8v7faXh4OAQhi1SqbQo5aFELABEVcCpUB6nihEAoUQsjHQ1qCt5PSmdWHBEZcIp+nYw3Hpg5ilLVp9cbHbsy9P8smo4XJ4Gl5eWnYfLYk9JO5uyJE5CiZgOngqAlQVXqYBqYYr9xMTYwjJSMTjt7n3/r2U6LE5ZfZRYpH/h0uDyHjq64Wk3MTb8zmudKpwqcxVVVQmzo23Gx4a/AJxOTU0VFJexnj4rVqxoxeHy9xy/gMepVCrNjbWVy+9PY+m0n4XyyJXAsGpGxNmJidGFkvHH4DQ4PFpDk8UpK1asaMTh8rkiU0wHEMJpU9U7GBHFuPm0WSqZ458dfWkSeP1zBsHZOzA4dXTzZd18VnMgTBxAZYhgvn2/C75bLPw6IxsIDpU1dRi8SKXS4YGOCNfVRH2pqqIpuoCAjkQsLElzWBC5fgxObz1+yeKU1TzTfMPp1xsl5nD5Gpq8oLeRGLyg8XUpocdInCq1R03/mRanIomzqKFcMv89fgxOL9958tnfMlasPqu+UlSqI9Tsf/b6PTxhpFJpWeZLOX9fKetE/7/TMRvpZvi+q3J+0xSX2b946+Fnf8tYsWI1P4Wa9413HMJP/ADlUi15DDjVofuZtgAA2KhJwQcnxobnmIgzOjDW6XzC6UcYCaxdwYrV3IrD5f1nlWH/wCA+qjk60h/pbijn7NPm9+WT+7LqU8W0lLAi2xkNTZ0rIM7sWCA4ZcWK1bwTh8v7VpOXU1iislwqLew4gyGKS0UpZq8AXSNcVr/vqpqarzmp+YFT1pJkxWpBisPlu/kHq8RpebZ4GhuhIYpP8dNU+4NKVMkpKTG/et5BdX7glBUrVgtSHC7/vN0DFTidmmqrT6WrPlWHpQqGq0QsCnMSttWnzD+UTs0Yp6jo7vO/p+pJ2QZeQA+eFat5KqNtBycnJzGQkU5NjQ73RrisZrBI5TP7Qob4qkg+ppr0et/k5PhcMXEGx4yt0wXtpy/oB89qmuZhSeqXKoUL598rDYaGcQl3VIEfH7ATGqjqWKeMAVVi+ZSTsLkmdh5W9bPOPitWC03zqA+Lw+V/q6ldU9+I54xUKs2Lv6mev6+at9BAPSCV4kziz3KwOGXFitVMpKHJexMRg6OMFOC0riSExKly+l51b5T8n9BY1PaGjPnWecri9IvTfLFbvpTHyUqFOFz+jUeOKlHT3VogcaIJjdLhlDaCOi0nJcyMPM/ilBUrVl+SOFz+gVOXVGJtbLQ/3FlXZa2pUnk/7Y2hXHQHehtZnLJixerLEOrc56/biU/uoyMhwFyp+lSdUCr9bSRiYVnWq3kE0wWJU9ZJZMVqvgh17v/wl3BwSNXYfOlUdvRlNQaeTCudYrJUAU7j/LZPjI/OHwMVi9NH8BWbdXzN5A4XVqUrq3mrz/Wl/AUaAxwu75tFWqWV1Sp7o8qynOhGSOErUWlTVGRCyknQ2Zy7oHDK6gsWW6vJaqZCg08j45JUYq25OhZuNaWdzqcyra/s7IOKqYLEO/MnITWfcPoFfnHPe/FYoi5kzZdLhrOY7yD2VMEa6VR/T12YE1/Ri1dn3ilO0V7rJ8ZH5gVMF2TslBUrQpzP/QBYIXEW8y0v2qlgjXRqbHQAW2iKd/B1FDlM2qhOgo6mrLlg40ccLE7pNF++9FnhxeJ0/shk5xGVY0kmJ8djfDYzTOpjKpdSGQ0QFac5zAUbP+LA4PTC14tTVh8kNmLwtYvD5S3T36gygAkGn0pOYPP16rj505qqhHH+OyYnJ+ZD+JTFKavZEIvTr10//KXTPzCIp41UKi1Muse81VQ2hQ8LVcU/iUUSJ8FgXwuLU1asvhR97QEiDS6vrLJGJXAqc93kkvu4NlK6FJWCaUptR5WIRfVloSxOF4K+9suElXr6qj8nqJg/PCZRJXDqy0IBTnFzpdTFqVxWS5Qbd20+bDyZy1QU/gP2VX/8FqbYt4wVozhcnptfsErgdDbnhDkJsO48TQQVGxwAP8f5bZvn1ukc45QVK1Zfjjhc3m2HVypNxIHexjAngao8/gfhlOiQGupvnRNEfsjBFkotHLFfT5/gxZzdnNpX9JZxuHzLC9dVNiiNjfRHuOiHi6f57xicYuxYITnKD+C0tTZpriip9sHilBUrVjMUmiu1bo+FSpxOjI9Ge29gbttnwinTMj6CqBKxsDzbea4oqfbB4nSBax7tuWAWO7hmtl7Gz/4YcPrbcIvKAObk5GRi0B46hGLqTjEjp2TRgMzIc3OCyA85WJwucM33S2yhPU5WH69/rzIYHh5RNVdqMuXNUeZGJ1o3X2VvFLBOY33NPns2CoNTGxanrFixUlv/WqbT3fteJdMyo87TAVMWCJX7jbqDUCRiYYSr/uhI/+clKmudsppjsXbp1yNBbUOTSqAVJN5RMjuZak2Zpk4pZ/aB3ndWfB04Za8pVqy+cGlo8jJyC1QPkc5wxKKSNkxKa6kq/HOJWNhcFTOlcg7LXB6sdcqKFatZkYYmLyw6Hg8cqVRameeptnWKSfRPt1clYlFVnufXYZ2yYsXqCxeHy3P3D8EDRyqV1pe+kYiVDVGmnD6uyVTxZjrFqQ4sTll9uWInTX1F4nB5D164qGROS00cOQWFyRZlMlyVY6oKc6iyo1Xvp57Tg8Xp7EnAhogXjth3avbF4fJsbj1SyZz2hgyJWCAHQ6aKqWnIxdurQMkhh1icsmLF6gsQh8s7ZXtHFdCkXS35EKdM6XtlnNLCVmGiFLJOY/3MJicncOcmj5lRk/FgccqKFavZ0pFztioz+91txUo4VX9M37S5KLK/SsSiKA+T8bFh/NnndG4/i1NWrFjNijhc/rYj1njgSKXS3o4yGDtVP31PX3EqmT5HRRjhsnpkuAd/9twY2/Js59Hh93NhprI4ZRYbXmOFF/sJURCHyzPeeRgPHKlU+r6rmsQpbT8U7RopxgJ++T7TcGfd4YFO/NlT31pKnITRXuuaqqJZnLJixWp+isPlCTeYq2TUQG8DtZeENiLKHAHADp6CdzjUh5t6CnFqhc4uEQuLUh7BWKt0tor/WZyy+lLE2oqfX/8YbZmcnMQzZ7CvRSLWUcSpkImcDIOjlalLELK/pxZ/9tS3VkSsABq0ubHXJifGWJyyYsVqvmmxzrqxsXE8c4b626cl5fHlT9jklELdqcRJ2NtRjj97aqglsbCPWN4nKEp5OCmdnBUL9YvDKWuisPoKNS/aJThc/n95xkPDI3jmDA92hDvrqlmcr4hTId3vZVyViAXdbUX4s6eGHpNrIgCd/hKxqK4keFbyUuwmU1asWM2KOFzebyv1+wcG8MwZHuwKd6EYKKQzPplGoGBuoBMOTc2ulnzMqaVSafKbIwqGMYyjRrga9naWzzzXz+KUFStWsyIOl/fLCr2e3vd45owMdYe76DJbobQxUqGid0+DU4mzThjAaS4ep0nBB8h4LHU/QolYmPR63/jYMItTVqxYzQdxuGCCdGc3rvIT4rRLCaeYpVH4afyiD8Sp8moVHcpGLc10ZHHKihWr+SAOl//jX6L2ji48c4YHOyFOVWTqlZJQmJ4pqudU2NWShzn15OREvP8OZUuYLNzS7W4tmklK6otLRbFixerziMPl/7BU2NreoQKnAx0MNqeatab09VSoUKq7tRCH04nxWJ8tdHVZKNcvTAjcPTEx+tE2KotTVqxYzYo4XP73S4Qtbe1Y5EiH+lsZ8DgtLaVsuDL271OZ/d6OMsy5wVpqr3VMJVgSsUAiFlbmuc8NTh999jeIFSs5sVVw81rAOl0ibG7F43Rq8H2TXDKIdm+pUO6/8qko2n0o8jaqsK+7BovT4Sj3NYqtAYoBWLEo0t1osK9l1nHKxk5ZzTOxOJ3vL+/3SwR4nEql0v6eOomYz2B/4mtQMVNTiD8N9jVhzj4+NhTpZojHqUQszIuzY3HK6ksXi1Mk4bx9KdTB6fuuCnJAn/pSudWU0NAA7uxjo4MRrvrMZKYGVen2tJd+hMvP4nSWNE8/3qy+RM3TDxuRimpTkYrqaS+dMU5pbgAw6KI7PIirKxgZ6g2HBf90VrF8VkuYGXlOqmr4wAfhdH6koj7XJ0cAbYC5uPFnEIfL43A//8NYgJqn4JqfUrNQqru1kFxuon5aX52MvyjC1WB0GNdEMNjXHOYkkBsJyOjyhzuLetqKvzicfkZ90KXEXnfzR+x78XkEy/h1O7pUDHDubM6Vm3eKw6NSTFXF7d95mEyM4yYG9HaUhznxlOZO04RhJWJhdvTlD207ZXHKaiGLJec8eqk5XP7PK/S6VTWZttWl0OGUPpLJXMA/7TfghzjfrVLsrqjO5uwwJwFdKoquitVZp7+nnsUpK1asPr04XP5vKw36+lWMQGmqfEfah8qhUVq0YliqMKAv6fV+Kbanqbk6BoyQYqCxzNknI6hFKQ9ZnLJixerTi8Pl/8FbMzSsYvldbXGgSvtQVSiAHqeZEWfw9KstDiL7STFBA5mN+s7DZHx0cFZwymb2WbFipb44XD4XjI8ew+O0IsdVfuIobUG+0nxpPE6JzH5+wm2mjnv02/JsZ0Wc0vRGyYVPgYFaX/ZW/S5+LE7tP/sbxEo9sSFEVp9fHC5P5XITqVRanObAgEqlwif6An7G25dmOOJxV5jyUImluAyXRCxMfWupfkKKxemXK5axrD6pOFy+ytV7Uqk0L+6GOkFRBhtymlGqcPuqfC/Gs0vhqePtVHn6CgBHpuxQP26dn5o4ZWOnrFhR4nzuBzDvBb6+16ixGDoj3Fpl3FK9eOl0nDZURGBgDk99GrvLj97lr8r3ng3rlMXp/NS8WAzEitU0cbj87UdVJIPgepHDzOVPTIaoWjjtbM7BnnoyMWgvXUUBDUWpnyViUdpbKxanrFix+pTicPnHzl9TgdPJiYRAc6wh+pH5fYlYNPC+EXP2ycmJd56miv9Q9Qoq2LuqNzygonOWxSkrVqxmURwu/7TtHTxOJ8ZH33mtlzBATLEeFZOKovlNpKs+KGpiPvvYyIBErCOX2cf3XlH1V8IwsaC5OmZKjXwUGztlxYrVbOnynSd44IyO9Ie76NHhS0duyYhKnE730CViYYz3JkwKHg4GrA9z4mPTTzQGKnxIgrz4G+qUS7HW6dyIzaqz+urE4fIevXLHA2egt1FCtHnSEhVDNkwjqg5cRbofj1MwesVJwHAKTNgW7DmN89+uzoApPE45XDbrwYoVK7WkweV5v36LB05ncy40EWmbTDFko8WpvFkrzI65ijmvVCptrIgkZwV8WPsqkIsuHNGvwkBdUM4+a/KxYjV/pcHlRcUn44HTUC4hW6KmcRKTdVKZiAc4Lc1UUcNfkeMuZxVjJqvQBGklYmFzdeyXhdMZaqHQeKE8zq9B7HvxAeJwefnFuM13U1NTlXmeJE6FDDYhE05xt5SIhQ1lYfhT5yXcUmxuxZxounUqEYvKsl6pzEV9TThlxYrVHOp7sHevDQ+c4tQnckwT0e1oZiqLwlFXIha2N2ZgziudmkoLs1I8NW3lFb2ZKhGLMlTNV2FxyooVq9nSzyt0+/oH8H1JWZHn5Zx9terz1cTpwPtGHE6l0jj/7cypLiYzWHb7GJ/NExO46S5fGU5Zx419eVnNiThcoD8FJuPj4zicTk4mBO5mHpGnjFOVjjmhSFeDiYlRDOgmxkciXFfPaDCgi97IcC+L008uFiysvi6hZWQ6G3fjS5Umxkcj3Y3ocj0YnAqZiSq7h4SgPXhPHG6jpp3Dr078Ftw4zEnwvrOCxSmr2RD7HcGKURxI1D1WFzCokU5JRwa7MNl5ZntVZUxVlBV1ETOHXyqVttQkKFYUKOMUF8VFxfwtNXEsTlmxYjXX4nD5Nrcf4QOnPe0l0wqQZo5TFDooTnPAVDFJpdKawgCw1mR6kAHfFTUNp8LKPE8Wp6xYsZpTodjpKw9/PG0ayyURLrp0NMPzjb5Zicq5w5n5oUzWKSS8tDDpPhmzxVRe0aeoiE18YmFRsj2L07n/LPGoTxTxw0ffG/y3HIU753O4c+JooweMHrP8bz7mfhjufC5fc+Rg8pUb9+bivPKvFYoTolNTD+D7Jfwfl/J/WML/bgn1J57s88Cd24f32cUBNfz8IMk7PG3KM19EuupBojK1i+IpShM4lYhFYU78nvZSpuEnKJybGnpUcR+0msawSB6nObG2nxanX2NTKrpeNIB41FU2g3tTuAzngkvUg9SgLvzFvI8+HeQ/T+n+55ao8t9c6CmQL92MXnw6CeBz5CF6a3D5v64Q6JnqHj5icM1mjfjRhjcuW2L9t6WF7Mx8a54Ztjflzb5o/30BzrsdHuy8cH6L+YH1y3RXf79EQBF4jl6Qzy4NTV4BtoYfDMOPvUqH0w8KpSqzTihxEo4O92JSYJMT4+88TFUVl6ooNpCIhenhpz8tTheG5AyM6daguvcgB6X/ruJv3sq3ttK+eIp3+CBPaMT7fskH0Ikjx5/lOqL9B1ZbnzQ4c9rw7Gkj61PG280N/lglBHeCNEvP/eflop0Ht9+8Y3Xf/uT9h6fuP7K+evO48dbNtFYr/WOGt/xxKU9ouHL79hXmu/423/XPbvOVe3Zr7d3D272bZ7Se98tymQk3KyShoLREZHjAaq+NraXNdSuba1Y2thY2V4/ZXDly4sx+nXWm380Su+TtzL9EwiOHV7s9Nk70W5cdujH77abcsC354dsLInYWRpkXR+8tjdlfFnewPOFIZeKxqmSrmtQTdWmn6jOs6zPPZkWdcn5+aOf+jf9eKdLQpL4C5vAT/un1/RJhT+97PE5T3hyIcluN/H1FW1HdGKYygSViUbTX+snJCQxOhwY6wp11GeitsmSLaowSJoccQqGDrwanqv1iBE8Ol/fjX4KlIv3vFgs+0sMFMOFbHxe+c9VO8NRK8NRK9NJO8NJK8Frl+VjbdBP/OxLXatwV7/sl/Evn9FMDTTJD1mW+2ZAduinn7eY8ydb88B3JQdu3mxvNlrHH4fJXb1xfkvFwpNlltMVtpM1ztMN7rNN3ost/ojswQnL/v9qrVeOUy9Pg8v/RXeV4/c/QZ3+EPV8kcVwc8WpppNOyd85/x7hqxbrzEr2FIa90TDYJZ5Eb4IVazL9+06q33n28y0/aHTjZHTDR5TvW4TXa6jHS7DLU+Kq/7lmw74X/aunNcB0JehF+WMrfYCZ6dV8/NcA4I3htZsj6rDcbct5uplhaFGVeEr2nNGZ/KWDp4YpEC8TS2rRTdYClZxqzLzTnXmrOu9pacK064+qrp0eFa9eQjsysvTKfXUv0NuBLlcbHh2O8TN6560e66smtglKOZGLK7GmRK0oPP4VPgXU0ZSql9eVnR6uDU3DjeP8dk5MTmOf4xeGUUdClJeBmZr5W/Gx/adLF6GBrYC18lBnz8zL+yzuiRC8eRKhWIlQCJU+tcye0v0PhUOz9o8vq4pnVGa/XZhAs3UixFBg/keYFkXvWbDaY+QXI4fKW6hk2lz4bbnIGLG31oFg6CdAUONHtHx9t//1SFV8xHC6Pq63lc/8/b57+8fbZ/yQvNMNfLol0+itKvCLGdVWsGy/eS5DoI0r200v2M1htKvo4F0D5VeJw+Xa3rEbaPcFj7g6QdgdOdPmPd3qPtnlCljoN1r8YqH3aV/M4XnLpp2XC7z4idiHzWXibt4kCXuinBRqmBRlnvEYs3ZgdCuzSPAlhl8pYGn+4Atql1SknatPlWJpzqSXvakvBtfZCu87iW12ldzpL74X4ntNdt5ayVD/71TFDcbhwSxS2BbOvqzLa0/CdhwFloDLhkYGoDLcUC0vSn+NOPDVVle9N115K+7+0aTLi9zFeGyexjVFfCU4ph3rzzjUJwYfrM6ybci+1F9pdvrKX2YDEGboaXN6VszpJ3nwKpMpK8NI6baWWEbJEIAR2afA6dMFC42cr4UhGmhe/21MSs++th/kMXWZkBotfnZWxtB2wdLzLb7I7ALF0vMtvvMPb/Mgu/GPW4PKvnua+cfhP6PP/hb1YFP5yceSrv6LEy6NdVsa6acd7ChK9Rcm+uin+q1MDDQMcjWe+uo4IhugZ99a7jXV6T3T5TfYEQJb6jLZ7jra4DTeJBxscB2qf9dU8eV9l31Nx7+jx7R/jd8BzrdDlOz/QS/HXTw00zAgyznxtkhGyHnkNuWFm5FuzqzgavDUkSy0qkyyrU45TdmlDFrBLW/KutObbthde7yy+2VV6u6v8Xm+VfW/1w+7Kx47PT/7+j84XYKNyuPzjNjfw1mlbXXyMl3G0Ak5VxEWV7FWajnuJWFhXEoI5r1QqzU+4rTiBn5bPqiO3UR4mE+MjXzlOkQHwr78Ej+5urUq2rEs/3ZR9sa3gWlfpHZGpycd9mJHXaXmUh8Op56p4T63VJiodZ/4Oc73MYFPI0k2QpWaUXVr8bndJ9L7S2ANl8Yf+p6Uzk/ApQnFtvsNIs+soYKkXydLAyR6CpWOd3mPtnu5uNnhu/7iU5/vgv2+f/ffti0WSl8DNjwJu/j8xrlpxHvxEb1GSj06K3+q0QIO0IOPM4HVmO/SIOOTHP3jwzx1fnBvr8KHc/PFO37F2z9FW95Em58GGlwN1z/sBSx/2VN7vLrsT4n3yg+x5Kp558IAw3huwNC0AsXRNZjDF0i3yX3OlkKVl8YcqEo9VArv0eE3aqbr005Cl55tybCBLr7UV2nUV3+wuvdNVfq+n8sH7qod91U/6a58NNDiWZz002Lxh5hnMzysOl//c1YcZp+APlbkusd7G0Z5GyN+XIyqmkxQzNZq4TZgTv7ddRQos8fU+ZusUUyU1/caRbobjY8NfAU4ZLUl0Qf3rL4Hnix2VSRa1aacas8+35tt2ldyuyrr1/ZKPT0BzFoPCmAhnLQxRE720xPe08QwEC8uO6me9WZ9NOpIy4+fd7pKYvYClcQerEo/8ra83s5oB/k/LhF3VTqOt7pClPsgulfYEATR1+Y13+gA6tXkE+l3F4/Q//2gHO/z37Ys/JY7c8FdLYMh0BQiZuvESvIRJPjrJfnqpAQbpQcbpMN4Y7LwevtQfTwwOl88VGrxvdB/vRLZ0wESX31iH1xgZMoVuvkNf9aOeygfdZXe6Sm4mSc5+0Ok4i/m/LOffuypK8lWwSzODCR8/h/Lx4VtTGrOvLPZAOWDpUZldClh6FtilwMe/0lJwrQ3apd3QLu2pfNBb9aiv+nFf7dP++heDDa+GGp376p0tTu/XWMihVA1NXnxKJoYzYD5e7KVY7zUxXkbyBqpS8RIm+U7P2whXg7HRAcx5R0f6ItwMGaYE4DE+7TbgXONjQ18BTpmvEfgpfXjHrCLxaE3qyYascy15VzuKb/ZWPPBxPzOTeh4Ol/+tJt/5vjaGpUgrV6u4n2NHDaYH5SJ3FUXtLoneWxJzAPqSR6qTj63UXz3DK+7n5cKuGufRNi9o4/lSLJ1ALO3wGm3zGG1xC/C7gj2R4H9a2qHP/oRuPkg/Kbn5eikB+umBRhnQR0Yg2rnH8KOz7bBCiffs+TkUMiUfsDd8tK7DZMi0v+ZRb5V9d/nd7pJbHUV2aeFn1XxzEef//Q/f6T588MAuNUgPMoIsXZf5Bj6Ft1vyJNtIlkIfH7D0cGnckazwIwnBhxOCj6aGWZYknIZ26aVmwi6FPn4JxVJgl/bVPkMsHW4UjzSDqMtwq6eNrQUR3l9oUOVw+d8s0q5raGLGjHRSOpkasifOZw3w9z0Notw/CKe4nFRC4C7GtL4UtmJ1lMJ+KNref0zOi+bBRLjqszg122VckXCkOvVEQ+bZltwrHUU3usvv99U4XLp6eMaZHf7dyzw8SxO8tI4dwaeieMeOGZAs3ZYfvgMZP8VkjgP5kjUplqv0V8/w0f68XNhd5zIqYynMjHf7A0u1nWDpaLNLgO8lPPcW87TfgvTT4giFkCkfhUxT/VenBRpCH9kUhYLzJNveupv9a+nHtglw+Yv4+n1NHhNd/lIYlxhDhjQImToNwZApcPOrH/ZU3Osuvd1ZfKO98HpG5Bk16c3h8n5dwXexR/FexFLjtNcmGaSPj55CvhxL00P33rq2ZfPONZp8nR9A5g6V7/J/WS7kGRtandwW6nOiOV8WL0UsfS9nl0KWupLZQJ+xTr/TNscWYrqfw+X/Z5XhGHaW1MhgR4Lfujgfk1jvNcDf95jm79PmhtQJq+rkxNgyzV1BRU31ZaFyOFVn+h/j7L7Ir9g6RdnkH5fy44P2VSdb1WecaQbpp+s95ffeVz8ZbHhlvHXTzD9IV89qwxIpHE4fX9fGXNcQp4byqXyy9gblOJAvaVGbenylvv4Mnf2flwt7QCrHd6LbX4pS+TCbM97uNdaGgpAuw41ifx8VsdNlQm2JI1euMko7zoNw80HIFIUcg02zQgCL8iRbURLcfJ/xx+FCg8t7+uw8/AqAIdMu37F2rzEUMm18OQhCpg7vgZsPQqZdkKWt+Veyo8+oLvqFN/hxKf/ZbVGSr26KH2GXpr9ekwEygxsouzQ/YmdB5K6id7vT3uw+ZmH683KBXLeFQlsc9bO2sXGQ56luebu05ulAveMQZOkoYikZwZZ2Bw63+23ZuwMbEhHM5Syaj7ln9PTX7bbAzJICK6Ia0xL8TON9TeO818R4GkV76Cv6+/hCUPrYKWpWqi7ww6XAZHkopuiBcgafacWJDoydDmFON3s4nXcTh9AbvffA2upkK5B+yrFpL7jeVXbnffWjgfoXg40uv/6tM/NT2FjzVOLUw177W00cnSwsjPIkZtNYWhYL7dKEI5VJllXgKZxcZYBw+vEv9c/LRb0NhI0nhan8iU5QtIkSOqPNLsNN4qHGl4HeF/AgWqmrTVRGOcPKKHcyZOoLQqYw5Agya2QeHNrb0Xvf+Zn/uPRjXuRFfP2eBg8UMoW1ByBkOiofMq2BIdPyO90ltzqL7NoLbFvyLhXFW1MJONyHRJNvYw1quhBL04KM05FdLWMp/JqDLoPb061/aos01OsjRmA8aLm9pfgesEtrnvbXPYfxUmCXjrW4j8hnA+Hb0VLpzBUaML/4wrm80D7yzjlc/plr9/Cj+eqKfRP91wGc+phQ/j4qQFXDzSfS+uQME+JPErEwzEnQ2ZKH4bhUKk16vZ8hiY9+FipjU/6k8r+Mcl8zMT78SXA6X6TQO8/lv/HYV5t+qjH7Akzl3+6tethf93y4yaWpXPzNIu2ZO/sXrVU7+34O2t9o4u7H0tKYSOVHkflimMqHLCVabBoyTpM4/XgBnDZ6EmVRXf4TXb7jHd6jFEsbxSA/Xv8iwOs8nkI8A61Ip6VR4hXRLrDKlAyZpvoD0y7jtUlWMBFvBGk1InGzvzzu0P5DpupHUKl896MnZyehOT0B67jG2jxGm2Uh076ax1TItLPIrg2w9HJTzoWyxNMo1Yg/hckmAfDxgVGNHvyadJldupkKvxS9221/a9MH5S6pvtTVG0wbCuxJH99ppMlltNVjTMZSFA32h6lAr9DXdhoqQvrzy3T5/8fp6vsaX0hfnGSXFLAe+vtrob9vKOfvi8KdBUqswyxvkrWXhrvoDQ92MeFUKpWODr+PdDNQVSRA+9fpjj9qv8IPqZ4znH62d1zeV1ppsLoapJ/Ot+bZdpXc6qm07699BvysNq+k2Iffas5Cacola9WpKN8nKnG6BtmlMGQKWRp3CLQrJsEWG1gW3pB5ZlZw2tfkTfj4oJnIG9qlIKEz0uQ81PBqsN5xoO5ZgKeKnLiusVaUeDmsjNKOgywFbr6/fjoMmWYEr6NCpuB5EUnwgxUJRxODD/6gdgSVmPHO0+9p8KTiEihkSlRGyYVMe0pvdxXf6IBufnPuhcass5Upp/71lwCP7t9W8N+KSZYGGsEHb5oZsoF8/FsJ0zpqt6O9GTnZ4AOyadQ3gtGWDZ2Vz4caCJaOUJUVPWTFb6cvEb5udTPbtw2WQzOdaE5t1A8TSMgu0i4sKcdAZmJiNOPtvqSADYn+6+N918oSUjT+vrxxyJQ8kuE0IXA3pr10akra0ZQV5iRgjhtgJqDShG1jfbdOTo5/Dpx+jncWvrnGG/X/pyVCH+ML57c2ZJ5rzrvSUXyzpwKkn8DnudVzosvf3d12RqOfSF09q8I6TfTS8nnCU41TVBalxNLqlON1sPymMevsKgP9GT5aiFMf5DKjEtMxkqWDjS8H6h0H654N1Dr4A5zioGFgqh3t8jeqMpWFTAMNU4OMEY7IkOmOwkjzkui9KAlemXSsOuX4oaMbPsg6ffD4DGQODJmCZlL3kWaXwcZXVMi0lwiZ3uwovN6Wf7U516Yp+3xDpnVN6qnf/mZscUWsPn9KJ9lvdWqAQRooi1qTKWPpFoqlRVG73/nu/G2F8CN6u8geK9CTe/zsvuFml5FW91HQ2EtVqREsBSGXNo+xFreRZuecpLszb3z4ZPplhd7AwCAGMkP9LSlBm0mcAn8/1gsaqGQBKt2sJyayCeXMRWFenB3mvGBxaq67UmwWUyLFmA5DjzAxaK9UOvmV9OxrcHn7Dho9vrNRgxyX9Nb7aHPuZZjKv9cH008jraDXe6Lb/+bdE7OSQrW7oBKn2r6qcGplZVJElpiWojEaJEtr0k7WpZ+uyzjTlH1+lQEmqqaWfl4uet/kDUtMvclUPrRLgeMM7FIYh3zs52GNJ97ajdqomXRalSnIhodQ5e6ARSAOHLsfFSdUJVvVpp5Mk1j9uFQt4wqYpnz9rjpgmhIh0zYUMiXdfKLK9G5Xyc2OQuTmX2rKPt+YeaY+/VRt2sk/VokwT2QxXxDrtTo1wDAt0Cgd5M7WKtulRXC8ieEGgxn1IJC9JJGhN8gqNchSEDKFdikoUfMcg1Y3CAg3OO48sO3TX0EfJ70teycnJzFM66hPSAnanBy4Efr7pvG+a1EBqlJ+X820uyx2WlPojw8yZEaeUzR9VU7nw6TDhKlvLfCdXzic3lwwOEUTOfYfMsqP2GWwXh9Vrfx7pagq7UJ7oV132V2YfnIE8f9OUCA01uF94txBlXkKNc7Lv3NJpbOPcIrJ7POPHzcpjt5bAlh6CLV+k2XhJ2sBS60bss4259qsMjCY4QuFYqewygiiCVy/Luj6Hax7jlj6vvqhr/tp/Cuz0YwX46ZFVUal+JOecghy87cQaTUYMi2LO4gK3cGQpfTTDZlnj1puwTfMUpOj7tqfIew3GDIdAVWmsJm07ml/zeP3IGR6r7v0FqyMutaaf7k5B7j59Rmn69JO1qZacvmMLZwgjXhGNxX6+OlyLflyJRa7UFrw1aOtszNbj8vXMjYZbveWVal1QTehA5ZVALsUvBdDDS8G655Fv7msKoI6X3TO7gGTwYbyU9W5jqmvtyQHbYIGqin0901APb+nQsOp4mxnJrjJfikRC3vbSzG24vj4yDtPU7oJ/LT5L6bbyNJSmVEXPh6nC8c65XB5RptW54TtTAk2B8WN8GIx3WraVni9q/QOTD+9GG5yGevwBj5jh89Ii+tBS/MZXCAC6rwPbdWyTr/FWqfHj68lyqISCJbC9BPB0vrMs43ZF1vzLmkZzgZOG9zR9TuGrt8mpwHAUlgGX/sE+s72vm6n8Ffx1h28OA8eGTKFVaZBa7JAxfsGWcg0Crr5pLENoxan0VSQ7OizP2Kjmggjf2jpddR6Il8Y5suIkOlg3fO+mic58dd6KmRuPgyZ2jRmn2vItK5LP1WTalWTYrFcl7GP7NcV/Ch3fWSXkqOiFKYlQLt0T0nMfh2TmYasKWlo8vx8r5NVaqCsAn5NIJY6w+QaiLf01zj0VDxcpmsw/ztPOVyeZ1AoJno5KZ0sjD+fFmyWErQpOXAjld+HDaeG2IZTJpySLZ/uxmMj/Ri+9XfXSsSCcEacMtUSMHWbCnPjrs/AOrX/7G+WGu8m0L9XChICthVH7316f6sG2VpifXZnZ8ntXpR+anIebfdCXd4jrW5DjS+3mKswkNS6Orj8ZzdUFEqpdPY5XP6JE+tgub7MLq1JRT4+YumF5lybtoKrKw0NZ/hy/bxc1FPnOgqvXzKVj+zSpzCnA7uKKu77uKqIhOw055NuPlFlSoVMc8O2podsI0aAxh6EIVML1IBZD8xs2Mmef/X4qe0Ykw+1Qd2+b01VmRIhU5AsAyHTN/7nPZxPoGbSjqLrbfm2VMgUsvR4VbJFTdJhnhFNHxli1PZdorRAozTYBptBjoqaVvpbErM/xG3Xd7M08Ql9Vg3NtkzK4qXe6L0g4i0NROwa+gj2Fy7tnec4hV4hr6yyGoPT0aHuzNBdacFmqa8pf5/K70/z9z+sDzTlzVF8dVZNUaBiMxSmRwCT7qf2mwiLUx/jp2ZhcHphQeAUMu3u9fVF7/aUxR2yOL4eXaQaXJ7zC4ueygd9NU+HGp1G2oCRM9HlN9rmAWyAOgf9jaazgFNNvtNdbXzPPpnZx1liJ06uL4s/VJ5wlLRLqWmZoPu7KcemOe9Ke+G1VTPDKSrj7611oUpMgaWH2jNh6SZiaXf5XR+X4/hXZs8eAaoyTSGqTE3IKlNQGWV7aT0aWwdDpkdRyBQ2s58jpoIUXC9KvPzLchHDVhTAkN//0e2s80KVUaNkyHSACJk+Xrttg8tLq+6Sm53Fssqoxkzg5temnahOsaxMOlyVeFDPlMawRKGhp7f0FVkqmzxTFEmW/sYdPGqxblZnX4O7KslxRM9rHLVOgO81JxjBoOIt9j0V90P9rDU0Z+fUcyQOl79Ub8PwyCgjTqXS7pbMjJBt6SFbU19vSSH8fbkCVA/5AlTcLlElT19UluGID5zmRF+BOFXJUvlaAuXbi6j9JpV5HliaYnG6EJx9zmLeCl2dgkjz0tgDVUkWm3aYUIxNCr/UV+Mw2PBqtNUDpZ/G2j2Hm8Qw7GavbWQ887N/q8nztFenUEpLJU4rAEth+in1RI3chDfA0tzLLflXO4quaxkZzezDzwNdUTWgHwewtBGxFLiWROkmZGl36W0vFyvFq1gAi3Nkd3VgvzAJ9mOmBxpmgJDpejIbvq0gYpfJZoP4AHMQMk04WpVkgUKmKGTRknu5Nf9ae+GNrtLbp8/RxFsonNrdOQUqYzt8oC8MHzBMlvXXPEkKv/z9Yv7LZ8c6i+1gyJSojIIsPVmdYlmddLQy4WBF3P41m2nCIxwu/5flgjgfgqXTxu4hlpbE7C+LPVgad3iFrt4sf2K5vHsPrQkfnyj3dRoCEYxn8EsNvBEwiHG3Lvv6LytE89Y6Re/U9qPWOL5IpQ3FXplvtmeEbKP8/aQAMr8PDFQDxQJUJvtQAafIVmyuicMtNJkcj/begIUnLavpAw6oTbWxMgpL04WPUy7v9rUNpTH7KxKP1aYRfUMcsGpBUJNzF6SfWtzGQfrJf6zda6TJeaDu+fvqh73lt5fpzjQO+d1i/jeafP+n6linOJx+t5h/8uQGMpV/olY24e0cwdI829aCa50lN7RnhlM48lrUXf0KlesP1r+Al/CTvppHoHSzkmBpV/FNL2dLJZwq5OIPHxKhyqh0VKipGDLVX69/4vg6+ZApzKadh98Lth2Fdt0lt7rK7pak2v32N02qiMPl//aPbluNB0qZUfP3QGUUmBn1cPchM85i/pOHh9qJkOlF+ZBpddKxqsRD5XH7y2L3btxmqDzOi8Pl664VZcj5+Aqj9d9RoxIORwfsn/VqJTBpedsm2NhF2KUDZLxF4UutBOTX+MZG8xmnGlz+EzFuV7J0crIk4WJW6I6MN9uhgSrL78f5rI3zMSby+2562IHS03EHskuggL+TEadTU++7qhQrTmnviqb+ijaUCgEu6GrJ/2icLohU1A9L+Gmhe8oTjtaknKhOO/M/LR0Uofppmaiz4hlI5Xf4oFQ+iLzVv+irfgSTF9cXC2Y0TgTpW01+0HPtBM9VMyzjP3lqY1Wy3IS3DMDSxuyLcPgwWIrRXmjXU3prNnAq7KpyRL2ZcmG6h7BDk2BpZ5Gdl9gCfxVbHNUB9UUwiZMVskG+mbQkZu/qdQa//S3MCj8M3HxoaZPDP6+2oml1ZXfA2M/qh+cu7lN2pTlcvu2NE2D+HhkyHYJVpnD+3uPsWNsflgC229890FZg25x7qUnG0uPVyRZViYcr4g+Uxe4riTbfvtuQFtdWlqszYRGCPEsL5MZBozDF84c7NbBv3EeIw+X99rdON/ARiDY0+EY8JfoRKu/3wDeis/hGZ5Hd3kOb5zVONXnZ+cUYvIyNvM8N35sdujOTwOkWaKBuUNVwSstV+W59YUKAOc7Tn5qqhYFTchk0bRKKqYqA/q8SsWiwr+XLxqnhBgMwLSrleH2GdUXK+Z+XC5F1uoivP9TkPNrhNdEdMNbpO9riNtjwsq/mcU/5XdCHmH/5H3393/8R/f638DcgwW8rBL+uANneX5Yj8Qgt4/2yjP/LMrDKRFk/LuUFPVezKwrn7J86vYliKYBPpoyl1MDMnvI7s4LTzorng3LmEMFSoqsINrwXXvdwOoYP2Z06rpMG5u+BbL6sMgp2IpTF7tczBfWx589vqUk9WZ9uXQ+fDnouHUU30LS63ir799VPqnIeUP4sVRT08wpRS5XrGOp+VWwmfV9lf8iSyGHdurFXPmRaB0OmVUlHKhMOlsftL4neUxS1Y+9+Iw0lHGlweY9uGmeR46DlRpgilh4gQr5JltbWm2Y9dImMurTYu2h9wGC9whvRU363B7IU5NcKbG1tzeczTv+jZdTXj5s12t2cnhNmnv12F/D332yjElKyev7p/r6O4pxn+qJTiVhYkHSP+bQgP5URcYZc6Exbus9UzkrffCoRg+l8o8O43YILGqfoc37ixAY4YN+6KftiSZINqg/ncPmrjEzGOrwmusBgzNFWd7CRrdahp+J+V/GN1vzLjVlna1NPVCYeLo3ZWxi5I+/tpqzgtWmB+kk+onhP7XgPLSBPLeIHqDgP7TjZf5G0Yz20yKV7M8Op9eba6al8YvgwWIoBEdRbcW/m8d6fl4s6yp+SqXzyEq641112B3mX8Cq+6v7qCB4j507rpSs0k5KeMkzfiGBl0R+rdApiTqCQKXLz2wvtukpudZffhabp477aZ4MNL6kxiVSt6WU7K7n5e+IhosoUrCzJTbAFFVbwMVy9sgu4+SBkal2XdrImxaoKhkzL4/aXxuwpfrerMHLbgUP01qn3s7VKI0xlWw+ocdAbd5jMDU55bs7nYbxFgaVd5Xe7AEtBrUJ7gW1r/pWXDgc05msqClRHHDmNyemDwGmRW65kd87bXdDfRwmpzSghleBHGahG7zwMKH+fYQKqAt9A4LQ6lpGkUunExGik+xq5PBSm0BRXiyUfrY3x2YRv2F/QsVOUb3K4v7M27XRj9oXWfNvCpCvfLyHeaINNGyd6UCrfE4Snap/2Vj7oKrnZVnClMftcXfrJ6qSj5XH7i6N2Fkg257wxzQgySPHTSfRS3TEqL2rR3gyd/dNntpA+/lmZj59/ra0AsRREGt9XPdAyNp55V1RH2RPqEkaRuh6KpYXAImrNv+L28jB+ouDlc/qZMGSaHboZzd8jq0wPlCcc4RnpIzZevrQd7ku63JoP3Pyu4lvdZXeJ7R41Dv31L4YaXjUWP/91hQ41x/vXFTqN5WJqZclQ40tUh4nm71me3EEZsefPb5erjLKqSiZCpqUxe4vfmRdGbi8INztyhKaPjLOYH+29YTpLY6aztDb1lJbhrFWcylOIw+Xfu2dFjrx+QjkIXaW3wNgBYooLKKMNcD0yj3HKe+joivO4JydKEs7lSfbkAgN1J5mQmpbfXwsbTg2oDadySXbGNiXgd/e3YnDa0ZwjcRIwZbKUoKoS4ACnKaHH8EWnCx2n32ryQr0ONWSdRwP2CxKvUQlH051mEz0BY+1ew80w/VRl31V6q73galPO+br0U9XJxyriDxS/21UQbpb7Zl1GkFGqv26iF/+DWKq+8F1R3y3mW58xky+LQsvaEEtR1qYbDByw1zKeuXUqbC973F/zhCyLukdlPYBFVGiLiuFdHQ9iMMLh8m5cMsycFjKN3lNCNJNa/EOOuf79H1FZMnh32vKvwUHKd7or7kOWPkGj6kaanEdaPa7YWVI4vWBrASqjqJApsbIE5GgKEq/+uFTWg3/KemtD5pk60Ex6AoZMj1Ah06KoHQURWwvCNlkcM1D+XvjXX4K0kM1MdmkVWfdbnXp6EV93jnB6+vw+wuSGfbIwXgpYiqYLonehKed8iOc8xSmqvsgtKMHk1ocH2vIi9lI4RQaqYgEqxCmq559egIorakoINGccGQ1PXZb1ihwZrbLXSX7cCq4wNT/h1peMU7BbhJcefqI593I7HLCfn3RDgwwCbDTfNt7pg9JP70H66XZH4bXm3Iv1GadrUiwrEg6WRO8ujNiaF7o+67Vxqr9eovdcsVQlTkHHwRkzGUuBLQdY2kHYpcS+tv7aR9qzgdO2UnvE0p7K+13ld1D6CXqXoOKoJfdSU84F1xcH8JND7l8zRm6+/Py9sjiiynSZrh5V73TlinkrDJl2l9zuhiFTsCmp7tlA/Usw2qvFbbTNq7nS5be/Abh+/VunpuglURlFhEyfwZDpg96Ke4cst3HI9fQcLt/i+CbUTFojFzItjdlTFLWzMGJbvmRz7tsNJ61orNPf/hbkwrF7aBw0xdJycrQsCrxUp1mDlv+5+ejuP7p9oPYJMXOgQpYEJOu+wLvQmHU21AvnJnzeq+9PgcnoKOOWZGAi1kcXRO7PC9+bB/x986zQHVRCCuEUGqhr49ACKU9DugVSSqkoGAstTH7AXMAvlU5KE4P2KbWs4oujplmq0/+VRCysyHX7gnGKVJx4HqyJBL7wo4LkO9SQqHU7zMZa3QfrHftqHneX3+0out6SawOnDFlVJhwiWPp2Q1bwmvTA1Uk+grljqVrW6dmtjdlUialtq4yld6ndlwO1T3jGa2b4cv28XNha8gBVNvYQqXzgXaKruCUP9Lw3ZZ1zebEP3wH6+JYJNaO+MGo3yoajSdfVKSe4Ql0qHPrr36KK1CvguaAnArd7wIn0TmC1B5it5D3R5X/t9kkNLu/MpSMK8/eQmw+3PGfHXp42Y+HAkQ11sMq0KvloZQLh5hdF7YJu/pb8txtz36w/d4oGp/9ZKSRG60dNYyns3kIdBxlnqtLO/v63aC5ABHbX7jcDX2pyBRXwXbAlWXq+MetsQ4b1G8+D8xan+09dwoBFKpXW5jwqiDyQH7EvT7InR8HfN5tWz6/UcEo7tISq/xS01MRjFpoM9beFO+uqNHEZ4gD0NwBFpxWReJYuaJxyuLwflgqq0q90E135z8oyH1F/NdyyYbjpVX/Nk56K+53FN1ryLjdknalNI9JPRZHb88M2ZYeYpAeuTvYVzSlL1bFOz5zdRpWYwvSTXVfxra7S23J7MR4P1j2dFZy2FN9DJaYglV9ysxP4+NfaCq4CluZegEVHZ5yf7cVcxRpcnuN9U2LmUhQ5fy/hcGWiBdqM/Ke2rJoUOLZndpEh00dgIj0ImYKxn8Ot7qMd3mgWfXuNx395q2sKHdGCFVjW/nwAzhDoqXjQU37H/OCWafPxzPebombSqsRD0M2XhUzzwzblha7PDll76RxNk+m//xEilsI22APT+tGI4oqs8zXpF36bA5yi12Tbvi3vq1AS8Dbsk6VYaoNYWp9xuj791Gu3eZqK0uDyvQJDmVEqnRgfKom1Koo6hHCaGyaXkAreCgdMbZArQJ3WcEq7XoTCqWh0pA9jndaXhtKtgcb1q2JxKiLHrZRhxq0sfJzyf1gqqM26Drvynw41ihtKXqKKRA6Xz1tjMlgP00/FN1vzrzRlnatLP1EF0k/7iqJ25Es254SszQgy/Ij004dLxUSp7xbzz5zb3px7qRWmn9oL7VCYsQsiCBQUVT3uq3YYbHjOMzaZ4Yv283Jhc+EdZJeCDs0iO5h+Qiy9SIy2y7B2ebYHh1NNnsvjDUTI9B01f+8oGttSk2b9n1U65HvEQ1u5cxNsieXyMGQKts6Rqz3I1QB+BRkOo21oy7P8mH1gvyWFnUdJRiiiocDMfG1NsgVy82HIdHdR1I7CiK2QpRty3phmBa+5flFP+Yn8ukJQGAm2xJbGgI3bsjHdJEtRZVddls1/VjIOpJrB5xa8JuYHt5Ijr6GPX3BN3i4FtQowJuz9ao9yodf8kKChib4IE4Gurz2vOPpI0btDhZH782n8/Wn5fThQ2sNQfsCUooRUEio55BAcOsqI8qx3F7G1pkwVp7T9UFSVlCGskvpicYqyUdVZt2AnqdNIq3t3g8evf6McMW+xUB+kn0putRVcbcoG6aeq5GMglf9uZ4FkC0g/vUbpJ9WrSajEvXJBVAL8parMvup5p2fP76BKTLuI3Zd3eyruw+JMwNK+umdDjS95a2YBp435t8irGKyoI1lq05R9rjETOJh16aecn+7G49TnxaaCiF3EHpY4iqUn6tKta9LO/LZCZtQRG7sOb3tf/bi/9tlAAxUy9UQbAME8EDhmf5RsJh1oIJpJQVACzt/btmeTMtbWbzOunhYyjQQh07y3G3PemGYHm2S+Nrp9VVf5ify4lJ8Tvoe0S6FRTbK0HiYEkafQmHPlf9qMA6k+gj/kCwJweuzEjh7QTnILvAsF1xV8/ExrOKz1RE2K5bMHO2YPp7MzwB8FK/Q278UATSqVNpd5FsccKY4+XEj6+7lhuwl//w2R34f1/PIFqMoDpqYblhKxsCxbjMl/jY70RRElUnhyqrROFRpa4/y3YxiuDk7ned0papkvTr01UP9ypNkNrtb1X6pLNOX9ukLUWnCzvfBac84FmH6yqATpJ/OCCLPc0HWZr41PWuocO8K3PMKzPMo7fox30oJ3yopnfZx37iTv4mneZWvtq2d518/xblzg3bTRvnOJd+8K78FVbXtb7cfXtZ/YaTvYaT+9wXOw0452VbHJVD2c7gQ+fgFkKZnKhyx9BNZf1j0fqHccbnKaHZzm3ZAri6JYeh6xFE1dFj/FTS/U0OQFOpmhKlNUGYUqi1BvbHXauZ+XCeX/Oez55SdE2A6SIVOwTgWOUKZm0Y+SIdMhKmQKVpaA+XsxIWe+p9s+b7zJSK4yClSZFoRvyQMh03XZISaZr43TA/Xtr+vQjAVYzE96vQeNQ6xMJFZx1So0UFxuzbvakn/tL52Zrj+QkwJOL1/e0wXnt3SAqPXV5txLaFJrA2mX1qRYVSdZXLHZNEu5sOlTFz5aCKd2D19g++UnKlMulMQeLY4+XBR1MF9moCoUoCrm9wl/n9lABUK79jDjVVvrkiVigWIeCj8HQPk203AKKgQyIs6oNE0XunX6rSYvKerGcDNYHA+Xl/mu2boZ/emHJfyKtMtE+inFsjLhYGnMHjL9ZJwesPr3v/n46WdUbpoqL5f7mdA3i3hBz1XHClTi9NyFXa2F9Cztr33WX+8Ia4rEs4DTZcLGXFB/1VF4Xb4gB13I9ekwUZ5q5eSwEx87feu+rYQIPB5GnjLVTFqVduHHpQL5FxYNojfdvmmg7iXclOQ+CkYo+0nJLc9gLXWrB9VMCkayoPKhsjsdxTc37txAO0VZ11S/MkEuZBpBhExzQtZmBRtnBBmkBeg9vamjHHvU4PJD3MzhaNmjxCquNNlcWaqxt6PoxuoNa2ff2YcP4NGDQ/BdIKLWMI9PtMrWQZZWwTjG/kNrP/tVpnxdfLNIO7ewBEOVod6q8nir0thjxdFHi94dzo88AHEKElJZig2ncgkp4O+/8wADpVEBKu006WjvDRPjI/RnBX0D0rz4m8iepC8MYCyXYuw5RfdWlvlytnE6X7Z9yT6Wmjw/78uj7aCTFLR4t3kcO7mHyiknvgXr6kC2AqSf9hRGbst7uzE72CQ9QD/VT/g/rVl4DBqas4BTDpd/7uIulMrvhpWZvVX2aC07ZClafykebXHlr5npxfXzMmFDti3aAwJT+TYyBzPjdF36ydpUq5pkC6cnO/CZ/SifnShkSlp3J9HKgKYcm8pUm+/p/xUvNODqaIv7KBkylcKVJWPEZlKqypSYBNIDC2LDAxgHWfMMV1fE75eFTIGbvyEnBIRMM18bpgeuTvXXfXVXqOws//83o8vTnZWJFtNmIco39nYU2nWV3tp7xGwu6k41NHnezpZwfstVVE2BWEp9ncH82pHKxIM6a2fRPJ6tx8/j6qwbHcOVSLVXB5cnHC+LsyyJOVYUfbQw6qCcvy9rOKUGTJETUI2VFkgpcE8iFuXEXMHMOJ0YG4722qAeJzEVU9PmAwCcttTEq2TpgrZOie6SB3CMW5f/WBsYvnfz1lFUK/X/NHB9sb827WRV4pGy2H0olQ/TTwbJvsIkb+2/RLOwNkJtnOK6okB7+0VzVGLaTVQTgVQ+TILDtewNTsONzmNt7jyTmRpLPy0T1mfZKiQ+4PwQyNJTtanHa5Itq5OOvXqMw+l3i/nxgbtREofK4FDNpGUpl5jMfp7J2oEm97EOHzCOnnDzfZCbD4eBoGmBT4j+gtLbnUU3jLeYMj3l5Xq65bF7UciUrIxCbr4RYmmyr8jNXqA8w4TD5dldNauCy1bkWHpBPhsIPIWyOzdv4NoZZvC55aVHnKOqKeBbcIaqoUUtCZUJB4uj9/1Pe05KC2b2+HnWtndpmYZ+OTk5UZd1ozzxeBkwUC2AgRp1CBWgKjecThsorbRASqGxVOIkaKx8J2X29DsaMyVOTC3/+Cw/rSkrw2lfd83XgFOrc4fBwKh2L1SxH+x7ntq7d/78lupk0ElaFLUzn+wkTQWpfDC0RGD4SXGKWW4Ccbob2KXTWAqS4C/B7OsmZ5C76fDkrzWdSRUiGB+9TFiXdaUtn3QwqQsZsRRMCj1WlXj45aNtmBfn+yX8lJC9skJNMGb/DGwmvdSSb1uafPlbujIGZJW5uFxClVHEOPp2r9EWdxQyRdMCYWUUKB/qLL4Z7HVcgzkgs1igUxZtTlSZhm3KfbMehUyRm5/iK0ryFvjQrZUBifX9ptWpx6fZpa1ENhCytBR0TwR4WM/BRCn+H6t0G3OuyLHUGk1qJexSMr8W5btrHs4/0dDkRSemMvEENEP1N1Qln6pIOlGWYFUWa1ESfbT4HUxIhe8D4dMw82xGfx8VoMoGTMn37wP/3UVvaKADEzgtTH5A5+bjM/jToErT5h/lYTIxrqJbf+HiVD6MabB541in90iz62ADqNgvS7v+wxIB+tOWXWvITlKQys8kU/koWb9m4yysjYA4nelEKdCzf9acLDGFqfwah/665wOQpcNNMA/e6jHW4W1kNqNxbRwu7/d/RA3Zl1vyLjXnXJS3S8FoO5KllQkHnz8ww6wd+XGpIFNyoDLxGDEFS37+Hhyz/+0iepxyFvM1BQb9zeRm6nY48xNU7L8iZpnWoM2kYP1TW+F13fW4Ots/tUUl73aQIdMNMGS6hmCpn06StyDRC7w7yn4Bh8tbpqsHH/kZtLuKGpJA2aUg5FJpX5h8Y/Y/vYv5xlvWElsC5e3SVCtgl5JTXMpi99232zgru8tnV3/yTYaGGaKXkGldtW+qUk5XJp0sT7Aqi7MoiSESUgUR+1HDaU4Yjb9P9O+j/L6HvL8vpHCa+tYKM/Z/fHw42nujXMRVpUc/vVNAcfwUFWEQpktOqeyHUgOnjz7Bu/MxH0iwpEP0L5g+/mmZsKcO2DaoYr+j+MZi4WqE0yUCneKo3aArP3R9VvCatAC9JLKTNMFLy2z7NJx+TGRYbZyqKOM/ZLkdtT6B9BPFUuDjw8n5rR4w3uiz5+jumeGUr8nXbcy5BEtMzxFz7VDPO+jTtKgGLAW58ke3N2Nw+tMyQW4UcvPR/L2zaM4Amr+XH3+FFqfUP79rf4ZcWQLm78lXmaKpSqDwoMjO19USX8H+xyphcRQZMn2DQqZGaQF6wM33EaLvzbevaPwCDpf341JBzrsTqLG3OYcY3oWq1JCbAL/XHvZWPf7HYKZDEZVfgStwFlaTjKXUpNYjlQlES0JpzO7t5kbTOhfmgywv2mHHnow35N6uSbGuTD5J+vvHQAFq1KGCCJCQAvX8Ycr+vlwBque0Dacy1lXmeWI8/U449kRxDTRNqRUdS2V/og3YFqc5qJGGUonTeWedolHDPywVJsfa77UAnTvfLOKlxd7qr3VAA6PaC6/uObgRhae+X8yP8NyCOknTAqZ3ku7by5v5V7/aOFWx3GTb3s1kuf6TPlCc6UixdAyydLTDZ6zT98qN4zPEqd46Y7Jcn2Ip6tO0qEw6UkVcy/uuXFyP6dn/ZYWwKOZYNSwuokKmrfkwfVNyKysG4JTxny8GjfnNFc5ofSea+YlCpu9hlSmcUHejLf86f42KQfT//kdQGDGtMooImVITGKJctDWUXnmYW+e9ctgHhyTIWEoMaZGFXJ701z2zOLV7tnZFUYHTd4FWMpaC9B9gKayhJV7/0ujduWE7f/9HOK+sUxiu0Y5OTMUkg4bf19Smna1Jta5KPlWZeAIZqKAAVebv0zScKg6UXsPk7/f11DFiXCotSLjNFP+k+yUmIaUQcYV5qDh10voLD6eLwQf7xNmDE90B3l7X4GIyvv0DC5C8AAOjrjXnXHSw362Btu9p8u1vmMBOUv1kX1GCl4x7CV5a1sd5ai8xx1VgzgpODTaawnJ9yNJ6gqVglQDKg8MSzYnuAC+v6zN09k+cMpP1MMJrmfAxE4+iVs3yuH2lMXsOH1mDwenvfwtL4i2Rm09mcGxh0Syo8kqLwuIUvubWFw9TK0uoKlMwKrD0dmcJaC5wczyi8pn+ukJQINmUC5tJp4VMqVc+1k2L6THsPbwJDZVtzb/WSnZPALuUZCl6LySvbWdx/x0HhHx16zNR9xmyS61qkI+fSLI0Zm9x1C6Xx5s01P18fiJxuHyuzrqBwSFMv3x33Zva9HM1adbVKaeAvw8MVEvo7x9h8vdVDphCRI0P3DU5OcGE8fHxkWhPU+ZCU2UJ1cfp8EAHk1W8wHHK/47LL811nOj2ry588QOsb1y/fUN3+Z2OouvNuTb1GdbJb2RXotkOXZjKFyV6KWx0SvDSuntZezY2maqf2cfh9A8t3Z5KcP2iElPA0iYXkKOBE0KI7qHuwOZKt5lcXxqaPM9Xh2RlUSBeB+0iGUtBe1FpzG6jjfoYZ//3lcLyxBMwZHqOCpl2wJBjT8X9pHAVzj5sOxUWpT8canw1QMzfg8NAiC3Pds15V/9erXqT109/CXJlIVND4OaTIVPqlY/z0PphKf0//88qnco0m5Z8WSdadxk1IeFJX+1TWKL2srvq5SL+7Ew9RabpmbPbkF1aT4asq+ByK5Kle4rfmRdFbjfbafAdXfPCZxTYEXmZcUgdyOlPjDbl3apLP1+TdqY69XRV8inK3y8h8vv0/j6VkII4NaEKUCmcSsTC8iwxs1E81VqXJJm+GUo5Wc+0X09+BYACYCViUazPZjCjSh2YLjyc8vQ3bZrsCRjt8B5pcVmzdSOHLP5pySNm7FcnHV2lr4fe/f9pCRJ8dBO9aYjnYQ+iahxmy1MdfUjdKY4w3y7ilaTdQSWmaDwIxdJxohMzAPQpdPsbm23+6Ef7h5ZOWZI15WMCuxQu/axKPESmP/aWRJsXRu38U1uI8TH/WCWqSqE2kxIV712lt3vK7/dWPYwOvQzMOVUX5q5DOwbr5KtM76GQaXvhteePD6rTWfn9En5WMBEyJdx8H5E8SxM8V8V7av30F+P3gqfYorUQfhGU3CYnJFAlavC9gD7ClesqNmep/ekFJ02XHG8gwiyIpfLfZai9a3u835YfFFsh5oM4XF5KZi4TScAop96yhsyL9RkXatPOApymgPx+uSy/f6SQbsAUuUBqo1x+HySk5P19iVjY3VYMYUoPtpyYK8phT4ZaU3o3X2kLAGGa5sXfwAQ3FjROwQz2K8fAINMWkMp/8siKWBXx8nBj1lkwrg3O2D95wgRZQRpc3otbfNom0AhnLUwRjpqaLZxyuDx/zwuQpWJYFuUONstDuxSUFfWgISGgsigk0E6D0ahmPgUxVXVrI1kWBX1MlMonrmXE0qKonXF+Zj8s4WOs0z+1darTUEL8MpENh+ufeipBJ1fE60vgEaq6MDlc/nOHE2CQNZy/h5bNdRReSwg9/fs/IuX1o7SPJDWAaCZN9ddLBm4+P9FLIfaS4KX1yzKGJ7KYv27bus5i2D0hs0sf99USawJQvGW01aOu+OVPy0T4Hjp1Hi2Hy9u2Z11DJsnSZMvqxGNoUSC1kKUoErQknDppRJ5uXvTOoA/Dcv1NwyMjmDql7hr/xqxL9RkXoYFqXY3y+4nHy+MsS2OOlUB/Pz9if174HmSgMvv7ZMMpmd+P998+OTmBzqN85rGR/ghXA6UaJ8ZB0HQGqnJOn8B4XUmIOiBdoDh9+fIi2P3UAHY/VWbcAJuDuPzte9fXZ5yqTraoiD9QEm0e4rxRQ5PwK81382hxmuCpBftMZ/RgZhGnJ87sA5cwLDEdI1L5vqhEk2psH+/wHmn1MN1hpn56gugRA7sIdYviT5IsPUGWRVF2KZjIVPxuZ2HkDvubppioHSiZEK6uzzwPE+K2IOpYcpOYvwfLEiRBl1V+TxF1bov5x07uyo652lFyu6P4RlnKpXu39/36t1DNmPa3mvwEX2PFyqjpLE3yAu8y8ysjSJZc6KYmd8nZpcONcLYAHHs13ulrc81S7Ug74+l+XCqIfX2UaMlPlvn41EIW1N6VErT51+WCGZ5u1gV6Hx6+YEysT0knxgZb8uyasi83ZNrUp1+oSTtTQxmo8VZlwN8/UvyO8PehgbpLfqB0StBGsgAVDZQ2ls/vl6Q/wwQZ6kpClCZO07f801mtGAKLwpwE/b0NXypO/x8jrq42aPfTe5h+2r4X5PF/Wi7IizpSSczY35b7duNyHSEKjf7+Dz/KhX7ok57Jp8Gp6hEooHFPAFavjsAS0xEZSwPIxna/8U7vcbAo2aMy10GTr89ZzGhAKt4zrAv6SxDgelC+LKoGXMvgFSPLcuDlHLmjKHLb9t00I5fl73CF3upGsDUAuPlglRWq0gSmHSjxCg28zGw/07+nXMHq5br6qNNf/XfkG03eOw9D0s0XKg8HAzj11lrE0E2MTrTnkFlPBeXjO1AtvSNNLiNgtoDnWCfIA3Y3eC0RGX10kh29CydPbwETZlJRWdqxSrl4NWIpWMgSvuXYMcP5NjIalNMsEZaUVzGaplPSwc7sltyrzTlXAE6Bv38O5PdBQgrW88dZlBL5faWG0xD5AVPrlAdMhTvr9HaUTTHjNPWtBcIpmobK3PHEuHyKqcg/1m8raRXPGKc35x9OuXyHJycH6p6BRHDZnY7Ca4HuRzW4PA0u/+a1zWguNGjMD1lrfUIXXdQamrzbl7RpcXrwwKw4+yoz+ypwirD/rSYvPuL2CMFSH4KlwC6VsRTMCWlxHWlyzkq4s0QEtiBxqKtV8VUi0naLBagTyvX5fjThBI19g603RIkpmf7YBU2jbWmvt/xO2IeMzr6WkSFKiLfDkClZpfkYpsJfhvhf+SAqyo+U+aAX/5tF/DBniqX0u2mSvFf9JcS87CAAmxRx+b0cS0FZRZMLqqlAY6/ARNaewOiI+98t+RijEb012kb6ZQknyBLfaSyFLz5slQ11Wf/j0vlllxLFJ1sP4NczdVeKW/NsW3KvQgOV9PdTT1eR+f2y2KMl0YcLZfl9mobTRP9pA6XBhtME5py+dGqqv6dOrvxepKruFF8lRQ2LJpQbhyuy/SCcXpxNnM7arMXj1rv7wO4nkMpvybvUkHlmpT5IvK7U1y2I2JEv2QSbSY3eOun8QG41FRrRhE8TvLSun9f+hDhVYW+AYv7je0Y7vOCAel/KLgUV750+gKVtHmNohF2j02CDY22e/b5jO0AqTYlFlCutocnT32Ac+9qiIfM0mrwHQqZJqMTxoKwsB7mZkdsKw80e2KkYC8Dh8kVrjdvgyoDOEnIzqdzKktd+Vz8NDb7R5Ac56qYQIVMe7ejaJK9Vq/RUPB2DTet6qxwGYEsv8PFhHnC0jahPQyxFwRaHp2c/FKeoDv+/q3QSg4/CUVEoxkKNaUXxasRSs5zQTXprZ3/Z38wFJmD4BTMxRCqVjg+1theCamESpzZ1wEA9gwxU0HAaDzuk4ICpQsLf3808YGotUYDqYRTlvro8y4k2CYXwXprxgszL03Y/0ZabYqIB8jgVNlW9U5+ln9A6nSWcLuYL15r0Vt7vLLrRmn8ZpZ8c7m1HhqiTvWnOG1OimdSbb7qJT81Dc7qrnai4wTnBS8vPQXuGs3lnFafAJa/Idxzr9EMTQqaxdLTVbaTZeRiyFC7+cOivfZIRY2t9bvdfugYa0A5HFtc3mvz/aevuObQxyP1IfQYoi6ojW8IVS0yRabQbThEBA+7ywjZrG6qYPw+rZE3ai2DRe9kdxS3PYLxAgO8nwum3mnwfB1GStxBUwXlqTwucUhIa41554L9wec8cTpLjEVxGWt1G2jyVWOoD27g87j04QRXscZgLmai8FezQ14n0PUyNMKVYSub+CJbmSTZfOGNETYP8BC+guhcdl//L36u7enqZak2lUulAa3RH0c22/OutebbNOVdgQupCLayYqko5TeT34ywRTkFCKnyfwsLoN/L1/PINp0ZR7vr9PbVMpx4fH4nx2aIKp7TCBVdJc1c01N82W9bprMZOZwWnhKuVHWPTln+1MfscWPGcdKw4Zv9fOgACOmt0Ml8bw2ZSQYKn1ss72pQXqW/KmzZOP8FzVZyH1iLtGX10Z9c65XD5h0/ul2MpTD+1g6sY5ESaXYabnMCk+vrn5H72R71w31BP+d3qzGvRr619XCzf+h4viDtPrcIkR2ieRGuVqhMpN3MfvJzhdLvI7YURZvmSLU9umai8ljlcvunWdV0lxJbnXtmW55doVIunx+UZlp+p++Jz+S4PaEKm8t+YCV5aBqaqH8zPy0VZCXdhHpCsTyMD14ClXb7jHV5wWYDbSLNLkO+lP7R0UYgG363A4fJEaw1T31rUpaHc3zSW7ibHYZnlSTa5PTH9YQ7d/I8cH42ehcWF68zN8lOTE6M95Y87i262F9ghnBIGajowUGEB6smKxOMoIUU2nO7PD9/DPFAaGKhgwJSncWrooclJ+jH4YFh0baKqYdFCBgMV085PhGGTQw5PTk7OS5zOjtCba2OzqynnfH36aTKVv/vxrXXoA/zkJoikoZ0j8Z5aOmuIz7wGl//sJk85grrBDHdRqL6iNWdnBAr11L5fIoiPeTTZg+xScBWDZsxW99FmFzjC7iXFUlD6jgbZlREr2qnlznIspdoYraqTUYnjYbmyKHA5F6HBy5LNaa83cvlClRkuDpe3xXwjWI9Chkz7a58NkitLRtq8nF0vf5q+SA0u/+VtFeu8E7y0TDeplbD7x2BNS9nLkTaFeClVUDHe5jmGJl9B76Cx4OG5i/t+l9skRTxl0iLVAPUPevdu7apJPUWuW5VnKbHZqihiG1wUuPmty7r/rBR+p+rFn5k+0qT5VpOXmVeIiZqO9BZ2l97tKr7dAfz9a3IJqYu1aWdrkb+fiPL7qOH0kEIBKvOAqRgv47qSIMac/qQ0M/IsFedkKIUSMvxeeVifHGnFoEqqLOsVgvaXilP0Wf33Sp3i+JNoxXNpzN7CyG05oRtFa0Qg6azLj3GXJZ5e3NSmPp///F971+EWxdV+/5VPfqb3RLElMcIuiL33EmOLJnaT2Fui2MWKDSnS7aKCSgeVKr2Xpfe2hV22Db/nlpm5MzuzIKKg3nnex48PiVvYPfuee973HPBX4vfasX2vtRs1ZLjy9ZdMRY/u5ykzmisDgXldcwhISW4IgKHzPp2suzJyXkLhzjBW+Jgw3BlgaS3pYprMrd6ssxmL+jUXqslZ4QtWrenV7o+Do+K3NYuw/1X5OU2FJ055rvUzNgLbq6ve+97WK0Fxwb2HJz8h2GnBkl7OPyhn/bqovSqAEAFvAREQ9qUm/Inm3ckaCWpV52uyT4Re/3vrtt8mzZs5ZsLkkeMnjZkwecr8Gf9sX3LT78/ypG2shSk4Yynl5yh+Z/vSX3Mhlj4JnDvCpX+SR97Ak6x0nbfCYpFQtxnsf2/VVoUCOC04DhtUku/vrUjeheAUO6KAAdT1SJAi9f30B8tsDKUBnMaFzrZDt3Xq2id+E6XG7+2Mm8odpQoaV4jPLu1N9hIHBgGcvi7l586jdu5cCD32V+c+/TUL+kIHe075eBSQ+LdvVZBhebMX8A3qlo0CYpgQ5PTQy+nj0X1vCf7XCzhNYOG0d2AF7syva3/rrA8yNuG+FDZFAEs7Ky+BlUzVebThLoxoh1iK+9JdNaS9hgSWrsqPAn0ph6XHD87opcgCAtY3LuWOTHVsyjOMfwIc+eLVvW/n6M/BUeHxX89P/rLlvYVTYOq4+ld1bQjuSwHHh7ZX9RhLdfDUGmSvgF8B+jg7AT7OgM8AjHzKOlCfuZdwkf0bx5RIcHyIpRELH12fMwKRgjf/jL3q04tPVELl+0MoQnWUnOkoOtVWcKIl7xgIeoANKsv3d3N8vzjxr6J4dp4/al0ODJCy1ffRACoylM6OOyC7kcR0F6V5CSejJL+wT/Nl4TQmdEEvPU4HCE77M/zrszEusbdW5LO+0EB+ujlh43rw2/9sjPKmpzMXM3rnsvMXP7Ljl6OUV487JwaPIxF1+tweVnjs1P+GA7KfEDTO/ps6FNpH24CV7IfLEEfF+n9+76zz74LJnhyWalksBaagxSfbCSwlwp05LP2nkh/XJ6V8bixqCYqkv3xy5scyi+2S77I/Ny/DKc8Vl9ngFX80K2tpu3X2wq63I0U5OCqO7LM39AtCZoOcVqzoNbbDj93pSxfXl/kDO9aWUDOPpT5IASR+BSAWUBximLGnNp3jBaSF6Z8slq7CWArTWK5fmPXNL4NumZSsb52nd6g1ktOmCOgMjVGaktPqYg87fF8F9/dlDKX5hVNbfb+xMkHO9t9s0seEzrcRoWxJvZwyZSduD8Bp7vPTr4ql71x3yr6PIDVbNDk7YlHmw7lQfpr0LEQZ7e+knAo+5ZVTFHGBTgnQ9iQhyMl9N+haHfAWP+4nE9ju5eg+9Ld9aaj+N1zh5+GcaDfJNCHYyfeU8/96152SD3D5n791qK4BLAVv5EuQ5rNYCrcyQbhz/mEi3BliafoO5BZVgcdysLu7wGGDVZOzIxZ6uM/4eJRLb5Y6ufs2ecFsDZ4yvQpdBKEU3hKKfFo2bv/j7bxswCrZRonzcNGTP2HmK/xm0Yvkx0nTUxLPmlh2YKj1Rs5XrAKIP87wMQsbvCWwME3hIp82kLZ7+ZHLEZZmhi/cu2MaGjEdVDq+6EW467CHHf8oq1mvVV3RlJxVF59uLxLw/frM/9iF010VyGDqOb9wmscaTGU/xgOohL6/8Pmdec9uz31xf5nZqIPnCRJwWlceE+7jGmGPv9uHU1sTPzdyRKqxKukVzkwHBk77s4Y4Kv/bMy39/owU4GXqit479644fzsOwOPq1QoOMBOCnVasVA7BHv6KMeOVD646c38bfd3pu3E9pJraefet+b3nJdO1a3pvBki+nhWKGTPT4o51it7IQH4C5ksteYdhX3QQhzuzIXp4jRG3Rutttm9+QyOmqWEL/vhjyquO0Ds4Kj8a5ZL17Bh3ZNrFpjxb22+314R8PXbCW3q/j1D+6KaEn5vSW2/o9SCZA2j/AYLHONLlyPGt6ipvpADiyTQhlrJ96cGGLISluwks3Qq1P8LCFK/kgyGKMN95E2ZOGGz+e7Yvv6EjXYpKy+3QbVNHhrbsgrb0nKbkNMv3jzbnHibm+bkB1G0YTsE8/8a8mA2svm9rMIUWTueWvpTNnrZarS8ebpQajurZ6kSe+7tyuaXRwXPNJsMriVDvOpzCJWil32lgcYm8TCG5G+fn4fz5jwBRD2x35uA0LtBp1nz+iGyEUhlyHv48/Nu/N/dd3/9opNLziHNCsMSbGn3n4hFn2IS8cgeCztM+Hu2yZ9+ayqxThJQPOWbeEUksrSJGTMsTN5SSW+HR4HgEnDZHLL5yavZIV9c+f4jMWDy/peQymCyC9gJmmExqbL71x9bf3yZEODgqN65TIFKfIHzaE4Kcov2dJs3sC+8Avyz4Ovl58vRbwfvUKvbjrAxw/HZ8zILDtW3OWLAdNPdBBvtSdMDya+yNhavXTh06UvF/7If7W3uu+vDcLtu4A1nTSQALA4z39TWB2nJPTdl5TemZjmKPdsD3jzXnHm3MPgQFqQO8IJWMF06L49nEE7RwKjOA+uzOfE1riSSGMwzT3lQAaL7sfFSPapRsT4vgFLlI9dIyeuDgtD/tcRAwfjNWGXJeIQIxrxPOn/8E9geP7uN71Gh/p3mL8GvYwVHx+Y/Kg7vQmYDTYx+nb8f1RQuAdtbKj0YBo5VLR50Dz6JSgD/POF866rxypeI1hwnRw/z6lwn7D/ye/8KdOK873IQ55n5RuDOb4LaBcCsCE+MFUctTw5Z6HJ6tnDbhNS2RgbH//LnPo0/qagPMLTe6mm/lvfRauva31zfp6sOvYMmvyjuXnOMD+ddAbAA4YHGZCh9jXx8mNiUbrnCZOfPqpa01OafU5JE1//zDdIN0kbX+BtLCNPfp8tveC5evnjoIF0jtPPzY5yl2RChLZ1lnxWWd6iKE07MITpEgJdL3+YXT56TBlLBBZQUpxPezordLL8vDVjk7/ig3ad+ToC8Hp5KjUwhOXZpq0l4VSN88nL5ZbzEH9gX/nZMi+JyzqDkJOOM8QgkQ9cB2BdeFxgU6bd6ggO5zuBRTlR7/OcewSNu3dxw3avg/6B4Aajh4GyKfutd3IsI9JLChcJm3bN7Fs+uSn+yqyfivMee/BhRIyo+Y/lOBaeYGJOXDJPrVcbeWnT06b8mKqV/85MIGZ/cDyDs4KkaMnzph3rwxk6bz++xvGy5g3s1I5UilYtwkJaiJiu+dFOiTrpdGMbIvMFZwd3BUfPHT+FV/Lva5sik7fn9Trntz7qF6gKX7YFLMDnTGouKf/D9LE9ZmRKwKurzkn79mjQFrJgouMvLtPj99/OW6LVhlMpnkcINhrMbGB3owuXcJiJKl59Qs34cNKqnv761MBXCqEhhKb8qP5hJP0MLpcnLhtF4VCXtD266Y6epseeI3SdKe1OYLOS8pyel9+H99xscEzzObZbMF+wyne18XTl3fglsjwrGvxiouHeEle8T1wr2dF/+qGDpSuWq1Ivo6K/UGO1097vzzBM4nRIFa3KGDzPnczuvcAapa3zlNUEyfOu/X2es2Ldy1a8nBf5ceOfir+39LDh5YfGDfwl0752/aPPvXVdPdZk0arhw/dCQ6Ou6HeCzbuzTgT4vw/ij6MdrJ9skfAl1TRrtNnr1k9l/blp44utLb8/eQa2tv+q4J9l7t47n89LElO3fMX7pyhtOUiV/85DLkHYFQ0SMd4qgIuRduxzbZ2tXQVeNtqPLSVYDJMW3ZeU3JGTXm+0DfFw+gpuzkDKb4hFOBwRRvKJ32aLWpSysN491Mcbo34XPySt1pzxXhMz7vxbk+nJq+eTh9e799xLi3blDEBfBHZ/BPZ++TznMXKpynKIPYDjYhCJDBgzsVo12VQ/pqZzSAj5RvL8HHgQtuooiwbH5Vh2hEHdhWecAfxRt+it7UaQOJ0gQrUaCtf8hKFEO43w7f1ioH4YdOT49UOXrSfL3BIIMZAGPNbdFdNT4GINJd0aouasvOa0uBvt9RdKoVClKkvo8NppK4AVRgMMUmniCDKUKQCltannlVzvDEZNTGhswnIvnk+0yJL3qw6QNM3xtM73/IcEr0JMqxExWXjzmTPSra03/q6xR+zRl9jZWLIMD9vU86/7VJ0fupy8FXb4MC9K4Gyd2g9bo1xFFx+XqIvfRnU4e53t9Y62OovqYHCTWXtOVY31fzgpRonp81mHoOFk6JAdQ/c8E8/+8cnKY9+FXXUSnhuQ+vqsKwpzgwWhIt7RD8Xnih+LjG3/4NJEO9CTgdfH6nvXsxKCfMVJ53d471J8CT7UvJAW+Et0/9nL/8iUIBLVpK1Jp+pwCj+/KQwljVSeYGf1OdH25QId/XQL6P9X2JhdM9cJ5/RxmXcBqHEk7XQUEK8v0IwPcLnx+SOWRgLGbj83uruIRT+bEo29FT2+9LMn3X8twbr7qn/37DKSJi/3NUDnNSrlylOHPQOdzbCcq+49DhKlpiSoD678UjCqj/DvzdfheKfui854UOhU54XrMHJxYt0xRqafA3Aydz0KDCCMVLUN8XCFLIYIrk+8TCKRCkCliDqVx24fTlo+WttcnScMowDao4MuFUvjuVc5DuqfwmGnQtfQPSHuF0ELrx9/IlIbBQdlR+MkrpqFBMnq1YvlyxaR1YpVn/h/OchYofnPiTrgG/27RoDXg5OCq/HDu5vUMtDacI5rTpTHOItSHQ0nDdWOtrqPbWV12FfN8TwumZjiKO7x8h+X4VO8/PJ54Avk/q+6vyYv62WsySA59Wizn18ZbowClc4onMBJTkVn4PA1Rw99/1ZfSBPvelPcPpu3N22uOLhJxR6ZdJIVq03r9ycFQeOXdVdta0m2HMOqblNoDTxiBLQwDk+956rO8DQUoNBCnE909IGEyl7FRx8/x4AHV9PjaYWpP1eGVDWbjcrbfUpsWGTAcBUoGTOb5vMy4lCac9D6NG+LiG+7g017583+G03wimaHjmQ5C5adHqZaG3w1fjpjY2y7JdsKSvyWAag5nmEKYpxNoQYK5HDSrm+1Df5/k+gNNc94ZsMkBqjyqJXzhF+n4eGxidE7neZJDw/IeuqpbM6N2xoTDhlOD7rAVKb1ai7PaxPq4Jt1dYLaY+bEK9U3BKixatN16IwbmfuQzQTM5336K3NIZaG4KY5lAIp0EWoO/7wgb1KmhQyy/oyhCcivk+26DuhoLUdpLv58cgv761NfkB0v5R3Ux7Y048yOObCRrUwKmRAZMQ3+9Fd2oHTgUilCrn5usA6ZuHU6pc9G/R55MWqv6fjgPLLE5Tm1paZXACzpqq08z1/tbGIKY5pLs5lGkMtmB935sbQNWUne9gB1AlF04rkkGAVPkLPuG0MAYIUrlR6wy6epnbtmbH70cOqDgwOnAKoe/3UnWy18RGBs4wGtSvyfQpnNKi9Q5Wv76z4F4wK+jLbuhbzZ3GOsDuLQ2B1sZgAKdNwdaGQBHf15RfUAsMpsQDqFWpe1RCfb8IzPOvr8q+wjBSmVBMd0dzPvDnx4knM2KCpyG+L2xQ7QOpLJyi3f/8pPN2VsAGB5zSokVrsBfSZH9wmdUmk1WK7Zrbk4y1PqY6P0tDAAMa1NBuxPdBg0rwfXbhlDCYOsIaTMkvnMZu0LWXSvqaMow1L/EgTDjFAVKwQeX1fWLhtPfyE/8zET7jn/hN1LZXvnE47cugFO1I3/uiv+L3qtCGsqdvkMy0J8wqNWu7qgFmmur8zPXXwfFpE8f3A/h5/sorOmLhtL3wlMQ8PxCkAJxyfL84fnNlxhlGKjOU6e5WNxck3YUJp7fmEnx/Gqnvy/tE9cz9I3zGv4zaz7DXm4PTvUfP0oHMPhUFHFrvUo2ZvECr65QEAQQyxpZ4Q9VVQ7WXqc4X8X0G8/0Qiw3f12KDKRAg1SqxcLoXClL8wmlx/GZta57MrVvznx3kEk9gYDROOI0OEs3z937WlKT8IGqqrVH61imc0qJF65VqiKMy+O4jeZrfbTG1d1Zc0VdeMVR7oQbVUh8Ax6Ug328MMvN8Hwyg6spFfP+4Dd/fU5GyCw2gljz7qyrDg2FsrE2hTXRHY3ZKGJtwygdGzyL5vhSiSo6eSizsR/iMT3n8t/SZbb/DKT07FdTgMRuhRatvJRy9hqemrvNXAF9TueEoEK73WKe6qKu4bKi6CuC01tc+39eqLqoh3ycFKbRwWpfxL2pQIZzuLH+xvfTZ39rmbMmVUsZqKUg8wCWeEIHRAE5jgiX5fs/tKA+w0Hi/qSbt9Tk+hdNXLxcKp7Tsln2T1cH44hniqIhJTJIDB6BAGeo1Zed15Rd0qkv6SsD3jbW+5jpe34eCFM/39ZWsIAX0fdmF00qW71dnnhI5ODH4prvb6lJfYkPppcKEU8T3ZwB9nx1ARa1m78R9Hk6THm7olyPTdwdOyRfh4A3WGXw1GN+8tAZbLf7zH6tVmupCUd2qq7mlLj2rK7+gV13shHzfWIv4vr9FrO/7Efr+RZbvn24vwoJUY7Z44bQiabu2JVvypi0WY0Hivpcg4RQ4oLIJp/MTb80V6Pt8gyoJp/ZWpcJ9XJv7GmLyzsIpLVq0+r8cHBUfjx6fV1Qqt1YJvJq1ZR1FHuqS07ry853lnp0Vl+Dx6TUsSDUGivi+aOFUU3pWXSKe5ycdUGuzzzBSgVAMw7RUJ8AAqRXpD5al4sSThSzfB/p+HOT7QkHKTrKeBMwmPdos91EyKOGUHjbSojVIy8FRudPdg5HfKWWs5o5y3/aik+piD23puc7yC/qKS/qqK4bqa8QAqpjvd9VcQw2qpvyCpie+r2vNkZw1tZj1BfE7UOIJGSDF8v25PN8PmkrwfUlPfmkFKsLHtaUuo3+ZPt2KokXrQyscWKmY0dTSJh1/DFT1bkNrRmvBsfZCAKea0jOd5Rc6VZ6dlZd5fb/BH+3vI32f5fs+rMGUpxo1qDjhVDyA2pB/EbSmxI1zw5+N5REgQOrxKuSASgRGL3x+Z96z2xzfny4zgCrS9yU29FOfbIeTrv0IpW8aTntTFHJp0epb9fG9g9KuvYNvyxvxdVst+tbCcy35x9oKTnQUndKUnNaVne9UeeoqLgF9HzSoSN8nB1DFBlPqMpx4gvk+HEDl+L6+vVCE5DgNqkudH7Ml++maLBQYDRrUZay+z/P9+BtY35cfQLWj9U+AgVD9jKWDAE5p0aL1VsvBUTlp0e8mk8nOSqmmLqopx70l70hbwXHUoGqhIAX1fSRI8XwfG0zBBpU0mNLwhtKn2gpPtrADqPVZB5uLfaw2p6YITusKgvKwobQg4VSo788l5/mlBlClz07Rhn5mnDscJ7B94N1d+rbXOQGgUhStN1bvEPV4h+7qa5UDCLZ2eZGWKQcIcDiqpSH7MILT1nwMp5qSM9qy8zqVZ2cFz/exwVRTSHdTCBKkQOIJMYCqwYbSQN8n+P4hg0YlKYEZtLUFsZtg4glKOF0FBSme7xMNKhpAFRtKs0ejcnDq+tR/qk5dwzDSgVCZMYda67NoVhStfqoPBVg+wEKZFFv3H7VD8xmGaS0Lqs/6rzH7UHPu4db8oxzf15adgyeol/Rgnl+C7/OClNBgCuv7hSeRwVSbKkRSAWMYa3X2RRggtQHm8eEAKS7hlBCk5sIB1FlxyFBaQt+3pfw4waQw9SpuP22ObTWt5RG+bumReyic0uqnovMY70b1YQEcKVDNrW12UkoNHUW1GfvrM/9tyDrYnHuY4PuntaVnIZyyA6g1mO/zglQDz/cNVVdBwmm5p6bsXAe5cJp3zKRvkLxtbXN2ccJWYDAFAqPXA74PE04zWL4PB1DF8/zYAVWa7/PdKcLSmJD5pi6tXOp0RvS/sK2doGuvonBKixYtOzVkuCLwzgM5KIBrncb6nDO1L/fWZRxoyPqP5fvH2gpPwgb1jBbq+zqW7xvJhVOW78saTMF5fm2tZBoUY7F0VaYfKUkABlOFMcABNS/yz2xhgyrD92fEiPm+pCblGu7tWl0cIZ05zTDtTQWPfSdA1B1fkHoJHga8co/6ds9O38W2p8/3+R16sO/QXaXV95q7cpPFIr8DxTAdNdFVKbtr0vfUgQYV8/2WPMz31SWnNZDv6you66vYhVOxvs8unNYIDKbgAOqp9qIzFpPWFqcYhmmrjoQGU1uLWUPpvMh1OTAwGjaoywl9f9GLu/PZBnVWbw2mfMa/ACulcg/fmvpkB5pHBU1s6EKLuWvQwyktWrQGoBwclZ/9NLGoVCUbBNXNGPXNVal7q1J2VaftqXu5D/F9sSAFB1C1rL7fhfg+l3iCG1TxACpnMGVofiHCKGwAqG+uSNlT9mJbCTCUhnw/ZkNe9Lrcp3/kPOH0fXIAVcT3p3MLp1K+UuNhQt+EjpYSGZrf3VyTxgpYONi0sSqJwuk7WO9BZ9jjQ6DuMQNcDo7K05f97IwAMYy1ocCnIml7ZfLO6tQ9tel76wHfP9iY7Q4FqWPthfwAqhbq+3pkMAUWTv0tIoMpQt/XqXDCqUZ1zWoxSty01dJY5KdK2lGetN0m4fTPnCdrsx9jfZ9sUDm+jwSp6KDpUYGTI6/bLpyi4ShXufgS6A9gehG2DtF8bjYgJ/FEN4VTWrRoEYUSnycsWKU3GCSxFIGMtjmr7NnfFS+2VSbvqE7ZXZMGjk9t+T6EU6jvg4XTqwY0z1/HG0qzC6f+xMLpJS0cQDWqCyRbU11rdlXqblXyLpR4UgITTgtjN+bHbMjHA6irsyLwPD8SpIQGUwTfD+ACowVwGnNjkbFLK9mYMwxTU/IUYKlwCzUmZJ7F3EXhlBYtWlw5OCo/HuOWmimxHc/hicWkU6X8W5b4l+r535VJ26tTdtbI830t4Pvnob5/2VDFGkzh/f0QkcEUJ0h11txmrBbGZg3KYtLVZR0DhtLJuyugoTRoUBNAg1qAEk6fcgOoYr5POKLMlBxAxXDq61avSpDrNE3Gztgbi0UOfhE+48N9XNubCymc0qJFiysHR+V/pzzl5Gx0NRTfKEnYXJa4tfw5aFCrknfWpO4B+n7mAWIAFev7ajCAChZO9SqW73OCFMH3zfV+xlqW71dcthgabP0BgJ5ecYc1mNoN+T5IOC0hAqP5AdQInu8T+j5KPEEGU4DvP/WfyDWoEfAUNCPmP7ADZdOboiHbkgy/CB8X4dg/Pm4tzZIGRgqntGh9gOUwQqmc85uuUy/z7gfTQLr20qK4TSXxm0oTtkC+/w9sUHfXpO9F+j4YQAUNKuD77YUnOziDKTyAyhtMWRuCsL7fGGjBBlPe+sqrXS3xNueW4GtDR2F9JnBEQYHR0FB6GxsgtaUoFghS+cTCKRhAlTeYQgOonMEUkpaig+caOpu7pbcGmE5N/ZPrk7lTU26dCh23voze/6pqFIXTwVF0eJ5WP5eDo/KjUa5p8jQfqkBdpS8OFMVuKI7bVAoa1L9Uz//BfD9VwPdZQQovnHaWn9cLF06Bvs8KUlZiALWrNshqtsn1AzRf21xwhjSUroQBUuU4MBry/dgN7IYU0veBwZSdAVSS7yNsrCuLsXPK8TJqn41oxXenYFzKIutsQOF0EBfFUlr9Ui5YfoKZeu5nLrOBx1IiVHd3ffGdvMg/CmPWF8dtRA1q+fN/IN/fUZ2C9X1ekBIYTJ3TQ4MpcuGUTzhl9/eNtT4WXbGI4kMct6qrbjflHLZNPAF8/xnS97EglRdJClK2+v48Tt8nBlAnRvi6ZcQelPNzBTaA1cmQ5rtKwSn+2qBr6j2Wvjqc0nf9gLxBXAf6PtB6lwo4mo5Qus5bYTDIa9OA5pflRv6ZF7k2P3pdUewGlu//xfL9XVCQYhdOCb6PDKbQ/j6beOJjFhlKNwaZ6/3NLY8ZxiKi+SDOr+2lVMLp7gqg7+/g9H3E920GULmFU9EA6iyS78eGLurSt8s9erNJH3frV3YAQNLTb3y4t0t7U/6bhFNaA1L0U4xWbwu5Q386xi07r1B6MgqemVrMXYWJ+3Ke/J7zdG1+1J+FsesR3y9N3MrxfTCACvj+AU7fb4OG0mjhFKxHqS4Cvl/lxQ2gCg2mgq2mdtGpKXSsaugoPttKGErXZ/7HBkghvr8NDaAWxyG+v56AU9CgggApMd+fw8LpNDSA2lSdIvPwwf0pSvfGR6Zi7ymBGlVXFk3JPlEUiGjZqfft5YE8o4Y4Ks57B0jjAIMF/drC0KyIldmPV+c+XZsX+UdB9DrE94G+/wzp+zuqUsHCaX3G/oZMQt8nDaWBIIUCo9kAKcz3Q5imYKsuTwSk0BbAoFH5thOG0gK+n4IEqe2lz/8pZhdO0fFpts0AKub7ggZ1RkzwjKjAKYUpF2V2FsA31a1lT65PEqr5rjYWqYDsl2eHUDilRevDLAinirmrNxtNJvmlHkbTUpARviIzfEVWxKqcJ2vyIv8g+X454vvJO4iFU07fFxtK6/mFUyRIBVgbgpnmEKbtsShWD6Gpvi5MzRpMtUjw/T0VybsqAN9HC6db0MJpftS6HN5QeqWI78OEUzYwOmR6yqMNFpNBGk7RDtTDjVKeqBJtahF08xtMcPq+NQC0aA3aghZ806tq6uQNkRizUZsT/dfLR78hOM1+/Hsu4vtYkAIDqKrn/4CFU8D3d6MBVLhwihrU4yzfP62BA6isvn8N8/2GQKb5BmMSB1GB3fy2ZB1nMFV4shUnnB4m+T43gMovnAKDKeyAShhKC/h+4i2k789MvLVQ215pR80vzwkl5CdXGSzFx6e5z8/0Hktpd0qL1vtSgOb/3wjlvYgojGMSkXoQTzIupT1Y+vLhbxmPlmdFrCD5PmxQN5clbgHz/EnbYIPKDqBm/StjMOXJLpwCgykTWDgNsOpySSxFjaJZV6yruKSDBlPIULodG0oLEk6hILUTL5xivr8J8P2odTlP1mZJ8X3WUHp2/I3Z9eXR8KFL7OYDg+g21ZPrU2QSTm07VbfcZ6conNIaHNUvxIRO5Paq4G6+4u8Dx61WiQ0gDlJaap6n3F+cGrYk/eEyrkEl+T4eQH32lwqPS+0SDaAKF07PQkHKk9P3TbV+lpYIhjEL+tLubmtXnaHap5M1mFKXnFHzhtJHhXwfCFIVEE5LMd/fDPb3YeJJtkjfZxvUZ3fA8WlxmqdV1oKPsZiNzx+sRyP6cmFSQisqt9xnHoOM7NOi9TpFsbSHArb8jor/c1Qo5izT6nSSU6aoL+3SNaU+XJF8b2Fq2JK0B78COAUNqg3fT0B8H+zvV7EGU3UZ+xuIhVPSYEpX7tmpggmn4Pg0kEFqPnHLVmOrsS7IUO2lZw2lNaVnNSXIUPpEM+D7vL5fnQb4fgXL92GDCgym0MJp9lOxoTSXcJoZtc1iNsj1pQzDFL/E+6TEfJRt1KkAYAuSL1I4pdWvRQFtUBeajPr8p4m5hSV2zgytFlNO3N4Xd+Yn312Yen9J2oOl6Q+XZTxanhm+Mitide7TNXL6fnXK7tq0vXUveX2f5/vFHshgCghSVVe6arwsukKxmm/qMDfdJg2mNOVsYHSxB0w4teH7KXtUyTvR/j5oUJG+H7Me8H0Ap4LEE8T3Ux+u0mvr5R47sKduyH0MV6Vk0qIFR6bcVH9pZoBkRGDf4BSdxtCiRWvQFpiMGq4IuBVm186UUeUEPrs158XteUl3FqTcW5wK4ZTk+6hBJfV9dgCV5fsZ/xIDqAJDabS/b2yOIu4C7IjNGmvzPTNeOAWB0TDh1FPDGkpDQQoMoDZmuwv5/k5sMPXsb1bfXw8GUCP/IBZOWb4ftqStIcPOYzd2aWJvLhUaRPMLUDLdKfiBqiLJKJZ3F05pa/ReFl316rdycFRu3H3IapU+M8TRIXUvE2/OTrw5+/mtOUmgQV2UAvl++sNlmY+WZ4IB1N+RIIX4finL9yuSYIOaups1lBYnnKrRAKrKU18dwFgMgts1a5jWMGuTODBaBwKjL2gh3+9AA6hgnh/r++zC6S7kiILn+eM3w8STDQKDKcT3w5bWltj7KLFaLZmxB+F5qXQqn8z3x0d4u7TUZVKyT4tWr0sx0Heg7wVpvsJ1/kqt1sZjhMBSQ2fTi7vL4kNnJtyYBRvU+cl3F6SELeb5PoDTVRzfZxvUzaBB5Qym0pDBFKfviwZQL1oMdQwp5ZvarM13wQCqwFDaG/J9kHAK9f0zSN8XLZyK9X0kSMWihFNufx/z/fKMy+CjBE6GiR87vCeVBfcIQ2kJvckWTpFcFe7tolPXUDilRetDKIcRym+cphWVltvpzSwW08vI7bFB0+JCZiSAsczZkO/PT76/KPXBUixICfk+36DycIocUCX0fdignulqf8ndBaTjmxtvwACpUGgwxRlK4wYV8/1SrO+zDaqI74OFU85QujgOOqBGrcuDfB8mnqwoenEIyE9AfJMOGmhvyo8KnC4TyWd7aupG+J+4RgXNetUAPgqntGi9iwUE/ZEuD57EcMq1GEyQPXK6V1TApNigqXHB0wGcAr4/N+nO/CSg7y9GcJoRvhwsnD5ZTfL9kvjNpWgAFRpKA0EqHQVGH+T5PtT3O+vCgNM+e1l0xaY6f2Ao3RhoFRhKX4eG0mTC6Vk1wfelFk63q3h9Hy2cQkNpqO/nx2036tsQbErgF9PdpW97dm+5VMKp3NwpW2CX3zXl8T92PqconEoVPZulz+27V2gx//BZxHNl3u9Md70qLvL6xCj/STGBU2KDp8WHzki8Mes55PtJ9xagBhULUmCeX8D34QDqlnLeUHoXm3jyXyPXoBYc15R7W816hl3IN7W9EBhKs4HRknxfV4YCoz04vo8a1NqXB9gGdYeKG0CN31LML5z+kRe9Wa+ulvMe7Ga6rRZjRtTu6EBsMAURVYSfrnYOUSN8xhelX+s9kPYIp3s+CDilReudK7CYv3TdPyaT2Y6crWlTRQZMe+rnFnV9UnTAlNjgqfGQ7z+7Ofv57blJdxYk31uUGsbx/eVZj1flPOEGUOUNpaG+35jj3px3uLXwtNnQiLfxzVpD3T1JQ2kGGUzVi/j+Rcj3zwJ9v+hUa/5xEd+vTtsH5vmTt4MB1GcwQCpuM4LTvOgNmuY8tPolF9pSnH6ZM5jiAqSISD7JiSnS+NSlpT6LwiktWu9xIfnplxlL2to75CYiwWiQQR1/89fHPi5PfN0ir0+K9p/M8/0bs5/dngPglNX3wcIp4vuPVxMNKuT7CWAAFc7z7+D4PmsofaSrowBhl1FbolV56covYENp2KAKDKVBg4r4vi/H9zXlFzSl5zo4vi9jMIUGUMH+fgKc549Z316XLEvDoSZVWxIeHzorLmQmYSiN+L6r/DKUAE6jgmabTXKhMBROadF6zer3swuXV/o30bi+g6Pya6dpRWUqaX8TdHppMaVEbAv3Ujz2dnniMz7Sj+D7ITNYfX9e0l0x38cNqsBganPZs79VtobS2Yd0DXGwKdXp6h4RhtIX+YVTbCgNBSlgKB1oaRDyfZWnuuycphTw/TbA99E8v40gxS+cbi2M29RaGS3jFoUffmtd+rPb81FgNGxQp0QFTLbh+9KyFBKhInxcs+KOvGpQFIVTWrR6Xf3uHvBq/yDqSz8e7fY07pkdjs9YrXkvzj+8Oi7cSxHh7fLYe/xT3wmQ78MGNWS6UN9HC6fLMN8XL5wiQ+m/yiHfxwunL/fWZ/zbVnHTajUZ2rPbii/AhVMQIKXjDKaqOIOp61yAFCdICQdQz2vZhdM2bDDlLjSY4vl+SeLWZtVD+9sK2ray5AfLEwUBUiTftw+nONMkwse1oepFP8Pp0bMOA/8apkWLFvaFdnBUXr4eKocn6PsV+ffCLo99ePWXR15OEd6Kx96ukO9PjAqYHBsI+H484PtQkLozn9vfR/P8WZIDqIlbyIXTmvS9zYWXDeqS1lLf5lx3fp4fLpxyfB8KUmxgtECQEvN9NVo4BQ3qidb8Y01Cvo8STsuhoXRT2V1G3uGkm2H02vr0x38+v8sFRs+W4vuyWMqZ8MfeWPyqI1I9wuleCqe0aA2OQq3pzsMeFossnsA4udQHV5zCLv/84MrYR15O4decAZz6uEX6uUX5T44JwPp+wo2Zz27OeX4H8H1gMPVgafoDtL+P+D40mIILp8Vxm0rQPD+7cFqdtq+56CoylG6SMpTWivg+MJQGfJ9pDiEHUFm+f1ENB1A7WIOplrwjnCCF4TRlpyppR1PpLehHLb9Jqm/Ljv47+f4i1lB6LhkgxfF9md1SwcRpcbrPq45I9QZOB/xVRIsWLeRlunT9ti6j0Q7PVbeqHnq53rv44/1LP4Vd/pnn+z5umO8DQWoa0vcTBfr+El7fBwOotgZTf+GF0xRu4VQcGM0tnGpBwulllHBqqvUzc/o+5vv+JN9n4fRsh83CaV3Gv7Uv91cBQWpXc9lNgKUymaRgB6tLkxe/G/nz2wZGxwRPJwOj7XWnPuOfXJ+s1zZ2v5L1SW/glJ6d0nqtonOn/VMOjorx81d2aDR2aL5B1xLhN+PO+VF3PccgOH1w5ZdHXopwL+Vj7/FPfMC4FBSkWL5/EwpSYJ5/UUoYdkRBBlOQ768VLpxivl+JHFDT9sCFU6DvN3EJpwBOPbSl57TAARUnnnCG0hzft7ADqIZqzmDKU1t2jnBAJfT9DMD3W1R3rDJ9KTamNukLn/+b/vA3oaE0GSA1HQygsnxfFlHhwWlO4ok+9KUUTmkNmqLAK1sOjsoxkxfUNzbJv8cZk1EXHbL01tkRtyGcogb1wWVwfBru5RJxDfF9qO8HTAFwGoL4/uzntxHfX2RjKP07ZzCFBCmC7+MB1AZy4bRAYCitV13UV6AAKcD3zQ24QUWB0RbWYMpQ7aVjDaVx4gl0QCUHUNsrH9o5LwVYatQVJ7mziSfYUJrj+2yDOj0maKpUgypQpsD3/SZ0qusonNJ6i0XR7y0Vyn7KLy6zt5Vv7kq4t/HGmWE3zzreOjfyzoXRLN8fC/m+MvyaC+CwgO9PhPr+NLZBBQunL/DCKeb7GViQkgyQIhxQscEUv3BKGkrryz31LN/HglQjFqSsjcGEIOVFLJwiQeoUDpDKdW/IPqSujWIYe+ECZqO2NOWo0FCaTTjFcDon/gbi+1OBIHVd1KCSMdDg1DTv+em+nZpSOB005UIjPN61ehu/LAdHxZdjJz9Ps+fkabWYU57sDfH4/sZpHk6FfN85/JoC8f3I6xOiAgi+f2PWs5uswdT9RUjfz0ADqGziSUGMKOGU1ffTQGA0HEA9yBpKH2f1fTSAeklfeZVdOOX5PmhQG4IQnBILpwhOzxCG0kd1Tc/s96Wmro6ylKM5T9cgB1RgMCXg+/NZvi8eQJUT9CMDZxh0zX0D0kEDpxRG6JNAy7YUn4xxi4hOsIelVmtG3Ingk98En/o29PSwG2eG3xTwfaDvP7zq9MjLOQLo+3AA1R8unLKCFND3gSBFGEw9FPN9bgAVNKgv8ABqTepuuL9/gBWkkMHUCWAoXXIGzfPr8QCqt5EQpLrBwqnYYAolnkC+DxZO2wpPGdqyQV9qxxFa31KWcig/eh0MkCITTjm+v5BoUGdjOCUWTgX5JrA1Lc+90ee+dNDAKS1atATlMEI5dKRLyP1Hsu9uMGVpzX1xOfDEV0Envw4+9S1oUCHfv31+lIjvAzi9pnzs44r0fTAxRRpM3Z7z4s685HsLRQunCE5JgymQeMLx/VTOYIoPkEIDqBzfxwunNRIDqBbhwqlWdQnN8wN9v+S8SVtuZ38W6G7a2rLkA4XAUHo9cEQBhtKrgKH0IzJACgtSCTdnwwZ1RkzwjKjAyTYDqHir9Nn9NX2bNe0lnNKtqMFdtKF9P8vBUTHEUekVcFPWLgmiSmGav/+xzwKOfxF44qvgU9+EeHwfCvj+8FvnRnINKsv3ncK9lBHehCAVJFw4vTM/CRpK8/o+XDgVG0wlbkEJp6yh9J66DK5BxXxfmHDK6fvcwinm+5YGm4XT8gvasnMalbfZ0CQ7wAAfeGdHSXnS7iJkKB3DGUoLEk5TwpYgQYrQ9yX5/nik5j/2m9jWkIvQmsIpLVrvR0HnPefz1wJleS58zxdnhPod+ez60c/8j33ONqjfhXj8IOL7YZd/5gQppO+jBhXP83MGU7fmwv39hakPlggNpX8XG0qzBlNo4VTI9/EAKuL7oEHFfB8lnPrZLpwK+b5nZ+0dq7nT/gNXNySVJ+0EBlOJW4viNxfEbsiDgdE5HN8PX572YBkXGG0zgDpNyPcxzS9MvQxv97WwlMIpLVqDp9Aa6bHzXrKO0PAqzbnjd/hT38Of+GE4/TLoBOL7P5D6PitIjUUDqBHX0P6+WxRaOOUNpmbBAKkFSXzCKeD7mdhgai2ZcFoqSjgF+v7+epuEU8j3z+lhYLQ83w9kBSkwgNrVEsdYTXYs96xWc1vlI5x48hwknsAGdWM+aFD/JBNPbAZQ5woHUMHC6VOs7wO3k8S7q81G/esI+hROab139W6ffiAsdT8NHKFlrOcQlt71Pfyp96Ghvoc/9jvy6fWjLN8/yfF9Rxu+P/bRVafwawrM96+7RftP5gymoL4/G+r7C1PuL04LExlMreEMprgBVBtDaYmEU85gSsT3rQ1BvL4PBCnfrtrrZm2BPWOTbsZi1DQV+cIAKTbxBBpMFcVtKgRwuj736Vo24RTzfbQhJcX3saE0OjJ9cn1yR0vx68Lom4LTd/slTYvW2y+0j+/gqDzocdFisdixNwF96ZHPfA4NBeX+EYJTgu9/K+T7ozHfv8IJUojvu0X58wOohKH0fG7hFJygYoOp1aJ5fiRIsfo+Zyj9H8f324gBVB1cOGUNpXmDKbi/Dw2mmu5ajS22UIqpNzZTrWzMPV2bfqA6bW9lym7kgIoSToviYYAUSjxBglQ4L0iJ+D47gDo9KnAKZzClyrvTD13pa8Fpf2EmxV5atHBfetDD02KxZ/FRknXb9/CnCEh9Dn3k4/4R4PtHPsV8H8DpNyycYn1fPIDqBfg+NJiawBlKo3l+aCjNJZyiAVRBgFRBNNL3N5WhACkUGJ2yp0ZgKM3zfWQwpbUxmEKCFIMMpjqeMRajNDAxCEstnU0vGnKO2BhMbeP4fmHspvyY9XmROOEUHp+uSH+4zGbhFOn7M2OCZ3ALp5mxB+2MY/UvnNJBKVq03nSh1Cd3+dQn9K2il8E+7h97HxoKiofTjxGc8vr+Kbv6/jVlBDaUniBlKD0XLZyyfH85l3CaF8k2qNhQmuD7qfb4PtzfFxtKg4TTltuMQSWbGAg/PiymDnVlSEvekcYc9/rM/6Ch9D5gKJ28s4Ll+wBOQeLJeqjv/5HdK74/ExlMPbv/u8moI55jCqevVLQZps/e4CrE8T0u+8qt/6C+NCfJy8f9I2+2L/WGX6P/63v4k+ucIHWSFKRGCAZQEd+/5gwdUJGhtIDv8wZTdzkHVIGhNDeACvn+Flbf5wymyIVTbDDF8f1OzmCqDs7zt0UxFq0cxYZYajWqCzpKLrQWHOcMprChNOT7KmQoDfl+IeD7GyDf/yP76dosNIAavjz9ATeAyvF9vCEVHTQt/ubCTnVNP/al6PqQ4JQWrUFUDo7gQ+qCT6B8sjNjtVoy4s94H/o/3JSivhQWB6dsg8rx/e+l9H2JhdNo2KDGAQdUuHCKDKWRIEUMoJL6Ppd4Quj7yGDqAHJAxYHRrL6PHFAB368EAVKmugCLrgiu4Yt7QnRYCtNSNPr6hyAwGi2c5qHEk0P1mQc5vq9KxgmnrL6/qSAaJZziAVRu4TQ1bKmNwdTMuBtzW+szGXSkQOGUFq13vBwclR+PcvULvWfP28RiSnpywAc3okMRwScRleP7Qn3/O9uFU1aQIvR9wPcnQjidjgdQbwGDqeS7C5PvLYYLp8uIhNM1NoKUTcIpaTCVz/H9MzrI9/WVV4zNT61mex6DgN+rc3WVXpqy8+pS7NfXViBOOIV8f5cqeQfk+1CQioOCFNT3hfP8y0QLp/FAkJpdXy6TNvXaV6/hVPGGX2B94JLvN/18vx/dB10OjsrPfpp4LyLKzk662aSPu7vRB/elQ71Z/LQtv8Of2vD97zk4JRZOWUPpa64ivh8LBSk4zw8TTrHBFB5AJRNO2YXTTT0vnEJ9X11yWlt2vrM6wKwrR95QtjiG2lJrV4Ox8T6c57+kKbughgunrF/fseacw42Q77MJp7u5hNOSxK3F8VsKY8DCKavvr8Z8/6GQ798CA6hVBXffEJbS7nSwFvKYGvC78fqP4oO63V4ViCIdNyX2WYqdd3SXviMiYJGA45PFQivoWg+RfJ9bOP2OHEDl4ZTU931QgBQwmIpl+T4IkLo9H+7vLyIWTkWB0dhgqowMkErbU4sMprKwwRRwQC061VF6vqs1mbEa5XaOoGOp1tKeaKz14xZONeUg4RTs7xefaucTTg8hQYrV93eqkrYhvl+M+f56tkHF8/zcwinH9ytyg/tXyhddFE5p0Xo7BQaiRihHuM3NyiuUatLwpW2vvnt5PIRK2JS623B8Ak5t5/mDTn4N4RRMTAn0/UvsPD8wmFKyfH8Sz/ehofQLKEil3FuUJjCUXmlrKF0qNJSuteH7urpwi0nTLd2RQnS1djG6TGtTqGDhtAIknmhg4gn252cNpes5vp+2twI0qNvLCb5fgOf5QYOaBQdQXz5aTvD9BRW5ssfUFE5p0RqgculbA+zgqBg3c2llTZ2dBdKm2qyQM6OwcH+I0/E/8paCU664hVNWkOIMpkbcsuH7bMIp8uubyA+g3gCJJ5Dvz0++K5rn5xdOOb5fmgD0fbZB3QP5/v56wPfdOypCzYZGe4tOVqNVm21tvs00h3CB0WTCKWkojQKjmwUJp3srU/aI+X7sxvzoDXmR62z4PmhQq/JCGLl1s/67KJzSovXmCo3o/98IMFw6d/Wm1rYObBNFvq3ZI0VV/iP/Y1/h4VJI8zGWHhJwfNuSEqR+EDWohL7vxOv7fhPhwini+zOwoTROOF2UBhNOcYPKJpyK+L7qxbaKpB1VbIBUW1mgUVfFwSj6X4bovRlLp0WdYaoPMTfghFPWUJo0mLqkVXkCQYo1lOb4PitI7cMLp0nkACqY5ycNpli+v6y2+B47TvBmL7twem7AX42vUq/UMAzq47V3reiWnL1CiLpl35FOvUF2IMpizkw46+v+CRp/4gb1cXeKviNXh3g4JQ2mQk9/B+FUHCDFCVKcwRQylI7jDKZuz31xFy2cLk3nDKYAnP6OAqM5Q+lSkHgCG9TU3S2lQUZdtaSpIMZRY6uxJcFQ42es8TbV+pIBUrYGU4jvq2GAFGxQeX0fD6CmAr6vSuIXTovjtxTEbMiDhtI5T9Zig6mI1U0V0W/0vJS8aHf6YdebHtj4oAtN6X80yvXM1etmuIyPFtEJoIHG8l3a2LsbkPDkQzSiCFS9DwkbVAih5Ayq9yEB3ycWTskB1FFCQ2kFMJT2Zg2lA8iFU3YAlTWUFgpSAkPp0oQtFcl7WsrvGvUNCEd51OLaUavZpC3T193vVF0kBlDFBlNEgNQ1PeT7mvILGpbvtxeeaMk/1pRD8v19lWAAdSdeOIX7+0Wxm8A8PxxAzXq8OidyfUdj5tsBUnRROKXVU/XxqHCA7upAdbkSN+rgqPzylymPIuNkTaK6u9WtqntXJ3FbTrzqxGKmmOyj/3tIALkivo/hFCyc2ghS2GDKORzAqQs2lA6wXTgFeXwp9zlDaT5ACghS0esKY9dXpB1pr4mzmHQQSCU6UnNXc2dTvLr0SkexhwbN8+OF02t44bReYDDFJp54G6qudlZc1gFD6fMaPjD6OOT7oEFl5/nRACoSpIDBVDESpKKBvl8Yv6tTXcn0/6i+vYvCKS1a/V+Q4P88bXF+canc1Ho3w1QVRwWe/B41pSLtSQSt5AkA7lfJEwD4fRHfDwEBUmJDacD34cJp+DWk77s+9SMMpkhDaaDvEwmnaOH0ye/5MZtr8nw720utVjP7YFjDEniZu9o7m1PaSryb847CAVR24bT8PIBTsHDqxS+cNgSSfN9cf53k+1xgdEfRyTas7x9uEOj7O7EgxRpKQ0FqnSr9tKlL/VaRFF4UTmnR6sdyYA9LF//5T2tbe7fUNBTceDKnx570OfwxGtQnmbvESalQgfIWUn7u58mFUziAivT9H+wunLo+8R0fxRpMxbIJpygwGiacLk4Lg3w/YlVZmkd7XbLFpLcdN2IYq0nf1FEb21R4BS6c/ssaTB2BC6cnwcKpwGDKizWUDpAwlK721hP6PhCkAN8nF055vi82lI7b1Fh6z2o194u7/qteFE5p0erHcnAEqXnHznuZzGabtxRGIZ26LhxN6bsP9REujYrmoHoQoQitihSkiAFUxPcdSUEKwykYQOX1fZB4IuT7z28DfT/90cqS1NPNVfFmkw6hE6/RM1azUa1tymguu12dfrgiaTvQ93HCKWkwdUxkKM0aTHnzBlPNoEG1goRTVpBCAVJI3y8F+j4cQD3eknfEduG0Auj720qf/V2WtF/bkvvmUVP2onBKi1Z/lYOj8gfljMcxiTbNG1K8wVVdEhN8eiSk9v8nOC+12ce3r+aLB1APfeTr/rGMwdRw1KDehQOoYZd+DiP0/cecvu+P+P70+NAZSfeXFaeea2/IMJs6uccCANRiNGhr2+tT6goCy1MPF8dvKUmAiSfQAbUyZUcNu3BaTyycIoMpNQyQQgZTBmwwhQ2lrU3BXIAUyfeBIIXm+aEg1coOoHJwyhtKv9hen3/N1NUhF1b4di4Kp7RovWZBdu/i4KiYsWydqkrC9g0fKhr1qVHu9lpNmZKYO5WZQRXy/a/ZhFOW7xMDqA+vYH9+vkGFCafPbi+uLrhrMmogeJpMhg5ta0lTRXRlrl9J8rHcqM3cxBQ3gFoGE075hdP0PXWZ+zmDKdJQWlt2rrP8ggEknCK+72Ou97M0BFrZhFMrGSBVeRXxfajvy/L9qtTdlWn/ahqSGMbyNhDT7kXhlBat1yxktffvyQuGri72VBGPsbM6TXdrY+H9a1N9RAq+7emo1Nmpt+T0qRBR2f19Qt9nE09CT38PDaVHCBdOfwEGU15gXAoMoAI4nRh/Y155lr8q278w6VRm1LbUh6uS7y1GjihgAPWheAAVLpxu5AZQuQCpWhAY/R+xcEoknJZfwAmnIPEE6fv8AKpQ3wcLpzqVJytIAb7fAgdQiXn+/U3F/iZD6xtdHe39ReHUpugoJq3eFhKeHMfPiYx/IdeUWizmvGSv63DdSXBGamtpIk/wuQNS28NV0U/aN5ji9H08gAr1fXbhdEI0mXB6cxY4PiUMpVl9fyUXIEUYTG1RgQAp0KDW8IbSHN8/ShpK68s99dhQ2hsnnjSyA6j8winP97EgVcwtnEJ9P/tQY97pzrZcKxzRH3gkhVf/wem7MppIi9brFprPR5F5v27c0dDULIelmraqcP+F7Ij+ULHkRCpKwjlS+x2sYGGKg1axofQXtvP8IkHqIUw8QXwf6ftAkApiE05vzeUSTtEAKpdwShpMFeOFU5R4whlKQ4OpbLZBFSecXhIlnjCcINUQaGkgF07RAOo5YuH0eHPeMW19tNVieNOWJq960e70na13aLr+DT38gblpDki/GDvZL/SuZPYoakoL0vz5HXwO+g7xX0j0qFIOJ5IEn5s+FduhuEsunPKJJ+Q8PxxAVaKFU6zvB2A4RQOoL1DC6X1kKM0unIJ5fmmDKajv76yWMpgCDWrxKU3pGVbf5xNOLdzCKW5QBXyfWzjtKD7dVnRKU33X3NX29mdKe3PZh1OHgX/X0KI1uAph6czf1pWqKjmLD5HRR3tzSbj/fG5vlP2TWGWSGii1B6eHxF94uwv/KR5O5QKkxIbSD/iFU8JQ2n9yDLdwihxQ78xLkl44XYP4flEsNJhK3FpOOqDa6PtYkAJ8/xwOjCb4Pp7nF/B91mBKdREJUrrqm+bOGi4G5e0iZa8uO3C67/g5B0d6kEiLFi7E8T//aZKnb5DRZJKchjKZ9JkJZ68f+wJY6BNL96JTU4nu1K5kb39iir8JrO9/bKPv/8AZShPz/GPhACppKD0BwSlvMHWLM5gS8v2IVbnQYCpfYDDF6fs7SUNp24RTHc/3r2FBijSYagy01Pub6ny5hVN93R1zZ8VgovXSlxycMgzjfvoS8hajRetDLpbdAzids2pTUalKdGTHsPPtteWJdy65+qBjUgCnfPaoQE4S6koSer1U2ympT/HgzH89FAygyhpKjwADqJwgBQOkHl3FfB8snILEEzDPHxcynTeYgo4oqWFLCUNpnu8Xsvp+GeD7YACV5/sZ/zZk/deU4y5MOD0D4RTq+/zCKW5QgR1KY7CZnec3Nj606KsZrDcNcjS1B6fnrwVQOKU10DXA58Os6qT41nm6/637JtiUit8s3YxOXR93dxNEwqFibLQBQBJUpbWn3sOp7Tc5QUo6MBo3qIShNHBAjUCClO/4SILvJ7B8P+nOPLBwGraY4/ukoXRBzDpsKJ24pfw5cECtBAFSu5ChNKfvcwOoMOH0nF7lqVehhdNrmO9DfZ8BC6fBlsZgS1uMtatxMOn2PV92yH7o/XBK9mkN1nqzMEt0pNittKm5lWxK8ZJTN2Mxd+U8v+R//BveYY8cIrUxMBGckdql8BKHqyKOT2hbQu4/lBOkkL4fdBLN8w+DA6g2+v5VZCjt8sTXNdIPB0YDQQobSs9+ASamYGA0blCXI32fNJSG+j5MOH2xrRItnKbhhNPGbAm+TyycXuMWTi2NQUzLLUabzpjVrJ/hgK45veJlB06fp2a8I3D6IQvcH2a98WhC1JEOGa6YvXJjRk6+RIPEdFutloqCxzcvOEEg/QgflkoCo33JSe5n7MCpXANM/FdigymP77jEE2HCKdT3QYCUAhhMoYXTQGQojQZQWTi9tzg1DOr7bMIpz/fRAGoCTDh98Q+ZcCrk+6y+DxdOO6EghQZQTbV+5uYHTGcxyul7hzpS8pIl+93ddQ1NQ0e6UL5P64MqyO4BwXeZuzw8Ot5isaJWFL8tWPePpppMpN37cFkkkutOtt2mXF8qD4wS3zkkI2YRP0MunAad/IoUpG6fJw2lEd9HDqiucAAV+PXFBJL6/lw8z38fBUZDfT9ckHBaHIsNpQl9Hw2gHmjI+peb528rONEO9H2wcKor99SpLhqq/UytCYDXk4ej7ySa2js7tVgsYyYv4MJuaNF67wsBqXLObzfDHstp9+1NxTG31+EgUXceQnuMIOn9TGnPZdvc2vwM1Pc/sTWYEs/zo4RTMjAaJpxGcwZTeAB1Hpjn5xpUAKfYUJrT9+EA6pYyPuF0V03qHhuDKcT3T2lKz+vr75u1hVaL8R3tRW0vBKdyOx07D3tQOKX1Hhep2g9xVE5esuZeRJShy4g7JTawA13qtspnD7f7Hf2cTW0eyseRvCoxFzWZtil7kv8msQ8l2cF6C5EWwSk5z88tnEJ9f7TAUBoMoLqwA6iTsKF08HTCUHp+yj2ccMrxfdHCKTw+xfv7Vck7JRZOC05oKgK72tKtJjXnbzCwNlD9dTEMc+Pugyu+AZJ/xTBM8sssh+GKQXyCSk9Nab1WISz9aKTrso07EpLSzGazzRAUeC9oO+qSIvZeP/olYvcYu3oKGO25+RQmlcg2n7aIaudWiNsiF06hoTQnSMkZSisFCad4AHUmTji9DQ2lwxaxiSfLsyJWkHwfD6AmIr7/D57nT9tb9xIERreWeHc2p1i6eEXv/UBR7mIYJvRO2KkLV+z8wJyVmxADGvBXPi1ar1kivX7IcOcRbnMOnblUUV1HunrymjLDaNtrAJAe+ZzdFR3qIzoj7T2cCkOgyP+WXHHyJvNN5DDWPvHn4VQYGA0CpL6T4ftwf98LwykymIqx4ftw4XRR6oMl/AAqZzDF832o76OF09S9zcXXtU3JZqOajRPlMqPfLzCFr5aA0Nsbt++1c3ZRUFL2+c+T0Pn8gL8daNF6neJ4/dfjpvyx7UBMYpLRKK0jo0XRhLC//Y58xstMRHJojyb5kt/0lhwotQFDbzuwaTOqSm7uC1P5hsoYTPGG0ry+f4VbOIUnqGjhFAdIsQZTkO8n3eMHUDOFA6hg4RTo+1urXh5rLr+jby+0mnmXkvfmgFTuYhjm+NmLrjMX6A0GuR9gGCY8Ov6TH924l+KAvylo0bJf3IE/af0ErPJdZm7cfejB01itrlPA6Im+1GoxN1alRd1cw6GTnNmIPWCUglZvYgxV9oCUCCvp4zwAP+kqNphi+b64QSUWTp2wvu/rhuf5A0ULp/PJhVOQcAr0/VV5URtKkw7VF99UN6YDS3zhE0t+8R5fFotl0ap1w50mpGdmS/4A97HyLCX952mLh/TlHJUeb9IamEKDo1/9MmXBmq0nPL3TsnKBvTPxqha92s0mQ3nu/Ye+s8B+KGsDxetEvWlBeyT+vfgBb1Jp6unnxSAvBGH5hVOxAyo/z++liPBmF0798QAqx/fhwum85HuL0sNX5sfvrsi82lgWoW0rtsAMlG58SPL+I6fkVVVTO8plyjCnCdv2H+ox+E+j1V3xD1XO+Y07SuU+9Af8jWP/PdX7v/1Axhi4w0PJ73Nfv+bTzj23/cho2JecQnQKis9CHRX/G+781S9T3Bas/HP7Aa/Am+lZuWq1lkBOQXgc99ruMqhTnh68cX4s3mxCB6Q9wSnruUf475F/KzLiEznnk/+CzUwp16baOzgVngzA1neoIF2aWDi1NZQOFSycjuENpUHiifKxjytcOHWLCpgUHzo7+cHqjMhthckeVQW3WmtTOzsqzUadSErizkU/TDBlGObMJa9hThOGjXMb6TIlt6CwN/242WwuKC67fuPersMeC9dsVc7+bYTbnG+cpn31y5Svx035etxU+Cf5Bfd/+fpq3JSv+G8K/9ZJor5xmiYs9jvOoL7FNf1b5+nfcaXgagb4UznjO+WM79n6AdRMUC4zh8Ea7jJrmMusYa6zhrPl6Dob1HhcI9zQn3NGuM2Ff84ZOWHOyAlz2Zo3auJctuaNnDhvFFmT5o+eNG/0pHmjYI0G/3f+KLZGszVGqkYThf5z9t8Ef46Gxd4QvOkJ87h7Be8qvrfo/g93RTULPl7w8OHzAJ8WBSjwXDlP/1YxHT6f4KkmfxFfsb+yr34Bv8Evf5ny5S+Tvxw7CdbkL8ZOAvUzrs9/nvj5T6A+AzXhsx8nfPaj26c/un06BtQnY8Z/Mnr8x6NdPx7l+tFI16EjXWwxc8hwxZDhzv9DNQzWcGcHR8VHo8d//tPEr52mjpm8YOrStSs2795//PzVgBsPnsYUlJRptDqr1fpK7LKpNsv/2Jf+x78BdeKbgBPfoK8DTnxrU9/523wHVeCJ7wJPfs/WD0Enfwg8BSro1DC+PIYHnRoWfGp4sMfwII/hwR6OsMAXQeSfp8E3g+CPoQrywP9C4MkfYMFbgTfK35Pj38K7/bX/8a8Djn3tD+or/2NfBRz/OuDEN0Envw069X2IxzDYl466fX7M3Ytj719RPvKZFBk4N+7mb8/DNqQ93Z2TeLI43bsy/05taWRbfWanphYgp9XCCK/Xgp737mIYpr6hcdzk2cPGTUC15Pf1XTDppnf/PRvcYLWaTKauLqOhq+sNlJGrrt6XseeCl0m2TBJlc5nFZbZXZpmvRT9je/X4X4lLcK8EF/9wxA/Z5ikink/2VyD1CzLwpefLICg9rk5celCdel1np1an02i1HRpth1rT3qFua+9obWtvaW1vaW1ram5taGqpa2iqrW+srquvqqmvrK6rqqmra2hsbm3TaHWder2hqwvNNQlfmLzv6Cu9HcwmQ6/KjKqLK0vPZey5LDZl7+cF/z57T+Tus16qwF+h+2a1mBBavhJ+vMoPv+cXOG+3Wrfs2j9snBvAUieIqE5u/x0/bbFY6ccPvQbhZbudRF+k9BrwC70Or/oF8ljKl9vxM57cJPNA31N60Yte9Bq0F6TnFqtPYKgQRYkaN2H9tj31DY0UUelFL3rRi7xEB8jtHep9h08Mx+xetlymz/cLvtGhVg9692t60Yte9HpLFweknZ2ddx+ET5q3dJiTmx0gHcYh7Tg352lz/z3m8TQmrra+octotFgsVnrRi170+iAvo8nU0NQc9yzp2BlPt9mLpA5Le1UjlZN/njhj7KRZv0yahf6kRYsWrQ+nxk6a+fPEmWhK3379P2D/ubcKZW5kc3RyZWFtCmVuZG9iago4IDAgb2JqCjw8L0ZpbHRlciAvRmxhdGVEZWNvZGUKL0xlbmd0aCAxNzU2Pj4gc3RyZWFtCnic7VpLj9w2DL7Pr/C5QBVSJEUSCApsks2eEyzQ3tsmQIG0SPr/gULjkS0/5NHOJkADJMlhYtkSHx8/PuwQyc9/Bhhg+DlU/zWOwWz4/dPp84kCRjnfMv/6/dMJh/z3/cMw/vjy8fTigYaP/57yuroMiJGHL3+ePpzenT6fr0Y2CsSeBhKMQfLqrz8Nfz/jEEs6nhFsGP+9fxim318+nkQGQhuSSX4+35mvGK+u8OZKwrS+YrG+krWSlNU4m49IgwyoGExlEPBAKlkHOK+/fxjGH7MOL37j4c0/530a6gckpSFEFB1CVEhn7TYX5y1fPZ5evE0Dp+HxwwlHwXAQGaLo8Pjp9BKQ7n8ZHv86UQxuEfI9j38MLwH57fl65EDE01V5NV71YKAjNsaFdF9uB0R3mhdwXIBAFKE6QHxcoEBJ3dPxyQB0vmohsbrLvM14PVrgqO6VqHfjggRFBpCrotZHGCBQQ1TbNxK5zYcnKFobGSBtFjAgMmAlrhZxU0TX2bJyOUMDsAHw+vD7x9HNOkReu5mKmwH5fDNCIHT3OOkAODpIAoq72cbiElzFa4l41AGzqOQeK1nHvZACCrpHm1d4WgFys7TWDzk4kDvqbKtXRWZHd6vOuYAKIVgktwqHzXPa6lxcgjhi2ioB4rgSgyO6Ka3jAFPAjDrQjpXmbj2ied6M7Pojcl/MCYncpULYm7ISRdyTrvGdOVjQLXVZoHnOBZcYQ1J0V2y4TTntuo0BqNLnbpI6I7fvmZYPlmazWJmAJhRm5Io1zGa4GyAJkOL1R46809Tzuj0xRFDXyjvpspuGxAA4kV+J9iPS4EiFNKRYWLO5RNfbPIE0LnkGLWTSrQm8Gf/FwTvgo8JA6Bmw2AOXN5My+RyuPCxFNHCpc9eFk5HXan5dAjoARds2TdG+oQWU9rFnADpvVmg7BgZ1m119EH0TAXGmJtIN+ClEAMAYd2wjzABpU3LshUUfBS9Emy2Q8m3aY+jWM+1jaqY3gA4uq0yTA8pqcFSmIdeKzGrc5qKo8icVxqCorvtkloBjFbmva9ymGU9LeqhQ06ZMooJAzmVij5UvddwhlU1l7kHy+4aU7LES925SP1JIZ8vMi6mVgQ8C/ZZM35cZu2qQjtTcZm4OydTNOmITxfpouKugOMja9w04V8TpzEBgO+rksiHJptC/mE2tCptbyC6V3Ti3P/a8zZ5eHrV5Y5nvlLqSV7t6brNti2yOFL0awJtnegokmQukNBdIqWpub6mPJgIEzlnzWVm7XR59zYrmgBo6a4A+npk5FUzd9Smtxg4PTzxzjqR6MNCUYJlqPe2yyUIdKBYYu0qr4oIuDvWQwKCPgDoykRsDWGW1KqVEgNjw5yJiFzHWzih1E6Qy65knHb4TA71FEHE5hRXdeB8cy/LoWhF2GMiSLuXB/xh8B31D213tkL0vK5BFk71g1tyhQc9uTQkA3l6Epiw0Pm9w0U4k7ULnG06ikj4rMR5UIFdb4Z1Zx1QZ4KqxLljD7W7tmvrqyG2MA6uy7A3ziQMTdKRf81LUtxLgQS3ZNnEzmprs3zmc6h0D3NKi3ADmtjpJJv7Ng93dhnbdhLRq8wM9FzWzwXZAsbHAc8edCXADsXPKJFfbDg52grk90bsBUG3RFtbsapy/71ljEimltJaaFfLJzyqlf4waf7wdSFOVrRJhf2q/6nEXMxjFfZZdnV/Zpi6ye7CvEQv2rewvJO6yCaGngP9ixRRS7jtSR+dVlMDt8LMNiia5zUkEjdyrEvdZ7+Y2w6f2DOHp5eqV4VxbiO+yyrw60z/Of8uMFcsjGW6KHce0JWvOzA6UuWH+tex0tB6CN1eupezDQBcuBevT6fcgbNtFWRvnHX3uumedAcsubnW92Ob/ds64ocZsrdxUS8Nkm/x9E7Umtn2D7gMLVJk+QT0ybobfkk1UpQfLjTSHacRlhHO/Jvvjn1Uym2IZVTzx9YL14LXZbGYGANvTZfPaqoItQ5S9NNuO8tVu2wyMFojWsWmA5UMomoo2Y1xoP307A2Co1QciMo05CVV5iz8IZpZ9vlESgjKS1gO70WQeEAGgaosuoWkh2x5423tgIIuOVTlZzJK9j1y/zkvTvC6/84tpyycQDDl5jeUbtDnQ864YmjUK+7aZ3EhQcMZBEmexr3ugbYELmDwgpyRxExmes5/Ve7Uc0BQLtCxEBbPtN2ZbReh1sYqJcp38D+C38AttX+ZSiMRRYo+TF8CInrb8u31mYWTB+t3w3VTP5E//OMWqz15iw7kBDeJtZ3wFGov3bFeg4SGpRanrj+LnmJLhDmfuuGARgsDbVy1Ps1rhrHend6f/AJZZLuIKZW5kc3RyZWFtCmVuZG9iagoyIDAgb2JqCjw8L1R5cGUgL1BhZ2UKL1Jlc291cmNlcyA8PC9Qcm9jU2V0IFsvUERGIC9UZXh0IC9JbWFnZUIgL0ltYWdlQyAvSW1hZ2VJXQovRXh0R1N0YXRlIDw8L0czIDMgMCBSPj4KL1hPYmplY3QgPDwvWDQgNCAwIFI+PgovRm9udCA8PC9GNiA2IDAgUgovRjcgNyAwIFI+Pj4+Ci9NZWRpYUJveCBbMCAwIDU5NS45MTk5OCA4NDIuODhdCi9Db250ZW50cyA4IDAgUgovVGFicyAvUwovUGFyZW50IDkgMCBSPj4KZW5kb2JqCjkgMCBvYmoKPDwvVHlwZSAvUGFnZXMKL0NvdW50IDEKL0tpZHMgWzIgMCBSXT4+CmVuZG9iagoxMCAwIG9iago8PC9UeXBlIC9DYXRhbG9nCi9QYWdlcyA5IDAgUgovVmlld2VyUHJlZmVyZW5jZXMgPDwvVHlwZSAvVmlld2VyUHJlZmVyZW5jZXMKL0Rpc3BsYXlEb2NUaXRsZSB0cnVlPj4+PgplbmRvYmoKMTEgMCBvYmoKPDwvTGVuZ3RoMSAzNzcyCi9GaWx0ZXIgL0ZsYXRlRGVjb2RlCi9MZW5ndGggMTIyOD4+IHN0cmVhbQp4nO1WfWxTVRT/ndvXFmXreNAPPiJ77etWZDjKe33tbPnY1vGRbKzjI5OMACujW8F2HdsgGzCHqBBXo/84DIR/NBCj0cQ4o4Q0xhhj1BCjJpKYCCnRPyCREfArIaFP71vFTUFjTPzD7Hf+uOeee875nXvufS8XBGAmDsMEf2zTUqXTud8HUDuA9o50vGfefNvLAL0HINUV7+vRdZgA5ADM6EoNdm48f8UGmA4B7KVkIr7rjcvpFoAWAQgmk4m49QmzFyABgDeZ7h9YEKU3gfsAmHOpTEfcZrENARYJYPl0fKCHzmIzgA8ASN3xdMJ1UfkSYEsAaunJ9PXraSgAvuXrAEjXwUAAZbABVnAwbuc21GICpolB32PE/hkEmEp0L2BeprfrO8x2I3qyQ8awEHD64sdDO8qW/4iZpit85VDF87xX+HzRaLPeXrhutps+5b0xqjC4WSvLwQywEbYFQOPESNuhkDSVhU1hXVO/Mcp3KcQmamPjuCUBLxj15FnO6ICpuF8+2mEyqrRDAGeajVkwgUESygW/EBBqhOVCvRDTdSPrb7awUMtt+je3yyfLHztQhBVtnEXgB5jEs0Wd4MRAUWewYU9RN6EWi4u6ADucRd0Mp1Ez1y2GvRUJ9KIPu5FBNyQsQzX8WI99SCFlrNUjgxR2YY3h0Y9OxLETvdiNDjQhiijCkKZESHdi+IoCP5ZBw0Yk0GV4xdF7D/8oMujBoJG9C0n0Q8Ird3IEIGEnBiHdtZZqSKgzckqT4vuMWQJ9BtN+JLAL1SA0/nq3X2M5fnNVWXSLsui+fJzFRwufsNztBqbx052r32ReGkc5FgMVdlUJOSyyx2eRPZVaYCWpiksLVMoeqxZUFYfVY3HYnaoS0irpisdWUulrWti4c228oU2LhMKhlrb2tu8uVoWrpFUPVR+ShK22YCTW8HDTglKxYol3QPoqKnnmu32NM8Hg0B9neymPEoiAS9bUoM8tqg5Zc8+xWFVx9HC00UzZdYcLp5+2+N8Zvnrkh8LI1WHafzpJJfxbiQDMTnn+sauyqIpzVFEW3xrMXhgYoXzhJtkKEtmKfl6Dx/BzqCHV6pJ98ofZbPjAqTNjp0ZqKD82du37d3nWUv0n5qQ8r4lsJtnj05yqEgzx1tEsi2NRg7/CV2YLLJ5BR7PUu2U4XWPrtpw7V5Cot8iV+Z3LFeI1WWXf+8eeGj3+5NG9q/dSfny8INGCsTHe+4juZc00jlLMA+YEVcVp570XZVEFb7rF6lhIqvJ2pC89NJTuiGQP0v0N4apoWVm0KkwnN49+MVpXuMFyhQv9sWpPr4efuaTfpI/oOlxAKLCSqYrLwTNNHBs/2kppafP2wKa6mnWrWltXrA83PpI6ebU+uaJcPuCtb6hbLR+UhkGYBdB5yvO745ZFWXM7ZFJHTlDuBD26bx+vnvfoBuVRCgffb6iatEBQdYuyJvvszghpsuf1U4/5lcRWErLN2x+s3LYt9qKjRVkbL0jPnXlAOnjXf8A0pvFfYfbfSnNRuotyBEdwAmfxWVFu0UJaek/ZgEuT2C79RSXTmMY0pvE/AfuZvz3/ZQ4Vc6fMn+HvjEnzGH9v8dcdImwDStmrE/M7692I0DVI9DV/y/xD7iUQfwHUikjQCmVuZHN0cmVhbQplbmRvYmoKMTIgMCBvYmoKPDwvVHlwZSAvRm9udERlc2NyaXB0b3IKL0ZvbnROYW1lIC9BQUFBQUErTXVsbGVyQm9sZAovRmxhZ3MgNAovQXNjZW50IDc4MAovRGVzY2VudCAtMjIwCi9TdGVtViAxNzIKL0NhcEhlaWdodCAtNzAwCi9JdGFsaWNBbmdsZSAwCi9Gb250QkJveCBbLTE2MCAtMjczIDEzMDAgOTc0XQovRm9udEZpbGUyIDExIDAgUj4+CmVuZG9iagoxMyAwIG9iago8PC9UeXBlIC9Gb250Ci9Gb250RGVzY3JpcHRvciAxMiAwIFIKL0Jhc2VGb250IC9BQUFBQUErTXVsbGVyQm9sZAovU3VidHlwZSAvQ0lERm9udFR5cGUyCi9DSURUb0dJRE1hcCAvSWRlbnRpdHkKL0NJRFN5c3RlbUluZm8gPDwvUmVnaXN0cnkgKEFkb2JlKQovT3JkZXJpbmcgKElkZW50aXR5KQovU3VwcGxlbWVudCAwPj4KL1cgWzMxOCBbNzU5XSAzMzUgWzU2MyAwIDAgMCA2NTIgMCAwIDAgNTkxIDAgNTQ4IDU5MyA2ODIgMCAwIDAgNjIyIDQ5MyA0NzZdIDM2NiBbNTU2XV0KL0RXIDIyMj4+CmVuZG9iagoxNCAwIG9iago8PC9GaWx0ZXIgL0ZsYXRlRGVjb2RlCi9MZW5ndGggMjg5Pj4gc3RyZWFtCnicXZHLasMwEEX3+opZJosgyY+0BWNInRq86IO6+QBbGruCWhayvPDfF0lJCl1IcJi5d0ZXtGrOjVYO6IedRYsOBqWlxWVerUDocVSa8ASkEu5K4RZTZwitmnO7LQ6nRg8zKQoA+omjWpzdYHeSc497Qt+tRKv0CLtL1e4JbVdjfnBC7YCRsgSJA6HVa2feugmBBtmhkaidctvhUrV/HV+bQUgC87iNmCUuphNoOz0iKRhjrISiruu6JKjlv/oxqvpBfHc2dKclFIwlrCQF4+mLp4zXgbI6UBpreRopi/QQ6THQMeqyOPPqntxm3Vbj+ZNv4/lz1J6iU5jCjzxasKtFFPkX+KTv8YjVWtQufEeIxIehNN5/zMzGq/z5BWOKjrsKZW5kc3RyZWFtCmVuZG9iago2IDAgb2JqCjw8L1R5cGUgL0ZvbnQKL1N1YnR5cGUgL1R5cGUwCi9CYXNlRm9udCAvQUFBQUFBK011bGxlckJvbGQKL0VuY29kaW5nIC9JZGVudGl0eS1ICi9EZXNjZW5kYW50Rm9udHMgWzEzIDAgUl0KL1RvVW5pY29kZSAxNCAwIFI+PgplbmRvYmoKMTUgMCBvYmoKPDwvTGVuZ3RoMSA2MTYwCi9GaWx0ZXIgL0ZsYXRlRGVjb2RlCi9MZW5ndGggMzEzMz4+IHN0cmVhbQp4nO1Ye3BU13n/fefe3QUkJBbtSkYS0j70RNJK7N27iyW0llghhJ4XkMTqUS2rB3pUEjIiDBiPkdUSCjgEYxCEcWL8iCNiD4+GYk+imZDUbXmUjFNnaidxp9viqRMiB5PIddyUe+tzV7JlYnva/tFMZ3y+2fude+853/c73+ucuyAAMRiDgKKGTYXu7umdQYC2ANjSNRQesaUnqgBdBvBib3h0RNMgAJgCsKB3cPfWQwWDMUDsLiBmoq8n3H3+3NAAQDkAvH19PWHTBvF9gEQAGX1DO3b17V3YBRinAMPU4Lau8O8u/L4VEN4EWGQovGuEXkYIwCsAbMPhoZ7kSTkIsEGAhke2je7QhuAG8BZ/D4A0DQwE0Da0wwTeGH/On6EM0SZEmTagz/3DRoAQq2UABlELaSHxpj57/oBt+hMCvnPlYlsofvV7iBF+wd88nHmM2wo/zjm+UQtp8eJNgWNfoKPQdbN1dAQGgB1kQQA1UU4dcJPtk1qYMP+ucs3GAMpgExui2Niv8R824ISOJ8KmdAsIs+vl3AJBR2mBiJMAHLBBBIMN+XBBxgt4Cd8Tl4pWMV20ixXiOnG9WCs2aJouiY9Z+dEYi7hctItFYqW4XqwR6zVNuzlLl7Up7bt30++ley32Gc2EVo5SXAhgB07P9gmp+PPZPkMcds72BVSiaLYvIhmJs30DEvU1875Rf96MHmzHKPqxDcOwYSVcKEIdvoRBDOrvNqIHvfp9GNtRqY/bga0IoxPb0Y8u1CKAAIph+8Q82z0z+Xs3irAS8j1vPm9WANswgt26pl70fbh2G3LQhdx50mzoxG7YPhWbDbU6PhdsKNe12ObJGtXvejCq696JHnTD9d/wRixisVwnN4bwFL6Ht/5fkPZJIjOZKf8L+qNQD/XQl+nr99Bf0dv0AX3A7J9LHexr7O/YP7L3hQxhrbBDOCC8KPy1cFP4T9EsFolrxEHxiPi0+H3xtnjbYDQ4DA6D3+A3dBrGDGOGM4br+GBeLH/wOXH+aS0Cq85fh2/uEZ2FzPzIZzXwsH1YxgKQ/4dSv2if0Wga+Z874JfR3Zqm4fm/wvRF+6L9sRu7iHZED3AJbCDa/8yxGtoFLwrYb6Pj2FEU/K/1ZsHB1mMly0A1fRfVbDeSmQO57Dcw0T8hh9WjWv/FoJptQCw7jWpWjWq2Ebk6H0I13UEuvQYzS8Yi9g/I0eW26HNy9TU1oFp/9s+oZoZoX/ChmqUhFQSrNoCnofClJzl9UnO5r2ni30Dwae/jdPQ077UYHVker/t0Wn56ev6aopSUomQQr8p0gk1iEZAgmSWrXZbMJvln/r3qN776VTZ5d1JRSPMqIF5zWAy7yLEleCV3otUSx0xxC6yZVrvs8TOfl5PsyXI6TBWhPQOPpJfen2eQFuctTo8xG+nPVHtGYE3+IkNbat6G6sFetn3NlubcqtW5y4S0BSmxyUtTkuNJyVnVVl6QbBDk1HyfW64CwaPNsGR2EXaALEZTGlktRqcjW070uT15JCe5Z1XKHBKpvnxPzVcGD3SH9517vi9UVdNYN9DZsbtvL/3esyl+SdO60NaCTW6aUah0pVzq2Vi0lZ/5lwGsV7fBYoC4FZxWp2yXM81Ej7WNjW1S99EedZpNqqX1J07UCLRRPcu/YGRthiWxSSQDCXar3eSV3GlsDp/EkTkdpg46qb4U6/VLwZr846MPd7TubO69FgyySeVyfNLKzSU9O1xKUVXgsI0jyUcxvUzPw8iRZDqzZZ8UTzoz0cvNe/Y0j5Xw66PFZ5ecvXSJXziOMkzhDDm4l5fOevmM7mUycTencMkeFNPljyX7sqUkqyHKqKJpbKzpYfWqzoqjci+dXQKB5wbbx6ZgRioy+Sq526NeiBOc9kxPHlklt18QPFl6z9tO6cNja1yrGp3yunKH+lP6ybd++kNb/irHfakbGl75+eo6NtXW7G+Ii2+qdVXmJi+8uvs3wuJlhbS5xP0zmeNM0NoY/yKLhZnHsix5zXbuENmewEx2c5fStJ3OBpW7r91IbKThb773I/rG3WPvfZMNqgefZ6ncGhxzMZv68Etc98octdMb6sO0VT1FB1UHm1JuKr9UZkc/Gx1NktlptpudZslsZw2NjWq4sZGeYlN3K8inXmVT6nUwFGgzwkJ2BfFIB5Z6/MydxixxzOGiDI+LOeKYJY25/VRQGDz8l4eDhVHGgs7A8MHhgDPKaNnBsV6/v3csyg4PdyuFhUp3lM1iOsGmuD+lKCL7+UZW0qgOcTD6BzzHwXrZFR67CR4/Se4ka5bTYTRZ0khy+6xGp8PFCoaf6xhsqf3TXeepbV/tg1VtI4HxgTJq2fGCUtgoPfFYy3ix1FhYuPkQGBw8z2ga6VgBZFpmZWQbnY4s2eOV3Enz0sxqsCRKbp/MFdKrmUusaWlrE+qGK7v2tq4JVJW3NXa0dG5TnyvN6yqv8JY2dWeaymOKy2rWNdXFm33lGfW2/q6JnNzKYFwe9/hKbYalsytIQRbXPKvR5xd8Vl5gyMRXl6ir9HIMRpa+f3jkgFLh6iqvTErd2O0qcCckb/GFD6md7TV1ra11VaF/3bb32L4dkytS7QuWJTVaEpJTUjben+MeH1jb1vpYaxgCr6A0QxHEwYrlQC6Z58W2MdMquWWPM1tnWU5qUe+QqXxTRqrd1aC+d7F500vnavLTKVLhzyiOjSleUVr16sGKymv7yjP51zuXfYYi/J8K7j+r/ZRCIfUORar5epO1R1iQIvMiXJiLcKPJbu6rL2sSaGtlvdrxuCFA5vFrE8TUvmvjdPJvDpHCJeRqM8xE01iKFMDHvZNGJvtHjs/K9LoYj4XcxzuCoxlL1HHTSEOwMtC7/STtF2LTy/LKQ+K7O78cfLRyXVV2vXP861aXK602AOIRx35F+nne7szmVdBp0ouEJEtWySeZ2K9an61T6p5t/f6ZlqPrlfVHW85cvXr16p3bN27cuHEbhBxthi7QO/wfpUyLMVoIZV6po5aciyDd0HRh9Frt+o6jA/39W6pWb67d0NbZX5Sbt+rRQHVmbXbt2mp/VlZWTWZNWd6qhTF+RC3LRIpgoW5Zyayn7OEKhbIqFIqoT1NItVGI20gfyZ6EiVuZdCBuH300h75T8kxJ4GhA/Xl0MmtcsaIqP/9u93wpUX1G3Ve6Pt0ESc5s5ylFCZ/8k0t/33G+gyJXrty+8yM+Olb7HTNRBEuBhDhxbhfw8QSeMcQlZ67KWL58yZLVPhOFFZpo2DlUkRPzgPG1H6s2mpjT1vyxthQdqcmZPVG7+dy5zbVPrn6SIuq/0yLVRgPvvDM3AxTh1UvHx3dvp2w/pSiUqCjqLYpcv67ars/GTC5NYyG3h5fHTCJPtQxPlsNoSXTnnuzrP3Giv4/u6z7Z3X1yz639+2/tf+GZUOiZ0Hw98yrSKYUu6Rqi6BmqtQxWQdNYrNekOQXZvJ5Cz1uTlYfo0Q0P9h440Lu9SqmiznBVaUdiYkdpFR1pP/LGkUb1TTalXj7dWeHe5a4AcdT0tzSNJB7nfjZX5ax6/dFjPddV01bUUuLbVD+yrU4prwj2fe3XD3SvTs+uz2sNbm7LVuzjID0GfhjFb3dyC1mdtFS5QBfO00Q1T1cs0u5jMRRBPJCZIAlze/gDJEhkeaZpeu1IyjKrta5w6VtNbbTv7hunTWuNX8qnf+HHzRwtg32bTSEeVp6RBqfsIo/XJ0vWNH5mgSUxyWz0mf3kyaLHlYeeeuoh/aK+PdTe/mL70NCbrwoHIgeEV6OM6p8LCzQoCOoxIfxcmFtfe4StinrZ4JTtfH8yS2aJrapXtyhkUtaNj1NEHaAJdYDbDKAfUISv2e6UuY1KSYpaTJboB0p5fXOXUl4W8CjfWtbc/PzpYpf1t4hqEVxRC8xq+YgEV/3dAeV15XWl8mNVurpoJWXH9Zw0R+sGzxPufF49ecU2OM0Sud5SjjV3d9866C0t9dKDikKRyeBfBN+dXNG44l2KRDOWfjEr51Ok3CPh49nR2JsR4mgaZh570PcQXr24DL57iJZELsMhxJ3oDz0Ru1NRdsY+EepX39aDnXpu7R/tvk6R692jsyHPwI8SP6EIFvM1SU6fi2SPt4TMTtmZZUksIdnpeKjjkG/1lsZpZf/u+93Hj7vPL1E8a1pV2+QrSv7khwf0/wJKYUeECmVuZHN0cmVhbQplbmRvYmoKMTYgMCBvYmoKPDwvVHlwZSAvRm9udERlc2NyaXB0b3IKL0ZvbnROYW1lIC9CQUFBQUErTXVsbGVyUmVndWxhcgovRmxhZ3MgNAovQXNjZW50IDc4MAovRGVzY2VudCAtMjIwCi9TdGVtViAxMDkKL0NhcEhlaWdodCAtNzAwCi9JdGFsaWNBbmdsZSAwCi9Gb250QkJveCBbLTE2MSAtMjQxIDEyNTEgOTY0XQovRm9udEZpbGUyIDE1IDAgUj4+CmVuZG9iagoxNyAwIG9iago8PC9UeXBlIC9Gb250Ci9Gb250RGVzY3JpcHRvciAxNiAwIFIKL0Jhc2VGb250IC9CQUFBQUErTXVsbGVyUmVndWxhcgovU3VidHlwZSAvQ0lERm9udFR5cGUyCi9DSURUb0dJRE1hcCAvSWRlbnRpdHkKL0NJRFN5c3RlbUluZm8gPDwvUmVnaXN0cnkgKEFkb2JlKQovT3JkZXJpbmcgKElkZW50aXR5KQovU3VwcGxlbWVudCAwPj4KL1cgWzE1IFsyMjQgMCAyMTUgMCAwIDQzMCA1NzQgNTg3IDY0NSA1NzldIDEwNyBbNDkyXSAxMTUgWzIzMyAwIDQ5Ml0gMzA1IFs2OTIgMCA3NjggNjE4XSAzMTYgWzc2NyA4MjIgNzU1IDAgNjU4XSAzMzUgWzU1MCA1ODUgNTQ4IDQ0MiA2MzMgNTQ2IDc1NCA0NzcgNTkwIDU5MCA1MjMgNTkzIDY3MiA1ODYgNTk0IDU4NiA2MjEgNDk3IDQ2NyA1MzggNzIyIDAgNjAxIDUyMyAwIDg0NyAwIDczNSA1MTcgMCA4MjMgNTQyXV0KL0RXIDI0OT4+CmVuZG9iagoxOCAwIG9iago8PC9GaWx0ZXIgL0ZsYXRlRGVjb2RlCi9MZW5ndGggMzM5Pj4gc3RyZWFtCnicXZJNboMwEIX3PoWXzSLCBoc0EkIKECQW/VFpDkDwQC0VYxlnkdtXzKSp1AWWvud59hvGUdlUjTWBR+9+7lsIfDBWe1jmq++BX2A0lsmYa9OHO+HaT51jUdlU7W0JMDV2mFmWcR59wGiW4G/86ajnC2xY9OY1eGNH/nQu2w2L2qtz3zCBDVywPOcaBhaVL5177SbgEdq2jQYbTLhtz2X7V/F5c8BjZElp+lnD4roefGdHYJkQQuQ8q+u6zhlY/W//QK7L0H91HquTnGdCxCJHqolKJCmJTkhpgXQskPbkK/ZEOyLckwn6lIyRlECKJVL6jKQOmO6eY/+b6tGEVHigxGqRkDfBO2Wi6HhFYkniicSK7sQ+ZIoGlQi6ekdiSglSEo8kFiRSA2lFIp2pTveslG79qevwHxPrr96DDfhCcErrfIyFxyNys1td6/cDFcyruQplbmRzdHJlYW0KZW5kb2JqCjcgMCBvYmoKPDwvVHlwZSAvRm9udAovU3VidHlwZSAvVHlwZTAKL0Jhc2VGb250IC9CQUFBQUErTXVsbGVyUmVndWxhcgovRW5jb2RpbmcgL0lkZW50aXR5LUgKL0Rlc2NlbmRhbnRGb250cyBbMTcgMCBSXQovVG9Vbmljb2RlIDE4IDAgUj4+CmVuZG9iagp4cmVmCjAgMTkKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDE1IDAwMDAwIG4gCjAwMDAwNDYxMTUgMDAwMDAgbiAKMDAwMDAwMDM3NCAwMDAwMCBuIAowMDAwMDAwNzc5IDAwMDAwIG4gCjAwMDAwMDA0MTEgMDAwMDAgbiAKMDAwMDA0ODY5OCAwMDAwMCBuIAowMDAwMDUzMTIyIDAwMDAwIG4gCjAwMDAwNDQyODggMDAwMDAgbiAKMDAwMDA0NjM1NyAwMDAwMCBuIAowMDAwMDQ2NDEyIDAwMDAwIG4gCjAwMDAwNDY1MzAgMDAwMDAgbiAKMDAwMDA0Nzg0NCAwMDAwMCBuIAowMDAwMDQ4MDQxIDAwMDAwIG4gCjAwMDAwNDgzMzggMDAwMDAgbiAKMDAwMDA0ODg0MCAwMDAwMCBuIAowMDAwMDUyMDU5IDAwMDAwIG4gCjAwMDAwNTIyNTkgMDAwMDAgbiAKMDAwMDA1MjcxMiAwMDAwMCBuIAp0cmFpbGVyCjw8L1NpemUgMTkKL1Jvb3QgMTAgMCBSCi9JbmZvIDEgMCBSPj4Kc3RhcnR4cmVmCjUzMjY3CiUlRU9GCg=='
