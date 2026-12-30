/* أسئلة كل درس: يقرؤها كل زائر عند فتحها فقط، ويكتب فيها الطلاب */
import * as C from './club.js?v=3';
const{t,esc}=C,F=window.FB||{},$=i=>document.getElementById(i);
let L='',list=null,opened=false,me=null,ready=null,to='',txt={},note='',busy=false;
const f=o=>new Intl.RelativeTimeFormat(t('ar-u-nu-latn','en'),{numeric:'auto'}).format(...o),ago=ms=>{const m=Math.max(1,Math.round((Date.now()-ms)/6e4));return m<60?f([-m,'minute']):m<1440?f([-Math.round(m/60),'hour']):f([-Math.round(m/1440),'day'])};
const begin=id=>{L=id;list=null;opened=false;to=note='';txt={};draw();if(new URLSearchParams(location.search).has('ask')&&!window.askedOnce){window.askedOnce=1;open().then(()=>$('ask')?.scrollIntoView())}};
addEventListener('lesson',e=>begin(e.detail));
if($('ask')&&location.hash.startsWith('#l-'))begin(location.hash.slice(3))
async function get(){
  const g=f=>f?.stringValue??f?.integerValue??f?.booleanValue??'',id=L;
  const r=await fetch(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(F.projectId)}/databases/(default)/documents:runQuery?key=${encodeURIComponent(F.apiKey)}`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({structuredQuery:{from:[{collectionId:'asks'}],where:{fieldFilter:{field:{fieldPath:'l'},op:'EQUAL',value:{stringValue:id}}},limit:200}})});
  if(!r.ok)throw r.status;const x=(await r.json()).filter(x=>x.document).map(({document:{name,fields:f}})=>({i:name.split('/').pop(),u:g(f.u),n:g(f.n),s:+g(f.s)||0,f:g(f.f)===true,t:g(f.t),q:g(f.q),ms:Date.parse(f.at?.timestampValue)||0}));if(id===L)list=x.sort((a,b)=>a.ms-b.ms);
}
async function open(){opened=true;note=t('جارٍ تحميل الأسئلة…','Loading questions…');draw();
  try{await get();note=''}catch(e){note=e===403?t('الأسئلة تُفتح قريباً.','Questions open soon.'):t('تعذر تحميل الأسئلة. تحقق من الإنترنت ثم أعد فتحها.','Could not load. Check your internet and open them again.');opened=e===403}
  draw();if(list&&!ready)ready=C.start(false,x=>{me=x;draw()}).catch(e=>{console.error(e);ready=null;note=C.why(e);draw()})}
const form=(k,ph,b)=>!me||me.err?`<button class="btn" type="button" data-k="in" ${ready?'':'disabled'}>${t('ادخل لتسأل أو تجيب','Sign in to ask or answer')}</button>`:me.stu&&!me.ok?`<p>${me.no?t('لم يفتح لك المؤسس الكتابة. راسله إن كان في الأمر خطأ.','The founder has not opened posting for you. Message him if this is a mistake.'):t('وصلت نتيجتك إلى المؤسس. تستطيع السؤال حين يقبلها.','Your result reached the founder. You can ask when he accepts it.')}</p>`:!me.ok?`<p>${t('الأسئلة للطلاب. امتحنت من قبل؟','Questions are for students. Already took the test?')}</p><div class="row"><a class="btn" href="members.html#link">${t('اربط نتيجتي','Link my result')}</a><a class="btn line" href="exam.html">${t('ادخل الامتحان','Take the test')}</a></div>`:me.mark==='ban'?`<p>${t('أوقف المؤسس كتابتك هنا.','The founder has stopped you from posting.')}</p>`:`<form data-q="${esc(k)}"><textarea maxlength="800" aria-label="${ph}" placeholder="${ph}">${esc(txt[k]||'')}</textarea><button class="btn" ${busy?'disabled':''}>${b}</button></form>`;
function one(x){const my=me?.u===x.u;return`<div class="aq ${x.f?'fo':''}" data-i="${esc(x.i)}"><p class="an"><b><bdi>${esc(x.n)}</bdi></b> ${C.stars(x)} <span class="soft">${ago(x.ms)}</span></p><p class="tx" dir="auto">${C.rich(x.t)}</p><div class="ab">${x.q?'':`<button type="button" data-k="re">${t('أجب','Answer')}</button>`}${me?.ok&&(my||me.boss)?`<button type="button" data-k="rm">${t('احذف','Delete')}</button>`:me?.ok?`<button type="button" data-k="rp">${t('أبلغ','Report')}</button>`:''}${me?.boss&&!my?`<button type="button" data-k="ban">${t('أوقف كتابته','Stop posting')}</button>`:''}</div></div>`}
function draw(){const a=$('ask');if(!a)return;
  if(!opened){a.innerHTML=`<h2>${t('هل عندك سؤال عن هذا الدرس؟','Have a question about this lesson?')}</h2><p class="soft">${t('اقرأ أسئلة زملائك وأجوبتها، أو اكتب سؤالك.','Read other students\' questions and answers, or ask your own.')}</p><button class="btn line" type="button" data-k="open">${t('افتح الأسئلة','Open questions')}</button>${note?`<p role="status">${esc(note)}</p>`:''}`;return}
  const Q=(list||[]).filter(x=>!x.q);
  a.innerHTML=`<h2>${t('أسئلة هذا الدرس','Questions about this lesson')}</h2>${note?`<p class="nt" role="status">${esc(note)}</p>`:''}${!list?'':(Q.map(x=>`<div class="ag">${one(x)}<div class="ar">${list.filter(y=>y.q===x.i).map(one).join('')}${to===x.i?form(x.i,t('اكتب جوابك','Write your answer'),t('أرسل الجواب','Send the answer')):''}</div></div>`).join('')||`<p class="soft">${t('لا توجد أسئلة بعد. كن أول من يسأل.','No questions yet. Be the first to ask.')}</p>`)+`<div class="aw"><h3>${t('اسأل سؤالاً جديداً','Ask a new question')}</h3>${form('',t('اكتب سؤالك','Write your question'),t('أرسل السؤال','Send the question'))}</div>`}`;
}
document.addEventListener('input',e=>{const f=e.target.closest('#ask form');if(f)txt[f.dataset.q]=e.target.value});
document.addEventListener('click',async e=>{const b=e.target.closest('#ask [data-k]');if(!b)return;const k=b.dataset.k,x=list?.find(y=>y.i===b.closest('.aq')?.dataset.i);
  if(k==='open')return open();
  if(k==='in')return C.login().catch(e=>{note=C.why(e);draw()});
  if(k==='re'){to=to===x.i?'':x.i;draw();document.querySelector('#ask .ar textarea')?.focus();return}
  if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent=t('اضغط مرة أخرى للتأكيد','Press again to confirm');return}
  b.disabled=true;try{if(k==='rm'){const kids=list.filter(y=>y.q===x.i);await C.drop('asks',x,kids);list=list.filter(y=>y!==x&&(!me.boss||y.q!==x.i));note=t('حُذف.','Deleted.')}
    if(k==='rp'){await C.report('asks',x);note=t('وصل بلاغك إلى المؤسس.','Your report reached the founder.')}
    if(k==='ban'){await C.setMark(x,'ban');note=t('أوقفت كتابة ','Stopped: ')+x.n}}catch(e){console.error(e);note=C.why(e)}draw()});
document.addEventListener('submit',async e=>{const f=e.target.closest('#ask form');if(!f)return;e.preventDefault();const q=f.dataset.q,s=f.querySelector('textarea').value.trim(),l=L;if(s.length<2||busy)return;
  busy=true;f.querySelector('button').disabled=true;try{C.check(s);const i=C.code();await C.ask(i,{t:s,l,q});if(l===L)list.push({i,u:me.u,n:me.n,s:me.s,f:me.boss,t:s,q,ms:Date.now()});delete txt[q];to='';note=q?t('نُشر جوابك.','Your answer is live.'):t('نُشر سؤالك.','Your question is live.')}catch(e){console.error(e);note=C.why(e)}finally{busy=false}draw();document.querySelector('#ask .nt')?.scrollIntoView({block:'nearest'})});
