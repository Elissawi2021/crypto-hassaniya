/* مشترك بين صفحة الدروس ومحررها */
window.LS = {
  LV: ['مبتدئ', 'أساسي', 'متوسط', 'متقدم', 'خبير'],
  LVE: ['Beginner', 'Basic', 'Intermediate', 'Advanced', 'Expert'],
  ORD: ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر'],
  nth(i, en) { return en ? 'Lesson ' + (i + 1) : 'الدرس ' + (this.ORD[i] || i + 1); },
  esc: s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'),
  yt(u) { const m = String(u).match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#\s]*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})/); return m && m[1]; },
  rich(s) { return this.esc(s).replace(/https?:\/\/[^\s<]+/g, u => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`); },
  html(blocks, en) {
    return blocks.map(b => {
      if (b.k === 'h') return b.t ? `<h2>${this.esc(b.t)}</h2>` : '';
      if (b.k === 'p') return b.t ? `<p class="tx">${this.rich(b.t)}</p>` : '';
      if (b.k === 'pic') return `<figure><img data-pic="${this.esc(b.id)}" width="${+b.w || 800}" height="${+b.h || 500}" alt="${this.esc(b.t)}">${b.t ? `<figcaption>${this.esc(b.t)}</figcaption>` : ''}</figure>`;
      if (b.k === 'vid') {
        const y = this.yt(b.url);
        if (y) return `<figure><div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${y}" title="${this.esc(b.t || 'فيديو')}" loading="lazy" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>${b.t ? `<figcaption>${this.esc(b.t)}</figcaption>` : ''}</figure>`;
        return /^https?:\/\//.test(b.url || '') ? `<p><a class="btn" href="${this.esc(b.url)}" target="_blank" rel="noopener">${this.esc(b.t || (en ? 'Watch the video' : 'شاهد الفيديو'))}</a></p>` : '';
      }
      return '';
    }).join('');
  },
  /* الترجمة الإنجليزية في lessons-en.json: كل سطر عربي ومقابله. سطر عدّله المؤسس بلا ترجمة يبقى بالعربية */
  async loadEn() { if (!this.EN) try { const r = await fetch('lessons-en.json'); if (r.ok) this.EN = await r.json(); } catch { } },
  tr(s) { const D = this.EN; return D ? String(s ?? '').split('\n').map(l => { const k = l.trim(); return Object.hasOwn(D, k) ? D[k] : l; }).join('\n') : s; },
  async site(d) {
    const F = window.FB, r = await fetch(`https://firestore.googleapis.com/v1/projects/${F.projectId}/databases/(default)/documents/site/${encodeURIComponent(d)}?key=${F.apiKey}`);
    if (r.status === 404) return null; if (!r.ok) throw Error(r.status);
    return JSON.parse((await r.json()).fields.json.stringValue);
  },
  /* الصورة تُحفظ في هاتف الطالب بعد أول تحميل، فلا تستهلك القاعدة مرة أخرى */
  async pic(id) {
    const key = '/pic/' + id; let c = null; try { c = await caches.open('pics'); const h = await c.match(key); if (h) return await h.text(); } catch { }
    const d = await this.site('pic-' + id); if (d && c) try { await c.put(key, new Response(d)); } catch { }
    return d;
  },
  pics(root) {
    const go = async i => { try { const d = await this.pic(i.dataset.pic); if (/^data:image\/(webp|jpeg|png);base64,/.test(d || '')) i.src = d; } catch { i.alt = i.alt || 'تعذر تحميل الصورة'; } };
    const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { o.unobserve(e.target); go(e.target); } }), { rootMargin: '400px' });
    root.querySelectorAll('img[data-pic]').forEach(i => o.observe(i));
  }
};
