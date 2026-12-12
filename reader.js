// Register additional standalone readers with their own relative URL and cover.
const books=[{title:'آیین‌نامه ایمنی در عملیات انتقال نیروی برق',type:'آیین‌نامه',edition:'روزنامه رسمی · شماره ۲۱۰۰۶',url:'#book',cover:'sky.svg',count:26},{title:'دستورالعمل‌های ثابت بهره‌برداری شبکهٔ انتقال و فوق‌توزیع یزد',type:'دستورالعمل',edition:'W4301 · بازنگری ۰۲',count:13,cover:'books/w4301-02/cover.svg',url:'books/w4301-02/index.html#book'}]
function library(){
 app.innerHTML=`<section class="library"><small>کتابخانهٔ تخصصی برق</small><h1>کتابخانهٔ اسناد</h1><input type="search" id="findBook" placeholder="جست‌وجو در عنوان اسناد…" aria-label="جست‌وجوی کتاب"></section><div class="bar"><h2>اسناد آموزشی</h2><small id="found"></small></div><div id="shelf"></div>`
 function list(){
 const items=books.filter(b=>compact(b.title).includes(compact(findBook.value)))
 found.textContent=fa(items.length)+' سند'
 shelf.innerHTML=items.map(b=>`<a href="${b.url}" class="book"><div style="background-image:url(${b.cover})"><small>${esc(b.type)}</small><h2>${esc(b.title)}</h2></div><small>${b.edition} · ${fa(b.count)} صفحه</small><b>باز کردن کتاب ←</b></a>`).join('')||'سندی با این عنوان پیدا نشد.'
 }
 findBook.oninput=list;list()
}
// Insert original facsimiles immediately after the associated instructions.
const insertions={'4-3-3':[0],'4-3-9':[1],'4-4-9':[2],'5-3-2':[3],'6-4-3':[4],'7-3-2':[5],'7-4-2':[6],'8-4-5':[7],'8-5-4':[8],'9-3-1':[9],'10-3-2':[10,11,12],'11-3-3':[13,14,15],'12-2-10':[16,17],'13-end':[18,19,20],'14-2-6':[21],'15-5-1':[22,23],'16-end':[24,25],'17-4-0':[26],'17-6-0':[27],'17-8-0':[28],'18-1-0':[29]}
const stop={5:[3,3],6:[4,3],7:[3,2],9:[3,1],10:[3,2],11:[3,3],12:[2,10],13:[2,999],14:[2,6],15:[5,1],16:[1,999]}
function cleanBody(i,j,k,t){
 if(i<4)return t
 if(i===4&&j===3){if(k>3&&k<8)return '';if(k===8)return t.slice(t.indexOf('شرایط نصب'))}
 if(i===8&&j===4&&k>=6&&k<=10)return ''
 if(i===5&&j===3&&k===3)return t.slice(t.indexOf('تذکر'))
 if(i===5&&j===3&&k===4)return t
 let lim=stop[i]
 if(lim&&(j>lim[0]&&!(i===7&&j===4)||j===lim[0]&&k>lim[1]))return ''
 if(i>=17&&t.includes('پرس پلاستیکی شود.'))return t.split('پرس پلاستیکی شود.')[0]+'پرس پلاستیکی شود.'
 return t.split(/(?:شماره\s*:\s*(?:کد\s*:\s*)?)?وزارت نیرو/)[0].replace(/شکل شماره \(\)[۰-۹]/g,'').trim()
}
function plate(n){
 let [p,right,y,end]=plates[n],x=right?425:104,w=right?314:313
 if(n>=26){x=right?477:164;w=196}
 let label=[1,2,6,8].includes(n)?'شکل':n>=26||[0,4,7].includes(n)?'کارت':'فرم'
 return `<figure><button class="plate" aria-label="بزرگ‌نمایی ${label}" onclick="this.classList.toggle('large')"><svg viewBox="${x} ${y} ${w} ${end-y}"><image href="pages/${p}.webp" width="842" height="1191" preserveAspectRatio="none"/></svg></button></figure><small>${label} اصلی · برای بزرگ‌نمایی تصویر را لمس کنید. ${ref(p)}</small>`
}
function appendix(i,g){
 return g.map(([h,a],j)=>{
 let content=a.map(([p,t],k)=>{
 const id=[i,j,k].join('-'),body=cleanBody(i,j,k,t)
 return (body?`<p id="para-${id}">${esc(tidy(body))} ${ref(p,id)}</p>`:'')+(insertions[id]||[]).map(plate).join('')
 }).join('')
 return content?`<article id="g${j}">${h.startsWith('صفحه')?'':'<h3>'+esc(tidy(h))+'</h3>'}${content}</article>`:''
 }).join('')+(insertions[i+'-end']?'<article>'+insertions[i+'-end'].map(plate).join('')+'</article>':'')
}
const relations=[
 ['صدور کارت','اپراتور اطلاعات کارت را تکمیل می‌کند.','ابطال کارت','صادرکننده زمان برداشتن کارت را ثبت می‌کند.'],
 ['هنگام صدور','نام پست و شمارهٔ کارت در فرم ثبت می‌شود.','هنگام لغو','ردیف قبول لغو با مشخصات و امضا تکمیل می‌شود.'],
 ['دارنده','هر مجری کارت شخصی به نام خود دارد.','مشخصات کار','شرح کار و مدت تقریبی آن در کارت ثبت می‌شود.'],
 ['شناسایی','شمارهٔ کارت و مشخصات دستگاه در فرم می‌آید.','تأیید','صادرکننده و دریافت‌کننده ردیف‌های خود را تکمیل می‌کنند.'],
 ['درخواست نصب','مسئول بهره‌برداری یا اپراتور دیسپاچینگ درخواست می‌دهد.','ثبت علت','علت نصب در کارت درج می‌شود.'],
 ['چه کسی؟','درخواست‌کننده فرم را تکمیل می‌کند.','تحویل به چه کسی؟','مسئول بهره‌برداری درخواست را بررسی می‌کند.'],
 ['شناسایی کار','دارنده و ایستگاه صادرکننده در فرم مشخص می‌شوند.','حدود کار','شرح کار مجاز و نقاط تضمین در فرم جدا شده‌اند.'],
 ['دامنهٔ مجوز','کار و آزمایش مجاز هر دو در این فرم پیش‌بینی شده‌اند.','درخواست عملیات','برای عملیات تحت این مجوز، ضمیمهٔ ۹ را ببینید.'],
 ['پیوند با مجوز','درخواست به شمارهٔ اجازهٔ کار و آزمایش مربوط است.','تأیید','صادرکننده زمان و تاریخ قبول را ثبت می‌کند.'],
 ['حد تضمین','تضمین‌نامه به‌تنهایی ایمنی کامل محیط کار را فراهم نمی‌کند.','خاتمه','ردیف آماده شدن دستگاه را صادرکننده تکمیل می‌کند.'],
 ['چه کسانی؟','اسامی سرپرستان و بازدیدکنندگان ثبت می‌شود.','ترتیب امضا','صادرکننده پس از بازدیدکننده امضا می‌کند.'],
 ['درخواست','نام ایستگاه و مشخصات دستگاه یا خط درج می‌شود.','لغو','مجری تاریخ و ساعت لغو مجوز را ثبت و امضا می‌کند.'],
 ['شرح عملیات','موضوع و شرح عملیات در ستون‌های جدا می‌آیند.','مسئول اجرا','ستون انجام‌دهنده مشخص می‌کند چه کسی عملیات را انجام داده است.'],
 ['رنگ کارت','اجازهٔ کار آبی، اجازهٔ کار و آزمایش زرد و تضمین‌نامهٔ ایستگاه سفید است.','ارتباط با فرم','شمارهٔ کارت در فرم ضمانت‌نامه درج می‌شود.'],
 ['نشانهٔ دیداری','رنگ کارت قرمز است.','هدف هشدار','افراد از وضعیت غیرعادی خطوط و تجهیزات آگاه می‌شوند.']]
