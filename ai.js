/* «اسأل المساعد»: لا يُحمّل شيئاً حتى يضغطه الطالب. الجواب من worker/ على ask.kiffaa.com */
{
  const API='https://ask.kiffaa.com/',V='https://www.gstatic.com/firebasejs/10.14.1/',F=window.FB||{},en=()=>document.documentElement.lang==='en',t=(a,e)=>en()?e:a;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),ic='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.500V17a2 2 0 0 1-2 2H9l-4.500 3v-3.200A2 2 0 0 1 3 17V7a2 2 0 0 1 2-2h7"/><path d="M18 1.800l1 2.700 2.700 1-2.700 1-1 2.700-1-2.700-2.700-1 2.700-1zM7.500 11h6M7.500 14.500h8"/></svg>';
  const css=document.createElement('style');css.textContent=`
#ai-b{position:fixed;inset-inline-end:14px;bottom:calc(62px + env(safe-area-inset-bottom));z-index:7;width:56px;height:56px;border:2px solid #2e1a34;border-radius:50%;background:#f4b98e;color:#2e1a34;display:grid;place-items:center;cursor:pointer;box-shadow:0 6px 20px #170b1b99;padding:0}
#ai-b:focus-visible,#ai button:focus-visible,#ai a:focus-visible,#ai textarea:focus-visible{outline:3px solid #fff4ee;outline-offset:2px}
#ai{border:0;padding:0;margin:0;inset:auto;inset-inline-end:14px;bottom:calc(62px + env(safe-area-inset-bottom));width:min(400px,calc(100vw - 28px));height:min(600px,calc(100dvh - 90px));max-width:none;max-height:none;border-radius:20px;background:#fff4ee;color:#2e1a34;box-shadow:0 16px 50px #170b1bcc;font-size:16px;line-height:1.7;overflow:hidden}
#ai[open]{display:flex;flex-direction:column}#ai::backdrop{background:#170b1b80}
#ai header{display:flex;align-items:center;gap:10px;padding:8px 14px;background:#4b2d52;color:#fff;position:static;min-height:0;border:0}#ai h2{flex:1;margin:0;font-size:18px;color:#fff}
#ai .x{width:44px;height:44px;border:0;background:none;color:#fff;font-size:26px;line-height:1;cursor:pointer;padding:0}
#ai .l{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:12px;overscroll-behavior:contain}
#ai .l p{margin:0;max-width:88%;padding:10px 14px;border-radius:16px;background:#f3dcc8;white-space:pre-wrap;overflow-wrap:anywhere;align-self:flex-start}
#ai .l .me{align-self:flex-end;background:#4b2d52;color:#fff}#ai .l .n{background:none;padding:0 4px;max-width:100%;color:#5d4563;font-size:14px}
#ai .l a,#ai .q button{display:block;width:fit-content;min-height:44px;padding:8px 14px;border:1.5px solid #4b2d52;border-radius:12px;background:none;color:#4b2d52;font:inherit;font-weight:600;font-size:15px;text-decoration:none;text-align:start;cursor:pointer}
#ai .q{display:grid;gap:8px}#ai form{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #e3c6b3;margin:0}
#ai textarea{flex:1;min-width:0;height:48px;max-height:110px;resize:none;font:inherit;padding:10px 12px;border:1.5px solid #8a6f90;border-radius:12px;background:#fff;color:#2e1a34}
#ai form button{min-width:64px;border:0;border-radius:12px;background:#4b2d52;color:#fff;font:inherit;font-weight:600;cursor:pointer}#ai form button:disabled{opacity:.5}
#ai small{display:block;padding:0 14px 10px;color:#5d4563;font-size:13px;line-height:1.5}
@media(max-width:560px){#ai{inset:0;width:100vw;height:100dvh;border-radius:0}}@media print{#ai-b{display:none}}`;document.head.append(css);
  const b=document.createElement('button');b.id='ai-b';b.type='button';b.innerHTML=ic;document.body.append(b);
  let d=null,auth=null,me,log=[],busy=false;
  const label=()=>{const s=t('اسأل المساعد الذكي','Ask the AI assistant');b.title=s;b.setAttribute('aria-label',s)};label();new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  const user=async()=>{if(auth)return auth.currentUser;if(!F.apiKey)throw 0;const[A,U]=await Promise.all([import(V+'firebase-app.js'),import(V+'firebase-auth.js')]);const a=U.getAuth(A.getApps?.()[0]||A.initializeApp(F));await new Promise(r=>{const s=U.onAuthStateChanged(a,u=>{me=u;r();setTimeout(()=>s?.())})});auth={get currentUser(){return a.currentUser??me}};return auth.currentUser};
  const add=(c,x)=>{const p=document.createElement('p');p.className=c;p.textContent=x;box().append(p);p.scrollIntoView({block:'end'});return p},box=()=>d.querySelector('.l');
  const go=(h,x)=>{const a=document.createElement('a');a.href=h;a.textContent=x;box().append(a);a.scrollIntoView({block:'end'});a.onclick=()=>d.close()};
  const WHY={in:()=>[t('المساعد للطلاب المسجلين. ادخل بحسابك أولاً.','The assistant is for registered students. Sign in first.'),'members.html',t('دخول','Sign in')],student:()=>[t('المساعد للطلاب الذين امتحنوا وقبلهم المؤسس.','The assistant is for students who took the test and were accepted by the founder.'),'members.html',t('افتح حسابي','Open my account')],mine:()=>[t('وصلت إلى حد أسئلتك اليوم. عد غداً، أو اسأل زملاءك.','You reached your questions for today. Come back tomorrow, or ask the other students.'),'chat.html',t('دردشة الطلاب','Student chat')],all:()=>[t('انتهت أسئلة المساعد لهذا اليوم. يعود غداً.','The assistant has used up today\'s questions. It is back tomorrow.'),'chat.html',t('دردشة الطلاب','Student chat')],secret:()=>[t('يبدو أن في سؤالك كلمات استرداد أو مفتاحاً خاصاً. لم نجب عليه. لا تكتبها لأحد أبداً، وإن كتبتها في أي مكان فانقل أموالك إلى محفظة جديدة.','Your question looks like a recovery phrase or private key, so we did not answer it. Never type it anywhere. If you did, move your funds to a new wallet.')],long:()=>[t('السؤال طويل. اكتبه في 600 حرف أو أقل.','The question is too long. Keep it under 600 characters.')],bad:()=>[t('اكتب سؤالك أولاً.','Type your question first.')]};
  const fail=e=>{const[x,h,n]=(WHY[e]||(()=>[t('تعذر الوصول إلى المساعد. تحقق من الإنترنت ثم حاول من جديد.','Could not reach the assistant. Check your internet and try again.')]))();add('',x);if(h)go(h,n)};
  async function ask(q){
    q=q.trim();if(busy||q.length<2)return;busy=true;const f=d.querySelector('form'),s=f.querySelector('button');s.disabled=true;d.querySelector('.q')?.remove();add('me',q);const w=add('',t('يكتب الجواب…','Writing…'));let ok=false;
    try{
      if(/(^|[^0-9a-f])(0x)?[0-9a-f]{64}(?![0-9a-f])/i.test(q)||/(?:\b[a-z]{3,8}\b[\s\d.,)-]+){11}\b[a-z]{3,8}\b/.test(q)&&!/\b(the|is|are|what|how|and|of|to|in)\b/.test(q)){w.remove();fail('secret');ok=true;return}
      const u=await user();if(!u){w.remove();fail('in');return}
      const c=new AbortController(),k=setTimeout(()=>c.abort(),45e3),r=await fetch(API,{method:'POST',signal:c.signal,headers:{'content-type':'application/json',authorization:'Bearer '+await u.getIdToken()},body:JSON.stringify({q,h:log.slice(-4)})}).finally(()=>clearTimeout(k)),j=await r.json();w.remove();
      if(j.a){ok=true;log.push({me:true,t:q},{t:j.a});add('',j.a);for(const x of j.src||[])go('lessons.html#l-'+encodeURIComponent(x.i),t('الدرس: ','Lesson: ')+x.t);if(j.left<4)add('n',t(j.left?`بقي لك اليوم: ${j.left}`:'هذا آخر سؤال لك اليوم.',j.left?`Left today: ${j.left}`:'That was your last question today.'))}else fail(j.e);
    }catch(e){console.warn('ai',e);w.remove();fail()}finally{busy=false;s.disabled=false;const a=f.q;if(!ok)a.value=q;if(matchMedia('(pointer:fine)').matches)a.focus()}
  }
  b.onclick=()=>{
    if(!d){
      d=document.createElement('dialog');d.id='ai';d.setAttribute('aria-labelledby','ai-h');
      d.innerHTML=`<header><h2 id="ai-h">${t('المساعد الذكي','AI assistant')}</h2><button class="x" type="button" aria-label="${t('إغلاق','Close')}">×</button></header><div class="l" role="log" aria-live="polite"><p>${t('السلام عليكم. اسألني عن العملات الرقمية أو عن دروس الموقع.','Hello. Ask me about crypto or the lessons on this site.')}</p><div class="q">${[t('ما الفرق بين المحفظة والمنصة؟','What is the difference between a wallet and an exchange?'),t('كيف أعرف أن مشروعاً ما احتيال؟','How do I tell if a project is a scam?'),t('ما هي الرافعة المالية وما خطرها؟','What is leverage and why is it risky?')].map(x=>`<button type="button">${esc(x)}</button>`).join('')}</div></div><form><textarea name="q" maxlength="600" aria-label="${t('سؤالك','Your question')}" placeholder="${t('اكتب سؤالك','Type your question')}"></textarea><button>${t('أرسل','Send')}</button></form><small>${t('قد يخطئ المساعد، فتأكد من الدرس. ليس نصيحة مالية. لا تكتب كلمات الاسترداد ولا بياناتك الخاصة.','The assistant can be wrong, so check the lesson. Not financial advice. Never type a recovery phrase or private details.')}</small>`;
      document.body.append(d);const f=d.querySelector('form');d.querySelector('.x').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};d.querySelector('.q').onclick=e=>{const x=e.target.closest('button');if(x)ask(x.textContent)};
      f.onsubmit=e=>{e.preventDefault();const q=f.q.value;if(busy||q.trim().length<2)return;f.q.value='';ask(q)};f.q.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&matchMedia('(pointer:fine)').matches){e.preventDefault();f.requestSubmit()}};
    }
    d.showModal();if(matchMedia('(pointer:fine)').matches)d.querySelector('textarea').focus();
  };
}
