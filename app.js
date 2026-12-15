const paths={search:'M20 20l-5-5 M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0',heart:'M12 21C-8 9 6 -1 12 7C18 -1 32 9 12 21Z',bag:'M4 7h16l1 14H3ZM9 9V5a3 3 0 0 1 6 0v4',menu:'M2 8h20M2 16h20',arrow:'M3 12h18m-7-7 7 7-7 7',stars:'M10 4Q10 13 2 13Q10 13 10 22Q10 13 18 13Q10 13 10 4ZM19 1v7m-3-3h6'}
const icon=k=>'<svg viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>',money=x=>x.toLocaleString('ru')+' ₽',img=i=>'<img alt="" src="'+i+'.webp">',esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon))
const types=['Пионы','Розы','Гортензии','Тюльпаны','Ранункулюсы','Орхидеи','Миксы'],prices=[650,350,850,180,450,990],names=['Розовый шёлк','Бархат','Сиреневый сон','Рассвет','Ваниль','Малиновый сад','Лунная дымка','Вишнёвый романс','Персиковый свет'],recipes=[[9],[0,15],[0,0,5],[0,0,0,21],[0,0,0,0,11],[0,0,0,0,0,5],[5,0,3],[0,9,0,0,6],[5,0,0,10]],sum=a=>a.reduce((s,n,i)=>s+n*prices[i],0),desc=a=>a.map((n,i)=>n?types[i]+' × '+n:'').filter(Boolean).join(', '),goods=recipes.map((a,i)=>({i,name:names[i],price:sum(a),detail:desc(a)}))
let fav=JSON.parse(localStorage.luneaFav||'[]'),items=JSON.parse(localStorage.luneaCart||'[]'),selected=-1
function save(){localStorage.luneaFav=JSON.stringify(fav);localStorage.luneaCart=JSON.stringify(items);document.querySelector('.bag').innerHTML=icon('bag')+'<span>'+items.reduce((s,x)=>s+x.count,0)+'</span>'}
save()
for(let [x,y,size] of [[5,34,13],[36,25,22],[41,65,11],[48,76,15],[88,35,18],[94,72,12],[32,52,10]])document.querySelector('.hero').insertAdjacentHTML('beforeend','<span class="star" style="left:'+x+'%;top:'+y+'%;font-size:'+size+'px;animation-delay:-'+x%4+'s">✦</span>')
cats.innerHTML=types.map((t,i)=>'<button onclick="filterBy('+i+');location.hash=\'catalog\';catalog.scrollIntoView()"><span class="arch">'+img(i)+'</span>'+t+'</button>').join('')
function filterBy(k){
selected=k
filters.innerHTML=['Все',...types].map((t,j)=>'<button class="'+(k===j-1?'active':'')+'" onclick="filterBy('+(j-1)+')">'+t+'</button>').join('')
grid.innerHTML=[6,1,8,4,0,2,7,3,5].filter(i=>k<0||(k===6?i>=6:recipes[i][k])).map(i=>'<article class="card reveal"><button class="photo" aria-label="'+names[i]+'" onclick="detail('+i+')">'+img(i)+'</button><button aria-label="В избранное" aria-pressed="'+fav.includes(i)+'" class="round like '+(fav.includes(i)?'liked':'')+'" onclick="toggle('+i+',this)">'+icon('heart')+'</button><div class="row"><button style="text-align:left" onclick="detail('+i+')"><h3>'+names[i]+'</h3>'+money(goods[i].price)+'</button><button class="round dark" aria-label="В корзину" onclick="add(goods['+i+'])">'+icon('bag')+'</button></div></article>').join('')}
filterBy(-1)
function show(title,html){modal.classList.remove("studio","secret","sharing");content.innerHTML='<h2>'+title+'</h2>'+html;if(!modal.open)modal.showModal();modal.scrollTop=0}
modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left||e.clientX>modal.getBoundingClientRect().right)modal.close()}
function toggle(i,b){fav=fav.includes(i)?fav.filter(x=>x!==i):[...fav,i];save();b.classList.toggle('liked');b.setAttribute('aria-pressed',fav.includes(i))}
function list(a){return a.map(({i,name,price})=>'<button class="line" onclick="detail('+i+')">'+img(i)+'<span class="grow">'+name+'</span>'+money(price)+'</button>').join('')||'<p>Ничего не найдено</p>'}
function favorites(){show('Избранное',fav.length?list(fav.map(i=>goods[i])):'<p>Нажмите на сердечко у понравившегося букета.</p><button class="pill" onclick="go()">К букетам</button>')}
function go(){modal.close();filterBy(-1);catalog.scrollIntoView()}
function searchBox(){show('Поиск','<input placeholder="Цветок или название букета" oninput="findGoods(this.value)"><div id="results"></div>');findGoods('');content.querySelector('input').focus()}
function findGoods(v){results.innerHTML=list(goods.filter(x=>(x.name+' '+x.detail).toLowerCase().includes(v.toLowerCase().trim())))}
function detail(i){show(names[i],'<img class="photo" src="'+i+'.webp"><p>'+goods[i].detail+'</p><button class="pill" onclick="add(goods['+i+'])">В корзину · '+money(goods[i].price)+'</button><button class="pill" onclick="builder('+i+')">Изменить состав</button>')}
function qty(i,n,f){return '<div class="qty"><button aria-label="Уменьшить" onclick="'+f+'('+i+',-1)">−</button>'+n+'<button aria-label="Увеличить" onclick="'+f+'('+i+',1)">+</button></div>'}
function add(g){let item=items.find(x=>x.name===g.name&&x.detail===g.detail&&String(x.flowers)===String(g.flowers));if(item)item.count++;else items.push({...g,count:1});save();cart()}
function adjust(i,n){if(!(items[i].count+=n))items.splice(i,1);save();cart()}
const bill=()=>items.reduce((s,x)=>s+x.price*x.count,0)
function cart(){show('Корзина',(items.length?items.map((x,i)=>'<div class="line">'+(x.flowers?mini(x):img(x.i))+'<div class="grow" style="overflow-wrap:anywhere">'+x.name+'<small>'+esc(x.detail)+'</small><small>'+money(x.price*x.count)+'</small></div>'+qty(i,x.count,'adjust')+'</div>').join('')+'<button class="pill" onclick="checkout()">Оформить · '+money(bill())+'</button>':'<p>В корзине пока нет цветов.</p>')+'<button class="pill" onclick="go()">К каталогу</button>')}
function checkout(){show('Пример заказа','<p>Это демонстрация. Данные не отправляются, оплата отключена.</p><label>Получение <select id="delivery" onchange="amount.innerText=money(bill()+Number(this.value))"><option value="0">Самовывоз</option><option value="500">Курьер +500 ₽</option></select></label><p>Итого <b id="amount">'+money(bill())+'</b></p><button class="pill" onclick="cart()">Вернуться в корзину</button>')}
function info(){show('Доставка и оплата','<p>В примере можно выбрать бесплатный самовывоз или доставку курьером за 500 ₽. Реальные тарифы и зона доставки пока не заданы.</p><p>Магазин работает в деморежиме. Заказы и оплата пока недоступны.</p>')}
function about(){show('Ателье Lunéa',img(6)+'<p>Мы собираем букеты вокруг одного ощущения. Нежность передаём пышными пионами, радость — персиковыми тюльпанами, а для признаний выбираем бархатные розы.</p><button class="pill" onclick="builder()">Собрать свой букет</button>');content.querySelector('img').className='photo'}
function menu(){show('Меню','<a class="line" href="#feel" onclick="modal.close()">По чувствам</a><button class="line" onclick="go()">Каталог</button><button class="line" onclick="builder()">Конструктор</button><button class="line" onclick="info()">Доставка</button><button class="line" onclick="about()">О нас</button>')}
new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('reveal')})).observe(document.querySelector('.banner'))
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
const hero=document.querySelector('.hero'),sky=document.querySelector('.sky')
window.addEventListener('scroll',()=>{if(innerWidth>700)sky.style.translate='0 '+scrollY*.12+'px'},{passive:true})
hero.addEventListener('pointermove',e=>{hero.querySelectorAll('.star').forEach((el,i)=>el.style.translate=(e.clientX/innerWidth-.5)*(i+1)*5+'px '+(e.clientY/hero.offsetHeight-.5)*24+'px')})
hero.querySelectorAll('.star').forEach(el=>el.style.transition='translate 1s ease-out')
document.querySelectorAll('.categories button').forEach((el,i)=>el.animate([{opacity:0,translate:'0 25px'},{opacity:1,translate:'0 0'}],{duration:750,delay:150+i*85,fill:'backwards',easing:'ease-out'}))
}
