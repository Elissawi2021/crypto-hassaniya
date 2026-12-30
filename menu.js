/* عناوين القائمة الجانبية: مشترك بين الموقع ولوحة المؤسس.
   الترتيب الذي يحفظه المؤسس في content.menu يسبق هذا الترتيب. */
window.MENU = {
  // المفتاح، الاسم، الاسم بالإنجليزية، خط فاصل فوقه، الأيقونة
  D: [
    ["home", "الرئيسية", "Home", 0, "M4 11l8-7 8 7v9h-5v-6H9v6H4z"],
    ["news", "الأخبار", "News", 0, "M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-3 2M7.500 9h6M7.500 13h6"],
    ["learn", "تعلّم", "Learn", 1, "M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"],
    ["lessons", "الدروس", "Lessons", 0, "M9 6h12M9 12h12M9 18h12M3.500 6h1M3.500 12h1M3.500 18h1"],
    ["students", "الطلاب", "Students", 0, "M8 4h8v6a4 4 0 0 1-8 0zM8 6H4c0 3 1 5 4 5M16 6h4c0 3-1 5-4 5M12 14v6M8 20h8"],
    ["chat", "دردشة الطلاب", "Student chat", 0, "M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5"],
    ["prices", "الأسعار", "Prices", 1, "M4 19l5-7 4 3 7-10M15 5h5v5"],
    ["find", "ابحث عن عملة", "Search a coin", 0, "M16 16l5 5M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13z"],
    ["exchanges", "المنصات", "Exchanges", 0, "M4 8h15l-4-4M20 16H5l4 4"],
    ["cards", "البطاقات", "Cards", 0, "M3 6h18v12H3zM3 10h18M7 15h3"],
    ["ads", "بيع وشراء دولار", "Buy and sell USDT", 0, "M7 4v13l-3-3M7 17l3-3M17 20V7l-3 3M17 7l3 3"],
    ["promo", "إعلانات تجارية", "Ads", 0, "M4 10v4h3l8 5V5l-8 5zM18 9c2 1 2 5 0 6M8 14l2 6"],
    ["calc", "الحاسبة", "Calculator", 1, "M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"],
    ["dca", "متوسط الشراء", "Average price", 0, "M4 20V10M10 20V4M16 20v-8M21 20H3"],
    ["tools", "مواقع مفيدة", "Useful sites", 0, "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"],
    ["social", "حساباتي", "Accounts", 1, "M8 14a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 20c0-4 12-4 12 0M16 6a4 4 0 0 1 0 8M18 16c2 1 4 2 4 4"],
    ["support", "ادعمني", "Support", 0, "M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-6 0-5-5-2-4 2 1 2 4 2 4s0-3 2-4c3-1 4 4-2 4"],
    ["contact", "اتصل بنا", "Contact", 0, "M3 6h18v12H3zM3 7l9 7 9-7"],
  ],
  X: 'M5 4h14v16H5zM8 9h8M8 13h8M8 17h4',
  def(k) { return this.D.find(d => d[0] === k); },
  icon(k) { return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${(this.def(k) || [])[4] || this.X}"/></svg>`; },
  label(m, en) { const d = this.def(m.k); return en ? m.en || (d ? d[2] : m.t) || '' : m.t || (d ? d[1] : '') || ''; },
  /* يقبل المحفوظ كما هو، ويضيف كل عنوان أساسي ناقص بعد جاره في الترتيب الأصلي. قسم الإعلانات مخفي حتى يفتحه المؤسس */
  fix(a) {
    const s = x => typeof x === 'string' ? x : '', out = [], seen = new Set();
    for (const m of Array.isArray(a) ? a : []) {
      const k = s(m?.k); if (seen.has(k) || !(this.def(k) || /^x-[a-z0-9]{1,20}$/.test(k))) continue; seen.add(k);
      const o = { k, t: s(m.t), en: s(m.en), sep: !!m.sep, off: !!m.off && k !== 'home' };
      if (!this.def(k)) for (const f of ['ar', 'ear', 'url', 'btn']) o[f] = s(m[f]);
      out.push(o);
    }
    this.D.forEach((d, i) => { if (seen.has(d[0])) return; const prev = this.D.slice(0, i).reverse().find(p => out.some(o => o.k === p[0])); out.splice(prev ? out.findIndex(o => o.k === prev[0]) + 1 : 0, 0, { k: d[0], t: '', en: '', sep: !!d[3] && !out.length || !!d[3] && !Array.isArray(a), off: d[0] === 'ads' }); });
    return out;
  }
};