function relationNodes(i,def,primary){
 let [a,b,c,d]=relations[i-4],g=sections[i][1]
 return [['کارکرد',[def(primary)]],['نکتهٔ اصلی',[[a,b,i,1]]],['در سند',[[c,d,i,Math.min(2,g.length-1)]]],['نمونهٔ اصلی',[[sections[i][0],'دیدن تصویر و دستور تکمیل',i,0]]]]
}
function bank(){
 let items=[],seen=new Set()
 const terms=sections[1][1].slice(1).map(([h])=>tidy(h))
 const roles=['اپراتور دیسپاچینگ','مسئول بهره‌برداری','مجری انجام کار','صادرکننده','دارنده ضمانت‌نامه','درخواست‌کننده','کارفرما','تکمیل‌کننده','اپراتور','دارنده کارت','بازدیدکننده']
 const documents=['کارت عملیات ممنوع','کارت حفاظت شخصی','کارت حفاظت دستگاه','کارت احتیاط','فرم اجازه کار و آزمایش','فرم ترتیب اجرای عملیات','فرم اجازه کار','تضمین‌نامه ایستگاه','ضمانت‌نامه','جدول الف','جدول ب']
 const concepts=['نقاط تضمین','اتصال زمین','جداسازی','بدون انرژی کردن','بدون برق کردن','عملیات','ایمنی','آزمایش','ملاحظات','تاریخ','شماره کارت','نام و نام خانوادگی','محل کار','مدت زمان','ساعت','نام پست','شماره','عنوان','شرح کار','نصب','ابطال','صدور','لغو','دیسپاچینگ','کلید','دستگاه','بریکر','مدار','تجهیزات','انرژی','خطوط','سکسیونر','فیوز','موتور','کابل','ترانسفورماتور','محیط کار','گروه','شرایط','فرم','امضاء','خطرات','نظارت','بازدید','رنگ','قطع','تأیید']
 const add=(i,j,k,q,c,choices,e)=>{
 let opts=shuffle([...new Set(choices)].filter(x=>x!==c&&!q.includes(x)&&!x.includes(c)&&!c.includes(x)))
 if(opts.length<2||seen.has(q))return
 seen.add(q);items.push([i,j,q,c,...opts.slice(0,2),e,k])
 }
 sections.forEach(([,g],i)=>g.forEach(([h,a],j)=>{
 if(i===3||!i&&!j||i>0&&i<3&&!j)return
 a.forEach(([p,t],k)=>{
 let v=tidy(cleanBody(i,j,k,t))
 if(i===1&&!k&&v.includes(':')){
 let d=v.slice(v.indexOf(':')+1).split('تذکر')[0].trim().split(/\. /)[0]
 if(d.length>25&&!d.includes(tidy(h)))add(i,j,k,'این تعریف به چه اصطلاحی مربوط است؟ '+d,tidy(h),terms,'در فصل اول این تعریف زیر عنوان «'+tidy(h)+'» آمده است.')
 }
 if(i===1||v.startsWith('ضمیمه شماره')||v.length<36||/\.{4}/.test(v))return
 const label=i===2?fa(h):sections[i][0]
 let choices=[roles,documents,concepts]
 let made=0
 for(let pool of choices){
 let term=pool.find(x=>new RegExp('(?<![آ-ی‌])'+x+'(?![آ-ی‌])').test(v)&&!label.includes(x)&&v.split(x).length===2)
 if(!term)continue
 let start=v.indexOf(term),part=v.split(/(?<=\.) /).find(z=>z.includes(term))
 if(!part||part.length<50)part=v
 if(part.length>390)part=(start>145?'… ':'')+v.slice(Math.max(0,start-145),start+165)+(v.length>start+165?' …':'')
 if(part.length<48&&!v.startsWith('ماده'))continue
 let text=part.replace(term,' […] ').replace(/ +/g,' ')
 add(i,j,k,'طبق '+label+'، جای خالی با کدام عبارت کامل می‌شود؟ '+text,term,pool,'در '+label+' عبارت «'+term+'» در این بخش آمده است. متن کامل بند را بخوانید.')
 if(++made===1)break
 }
 })
 }))
 const cards=[[4,54],[6,55],[8,56],[9,40],[10,39],[11,42],[13,43],[14,36],[15,45],[16,44],[17,58],[18,57]]
 for(let [i,j] of cards){
 let [,label,detail]=topics.find(x=>x[0]===j)
 add(1,j,0,'کدام سند این کارکرد را دارد؟ «'+detail+'»',label,cards.map(([,id])=>topics.find(x=>x[0]===id)[1]),'تعریف «'+label+'» در فصل اول، کارکرد این سند را مشخص می‌کند.')
 }
 const colors=['سفید','سفید','قرمز','سفید','مغزپسته‌ای روشن','شکلاتی روشن','آبی','زرد روشن','زرد روشن','سفید','سفید','سفید','سفید',null,'قرمز']
 colors.forEach((c,n)=>{
 if(!c)return
 let i=n+4
 add(i,i===15?2:1,0,'طبق مشخصات ضمیمه، رنگ «'+sections[i][0]+'» چیست؟',c,colors.filter(Boolean),'در بند مشخصات، رنگ '+sections[i][0]+' «'+c+'» تعیین شده است.')
 })
 ;['آبی آسمانی','زرد روشن','سفید'].forEach((c,n)=>{
 let name=['اجازهٔ کار','اجازهٔ کار و آزمایش','تضمین‌نامهٔ ایستگاه'][n]
 add(17,4+n*2,0,'کارت عملیات ممنوع مربوط به '+name+' چه رنگی است؟',c,['آبی آسمانی','زرد روشن','سفید'],'در ضمیمهٔ ۱۴، برای '+name+' کارت '+c+' نشان داده شده است.')
 })
 return items
}
function chooseQuiz(all){
 app.innerHTML='<div class="bar"><button onclick="go(\'book\')">→ فهرست مطالعه</button></div><article><h2>آزمون دانش ایمنی</h2><p>'+fa(all.length)+' پرسش از متن، تعاریف و ضمائم</p><div id="options"></div></article>'
 for(let [name,list] of [['آزمون کوتاه',all.slice(0,15)],['هدف و دامنهٔ شمول',all.filter(a=>a[0]===0)],['رنگ کارت‌ها و فرم‌ها',all.filter(a=>a[0]>=4&&a[2].includes('رنگ')&&!a[2].includes('جای خالی'))],['مرور مفاهیم',all.filter(a=>!a[2].includes('جای خالی'))],['تعاریف و اصطلاحات',all.filter(a=>a[0]===1)],['مقررات ایمنی',all.filter(a=>a[0]===2)],['کارت‌ها و فرم‌ها',all.filter(a=>a[0]>=4)],['همهٔ پرسش‌ها',all]]){
 let b=document.createElement('button');b.textContent=name+' · '+fa(list.length)+' سؤال';b.onclick=()=>quiz(list);options.append(b)
 }
}
