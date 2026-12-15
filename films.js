(()=>{
 const scene=document.querySelector('.journey'),hero=scene.querySelector('.hero')
 const sunset=document.querySelector('#sunFilm'),night=document.querySelector('#nightFilm'),canvas=document.querySelector('#scrollFilm')
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData)return
 let current=0,target=0,travel=1,lastTime=0,tick=0,visible=true,ready=false
 function loopInView(video,url){
 const observer=new IntersectionObserver(([entry])=>{
 if(video===sunset)visible=entry.isIntersecting
 if(entry.isIntersecting){
 if(!video.hasAttribute('src')){video.muted=true;video.src=url}
 if(video!==sunset||current<11)video.play().catch(()=>{})
 }else video.pause()
 },{rootMargin:'160px'})
 observer.observe(video)
 }
 loopInView(sunset,'silk-hd.mp4');loopInView(night,'night.mp4')
 const hd=!['slow-2g','2g','3g'].includes(navigator.connection?.effectiveType) && (navigator.deviceMemory||8)>=4
 if(hd){canvas.width=1920;canvas.height=1080}
 const ctx=canvas.getContext('2d',{alpha:false})
 if(!ctx||!window.createImageBitmap)return
 const cache=new Map(),pending=new Set(),clips=[]
 function schedule(){if(!tick&&ready)tick=requestAnimationFrame(paint)}
 function fallback(){
 ready=false;canvas.style.opacity=0
 if(visible)sunset.play().catch(()=>{})
 }
 function request(i){
 if(i<0||!clips[i]||i>95||pending.has(i)||cache.has(i))return
 pending.add(i)
 createImageBitmap(clips[i]).then(bitmap=>{
 pending.delete(i)
 if(!ready){bitmap.close();return}
 cache.set(i,bitmap);schedule()
 }).catch(fallback)
 }
 function prime(i){
 for(const [k,b] of cache)if(Math.abs(k-i)>(hd?5:8)){cache.delete(k);b.close()}
 request(i);request(i+1)
 const dir=target>=current?1:-1
 for(let j=1;j<=(hd?5:6);j++){request(i+j*dir);if(j<=(hd?2:3))request(i-j*dir)}
 }
 function paint(now){
 tick=0
 if(!ready)return
 const dt=Math.max(0,Math.min(32,now-(lastTime||now-16)))
 lastTime=now
 const gap=target-current
 // Limit wheel jumps and blend adjacent frames at the display refresh rate.
 const step=Math.min(Math.abs(gap)*(1-Math.exp(-dt/130)),dt*.067)
 const next=Math.abs(gap)<.025?target:current+Math.sign(gap)*step
 const n=Math.floor(next),fraction=next-n
 prime(n)
 const a=cache.get(n),b=cache.get(n+1)
 if(!a||(fraction&&!b))return
 if(next!==current||canvas.style.opacity===''){
 ctx.globalAlpha=1;ctx.drawImage(a,0,0)
 if(fraction){ctx.globalAlpha=fraction;ctx.drawImage(b,0,0);ctx.globalAlpha=1}
 const fade=Math.min(1,next/11)
 canvas.style.opacity=fade*fade*(3-2*fade)
 current=next
 if(current>=11&&!sunset.paused)sunset.pause()
 else if(current<11&&visible&&sunset.paused)sunset.play().catch(()=>{})
 }
 if(current!==target)schedule()
 }
 function scroll(){
 const y=Math.max(0,scrollY)
 target=Math.min(95,95*y/(travel*.92))
 if(y>travel+hero.offsetHeight&&current<94)current=94.99
 schedule()
 }
 let width=0
 function measure(){
 // The address bar can change mobile viewport height during a swipe.
 if(width===innerWidth)return
 width=innerWidth
 travel=Math.round(Math.max(620,Math.min(1100,hero.offsetHeight*1.32)))
 scene.style.setProperty('--travel',travel+'px')
 scroll()
 }
 measure();scene.classList.add('active')
 addEventListener('scroll',scroll,{passive:true})
 addEventListener('resize',measure)
 async function loadSequence(){
 const parts=hd?['clouds-hd-0.bin','clouds-hd-1.bin','clouds-hd-2.bin','clouds-hd-3.bin']:['clouds.bin']
 for(const file of parts){
 const r=await fetch(file,{priority:'low'})
 if(!r.ok)throw Error()
 const buffer=await r.arrayBuffer(),view=new DataView(buffer)
 for(let pos=0;pos<buffer.byteLength;){
 const length=view.getUint32(pos,true);pos+=4
 if(!length||pos+length>view.byteLength)throw Error()
 clips.push(new Blob([new Uint8Array(buffer,pos,length)],{type:'image/webp'}));pos+=length
 }
 ready=true;scroll()
 }
 if(clips.length!==96)throw Error()
 }
 loadSequence().catch(fallback)
})()
