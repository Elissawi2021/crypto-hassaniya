/* الإعلانات التجارية و«اتصل بنا». كل ما فيهما في المستند site/promo، والصور في site/pic-… ولا تُحمَّل إلا حين يظهر الإعلان */
window.PROMO=(()=>{
  const WA='22248886188',$=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
  let D={ads:[]},L='ar',site=null,hero=null,seed=Math.random(),mark='';const pics=new Map(),t=(a,e)=>L==='en'?e:a;
  const good=u=>/^https?:\/\//i.test(u||'')?u:'',on=()=>(Array.isArray(D.ads)?D.ads:[]).filter(x=>x&&x.n&&x.to>Date.now());
  /* الصورة تُنزَّل مرة واحدة وتبقى في الجهاز */
  const pic=id=>{if(!pics.has(id))pics.set(id,(async()=>{const c=await caches.open('promo').catch(()=>null),k='/promo-pic/'+id,h=await c?.match(k);if(h)return h.text();const s=await site('pic-'+id);await c?.put(k,new Response(s)).catch(()=>{});return s})().then(s=>/^data:image\/(webp|jpeg);base64,[A-Za-z0-9+/=]+$/.test(s)?s:'').catch(()=>{pics.delete(id);return''}));return pics.get(id)};
  const fill=el=>{for(const i of el.querySelectorAll('img[data-p]'))pic(i.dataset.p).then(s=>{if(s)i.src=s;else i.remove()})};
  const img=(x,c)=>x.pic?`<img class="${c}" data-p="${esc(x.pic)}" alt="" width="${+x.pw||16}" height="${+x.ph||9}">`:'';
  function draw(){
    const a=on(),wa=x=>`https://wa.me/${esc(x.w)}?text=${encodeURIComponent(t('السلام عليكم، رأيت إعلانك في موقع كريبتو حسانية: ','Hello, I saw your ad on Crypto Hassaniya: ')+x.n+'\n'+t('رابط الإعلان: ','Ad link: ')+'https://crypto.kiffaa.com/?ad='+x.i)}`;
    $('l-promo').innerHTML=a.map(x=>`<div class="ad pr${x.i===mark?' me':''}" id="ad-${esc(x.i)}" tabindex="-1">${img(x,'pi')}<span class="k">${t('إعلان','Ad')}</span><b><bdi>${esc(x.n)}</bdi></b><p dir="auto">${esc(x.ar)}</p><div class="pb">${x.w?`<a class="btn" href="${wa(x)}" target="_blank" rel="noopener sponsored">${t('واتساب','WhatsApp')}</a>`:''}${good(x.url)?`<a class="btn ${x.w?'line':''}" href="${esc(x.url)}" target="_blank" rel="noopener sponsored">${t('افتح الرابط','Open link')}</a>`:''}</div></div>`).join('');fill($('l-promo'));
    /* الرئيسية: إعلان واحد يتغير مع كل زيارة */
    hero=a[Math.floor(seed*a.length)];const h=$('hp');h.hidden=$('hpt').hidden=!hero;if(hero){h.innerHTML=`${img(hero,'')}<span><small>${t('إعلان','Ad')}</small><b><bdi>${esc(hero.n)}</bdi></b><i dir="auto">${esc(hero.ar)}</i><em>${t('شاهد الإعلان','See the ad')}</em></span>`;fill(h)}
    kind();
  }
  /* اتصل بنا: لا يُحفظ شيء، بل تُفتح رسالة واتساب جاهزة */
  /* لا نستعمل window.open: في index.html دالة اسمها open تحل محلها */
  const go=(u,w)=>{const a=document.createElement('a');a.href=u;a.target=w;a.rel='noopener';document.body.append(a);a.click();a.remove()};
  const now=()=>document.querySelector('#ct [name=ck]:checked').value;
  function kind(){
    const k=now(),li=x=>x.filter(Boolean).map(y=>`<li>${y}</li>`).join(''),pay=D.pay?`${t('طرق الدفع','Payment')}: <bdi>${esc(D.pay)}</bdi>`:'',price=p=>`<b>${t('السعر','Price')}: <bdi>${esc(p||t('عبر واتساب','on WhatsApp'))}</bdi></b>`;
    $('cti').innerHTML=li(k==='s'?[t('درس خاص معي في العملات الرقمية: المحافظ، والمنصات، والحماية، وما يصعب عليك.','A private lesson with me: wallets, exchanges, safety and whatever you find hard.'),price(D.price),pay,t('نتفق على الموعد أولاً، ثم تدفع، ثم تبدأ الجلسة.','We agree on a time first, then you pay, then the session starts.'),t('إن ألغيتُ أنا الجلسة أعدت مالك أو اتفقنا على موعد آخر. ولك تغيير موعدك مرة واحدة إن أخبرتني قبل يوم.','If I cancel, I return your money or we agree on another time. You can move your session once if you tell me a day before.'),t('الجلسة تعليمية. لا أنصح فيها بشراء عملة أو بيعها، ولا أعد بربح.','The session is educational. I do not tell you what to buy or sell and I promise no profit.')]
      :k==='a'?[t('بطاقة فيها صورة بضاعتك واسمها وزر واتساب، في قسم الإعلانات والصفحة الرئيسية.','A card with your picture, name and WhatsApp button, in the ads section and on the home page.'),price(D.adp),pay,t('لا نقبل: العملات الجديدة، ووعود الربح، والقمار، وبيع الحسابات.','Not accepted: new coins, profit promises, gambling and account sales.')]
      :[t('مجاني: سؤال عن الموقع، أو مشكلة، أو بلاغ عن محتال، أو طلب حذف بياناتك.','Free: a question about the site, a problem, a scam report or a request to delete your data.')]);
    $('ctl').textContent=k==='s'?t('ماذا تريد أن تتعلم؟','What do you want to learn?'):k==='a'?t('ما بضاعتك أو خدمتك؟','What do you sell or offer?'):t('رسالتك','Your message');
    $('ctw').hidden=k!=='s';$('ctd').hidden=k!=='a';
  }
  $('ct').addEventListener('change',kind);$('ct').addEventListener('input',()=>{$('ctb').hidden=true});
  $('ct').addEventListener('submit',e=>{e.preventDefault();const k=now(),v=i=>$(i).value.trim(),m=v('ctm');if(m.length<3){$('cte').textContent=t('اكتب رسالتك أولاً.','Write your message first.');return $('ctm').focus()}$('cte').textContent='';
    const o=[k==='s'?t('طلب جلسة تعليمية خاصة','Private lesson request'):k==='a'?t('طلب إعلان في الموقع','Ad request'):t('رسالة من الموقع','Message from the site')];
    if(v('ctn'))o.push(t('الاسم: ','Name: ')+v('ctn'));if(k==='s'&&v('cth'))o.push(t('الوقت المناسب: ','Preferred time: ')+v('cth'));if(k==='a')o.push(t('المدة: ','Duration: ')+$('ctu').selectedOptions[0].textContent);o.push('',m);
    const msg=o.join('\n'),q=encodeURIComponent(msg),url=`https://wa.me/${WA}?text=${q}`,b=$('ctb');
    /* بديل ظاهر: التطبيق المثبت ومتصفح تيك توك وفيسبوك قد تمنع فتح واتساب */
    b.hidden=false;b.innerHTML=`<b>${t('لم يُفتح واتساب؟','WhatsApp did not open?')}</b><p>${t('رسالتك محفوظة هنا. جرّب إحدى الطريقتين، ثم اضغط إرسال داخل واتساب:','Your message is still here. Try one of these, then press send inside WhatsApp:')}</p><p class="pb"><a class="btn" href="${esc(url)}" target="_blank" rel="noopener">${t('افتح بطريقة أخرى','Open another way')}</a><button type="button" class="btn line">${t('انسخ الرسالة','Copy the message')}</button></p><p>${t('وإن نسختها فأرسلها إلى','If you copy it, send it to')} <bdi dir="ltr">+222 48 88 61 88</bdi></p>`;
    b.querySelector('button').onclick=async x=>{const y=x.currentTarget;try{await navigator.clipboard.writeText(msg)}catch{const a=document.createElement('textarea');a.value=msg;document.body.append(a);a.select();document.execCommand('copy');a.remove()}y.textContent=t('نُسخت','Copied')};
    if(/Android|iPhone|iPad|iPod/.test(navigator.userAgent))go(`whatsapp://send?phone=${WA}&text=${q}`,'_self');else go(url,'_blank')});
  document.addEventListener('click',e=>{if(e.target.closest('[data-adme]')){$('ct').querySelector('[value=a]').checked=true;kind()}});
  const take=j=>{if(j&&typeof j==='object')D=j};
  /* رابط الإعلان ?ad=… يفتح القسم على البطاقة نفسها */
  let want=new URLSearchParams(location.search).get('ad');
  const show=i=>setTimeout(()=>{mark=i;const e=$('ad-'+i);if(!e)return;e.scrollIntoView({block:'center'});e.focus({preventScroll:true});e.classList.add('me')},120);
  function seek(end){if(!want)return;const i=want;if(on().some(x=>x.i===i)){want=null;history.replaceState(null,'','/#promo');dispatchEvent(new HashChangeEvent('hashchange'));show(i)}
    else if(end){want=null;const p=document.createElement('p');p.className='lead';p.setAttribute('role','status');p.style.cssText='margin:18px auto 0;font-weight:600';p.textContent=t('انتهت مدة هذا الإعلان.','This ad has ended.');$('hpt').before(p)}}
  $('hp').addEventListener('click',()=>{if(hero)show(hero.i)});
  return{
    get n(){return on().length},
    lang(l){L=l;draw()},
    async load(get,done){site=get;try{take(JSON.parse(localStorage.getItem('promo')));done();seek()}catch{}
      try{take(await get('promo'));try{localStorage.setItem('promo',JSON.stringify(D))}catch{}done();seek(true)}catch{}}
  };
})();
