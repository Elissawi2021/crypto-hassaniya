/* رقم الواتساب يتحول إلى بصمة قبل أن يخرج من الجهاز، فلا يُخزَّن الرقم نفسه في سجل البحث */
window.TEL={
  num(x){let d=String(x??'').replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/\D/g,'').replace(/^00/,'');if(d.length===11&&d.startsWith('222'))d=d.slice(3);return d.length>=8&&d.length<=15?d:''},
  async key(x){const d=this.num(x);if(!d)return'';const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('crypto-hassaniya:'+d));return[...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('')}
};
