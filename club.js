/* مشترك بين الدردشة وأسئلة الدروس: الدخول، والإرسال مع العداد اليومي، وفحص الرسائل */
const V='https://www.gstatic.com/firebasejs/10.14.1/',F=window.FB||{};
export const DAYS=30,PICDAYS=7;
let en=false;try{en=localStorage.getItem('lang')==='en'}catch{}
export const t=(a,e)=>en?e:a,EN=en;
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
export const yt=u=>(String(u).match(/(?:https?:\/\/)?(?:www\.|m\.)?(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#\s]*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})\S*/i)||[]);
export const rich=s=>esc(s).replace(/https?:\/\/[^\s<]+/g,u=>`<a href="${u}" target="_blank" rel="noopener nofollow">${u}</a>`);
export const stars=m=>m.f?`<i class="fd">${t('المؤسس','Founder')}</i>`:`<i role="img" aria-label="${+m.s||0} ${t('نجوم','stars')}">${m.s?'⭐'.repeat(Math.min(5,m.s)):'🌱'}</i>`;
export const code=()=>{const a='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';return[...crypto.getRandomValues(new Uint8Array(20))].map(b=>a[b%62]).join('')};
const LINK=/(https?:|www[.])|[a-z0-9-][.](com|net|org|io|me|co|xyz|app|info|site|online|top|vip|link|ly|gg|cc|live|pro|club|shop|store|finance|exchange|fun|dev|ai|ru|tk|mr|fr|biz|page|web|cash|money)(?![a-z0-9])/i;
/* كلمات الاسترداد: 12 كلمة إنجليزية قصيرة متتالية بلا علامات، أو مفتاح خاص من 64 خانة */
const JOIN=new Set('a an the is are was were be to of in on at for and or but if it its this that you your my we they he she i with from as by not do does did have has had can will would should what when how why who which our me him her them there their been than then so no yes'.split(' '));
export const secret=s=>{if(/(^|[^0-9a-f])(0x)?[0-9a-f]{64}(?![0-9a-f])/i.test(s))return true;const w=String(s).toLowerCase().replace(/[,،؛]/g,' ! ').split(/[\s.\-:;()\d]+/).filter(Boolean);let r=[];for(const x of[...w,'!']){if(/^[a-z]{3,8}$/.test(x))r.push(x);else r=[];if(r.length>=12&&r.slice(-12).filter(y=>JOIN.has(y)).length<2)return true}return false};
export const day=()=>Math.floor(Date.now()/864e5);

let S,U,auth,db,me=null,pace=null,last=0;
export const api=()=>({S,db}),who=()=>me;
const ref=(c,i)=>S.doc(db,c,i);
/* lite يكفي للأسئلة، والدردشة تحتاج النسخة الحية */
export async function start(live,cb){
  if(!F.projectId||!F.apiKey)throw Error('off');
  const[A,u,s]=await Promise.all([import(V+'firebase-app.js'),import(V+'firebase-auth.js'),import(V+(live?'firebase-firestore.js':'firebase-firestore-lite.js'))]);
  U=u;S=s;const app=A.initializeApp(F);auth=U.getAuth(app);db=S.getFirestore(app);
  U.onAuthStateChanged(auth,async x=>{me=null;if(!x)return cb(null);if(!await AGREE.user(x.uid))return U.signOut(auth);try{await load(x);cb(me)}catch(e){console.error(e);cb({err:e})}});
}
async function load(x){
  const u=x.uid,[st,mk,mb,bo]=await Promise.all([S.getDoc(ref('students',u)),S.getDoc(ref('chatters',u)),S.getDoc(ref('members',u)),S.getDoc(ref('private','ping')).then(()=>true,e=>{if(e.code==='permission-denied')return false;throw e})]);
  try{localStorage.setItem('me',u)}catch{}
  const d=st.exists()?st.data():null;pace=null;
  const ms=mb.exists()?mb.data().status:'';
  me={u,boss:bo,ok:bo||!!d&&['approved','linked'].includes(ms),stu:!!d,no:ms==='rejected',wait:ms==='pending',n:bo?'ديدي العيساوي':d?.n||'',s:bo?0:d?.s||0,c:d?.c,mark:mk.exists()?mk.data().k:'',x};
  if(me.ok&&!bo){const p=await S.getDoc(ref('pace',u));pace=p.exists()?p.data():null}
}
export const link=n=>TEL.link(S,db,me.x,n);
export const login=async()=>{if(await AGREE.before())await U.signInWithPopup(auth,new U.GoogleAuthProvider())},logout=()=>U.signOut(auth);
export const why=e=>typeof e==='string'?e:({'resource-exhausted':t('وصلنا إلى حد اليوم المجاني. تعود الخدمة غداً.','The free daily limit is reached. It is back tomorrow.'),'permission-denied':t('لم يُقبل الإرسال. حدّث الصفحة، وتأكد أن ساعة هاتفك صحيحة.','It was not accepted. Refresh the page and check that your phone clock is right.'),'auth/popup-blocked':t('المتصفح منع نافذة الدخول. اسمح بها ثم حاول من جديد.','The browser blocked the sign-in window. Allow it and try again.'),'auth/popup-closed-by-user':t('أُغلقت نافذة الدخول قبل إكماله.','The sign-in window was closed early.'),'auth/cancelled-popup-request':''}[e?.code]??t('تعذر الاتصال. تحقق من الإنترنت ثم حاول من جديد.','Could not connect. Check your internet and try again.'));
export function check(s){
  if(secret(s))throw t('يبدو أن في رسالتك كلمات استرداد أو مفتاحاً خاصاً. لم نرسلها. لا تكتبها لأحد أبداً، ومن عرفها يأخذ أموالك.','Your message looks like a recovery phrase or private key. We did not send it. Never share it with anyone.');
  if(!me.boss&&me.mark!=='link'&&LINK.test(s))throw t('الروابط ممنوعة هنا لحمايتكم من المحتالين. روابط يوتيوب وحدها مسموحة في الدردشة.','Links are blocked here to protect you from scams. Only YouTube links work, and only in the chat.');
}
/* add(batch) يكتب المستندات، والعداد يُكتب معها في عملية واحدة */
async function commit(add,pic){
  if(!me?.ok)throw t('هذه الخانة للطلاب.','This is for students.');
  const go=async()=>{const w=S.writeBatch(db);add(w);
    if(me.boss)return w.commit();
    const d=day(),same=pace&&pace.d===d,p={d,c:same?pace.c+1:1,i:(same?pace.i:0)+(pic?1:0)};
    if(p.c>150)throw t('وصلت إلى حد اليوم: 150 رسالة. نكمل غداً.','You reached today\'s limit of 150 messages.');if(p.i>10)throw t('وصلت إلى حد اليوم: 10 صور. نكمل غداً.','You reached today\'s limit of 10 pictures.');
    const gap=2300-(Date.now()-last);if(gap>0)await new Promise(r=>setTimeout(r,gap));
    w.set(ref('pace',me.u),{at:S.serverTimestamp(),...p});await w.commit();pace=p;last=Date.now()};
  if(me.mark==='ban')throw t('أوقف المؤسس كتابتك هنا. تواصل معه.','The founder has stopped you from posting. Contact him.');
  try{await go()}catch(e){if(e?.code!=='permission-denied'||me.boss)throw e;
    /* ربما تغيرت نجومه أو عداده من جهاز آخر: نقرأ من جديد ونحاول مرة واحدة */
    await load(me.x);if(me.mark==='ban')throw t('أوقف المؤسس كتابتك هنا. تواصل معه.','The founder has stopped you from posting. Contact him.');if(!me.ok)throw e;await new Promise(r=>setTimeout(r,2300));await go()}
}
let line=Promise.resolve();const queue=f=>line=line.then(f,f);
const base=()=>({u:me.u,n:me.n,s:me.s,at:S.serverTimestamp(),...(me.boss?{f:true}:{})});
export const say=(id,x,pic)=>queue(()=>commit(w=>{w.set(ref('chat',id),{...base(),...x});if(pic)w.set(ref('pics',id),{u:me.u,d:pic,at:S.serverTimestamp()})},!!pic));
export const ask=(id,x)=>queue(()=>commit(w=>w.set(ref('asks',id),{...base(),...x})));
export const report=(c,m)=>queue(()=>commit(w=>w.set(ref('reports',me.u+'_'+m.i),{m:m.i,c,u:m.u,n:m.n,t:(m.t||(m.p?'صورة':'فيديو')).slice(0,300),by:me.n,at:S.serverTimestamp()})));
export async function drop(c,m,kids=[]){const w=S.writeBatch(db);w.delete(ref(c,m.i));if(m.p)w.delete(ref('pics',m.i));if(me.boss)for(const k of kids)w.delete(ref(c,k.i));await w.commit()}
export const setMark=(m,k)=>k?S.setDoc(ref('chatters',m.u),{k,n:m.n}):S.deleteDoc(ref('chatters',m.u));
/* الصورة: من الهاتف أولاً، ثم من القاعدة مرة واحدة وتبقى في الهاتف */
const box=()=>caches.open('chat').catch(()=>null);
export async function keepPic(id,d){try{await(await box())?.put('/chat-pic/'+id,new Response(d))}catch{}}
export async function savedPic(id){try{const r=await(await box())?.match('/chat-pic/'+id);return r?await r.text():null}catch{return null}}
export async function getPic(id){const h=await savedPic(id);if(h)return h;const d=await S.getDoc(ref('pics',id));if(!d.exists())return null;const s=d.data().d;await keepPic(id,s);return s}
/* مرة في اليوم: يحذف ما انتهت مدته، ولا يُحمَّل من المستندات إلا أسماؤها */
export async function sweep(){
  try{if(localStorage.getItem('sweep')===String(day()))return;localStorage.setItem('sweep',day())}catch{}
  try{const tk=await me.x.getIdToken(),b=`projects/${F.projectId}/databases/(default)/documents`;
    for(const[c,n]of[['pics',PICDAYS],['chat',DAYS]]){
      const r=await fetch(`https://firestore.googleapis.com/v1/${b}:runQuery`,{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+tk},body:JSON.stringify({structuredQuery:{from:[{collectionId:c}],select:{fields:[{fieldPath:'__name__'}]},where:{fieldFilter:{field:{fieldPath:'at'},op:'LESS_THAN',value:{timestampValue:new Date(Date.now()-n*864e5-6e4).toISOString()}}},orderBy:[{field:{fieldPath:'at'}}],limit:60}})});
      if(!r.ok)continue;const ids=(await r.json()).filter(x=>x.document).map(x=>x.document.name.split('/').pop());for(const i of ids)await S.deleteDoc(ref(c,i)).catch(()=>{})}
  }catch(e){console.warn('sweep',e)}
}
