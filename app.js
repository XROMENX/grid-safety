const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]),esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;')
let zoom,done=[]
try{done=JSON.parse(localStorage.gridDone||'[]')}catch{}
for(let i=1;i<=26;i++)pg.add(new Option('صفحه '+fa(i),i))
function view(p,key){
 pg.value=p;scan.src='pages/'+p+'.webp';pdf.href='source.pdf#page='+p
 sheet.style.width=zoom='100%';if(!viewer.open)viewer.showModal();pane.scrollTo(0,0);paint(p,key)
}
const ref=(p,key)=>'<button class="ref" onclick="view('+p+',&quot;'+key+'&quot;)">صفحه '+fa(p)+' ↗</button>'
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
 <div class="bar"><h2>فهرست مطالعه</h2><small>${fa(done.length)} از ۱۹ بخش</small><div class="line"><div style="width:${100*done.length/19}%"></div></div></div><div class="cards">${sections.map(card).slice(0,4).join('')}</div><h2>ضمائم</h2><div class="cards">${sections.map(card).slice(4).join('')}</div>`+summary();return}
 let [title,g]=sections[i],map=mode=='map'
 app.innerHTML=`<div class="bar"><button onclick="go('')">→ فهرست مطالعه</button><small>${kind(i)}</small></div><h2>${title}</h2><div class="bar"><button class="${map?'':'sel'}" onclick="go('${i}')">متن</button><button class="${map?'sel':''}" onclick="go('${i}/map')">نقشه ذهنی</button><button onclick="view(${g[0][1][0][0]})">اصل صفحه ↗</button><button class="dark" id="mark">${done.includes(i)?'✓ مطالعه شد':'ثبت مطالعه'}</button></div>`
 mark.onclick=()=>{done=done.includes(i)?done.filter(j=>j!=i):[...done,i];try{localStorage.gridDone=JSON.stringify(done)}catch{}render()}
 if(map){app.insertAdjacentHTML("beforeend",mind(i,g,title))
 }else{
 app.insertAdjacentHTML('beforeend','<small>متن استخراج‌شده است. برای کنترل اعداد، ترتیب ستون‌ها و تصاویر، شماره صفحه را باز کنید.</small>'+g.map(([h,a],j)=>`<article id="g${j}" class="${j==k?'lit':''}"><h3>${esc(fa(h))}</h3>${a.map(([p,t,r],z)=>'<p>'+esc(t)+' '+ref(p,[i,j,z].join("-"))+'</p>').join('')}</article>`).join(''))
 document.getElementById('g'+k)?.scrollIntoView()
 let z=location.hash.split("/")[3],el=document.getElementById("g"+k)?.querySelectorAll("p")[+z];if(el){el.classList.add("hit");el.scrollIntoView({block:"center"})}
 }
 if(i===18||i===2)app.insertAdjacentHTML("beforeend",summary())
 app.insertAdjacentHTML('beforeend',`<div class="bar"><button onclick="go('')">فهرست مطالعه</button>${i<18?'<button class="dark" onclick="go(\''+(i+1)+'\')">بخش بعدی ←</button>':''}</div>`)
}
const norm=t=>fa(t).normalize('NFKC').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[ـ\u200c]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().toLowerCase()
const corpus=sections.flatMap(([title,g],i)=>g.flatMap(([h,a],j)=>a.map(([p,t],r)=>({p,t,i,j,n:norm(t),head:r?'':norm(h)}))))
function paint(p,key){
 const rows=boxes[key]||[]
 ink.innerHTML=rows.map(([x,y,r])=>`<i style="right:${(842-r)/8.42}%;top:${y/11.91}%;width:${(r-x)/8.42}%;height:1.36%"></i>`).join('')
 warn.textContent=rows.length&&p>=11?'در فرم‌ها و جدول‌ها محل رنگی تقریبی است.':''
 if(!rows.length)return
 sheet.style.width=zoom=pane.clientWidth<700?'220%':'150%'
 scan.decode().then(()=>{if(pg.value!=p)return
 let [x,y,r]=rows[0];pane.scrollTop=y/1191*sheet.offsetHeight-65
 pane.scrollLeft=(x+r)/1684*sheet.offsetWidth-sheet.offsetWidth+pane.clientWidth/2})
}
const articles=sections[2][1],groups=[[],[],[]]
articles.forEach(([h,a],j)=>{
 if(!j)return
 const t=a.map(x=>x[1]).join(' ').replace(/[ـ\s]/g,'')
 let m=/مجری|دارنده(فرم)?(ضمانتنامه|کارت)/.test(t),b=/اپراتور|مسئول(ان)?بهرهبرداری|صادرکننده/.test(t)
 if(m||b)groups[m&&b?2:m?0:1].push(j)
})
const names=['مجری انجام کار','مسئول بهره‌برداری','مواد مشترک']
function summary(){
 return '<section class="summary" id="review"><h2>جمع‌بندی بر اساس نقش</h2><small>بر پایهٔ اشارهٔ صریح در متن ماده و تبصره‌ها. برای مجری، دارندهٔ ضمانت‌نامه یا کارت و برای مسئول بهره‌برداری، اپراتور یا صادرکننده هم در نظر گرفته شده‌اند. اشاره به هر دو نقش به معنی یکسان بودن وظایف نیست. مواد عمومی بدون نام نقش در فصل دوم هستند.</small>'+groups.map((ids,n)=>`<h3>${names[n]} · ${fa(ids.length)}</h3>${ids.map(j=>`<button class="ref" onclick="go('2/text/${j}')">${articles[j][0]}</button>`).join('')}`).join('')+'</section>'
}
function mind(i,g,title){
 let branches={}
 g.forEach(([h,a],j)=>{
 let t=a.map(x=>x[1]).join(' '),label=h.startsWith('صفحه')?fa(h):h
 let cat=i===1?(j<8?'شبکه و مدارها':j<12?'عملیات':j<23?'افراد و مسئولیت‌ها':j<35?'تجهیزات و آزمایش':j<53?'فرم‌ها و ضمانت‌نامه':'کارت‌ها'):i===2?(j<12?'ایمن‌سازی':j<18?'کارت احتیاط':j<44?'کارت حفاظت شخصی':j<47?'کارت حفاظت دستگاه':j<53?'اجازه کار و آزمایش':j<60?'صدور و لغو ضمانت‌نامه':j<80?'ضمانت‌نامه‌ها':'مسئولیت‌ها و فرم‌ها'):label
 if(i<1||i>2){
 a.forEach(([p,v],z)=>{(branches[cat]??=[]).push(`<button class="leaf" onclick="jump(${i},${j},${z})">${esc(v.slice(0,62))}${v.length>62?'…':''}<small>صفحه ${fa(p)}</small></button>`)})
 }else if(j)(branches[cat]??=[]).push(`<button class="leaf" onclick="go('${i}/text/${j}')">${esc(label)}<small>${esc(t.slice(h.length+1,h.length+70))}…</small></button>`)
 })
 return '<section class="map"><b class="hub">'+title+'</b><div class="branches">'+Object.entries(branches).map(([name,nodes])=>`<div class="branch"><details open><summary>${esc(name)}</summary><div class="twig">${nodes.join('')}</div></details></div>`).join('')+'</div></section>'
}
function jump(i,j,z){chat.close();go(i+'/text/'+j+'/'+z)}
const compact=t=>norm(t).replaceAll(' ','')
const index=sections.flatMap(([,g],i)=>g.flatMap(([h,a],j)=>a.map(([p,t],z)=>({i,j,z,p,t,h,n:compact(t),topic:compact(h+' '+a[0][1].slice(0,100))}))))
function answer(v){
 const raw=norm(v),s=compact(v),num=s.match(/ماده([۰-۹]+)/)
 let role=/مجری|دارندهضمانت/.test(s)?0:/بهرهبردار|اپراتور/.test(s)?1:-1
 if(!num&&/مشترک|کداممواد|چهموادی|کدومماده/.test(s)&&(/مشترک/.test(s)||role>=0)){
 let ids=/مشترک/.test(s)?groups[2]:groups[role].concat(groups[2]).sort((a,b)=>a-b)
 return ids.map(j=>`<button class="ref" onclick="jump(2,${j},0)">${articles[j][0]}</button>`).join('')
 }
 let duty=/وظیف|وظایف|مسئولیت|موظف|چیکار|چهکار/.test(s),def=/کیست|چیست|کیه|چیه|تعریف|یعنی/.test(s)
 let words=raw.replace(/مسئولیت هایی|مسئولیتهایی|مسئولیت های/g,"مسئولیت").replace(/بهره\s*بردار[ی]?/g,'بهرهبردار').replace(/ضمانت\s*نامه/g,'ضمانتنامه').split(' ').filter(w=>w.length>1&&!('در به از چه که یک است هست شوند می باشد باید کند دارد را برای چطور چگونه کدام چه کسی کی چه زمانی آیا با یا اگر چی چیه کیه کیست چیست یعنی تعریف بگو بده توضیح مورد درباره کارهای انجام وظایفی وظایف وظیفه مسئولیت های مسئولیتهای دارد بر طبق متن این آیین نامه ماده چیکار کنه باشه چه مواردی شرایط چند کجا میشه شود میکند کرد').split(' ').includes(w)&&!/^\p{N}+$/u.test(w))
 let hits=[]
 for(let a of index){
 let {i,j,z,n,topic,h}=a
 if(num){if(i==2&&compact(h)==num[0])hits.push([100-z,a]);continue}
 if(duty&&role===1&&i!==2)continue
 let direct=duty&&role===0&&i===2&&(j===56||j===81)&&words.every(w=>['مجری','کار','دارنده','ضمانتنامه'].includes(w))
 if(duty&&role===1&&words.every(w=>["مسئول","اپراتور","بهرهبردار"].includes(w))&&i===2&&/(مسئول(ان)?بهرهبرداری|اپراتور).*?(باید|موظف)/.test(n))direct=true
 let matches=words.filter(w=>n.includes(w)||topic.includes(w))
 if(!direct&&(!words.length||matches.length<Math.ceil(words.length*.75)))continue
 let score=matches.reduce((r,w)=>r+(n.includes(w)?5:1)+(compact(h).includes(w)?3:0),0)
 if(direct)score+=90+(j===81?4:0)
 if(i==1&&def&&!duty)score+=20
 if(compact(h)==words.join(''))score+=duty?0:30
 if(duty&&i==2&&/باید|موظف|مسئول/.test(n))score+=9
 if(/چهکسی|کیباید/.test(s)&&/مسئول|مجری|اپراتور/.test(n))score+=5
 if(/چند|مدت/.test(s)&&/[۰-۹]|ساعت|روز/.test(n.replace(/^ماده[۰-۹]+/,'')))score+=8
 if(/ابطال|لغو/.test(s)&&/ابطال|لغو/.test(n))score+=9
 if(i===3)score-=20
 hits.push([score,a])
 }
 let top=hits.sort((a,b)=>b[0]-a[0])[0]
 if(!top)return '<p>پاسخی در سند پیدا نشد. نام کارت، نقش یا شمارهٔ ماده را بنویسید.</p>'
 let used=new Set(),out=''
 for(let [score,a] of hits){
 let {i,j,z,h}=a,id=i+'-'+j
 if(used.has(id)||used.size>=3||score<top[0]-7)continue
 used.add(id)
 let parts=sections[i][1][j][1],all=num||parts[z][1].endsWith(':')||duty&&j===56
 out+='<p><strong>'+esc(i===2?h:sections[i][0])+'</strong><br>'+parts.map(([p,t],k)=>all||k===z?esc(t)+' '+ref(p,id+'-'+k):'').filter(Boolean).join('\n')+`<br><button onclick="jump(${i},${j},${z})">مشاهده در متن ←</button></p>`
 }
 return out
}
function ask(v){
 let item=document.createElement('div')
 item.innerHTML='<b>'+esc(v)+'</b>'+answer(v)
 log.append(item);log.scrollTop=item.offsetTop-log.offsetTop;q.value=''
}
document.querySelector('form').onsubmit=e=>{e.preventDefault();ask(q.value)}
for(let t of ['مجری چه وظایفی دارد؟','مواد مشترک کدامند؟','اپراتور کیست؟']){let b=document.createElement('button');b.className='ref';b.textContent=t;b.onclick=()=>ask(t);examples.append(b)}
onhashchange=render;render()
