const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]),esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;')
let zoom,done=[]
try{done=JSON.parse(localStorage.gridDone||'[]')}catch{}
for(let i=1;i<=26;i++)pg.add(new Option('صفحه '+fa(i),i))
function view(p){
 pg.value=p;scan.src='pages/'+p+'.webp';pdf.href='source.pdf#page='+p
 scan.style.width=zoom='100%';if(!viewer.open)viewer.showModal();pane.scrollTo(0,0)
}
const ref=p=>'<button class="ref" onclick="view('+p+')">صفحه '+fa(p)+' ↗</button>'
function go(s){if(location.hash.slice(1)==s)render();else location.hash=s}
const kind=i=>['آیین‌نامه','فصل اول','فصل دوم','بخش ضمائم'][i]||'ضمیمه '+fa(i-3)
function card([title,g],i){
 const p=g[0][1][0][0],e=g.at(-1)[1].at(-1)[0]
 return `<button class="card" onclick="go('${i}')"><b>${done.includes(i)?'✓':i>3?fa(i-3):['◎','Aa','§','☷'][i]}</b><span><small>${kind(i)} · صفحه ${fa(p)}${p==e?'':' تا '+fa(e)}</small>${title}</span> ←</button>`
}
function render(){
 let [id,mode,k]=location.hash.slice(1).split('/'),i=+id
 scrollTo(0,0)
 if(!id||!sections[i]){
 app.innerHTML=`<section class="hero"><small>روزنامه رسمی　 /　 شماره ۲۱۰۰۶　 ·　 ۱۳۹۶/۲/۴</small><h1>آیین‌نامه ایمنی در عملیات<br>انتقال نیروی برق</h1><button class="mint" onclick="go('${Math.max(0,sections.findIndex((_,j)=>!done.includes(j)))}')">${done.length?'ادامه':'شروع'} مطالعه　←</button> <a href="source.pdf" download>دریافت PDF ↓</a></section>
 <div class="bar"><h2>فهرست مطالعه</h2><small>${fa(done.length)} از ۱۹ بخش</small><div class="line"><div style="width:${100*done.length/19}%"></div></div></div><div class="cards">${sections.map(card).slice(0,4).join('')}</div><h2>ضمائم</h2><div class="cards">${sections.map(card).slice(4).join('')}</div>`;return}
 let [title,g]=sections[i],map=mode=='map'
 app.innerHTML=`<div class="bar"><button onclick="go('')">→ فهرست مطالعه</button><small>${kind(i)}</small></div><h2>${title}</h2><div class="bar"><button class="${map?'':'sel'}" onclick="go('${i}')">متن</button><button class="${map?'sel':''}" onclick="go('${i}/map')">نقشه ذهنی</button><button onclick="view(${g[0][1][0][0]})">اصل صفحه ↗</button><button class="dark" id="mark">${done.includes(i)?'✓ مطالعه شد':'ثبت مطالعه'}</button></div>`
 mark.onclick=()=>{done=done.includes(i)?done.filter(j=>j!=i):[...done,i];try{localStorage.gridDone=JSON.stringify(done)}catch{}render()}
 if(map){
 let pages={}
 g.forEach(([h,a],j)=>{let p=a[0][0];(pages[p]??=[]).push(`<button onclick="go('${i}/text/${j}')">${esc(fa(h))}${h.startsWith('صفحه')||i==2?'<small>'+esc(a[0][1].slice(0,54))+'…</small>':''}</button>`)})
 app.insertAdjacentHTML('beforeend','<section class="map"><button class="dark" onclick="go(\''+i+'\')">'+title+'</button>'+Object.entries(pages).map(([p,b])=>`<details ${Object.keys(pages).length<4||p==g[0][1][0][0]?'open':''}><summary>صفحه ${fa(p)}</summary><div class="tree"><span class="root">${kind(i)}</span><div>${b.join('')}</div></div></details>`).join('')+'</section>')
 }else{
 app.insertAdjacentHTML('beforeend','<small>متن استخراج‌شده است. برای کنترل اعداد، ترتیب ستون‌ها و تصاویر، شماره صفحه را باز کنید.</small>'+g.map(([h,a],j)=>`<article id="g${j}" class="${j==k?'lit':''}"><h3>${esc(fa(h))}</h3>${a.map(([p,t])=>'<p>'+esc(t)+' '+ref(p)+'</p>').join('')}</article>`).join(''))
 document.getElementById('g'+k)?.scrollIntoView()
 }
 app.insertAdjacentHTML('beforeend',`<div class="bar"><button onclick="go('')">فهرست مطالعه</button>${i<18?'<button class="dark" onclick="go(\''+(i+1)+'\')">بخش بعدی ←</button>':''}</div>`)
}
onhashchange=render;render()
const norm=t=>fa(t).normalize('NFKC').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[ـ\u200c]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().toLowerCase()
const corpus=sections.flatMap(([title,g],i)=>g.flatMap(([h,a],j)=>a.map(([p,t],r)=>({p,t,i,j,n:norm(t),head:r?'':norm(h)}))))
function ask(v){
 const words=norm(v).split(' ').filter(w=>w&&!('چیست چیه کدام که و است هستند آیا در از به را چه می باشد برای با مورد درباره توضیح بده کیست چیستند چگونه چرا باید کرد کنم دارد کن بگو متن بکنید'.split(' ').includes(w)))
 let s=words.join(' '),results=[]
 if(s)for(let a of corpus){
 let n=a.n.replaceAll(' ',''),x=s.replaceAll(' ','')
 if(/^ماده[۰-۹]+$/.test(x)&&a.head.replaceAll(' ','')!==x)continue
 if(!n.includes(x)&&!words.every(w=>a.n.includes(w)))continue
 results.push({...a,score:100*(a.head.replaceAll(' ','')===x)+30*n.startsWith(x)+12*n.includes(x)+5*a.head.includes(s)})
 }
 log.insertAdjacentHTML('beforeend','<b>'+esc(v)+'</b>'+(results.sort((a,b)=>b.score-a.score).slice(0,4).map(a=>`<p>${esc(a.t)}<br>${ref(a.p)} <button onclick="chat.close();go('${a.i}/text/${a.j}')">متن کامل ←</button></p>`).join('')||'<p>عبارت مرتبطی در متن پیدا نشد. کلیدواژه دیگری را امتحان کنید.</p>'))
 log.lastElementChild.parentNode.querySelector('b:last-of-type').scrollIntoView({block:'start'});q.value=''
}
document.querySelector('form').onsubmit=e=>{e.preventDefault();ask(q.value)}
for(let t of ['اپراتور','ماده ۵۵','کارت احتیاط']){let b=document.createElement('button');b.className='ref';b.textContent=t;b.onclick=()=>ask(t);examples.append(b)}
