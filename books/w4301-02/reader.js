const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='grid-safety:w4301-02:v1:done';let done=[];try{done=JSON.parse(localStorage.getItem(key)||'[]')}catch{};let zoom=100;
const block=(i,j)=>sections[i][1][j][1][0];const ref=(p,i,j)=>`<button class="ref" onclick="view(${p},'${i}-${j}-0')">PDF ${fa(p)} · ${p===1?'جلد':'ص. سند '+fa(p-1)}</button>`;const link=(i,j)=>`<a class="ref" onclick="if(chat.open)chat.close()" href="#${i}/text/${j}/0">نکته مرتبط</a>`;
function view(p,id){if(!Number.isInteger(p)||p<1||p>13)return;pg.value=p;scan.src=`pages/${p}.webp`;canvasPage.style.width='100%';zoom=100;sourceNote.textContent=p===1?'جلد و کنترل سند — تصویر اصلی':'صفحه '+fa(p)+' فایل PDF / صفحه '+fa(p-1)+' از متن شماره‌گذاری‌شده';if(!viewer.open)viewer.showModal();pane.scrollTop=0;pane.scrollLeft=0;
 const row=boxes[id]?.[0];band.hidden=!row
 if(row){const [x,y,r]=row;band.style.cssText='left:'+x/14.88+'%;top:'+y/21.05+'%;width:'+(r-x)/14.88+'%;height:'+(ends[id]-y)/21.05+'%'
 sourceNote.textContent+=' · محدودهٔ تقریبی بند مرتبط'
 scan.decode().then(()=>{if(+pg.value===p)pane.scrollTop=band.offsetTop-70})}
}
function setZoom(d){zoom=Math.max(100,Math.min(400,zoom+d));canvasPage.style.width=zoom+'%'}
for(let p=1;p<=13;p++){let o=document.createElement('option');o.value=p;o.textContent='صفحه PDF '+fa(p);pg.append(o)}
function mark(i){if(done.includes(i))done=done.filter(x=>x!==i);else done.push(i);try{localStorage.setItem(key,JSON.stringify(done))}catch{};render()}
const norm=s=>String(s).toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[۰-۹]/g,x=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(x)).replace(/[٠-٩]/g,x=>'٠١٢٣٤٥٦٧٨٩'.indexOf(x)).replace(/\u200c/g,' ').replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
const stop=new Set('چه چیست کیست کدام چگونه چطور باید دارد است از به در برای با و را که این آن می شود شوند بود شده شود بر طبق سند آیا چه کسی کسی وظیفه وظایف مسئولیت چه چیزی کجا'.split(' '));const tokens=s=>[...new Set(norm(s).split(' ').filter(x=>x.length>1&&!stop.has(x)))];
function answer(question){let qn=norm(question),qt=tokens(question);if(!qt.length)return null;let ranked=bank.map((b)=>{let [i,j,qq,a,,,,]=b;let qtok=tokens(qq),ans=tokens(sections[i][0]+' '+sections[i][1][j][0]+' '+block(i,j)[1]);let hits=qt.filter(x=>qtok.includes(x)).length;let evidence=qt.filter(x=>ans.includes(x)).length;let score=qn===norm(qq)?100:3*hits+evidence;return {b,score,hits:Math.max(hits,evidence)}}).sort((a,b)=>b.score-a.score);let best=ranked[0];if(!best||best.hits<Math.min(2,qt.length)||best.score<3)return null;let [i,j,qq,a]=best.b;return {i,j,a,qq}}
function openChat(){if(!chat.open)chat.showModal();q.focus()}function ask(question){let r=answer(question);log.insertAdjacentHTML('beforeend',`<article><b>${esc(question)}</b><p>${r?esc(r.a):'پاسخی در این سند پیدا نشد. سؤال را با نام تجهیز یا مرکز و موضوع مشخص‌تر بیان کنید.'}</p>${r?`<small>پرسش نزدیک در بانک: ${esc(r.qq)}</small><div>${link(r.i,r.j)} ${ref(block(r.i,r.j)[0],r.i,r.j)}</div>`:''}</article>`);log.scrollTop=log.scrollHeight}
askForm.onsubmit=e=>{e.preventDefault();ask(q.value);q.value=''};for(let t of ['کدام مرکز وظیفه کنترل فرکانس شبکه به‌هم‌پیوسته را دارد؟','در ایستگاه فاقد مسئول چه کسی وظایف او را انجام می‌دهد؟','در تحویل شیفت وضعیت کدام تجهیزات اهمیت دارد؟']){let b=document.createElement('button');b.textContent=t;b.onclick=()=>ask(t);examples.append(b)}
let pdfURL,loading=false
async function downloadSource(button){
 if(loading)return
 let old=button.textContent
 loading=true
 try{
 if(!pdfURL){
 const parts=[]
 window.pdfPart=data=>parts.push(Uint8Array.from(atob(data),c=>c.charCodeAt(0)))
 for(let i=0;i<65;i+=5){
 button.textContent='آماده‌سازی '+fa(Math.round(i*100/65))+'٪'
 await Promise.all(Array.from({length:5},(_,k)=>new Promise((resolve,reject)=>{
 const el=document.createElement('script')
 el.async=false;el.src='original/'+(i+k)+'.js'
 el.onload=()=>{el.remove();resolve()};el.onerror=reject;document.head.append(el)
 })))
 }
 const blob=new Blob(parts,{type:'application/pdf'})
 if(blob.size!==34826726)throw Error()
 if(crypto.subtle){
 const digest=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())
 if([...new Uint8Array(digest)].map(n=>n.toString(16).padStart(2,'0')).join('')!=='9a540d6dc6950a6060c8e84c51976a6ed8c7931fe2a776a7518b41392e2aaaae')throw Error()
 }
 pdfURL=URL.createObjectURL(blob)
 }
 const a=document.createElement('a');a.href=pdfURL;a.download='W4301-02.pdf';a.click()
 }catch{alert('دریافت فایل کامل نشد. دوباره تلاش کنید.')}
 finally{delete window.pdfPart;loading=false;button.textContent=old}
}
function excerpt(p,i,k){
 const id=i+'-'+k+'-0',y=boxes[id][0][1]
 return `<details class="original"><summary>مشاهدهٔ بند در نسخهٔ اصلی</summary><button onclick="view(${p},'${id}')" aria-label="مشاهده در صفحهٔ کامل"><svg viewBox="147 ${Math.max(0,y-8)} 1195 ${ends[id]-y+16}"><image href="pages/${p}.webp" width="1488" height="2105"/></svg></button></details>`
}
