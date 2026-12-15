const $=s=>document.querySelector(s),quiet=matchMedia('(prefers-reduced-motion: reduce)').matches
let paperTone=0,ribbonTone=0,angle=0
const papers=[['Шампань','#bb826f','#ffead5','#edd0bc','#fff1df','#d5aa9a'],['Сирень','#836490','#c4b0d7','#ae99c7','#e4d8ee','#ae82bc'],['Румянец','#b86177','#fac9cb','#f3acbb','#ffdee1','#d28899'],['Полночь','#181427','#51465a','#312a42','#524566','#272338']]
const ribbons=[['Вишня','#933859','#de8796','#b85a72'],['Олива','#546341','#aab897','#7a9261'],['Золото','#bb883e','#ffdf9a','#dbab6e'],['Слива','#50275c','#b377ae','#874582']]
function finishes(){return (Number(wrap.value)?' · Бумага «'+papers[paperTone][0]+'»':'')+' · Лента «'+ribbons[ribbonTone][0]+'»'}
function colors(){
 palette.innerHTML=[papers,ribbons].map((set,i)=>!i&&!Number(wrap.value)?'':'<div class="row">'+(i?'Лента':'Бумага')+'<div class="swatches">'+set.map(([label,c],j)=>'<button aria-pressed="'+(j===(i?ribbonTone:paperTone))+'" title="'+label+'" aria-label="'+label+'" style="background:'+c+'" onclick="'+(i?'ribbonTone':'paperTone')+'='+j+';draw();dress()"></button>').join('')+'</div></div>').join('')
}
function dress(){
 colors()
 if(!quiet)flowers.querySelectorAll('g.paper,g.bow').forEach(el=>{
 el.style.transformOrigin='50px 76px'
 const bow=el.classList.contains('bow')
 el.animate([{transform:'scaleX(.02) rotate(-12deg)'},{transform:'scaleX(1.09)'},{transform:'none'}],{duration:570,delay:bow?270:0,fill:'backwards'})
 })
}
function rotateSetup(){
 let x
 flowers.tabIndex=0
 flowers.onpointerdown=e=>{flowers.setPointerCapture(e.pointerId);x=e.clientX}
 flowers.onpointermove=e=>{if(x==null)return;angle+=(e.clientX-x)*.014;x=e.clientX;draw()}
 flowers.onlostpointercapture=()=>x=null
 flowers.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){angle+=e.key==='ArrowLeft'?-.3:.3;draw()}}
 flowers.ondragstart=()=>false
}
function fly(i){
 if(quiet)return
 const from=stems.querySelectorAll('img')[i].getBoundingClientRect(),to=flowers.getBoundingClientRect(),el=flowers.lastElementChild
 const dx=from.x+from.width/2-to.x-to.width*parseFloat(el.style.left)/100,dy=from.y+from.height/2-to.y-to.height*parseFloat(el.style.top)/100
 const clone=el.cloneNode()
 clone.style.cssText='position:fixed;pointer-events:none;z-index:999;top:'+from.top+'px;left:'+from.left+'px;width:'+from.width+'px'

 const layer=document.createElement('div')
 layer.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:999'
 layer.append(clone);modal.append(layer)
 clone.animate([{transform:'none'},{transform:'translate('+(-dx/2)+'px,'+(-dy/2-55)+'px) scale(1.5)'},{transform:'translate('+(-dx)+'px,'+(-dy)+'px) scale(1.7)',opacity:0}],{duration:490,easing:'ease-in-out'}).onfinish=()=>layer.remove()
 el.animate([{opacity:0},{opacity:0,offset:.55},{opacity:1}],520)
}
const moods=[['Я тебя люблю','#691630',1,[1,7,5],'candle'],['Я скучаю','#443361','night',[2,6,5],'meteor'],['Прости меня','#756875',4,[4,2,6],'fog'],['Ты моё счастье','#ae4f42','sky',[8,0,3],'dawn'],['Просто так','#44593d',3,[3,4,0],'wing']]
function mood(k){
 const [,color,scene,ids,kind]=moods[k]
 feel.style.backgroundColor=color;feel.style.setProperty('--scene','url('+scene+'.webp)')
 feelings.innerHTML=moods.map(([t],i)=>'<button class="'+(k===i?'chosen':'')+'" onclick="mood('+i+')">'+t+'</button>').join('')
 picks.innerHTML=ids.map(i=>'<button class="reveal" onclick="detail('+i+')">'+img(i)+names[i]+'<small>'+money(goods[i].price)+'</small></button>').join('')
 $('#atmos').className=kind
}
feel.insertAdjacentHTML('afterbegin','<div id="atmos"><i></i><i></i><i></i></div><img class="floating" style="top:-7%;left:-6%" src="bloom0.webp" alt=""><img class="floating" style="bottom:-7%;right:-6%" src="bloom5.webp" alt="">')
mood(0)
function revealGarden(){
 show('Тайный сад','<p>Три букета, которые открываются при лунном свете.</p>'+['Лунное затмение','Полночь в Париже','Сон Венеры'].map((t,j)=>'<button class="line" onclick="builder('+(j+9)+')"><img src="bloom'+[1,2,5][j]+'.webp"><span class="grow">'+t+'</span><small>'+money(sum(recipes[9+j]))+'</small></button>').join('')+'<p>Выберите композицию, чтобы примерить ленту и упаковку.</p>')
 modal.classList.add('secret')
}
recipes.push([0,9,2,0,3],[0,0,5,0,7,1],[5,0,0,0,4,2])
if(!quiet){
 const hero=$('.hero')
 hero.insertAdjacentHTML('afterbegin','<div></div>')
 $('.shade').insertAdjacentHTML('afterend','<div class="mist"></div><svg class="silk" viewBox="0 0 500 240"><defs><linearGradient id="veil" x2="0" y2="1"><stop stop-color="#ffe4d899"/><stop offset=".6" stop-color="#ffb5a411"/><stop offset="1" stop-color="#ffddcc77"/></linearGradient></defs><path fill="url(#veil)"><animate attributeName="d" dur="8s" repeatCount="indefinite" values="M0 0Q180 180 500 40L500 130Q180 210 0 0Z;M0 0Q200 100 500 120L500 165Q190 160 0 0Z;M0 0Q180 180 500 40L500 130Q180 210 0 0Z"/></path></svg>')
 for(let j=0;j<11;j++)$('.mist').insertAdjacentHTML('afterend','<i class="petal" style="top:0;left:'+((j*37)%99)+'%;animation-delay:-'+j*1.17+'s;scale:'+(j%3*.24+.42)+'"></i>')
 let last=0
 document.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||e.timeStamp-last<48)return
 last=e.timeStamp
 $('.mist').style.translate=(e.clientX/innerWidth-.5)*68+'px'
 hero.querySelectorAll('.petal').forEach((el,j)=>{el.style.translate=(e.clientX/innerWidth-.5)*(j+1)*6+'px'})
 const p=document.createElement('i');p.className='dust';p.style.left=e.clientX+'px';p.style.top=e.clientY+'px';document.body.append(p)
 p.animate([{opacity:.95},{opacity:0,transform:'translate('+Math.random()*18+'px,28px) scale(0)'}],740).onfinish=()=>p.remove()
 })
}
let audioCtx,timer,step=0
async function music(){
 if(timer){clearInterval(timer);timer=null;audioCtx.close();sound.ariaPressed='false';sound.ariaLabel='Включить музыку';return}
 const a=audioCtx=new AudioContext()
 await a.resume()
 sound.ariaPressed='true';sound.ariaLabel='Выключить музыку'
 const noise=a.createBuffer(1,a.sampleRate*3,a.sampleRate),data=noise.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()-.5
 const source=a.createBufferSource(),filter=a.createBiquadFilter(),wind=a.createGain()
 source.buffer=noise;source.loop=true;source.connect(filter).connect(wind).connect(a.destination);wind.gain.value=.032;source.start()
 function play(){
 const dark=scrollY>$('.hero').offsetHeight,notes=dark?[50,57,65,69,72,65,57,64,46,53,62,69,65,60,57,53]:[53,60,67,69,72,67,60,64,48,55,64,67,72,64,62,55]
 filter.frequency.setTargetAtTime((dark?430:970)+Math.sin(step*.5)*210,a.currentTime,.5)
 const f=440*2**((notes[step++%16]-69)/12)
 for(let h of [1,2,3.01]){
 const o=a.createOscillator(),g=a.createGain(),t=a.currentTime
 o.frequency.value=f*h;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.07/(h*h),t+.035);g.gain.exponentialRampToValueAtTime(.0001,t+3.4/h)
 o.connect(g).connect(a.destination);o.start();o.stop(t+3.5)
 }}
 play();timer=setInterval(play,680)
}
function filmOverlay(name,done,parent=document.body){
 if(document.getElementById('opening'))return
 const layer=document.createElement('div')
 layer.id='opening'
 layer.innerHTML='<video muted playsinline preload="auto" poster="'+name+'-still.webp" src="'+name+'.mp4"></video><span class="logo">Lunéa<sup>✦</sup></span><button>Пропустить →</button>'
 layer.className=name
 parent.append(layer)
 const film=layer.firstChild
 film.muted=true
 let closed=false
 const stop=e=>{if(e.key==='Escape'){e.preventDefault();end()}}
 const limit=setTimeout(end,8000)
 function end(){
 if(closed)return
 closed=true
 clearTimeout(limit)
 removeEventListener('keydown',stop,true)
 film.pause();layer.style.opacity=0;layer.style.pointerEvents='none'
 setTimeout(()=>layer.remove(),560)
 if(done)done()
 }
 layer.lastChild.onclick=end
 addEventListener('keydown',stop,true)
 film.onended=end;film.onerror=end
 film.play().catch(end)
}
function opening(){filmOverlay('peony-hd')}
function secret(){if(quiet)revealGarden();else filmOverlay('arch',revealGarden)}
let letterData
async function standaloneLetter(){
 if(quiet)return ''
 try{
 if(!letterData){
 const response=await fetch('letter.mp4')
 if(!response.ok)return ''
 const blob=await response.blob()
 letterData=await new Promise((ok,no)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=no;reader.readAsDataURL(blob)})
 }
 return '<video autoplay muted playsinline controls style="display:block;width:100%;margin-bottom:20px;border-radius:20px" src="'+letterData+'"></video>'
 }catch{return ''}
}
function download(url,file){
 const a=document.createElement('a');a.href=url;a.download=file;document.body.append(a);a.click();a.remove()
}
function loadImg(url){return new Promise((ok,no)=>{const a=new Image();a.onload=()=>ok(a);a.onerror=no;a.src=url})}
async function renderGift(){
 const cv=document.createElement('canvas');cv.width=cv.height=1280
 const c=cv.getContext('2d'),bg=c.createRadialGradient(640,480,60,640,600,900)
 bg.addColorStop(0,'#fff6ee');bg.addColorStop(1,'#dfadad');c.fillStyle=bg;c.fillRect(0,0,1280,1280)
 const svg=flowers.querySelector('svg').cloneNode(true)
 svg.setAttribute('xmlns','http://www.w3.org/2000/svg');svg.setAttribute('width',1280);svg.setAttribute('height',1280);svg.setAttribute('fill','none')
 const imgs=Array.from(flowers.querySelectorAll('img')).sort((a,b)=>a.style.zIndex-b.style.zIndex).map(el=>[el.src,el.style.left,el.style.top,el.style.width,el.style.rotate])
 c.drawImage(await loadImg('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.outerHTML)),0,0)
 const assets=new Map()
 for(const [src,x,y,w,a] of imgs){
 if(!assets.has(src))assets.set(src,await loadImg(src))
 const size=parseFloat(w)*12.8
 c.save();c.translate(parseFloat(x)*12.8,parseFloat(y)*12.8);c.rotate(parseFloat(a)*Math.PI/180);c.shadowColor='#46112655';c.shadowBlur=10;c.shadowOffsetY=8;c.drawImage(assets.get(src),-size/2,-size/2,size,size);c.restore()
 }
 c.font='50px CG,serif';c.fillStyle='#521b32';c.fillText('Lunéa ✦',50,1210)
 return cv.toDataURL()
}
async function picture(){
 if(!order.length)return alert('Сначала добавьте цветы')
 try{download(await renderGift(),'Lunea.png')}catch{alert('Не удалось собрать картинку. Попробуйте ещё раз.')}
}
const shareLayer=document.createElement('dialog');shareLayer.id='shareLayer';document.body.append(shareLayer)
let payload,mediaPhoto='',mediaAudio=''
const titleGift='Кажется, кто-то мечтает об этих цветах…'
function shareGift(){
 if(!order.length)return alert('Добавьте хотя бы один цветок')
 payload=[order.join(''),+!!Number(wrap.value),paperTone,ribbonTone,Math.round(angle*100)%628,note.value]
 mediaPhoto=mediaAudio=''
 const link=location.origin+location.pathname+'#gift='+btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(payload)))).replaceAll('/','_').replaceAll('+','-')
 shareLayer.innerHTML=`<button class="round close" onclick="shareLayer.close()">×</button><h2>Подари мне букет</h2><p>Ссылка и QR-код содержат состав и текст открытки. Открыть их смогут только те, у кого есть доступ к сайту.</p><canvas id="qr"></canvas><input id="giftUrl" readonly aria-label="Ссылка на букет"><div class="actions"><button onclick="copyGift(this)">Скопировать ссылку</button><button onclick="download(qr.toDataURL(),'Lunea-QR.png')">Скачать QR</button></div><h3>Открытка для отправки</h3><p>Файл HTML откроется без входа. Фото и аудио останутся только в файле. До 10 МБ на вложение.</p><label>Фотография<input type="file" accept="image/jpeg,image/png,image/webp" onchange="attachFile(this,true)"></label><label>Голосовое поздравление<input type="file" accept="audio/*" onchange="attachFile(this,false)"></label><button id="recordVoice" onclick="voice(this)">◉　Записать голос</button><div id="listen"></div><button class="pill" id="sendFile" onclick="exportCard()">Скачать открытку</button><button class="pill" onclick="previewCard()">Посмотреть открытку</button>`
 shareLayer.showModal();giftUrl.value=link
 const code=new LuneaQR(0,1);code.addData(link);code.make()
 const pixels=code.getModuleCount(),c=qr.getContext('2d')
 qr.width=qr.height=(pixels+8)*6;c.fillStyle='#fff';c.fillRect(0,0,qr.width,qr.height);c.fillStyle='#32152b'
 for(let i=0;i<pixels;i++)for(let j=0;j<pixels;j++)if(code.isDark(i,j))c.fillRect((j+4)*6,(i+4)*6,6,6)
}
async function copyGift(btn){try{await navigator.clipboard.writeText(giftUrl.value);btn.innerText='Ссылка скопирована'}catch{giftUrl.select();btn.innerText='Скопируйте выделенный адрес'}}
function attachFile(input,photo){
 const f=input.files[0]
 if(photo)mediaPhoto='';else {mediaAudio='';listen.innerHTML=''}
 if(!f)return
 if(f.size>10485760||!(photo?/^image\/(png|jpeg|webp)$/:/^audio\/[a-z0-9.+-]+$/i).test(f.type)){input.value='';return alert('Выберите подходящий файл до 10 МБ')}
 const r=new FileReader()
 input.disabled=true
 r.onload=()=>{if(input.isConnected){if(photo)mediaPhoto=r.result;else mediaAudio=r.result}}
 r.onloadend=()=>input.disabled=false;r.readAsDataURL(f)
}
async function cardHtml(){
 if(recording){alert('Завершите запись');return}
 if(shareLayer.querySelector('input:disabled')){alert('Вложение ещё загружается');return}
 const portrait=await renderGift(),introClip=await standaloneLetter()
 return '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lunéa</title><style>body{background:radial-gradient(#69364e,#17152d);color:#fff3e7;text-align:center;padding:32px 5%;font:21px Georgia;overflow-wrap:anywhere}main{max-width:530px;margin:auto;animation:open 1.5s}img{width:85%;border-radius:48% 48% 16px 16px;margin:12px auto;display:block}p{white-space:pre-wrap;font:italic 27px Georgia}audio{max-width:100%}@keyframes open{from{opacity:0;transform:translateY(60px)}}</style><main>'+introClip+'✦　Lunéa　✦<h2>'+titleGift+'</h2><img src="'+portrait+'"><p>'+esc(payload[5])+'</p>'+esc(desc(mix)+finishes())+(mediaPhoto?'<img src="'+mediaPhoto+'">':'')+(mediaAudio?'<audio controls src="'+mediaAudio+'"></audio>':'')+'</main>'
}
async function exportCard(){const html=await cardHtml();if(!html)return;const url=URL.createObjectURL(new Blob([html],{type:'text/html'}));download(url,'Lunea-card.html');setTimeout(()=>URL.revokeObjectURL(url),20000)}
async function previewCard(){const html=await cardHtml();if(!html)return;const frame=document.createElement('iframe');frame.setAttribute('sandbox','');frame.style.cssText='width:100%;height:62vh;border:0;margin-top:12px';frame.srcdoc=html;shareLayer.querySelector('iframe')?.remove();shareLayer.append(frame);frame.scrollIntoView()}
function receive(){
 if(!location.hash.startsWith('#gift='))return
 try{
 const [seq,p,pt,rt,a,msg]=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(location.hash.slice(6).replaceAll('_','/').replaceAll('-','+')),x=>x.charCodeAt(0))))
 if(typeof seq!=='string'||!/^[0-5]{1,594}$/.test(seq)||![0,1].includes(p)||![pt,rt].every(v=>Number.isInteger(v)&&v>=0&&v<4)||!Number.isInteger(a)||Math.abs(a)>628||typeof msg!=='string'||msg.length>180)throw Error()
 const amounts=prices.map((_,j)=>seq.split(j).length-1)
 if(Math.max(...amounts)>99)throw Error()
 builder();mix=amounts;order=Array.from(seq,Number);wrap.value=p?'350':'0';paperTone=pt;ribbonTone=rt;angle=a/100;note.value=msg;refresh();colors()
 $('.controls h2').innerText=titleGift
 const front=document.createElement('div')
 front.className='envelope'
 front.innerHTML='<div class="eyebrow">LUNÉA　✦　ДЛЯ ВАС</div><h2>'+titleGift+'</h2>'+mini(bouquet())+'<p></p><button class="pill">Посмотреть букет →</button>'
 front.querySelector('p').textContent=msg
 front.querySelector('button').onclick=()=>front.remove()
 content.append(front)
 if(!quiet)filmOverlay('letter',null,modal)
 if(msg){const el=document.createElement('p');el.innerText=msg;el.style.overflowWrap='anywhere';$('.options').prepend(el)}
 }catch{show('Ссылка повреждена','Попросите прислать новую открытку.')}
}
addEventListener('hashchange',receive)
if(location.hash.startsWith('#gift='))receive()
else if(!quiet&&!location.hash&&!sessionStorage.luneaIntro){sessionStorage.luneaIntro='1';opening()}
let recording
shareLayer.addEventListener('close',()=>{if(recording?.state==='recording')recording.stop()})
async function voice(btn){
 if(recording){if(recording.state==='recording')recording.stop();return}
 btn.disabled=true
 let stream
 try{
 stream=await navigator.mediaDevices.getUserMedia({audio:true})
 if(!btn.isConnected||!shareLayer.open){stream.getTracks().forEach(t=>t.stop());return}
 const rec=new MediaRecorder(stream),chunks=[],input=shareLayer.querySelector('input[accept="audio/*"]')
 recording=rec;input.disabled=true
 rec.ondataavailable=e=>chunks.push(e.data)
 const limit=setTimeout(()=>{if(rec.state==='recording')rec.stop()},60000)
 rec.onstop=()=>{
 clearTimeout(limit);stream.getTracks().forEach(t=>t.stop())
 const r=new FileReader()
 r.onloadend=()=>{
 recording=null;input.disabled=false
 if(!btn.isConnected)return
 mediaAudio=r.result;input.value='';btn.innerText='◉　Записать заново'
 listen.innerHTML='<audio controls style="max-width:100%"></audio>';listen.firstChild.src=mediaAudio
 }
 r.readAsDataURL(new Blob(chunks,{type:rec.mimeType.split(';')[0]}))
 }
 rec.start();btn.innerText='■　Остановить запись · до 1 мин'
 }catch{stream?.getTracks().forEach(t=>t.stop());recording=null;btn.innerText='Микрофон недоступен. Выберите аудиофайл выше.'}
 finally{btn.disabled=false}
}
