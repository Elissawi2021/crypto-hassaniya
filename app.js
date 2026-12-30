/* «حمّل كتطبيق»: نافذة التثبيت حيث يدعمها المتصفح، وإلا خطوات مناسبة للجهاز */
{
  let ev=null;const ua=navigator.userAgent,B=()=>document.querySelectorAll('[data-app]');
  const inApp=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  const hide=()=>B().forEach(b=>b.hidden=true);if(inApp)hide();
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e});addEventListener('appinstalled',()=>{ev=null;hide()});
  if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
  const ios=/iPhone|iPad|iPod/.test(ua)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,social=/FBAN|FBAV|Instagram|TikTok|musical_ly|BytedanceWebview|; wv\)/i.test(ua),mob=ios||/Android/i.test(ua);
  function help(){
    const en=document.documentElement.lang==='en',t=(a,e)=>en?e:a,d=document.createElement('dialog');d.id='app-box';d.setAttribute('aria-labelledby','app-h');
    const s=social?[t('افتح قائمة هذا المتصفح (النقاط الثلاث).','Open this browser\'s menu (the three dots).'),t(`اختر «فتح في المتصفح» لتنتقل إلى ${ios?'Safari':'Chrome'}.`,`Choose “Open in browser” to move to ${ios?'Safari':'Chrome'}.`),t('اضغط هناك «حمّل كتطبيق على الهاتف» مرة أخرى.','Press “Get the phone app” again there.')]
      :ios?[t('افتح الموقع في Safari، واضغط زر المشاركة: مربع فيه سهم إلى أعلى.','Open the site in Safari and press Share: the square with an arrow pointing up.'),t('انزل في القائمة واختر «إضافة إلى الشاشة الرئيسية».','Scroll down and choose “Add to Home Screen”.'),t('اضغط «إضافة».','Press “Add”.')]
      :mob?[t('افتح الموقع في Chrome، واضغط النقاط الثلاث في الأعلى.','Open the site in Chrome and press the three dots at the top.'),t('اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».','Choose “Install app” or “Add to Home screen”.'),t('إن لم تجدها فقد يكون التطبيق مثبتاً عندك. ابحث عنه بين تطبيقاتك.','If it is not there, the app may already be installed. Look among your apps.')]
      :[t('افتح crypto.kiffaa.com من هاتفك.','Open crypto.kiffaa.com on your phone.'),t('اضغط هناك «حمّل كتطبيق على الهاتف».','Press “Get the phone app” there.')];
    d.innerHTML=`<style>#app-box{box-sizing:border-box;width:min(480px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 24px);overflow:auto;margin:auto;border:0;border-radius:20px;padding:24px 22px;background:#fff8f0;color:#2e1a34;font:inherit;font-size:17px;line-height:1.75}#app-box::backdrop{background:#170b1bd9}#app-box h2{font:inherit;font-size:22px;font-weight:600;margin:0 0 12px}#app-box ol{margin:0 0 18px;padding-inline-start:24px}#app-box li{margin-bottom:10px}#app-box button{font:inherit;font-weight:600;min-height:46px;padding:8px 24px;border:0;border-radius:12px;background:#4b2d52;color:#fff;cursor:pointer}</style><h2 id="app-h">${t('حمّل كتطبيق على الهاتف','Get the phone app')}</h2><ol>${s.map(x=>`<li>${x}</li>`).join('')}</ol><button type="button">${t('فهمت','Got it')}</button>`;
    d.querySelector('button').onclick=()=>d.close();d.onclose=()=>d.remove();document.body.append(d);d.showModal();
  }
  for(const b of B())b.onclick=async()=>{if(!ev)return help();const e=ev;ev=null;try{await e.prompt()}catch{help()}};
}
