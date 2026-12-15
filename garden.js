const field=document.querySelector('.starscape'),root=document.documentElement
for(let j=0;j<175;j++){
 const dot=document.createElement('i'),size=1+Math.random()*2
 dot.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;width:'+size+'px;height:'+size+'px;animation-delay:-'+Math.random()*6+'s'
 field.append(dot)
}
function dusk(){
 const h=document.querySelector('.hero').offsetHeight, y=document.querySelector('#grid').getBoundingClientRect().top+scrollY
 root.style.setProperty('--dawn',y-175+'px')
 root.style.setProperty('--dusk',y+Math.min(190,innerWidth*.3)+'px')
 root.style.setProperty('--blue',Math.max(0,Math.min(.93,scrollY/h*1.35)))
 root.style.setProperty('--night',Math.max(0,Math.min(1,(scrollY-h*.4)/(h*.85))))
}
addEventListener('scroll',dusk,{passive:true});addEventListener('resize',dusk)
new ResizeObserver(dusk).observe(document.body)
let mix,order
function builder(i){
 angle=0;paperTone=0;ribbonTone=0
 mix=prices.map((_,j)=>recipes[i]?.[j]||0)
 order=[]
 for(let n=0;n<Math.max(...mix);n++)mix.forEach((v,k)=>{if(v>n)order.push(k)})
 show('',`<div class="workshop"><div class="preview"><div class="eyebrow">LUNÉA　✦　АТЕЛЬЕ</div><div class="arrangement" id="flowers" role="img"></div><div class="emptyHint">Выберите первый цветок</div><output id="count" aria-live="polite"></output></div><div class="controls"><h2>Ваш букет</h2><div class="options"><div id="stems"></div><label class="row">Упаковка<select id="wrap" onchange="total();draw();dress()"><option value="0">Лента</option><option value="350">Бумага +350 ₽</option></select></label><div id="palette"></div><textarea rows="2" maxlength="180" id="note" placeholder="Текст открытки"></textarea></div><button class="pill" id="buy" onclick="custom()"></button><div class="actions"><button onclick="picture()">Сохранить PNG</button><button onclick="shareGift()">Подари мне букет</button></div></div></div>`)
 content.firstElementChild.remove()
 modal.classList.add('studio')
 stems.innerHTML=prices.map((p,j)=>'<div class="line"><img src="bloom'+j+'.webp" alt=""><div class="grow">'+types[j]+'<small>'+money(p)+' / шт.</small></div>'+qty(j,mix[j],'change')+'</div>').join('')
 colors();rotateSetup();refresh()
}
function change(i,n){
 if(mix[i]+n<0||mix[i]+n>99)return
 mix[i]+=n
 if(n>0)order.push(i)
 else {const k=order.lastIndexOf(i);order.splice(k,1);flowers.querySelectorAll('img')[k]?.remove()}
 refresh();if(n>0)fly(i)
}
function refresh(){
 stems.querySelectorAll('.qty').forEach((q,j)=>{
 q.childNodes[1].nodeValue=mix[j]
 q.firstChild.disabled=!mix[j];q.lastChild.disabled=mix[j]===99
 q.firstChild.ariaLabel='Убрать · '+types[j];q.lastChild.ariaLabel='Добавить · '+types[j]
 })
 total();draw()
}
function total(){buy.disabled=!sum(mix);buy.innerText=sum(mix)?'В корзину · '+money(sum(mix)+Number(wrap.value)):'Выберите цветы'}
function bouquet(){return {paperTone,ribbonTone,angle,i:order[0],flowers:[...order],paper:!!Number(wrap.value),name:'Мой букет',detail:desc(mix)+finishes()+(note.value?' · «'+note.value+'»':''),price:sum(mix)+Number(wrap.value)}}
function custom(){add(bouquet())}
function draw(){
 const n=order.length
 document.querySelector('.emptyHint').hidden=!!n
 count.innerText=n?'В букете · '+n+' шт.  ·  Потяните, чтобы повернуть':''
 flowers.setAttribute('aria-label',desc(mix)||'Пустой букет')
 compose(flowers,order,!!Number(wrap.value))
}
function mini(x){
 const box=document.createElement('div');box.className='mini arrangement';compose(box,x.flowers,x.paper,x);return box.outerHTML
}
function layout(seq){
 const n=seq.length,d=Math.min(36,88/(Math.sqrt(n)+.75))
 const pts=seq.map((t,j)=>{
 const angle=n===2?j*Math.PI+.16:n===3?j*2*Math.PI/3-1.57:j*2.39996-.7,r=n===2?d*.355:n===3?d*.42:Math.sqrt(j)*d*.445
 return {t,x:r*Math.cos(angle),y:r*Math.sin(angle)*.78,w:d*[1.08,.96,1.18,.87,.91,1][t]}
 })
 for(const key of ['x','y']){
 const low=Math.min(...pts.map(p=>p[key]-p.w/2)),high=Math.max(...pts.map(p=>p[key]+p.w/2)),mid=(low+high)/2
 pts.forEach(p=>p[key]=(p[key]-mid)*Math.min(1,(key==='x'?91:66)/(high-low))+(key==='x'?50:36))
 }
 return pts
}
function compose(box,seq,paper,opts={angle,paperTone,ribbonTone}){
 const n=seq.length,points=layout(seq)
 const theta=opts.angle||0
 points.forEach((p,j)=>{
 const x=p.x-50,z=(p.y-36)/.78
 const depth=z*Math.cos(theta)+x*Math.sin(theta)
 p.x=50+x*Math.cos(theta)-z*Math.sin(theta)
 p.y=36+depth*.78
 p.w*=1+depth*.003
 p.layer=Math.round(150-Math.hypot(x,z)*1.5+depth*.8)
 })
 const old=box.querySelectorAll('img')
 box.querySelector('svg')?.remove()
 const radius=n?Math.min(42,18+Math.sqrt(n)*5):14
 let art='<svg viewBox="0 0 100 100" aria-hidden="true">'
 if(!n)art+='<circle cx="50" cy="38" r="20" stroke="#fff9" stroke-dasharray="1 2" stroke-width=".35"/><path fill="#fff9" d="M50 29Q50 38 41 38Q50 38 50 47Q50 38 59 38Q50 38 50 29"/>'
 if(paper&&n)art+='<g class="paper"><path fill="#bb826f" d="M8 41L32 20L91 41L54 80H46Z"/><path fill="#ffead5" d="M4 42L19 32L59 77L42 82Z M96 42L81 30L41 78L57 82Z"/></g>'
 points.forEach(({x,y},j)=>{
 const foot=50+(50-x)*.24+Math.sin(j*5)*2
 art+='<path stroke="'+['#425333','#687842','#313d25','#809052'][j%4]+'" stroke-width="'+Math.max(.35,1.6/Math.sqrt(1+n*.08))+'" d="M'+x+' '+y+' Q'+(x*.42+29)+' 59 '+(50+(x-50)*.08)+' 76 L'+foot+' '+(93+3*Math.sin(j))+'"/>'
 })
 if(n)for(let j=0;j<Math.min(n+2,15);j++){
 const a=(j%2?-1:1)*(32+(j*47)%120)
 art+='<g transform="translate(50 39) rotate('+a+') translate(0 -'+(radius*(.75+j%3*.065))+')"><path fill="'+(j%2?'#516645':'#33452e')+'" d="M0 13Q-9 4 0 -7Q7 6 0 13"/><path stroke="#b6bc8066" stroke-width=".4" d="M0 13V-5"/></g>'
 }
 if(paper&&n)art+='<g class="paper"><path fill="#edd0bc" d="M8 49L53 72L67 94L34 89L44 77Z"/><path fill="#fff1df" d="M92 48L42 72L36 94L63 90L55 76Z"/><path fill="#d5aa9a" d="M42 72L55 76L36 94Z"/></g>'
 if(n)art+='<g class="bow"><path fill="#933859" d="M50 76Q30 60 33 74Q34 80 50 76Q68 63 67 73Q67 80 50 76L61 94L64 91L54 76L46 76L36 90L41 92Z"/><path fill="#de8796" d="M33 73Q34 62 50 76Q33 66 33 73M50 76Q68 60 67 73Q65 67 50 76"/><rect x="47" y="74" width="6" height="4" rx="1" fill="#b85a72"/></g>'
 const tone=papers[opts.paperTone||0],tie=ribbons[opts.ribbonTone||0]
 ;['#bb826f','#ffead5','#edd0bc','#fff1df','#d5aa9a'].forEach((v,k)=>art=art.replaceAll(v,tone[k+1]))
 ;['#933859','#de8796','#b85a72'].forEach((v,k)=>art=art.replaceAll(v,tie[k+1]))
 box.insertAdjacentHTML('afterbegin',art+'</svg>')
 points.forEach(({t,x,y,w},j)=>{
 const el=old[j]||document.createElement('img')
 if(!old[j]){el.src='bloom'+t+'.webp';el.alt='';box.append(el)}
 el.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;rotate:'+((t===3||t===5)?(x-50)*.85:j*137.5)+'deg;z-index:'+points[j].layer+';'
 })
}
