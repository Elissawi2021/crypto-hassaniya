/* الموافقة على الخصوصية والشروط قبل الدخول وإدخال أي معلومات. غيّر V إن تغيرت الشروط تغيراً مهماً، فتُطلب الموافقة من الجميع مرة أخرى */
window.AGREE=(()=>{
  const V='1',K='agree'+V,mem={};
  const get=k=>{try{return localStorage.getItem(k)||mem[k]||''}catch{return mem[k]||''}},set=(k,v)=>{mem[k]=v;try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}};
  let open=null;
  const ask=()=>open||(open=new Promise(done=>{
    const en=document.documentElement.lang==='en',t=(a,e)=>en?e:a,d=document.createElement('dialog');d.id='agree-box';d.setAttribute('aria-labelledby','agree-h');
    d.innerHTML=`<style>#agree-box{box-sizing:border-box;width:min(520px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 24px);overflow:auto;margin:auto;border:0;border-radius:20px;padding:24px 22px;background:#fff8f0;color:#2e1a34;font-family:inherit;font-size:17px;line-height:1.75;color-scheme:light}#agree-box::backdrop{background:#170b1bd9}#agree-box h2{font:inherit;font-size:22px;font-weight:600;margin:0 0 12px;color:inherit}#agree-box ul{margin:0 0 16px;padding-inline-start:20px}#agree-box li{margin-bottom:8px}#agree-box a{color:inherit;font-weight:600}#agree-box label{display:flex;gap:12px;align-items:center;min-height:48px;margin:0 0 16px;padding:10px 14px;border:1.5px solid #2e1a34;border-radius:12px;font-weight:500;cursor:pointer}#agree-box input{flex:none;width:22px;height:22px;margin:0;accent-color:#4b2d52}#agree-box div{display:flex;gap:10px;flex-wrap:wrap}#agree-box button{font:inherit;font-size:16px;font-weight:600;min-height:46px;padding:8px 20px;border-radius:12px;border:1.5px solid #4b2d52;background:none;color:#2e1a34;cursor:pointer}#agree-box button[data-y]{background:#4b2d52;color:#fff}#agree-box button:disabled{opacity:.45;cursor:default}#agree-box :focus-visible{outline:3px solid #a3532b;outline-offset:2px}</style>
<h2 id="agree-h">${t('قبل أن تُدخل معلوماتك','Before you enter your details')}</h2>
<ul><li>${t('نحفظ اسمك وبريدك، ورقم واتساب ونتيجتك وإجاباتك إن امتحنت.','We store your name and email, plus your WhatsApp number, result and answers if you take the test.')}</li>
<li>${t('يرى الزوار اسمك ونجومك. ومن يعرف رقمك يستطيع أن يجد به نتيجتك.','Visitors see your name and stars. Anyone who knows your number can use it to find your result.')}</li>
<li>${t('المحتوى تعليمي وليس نصيحة مالية، وقرار الاستثمار قرارك.','The content is educational, not financial advice. Investing is your own decision.')}</li>
<li>${t('تستطيع أن تحذف بياناتك من صفحة «حسابي».','You can delete your data from the “My account” page.')}</li></ul>
<label><input type="checkbox"><span>${t('قرأت <a href="privacy.html" target="_blank" rel="noopener">الخصوصية والشروط</a> وأوافق عليها','I have read and agree to the <a href="privacy.html" target="_blank" rel="noopener">privacy and terms</a>')}</span></label>
<div><button type="button" data-y disabled>${t('أوافق وأتابع','Agree and continue')}</button><button type="button" data-n>${t('لا أوافق','I do not agree')}</button></div>`;
    const q=x=>d.querySelector(x),end=v=>{open=null;d.close();d.remove();done(v)};
    q('input').onchange=e=>q('[data-y]').disabled=!e.target.checked;q('[data-y]').onclick=()=>end(true);q('[data-n]').onclick=()=>end(false);d.oncancel=e=>{e.preventDefault();end(false)};
    document.body.append(d);d.showModal();
  }));
  return{
    /* قبل نافذة Google */
    async before(){const y=await ask();if(y)set(K+'p','1');return y},
    /* بعد معرفة الحساب: من دخل قبل وجود الشروط يوافق مرة واحدة */
    async user(id){const l=get(K).split(',').filter(Boolean);if(l.includes(id)){set(K+'p','');return true}if(!get(K+'p')&&!await ask())return false;set(K+'p','');set(K,[...l,id].slice(-20).join(','));return true}
  };
})();
