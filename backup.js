/* النسخة الاحتياطية في لوحة المؤسس: ملف واحد على جهازه، واسترجاع يعرض ما سيرجع قبل التأكيد ولا يحذف شيئاً */
window.BACKUP=({S,db,el,note,say,run,esc})=>{
  const COLS=['site','students','members','contacts','attempts','lookup','mails','private','ads','asks','chatters'],PEOPLE=['students','members','contacts','attempts','ads','mails','chatters'];
  const ref=(c,i)=>S.doc(db,c,i),DAY=864e5;
  const enc=v=>v&&typeof v==='object'?v.toMillis?{$ts:[v.seconds,v.nanoseconds]}:Array.isArray(v)?v.map(enc):Object.fromEntries(Object.entries(v).map(([k,x])=>[k,enc(x)])):v;
  const dec=v=>v&&typeof v==='object'?Array.isArray(v.$ts)?new S.Timestamp(v.$ts[0],v.$ts[1]):Array.isArray(v)?v.map(dec):Object.fromEntries(Object.entries(v).map(([k,x])=>[k,dec(x)])):v;
  const readAll=async()=>Object.fromEntries(await Promise.all(COLS.map(async c=>[c,Object.fromEntries((await S.getDocs(S.collection(db,c))).docs.map(d=>[d.id,enc(d.data())]))])));
  let last=0;
  const days=()=>Math.floor((Date.now()-last)/DAY),ago=()=>{const d=days();return d<1?'اليوم':d===1?'أمس':d===2?'منذ يومين':d<=10?`منذ ${d} أيام`:`منذ ${d} يوماً`};
  function draw(){
    el.innerHTML=`<div class="box"><h2 style="margin-top:0">نسخة احتياطية</h2><p>${last?`آخر نسخة: ${ago()}.`:'لم تأخذ أي نسخة بعد.'} ملف واحد فيه الطلاب ونتائجهم والدروس وصورها والقائمة والإعلانات. لا يشمل رسائل الدردشة لأنها تُحذف بعد 30 يوماً.</p><p class="soft">اسم كل ملف فيه تاريخه، فلا تحل نسخة محل أخرى. احتفظ بآخر أربع. في الملف أرقام طلابك وبريدهم، فلا ترسله لأحد.</p><button class="btn" type="button" data-bk>نزّل نسخة الآن</button></div>
<div class="box" style="margin-top:16px"><h2 style="margin-top:0">استرجاع</h2><p class="soft">اختر ملف نسخة قديمة. ترى أولاً ما نقص أو تغيّر، ولا يرجع شيء قبل أن تؤكد. ولا يُحذف أي شيء أُضيف بعد النسخة.</p><label>ملف النسخة<input type="file" accept=".json,application/json" data-bf></label><div data-bp></div></div>`;
    note.innerHTML=last&&days()<7?'':`<p class="box" style="margin-bottom:16px">${last?`آخر نسخة احتياطية ${ago()}.`:'لم تأخذ نسخة احتياطية بعد.'} نزّل واحدة لتحفظ نتائج طلابك. <button class="btn line" type="button" data-go style="margin-top:8px">افتح النسخ الاحتياطي</button></p>`;
    const g=note.querySelector('[data-go]');if(g)g.onclick=()=>{document.querySelector('[data-tab=bak]').click();el.scrollIntoView({block:'start'})};
    el.querySelector('[data-bk]').onclick=e=>run(e.target,save);
    el.querySelector('[data-bf]').onchange=async e=>{const f=e.target.files[0];if(!f)return;const p=el.querySelector('[data-bp]');p.innerHTML='<p>جارٍ المقارنة…</p>';
      let b;try{b=JSON.parse(await f.text());if(b.app!=='crypto-hassaniya'||!b.data?.students)throw 0}catch{p.innerHTML='<p>هذا ليس ملف نسخة احتياطية من هذا الموقع.</p>';return}
      try{plan(b,await readAll(),p)}catch(x){console.error(x);p.innerHTML='<p>تعذرت المقارنة. تحقق من الإنترنت ثم اختر الملف مرة أخرى.</p>'}};
  }
  async function save(){
    const data=await readAll(),at=new Date(),d=new Date(at-at.getTimezoneOffset()*6e4).toISOString().slice(0,16).replace('T','-').replace(':',''),n=Object.keys(data.students).length;
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'crypto-hassaniya',v:1,at:at.toISOString(),data})],{type:'application/json'}));a.download=`crypto-hassaniya-${d}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);
    await S.setDoc(ref('private','backup'),{at:S.serverTimestamp()});last=Date.now();draw();say(`نزلت النسخة وفيها ${n} طالباً. ستجدها في مجلد التنزيلات. انقلها إلى مكان ثانٍ مثل Google Drive.`,true);
  }
  const js=x=>{try{return JSON.parse(x.json)}catch{return null}},stars=s=>s?'⭐'.repeat(s):'🌱';
  const label=(i,d)=>({content:'محتوى الموقع والقائمة',lessons:'قائمة الدروس',promo:'الإعلانات التجارية والأسعار'})[i]||(i.startsWith('lesson-')?'درس: '+(js(d)?.t||i):i.startsWith('pic-')?'صورة':i);
  function plan(b,now,p){
    const B=b.data,has=(c,i)=>!!now[c][i],get=c=>B[c]||{};
    /* النتيجة القديمة (r-) التي انتقلت إلى حساب صاحبها ليست ناقصة */
    const moved=new Set(),bl=get('lookup');for(const h in bl)if(now.lookup[h]&&now.lookup[h].i!==bl[h].i&&has('students',now.lookup[h].i))moved.add(bl[h].i);
    const br=js(get('private').results||{})||{},nr=js(now.private.results||{})||{};for(const k in br)if(nr[k]&&nr[k].i!==br[k].i&&has('students',nr[k].i))moved.add(br[k].i);
    const ids=new Set();for(const c of['students','members'])for(const i in get(c))if(!has(c,i)&&!moved.has(i))ids.add(i);
    const ppl=[...ids].map(i=>({i,n:get('students')[i]?.n||get('members')[i]?.name||'بلا اسم',s:get('students')[i]}));
    const site=Object.keys(get('site')),miss=site.filter(i=>!has('site',i)),diff=site.filter(i=>has('site',i)&&now.site[i].json!==B.site[i].json),pics=miss.filter(i=>i.startsWith('pic-')),docs=miss.filter(i=>!i.startsWith('pic-'));
    const chg=Object.keys(get('students')).filter(i=>has('students',i)&&['n','s','c'].some(k=>now.students[i][k]!==B.students[i][k]));
    const row=(k,i,t,on)=>`<label class="ck" style="min-height:44px;color:var(--ink)"><input type="checkbox" data-r="${k}" value="${esc(i)}" ${on?'checked':''}><span style="overflow-wrap:anywhere">${t}</span></label>`,sec=(h,x,r)=>r.length?`<h3 style="margin:18px 0 4px">${h}</h3>${x?`<p class="soft">${x}</p>`:''}${r.join('')}`:'';
    const h=sec('طلاب ليسوا في الموقع الآن','من حذف نفسه بنفسه فأزل العلامة عنه ولا ترجعه.',ppl.map(x=>row('u',x.i,`<bdi>${esc(x.n)}</bdi> ${x.s?stars(x.s.s):'(طلب بلا نتيجة)'}`,true)))
      +sec('محتوى محذوف','',[...docs.map(i=>row('s',i,esc(label(i,B.site[i])),true)),...(pics.length?[row('p','1',`صور الدروس والإعلانات (${pics.length})`,true)]:[])])
      +sec('تغيّر بعد النسخة','ضع علامة فقط على ما تريد أن يعود كما كان. ستضيع تعديلاتك اللاحقة عليه.',[...diff.map(i=>row('s',i,esc(label(i,B.site[i])),false)),...chg.map(i=>row('c',i,`<bdi>${esc(B.students[i].n)}</bdi> ${stars(B.students[i].s)} (الآن: <bdi>${esc(now.students[i].n)}</bdi> ${stars(now.students[i].s)})`,false))]);
    p.innerHTML=`<p style="margin-top:14px"><b>نسخة ${esc(new Date(b.at).toLocaleDateString('ar-u-nu-latn',{day:'numeric',month:'long',year:'numeric'}))}</b>، فيها ${Object.keys(get('students')).length} طالباً.</p>${h?h+'<button class="btn" type="button" data-rs style="margin-top:16px">استرجع المحدد</button>':'<p>لا ينقص شيء. كل ما في هذه النسخة موجود في الموقع كما هو.</p>'}`;
    const go=p.querySelector('[data-rs]');if(!go)return;p.onchange=()=>{delete go.dataset.sure;go.textContent='استرجع المحدد'};
    go.onclick=()=>{const on=k=>[...p.querySelectorAll(`[data-r=${k}]:checked`)].map(x=>x.value),us=new Set(on('u')),ss=on('s'),cs=on('c');if(on('p').length)ss.push(...pics);
      if(!us.size&&!ss.length&&!cs.length)return say('لم تحدد شيئاً.');if(go.dataset.sure!=='1'){go.dataset.sure='1';go.textContent='اضغط مرة أخرى لتأكيد الاسترجاع';return}
      run(go,async()=>{const main=[],late=[],put=(l,c,i)=>l.push(w=>w.set(ref(c,i),dec(B[c][i])));
        for(const i of us){for(const c of PEOPLE)if(get(c)[i]&&!has(c,i))put(['contacts','attempts'].includes(c)?late:main,c,i)}
        for(const h in bl)if(us.has(bl[h].i)&&!has('lookup',h))put(main,'lookup',h);for(const a in get('asks'))if(us.has(B.asks[a].u)&&!has('asks',a))put(main,'asks',a);
        const add=Object.entries(br).filter(([k,x])=>us.has(x.i)&&!nr[k]);if(add.length)main.push(w=>w.set(ref('private','results'),{json:JSON.stringify({...nr,...Object.fromEntries(add)}),at:S.serverTimestamp()}));
        for(const i of cs)put(main,'students',i);
        const send=async(l,n)=>{for(let i=0;i<l.length;i+=n){const w=S.writeBatch(db);l.slice(i,i+n).forEach(f=>f(w));await w.commit()}},big=[];for(const i of ss)put(big,'site',i);
        await send(main,300);await send(big,20);let part=false;try{await send(late,300)}catch(e){if(e.code!=='permission-denied')throw e;part=true}
        if(ss.includes('content'))try{localStorage.removeItem('draft')}catch{}
        p.innerHTML=`<p style="margin-top:14px"><b>تم الاسترجاع.</b> ${part?'لكن أرقام الهواتف والإجابات لم ترجع، لأنها تحتاج نشر القواعد الأحدث في Firebase. هي محفوظة في الملف، فلا تحذفه. ':''}</p><button class="btn" type="button" onclick="location.reload()">حدّث اللوحة</button>`;say('تم الاسترجاع.')})};
  }
  return{async load(){try{const d=await S.getDoc(ref('private','backup'));last=d.exists()?d.data().at?.toMillis?.()||0:0}catch(e){console.warn('backup',e?.code)}draw()}};
};
