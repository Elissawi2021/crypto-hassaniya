/* رقم الواتساب يتحول إلى بصمة قبل أن يخرج من الجهاز، فلا يُخزَّن الرقم نفسه في سجل البحث */
window.TEL={
  num(x){let d=String(x??'').replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/\D/g,'').replace(/^00/,'');if(d.length===11&&d.startsWith('222'))d=d.slice(3);return d.length>=8&&d.length<=15?d:''},
  /* رسالة واتساب جاهزة إلى المؤسس */
  tell(n,c){return'https://wa.me/22248886188?text='+encodeURIComponent('السلام عليكم، '+(c==null?'أرسلت طلباً':'أكملت الامتحان')+' في موقع كريبتو حسانية'+(n?' باسم: '+n:'')+(c==null?'':' ('+c+' من 40)')+'. أرجو قبولي في الدردشة.')},
  async key(x){const d=this.num(x);if(!d)return'';return this.print(d)},
  /* بصمة البريد. نقاط Gmail لا تفرّق، وgmail.con خطأ كتابة شائع */
  async mail(x){let e=String(x??'').trim().toLowerCase().replace(/@gmail\.(con|cm|co|om)$/,'@gmail.com');if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e))return'';if(e.endsWith('@gmail.com'))e=e.split('@')[0].replace(/\./g,'')+'@gmail.com';return this.print(e)},
  async print(v){const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('crypto-hassaniya:'+v));return[...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('')},
  /* يربط نتيجة قديمة بحساب الداخل: ok دخل مباشرة، wait ينتظر المؤسس، taken الرقم لحساب آخر، none لم يمتحن */
  async link(S,db,me,x){
    const d=this.num(x),ref=(c,i)=>S.doc(db,c,i),at=S.serverTimestamp(),l=ref('lookup',await this.key(d)),k=await S.getDoc(l);if(!k.exists())return'none';
    const{i,lock}=k.data();if(i===me.uid)return'ok';const st=await S.getDoc(ref('students',i));if(!st.exists())return'none';if(!i.startsWith('r-'))return'taken';
    const v=st.data(),m={name:v.n,code:'TEL-'+d,at,email:me.email||''};
    if(!lock)try{const w=S.writeBatch(db);w.set(ref('members',me.uid),{...m,status:'linked',old:i});w.set(ref('students',me.uid),{n:v.n,s:v.s,c:v.c,r:v.r,at});w.delete(ref('students',i));w.set(l,{i:me.uid});await w.commit();return'ok'}catch(e){if(e.code!=='permission-denied')throw e}
    await S.setDoc(ref('members',me.uid),{...m,status:'pending'});return'wait';
  }
};
