/* شريط الأخبار في أسفل الصفحة، وقائمة الأخبار إن وُجد العنصر l-news */
{
  const SRC = 'https://raw.githubusercontent.com/Elissawi2021/crypto-hassaniya/news/news.json';
  const C = { hack: ['اختراق', 'Hack'], partner: ['صفقة', 'Deal'], tech: ['تقنية', 'Tech'], launch: ['إطلاق', 'Launch'] };
  const F = { all: ['الكل', 'All'], hack: ['اختراقات', 'Hacks'], partner: ['شراكات وصفقات', 'Partnerships and deals'], tech: ['تقنية وتحديثات', 'Tech and upgrades'], launch: ['إطلاقات', 'Launches'] };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v) } catch { return null } };
  let en = ls('lang') === 'en', items = [], at = 0, pick = 'all', stop = false, bad = false;
  const t = (a, e) => en ? e : a, list = document.getElementById('l-news');

  const css = document.createElement('style');
  css.textContent = `
#nb{position:fixed;inset:auto 0 0 0;z-index:8;height:calc(48px + env(safe-area-inset-bottom));padding-bottom:env(safe-area-inset-bottom);display:flex;background:#f3dcc8;color:#2e1a34;box-shadow:0 -6px 20px #170b1b80;font-size:15px;line-height:1.4}
#nb[hidden]{display:none}
#nb .h{flex:none;display:flex;align-items:center;padding:0 14px;background:#a8324a;color:#fff;font-weight:600;text-decoration:none}
#nb .w{flex:1;min-width:0;overflow:hidden}
#nb .r{display:flex;width:max-content;height:100%;animation:nb var(--d,120s) linear infinite}
html[dir=ltr] #nb .r{animation-name:nbl}
#nb .r:hover,#nb .r:focus-within,#nb.stop .r{animation-play-state:paused}
#nb .r a{display:flex;align-items:center;gap:8px;padding:0 16px;color:inherit;text-decoration:none;white-space:nowrap;font-weight:500}
#nb .r a:hover{text-decoration:underline}
#nb .s{color:#6b4a63;font-weight:400;font-size:14px}
#nb button{flex:none;width:46px;border:0;padding:0;background:#e6c3a8;color:inherit;display:grid;place-items:center;cursor:pointer}#nb button svg{width:16px;fill:currentColor}
.nc{flex:none;padding:2px 9px;border-radius:8px;font-size:14px;font-weight:600;color:#fff;background:#4b2d52}.nc.hack{background:#a8324a}.nc.partner{background:#1f6b4a}.nc.tech{background:#2f4f94}.nc.launch{background:#8a4a12}
body.nb{padding-bottom:calc(48px + env(safe-area-inset-bottom))}
@keyframes nb{to{transform:translateX(50%)}}@keyframes nbl{to{transform:translateX(-50%)}}
.nf{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}.nf button{min-height:44px;padding:6px 16px;border:1.5px solid #8b6d86;border-radius:12px;background:none;color:inherit;font:inherit;font-size:15px;cursor:pointer}.nf button[aria-pressed=true]{background:#f4b98e;border-color:#f4b98e;color:#2e1a34;font-weight:600}
.ni{display:block;padding:16px 0;border-top:1px solid #6d4b73;color:inherit;text-decoration:none}.ni:hover b{text-decoration:underline}.ni b{display:block;font-weight:600;font-size:17px;line-height:1.6;margin-top:8px}.ni span{font-size:14px}.ni .m{color:#d3bdd1;margin-inline-start:8px}
.nh{font-size:18px;font-weight:600;margin:32px 0 10px}.nn{color:#d3bdd1;font-size:14px;margin-top:20px}
@media(prefers-reduced-motion:reduce){#nb .r{animation:none!important}#nb .w{overflow-x:auto}#nb button{display:none}}`;
  document.head.append(css);
  const bar = document.createElement('div'); bar.id = 'nb'; bar.hidden = true; document.body.append(bar);

  const mine = () => items.filter(x => x.l === (en ? 'en' : 'ar'));
  /* في النسخة العربية نضيف آخر عناوين CoinDesk وThe Block وDecrypt بالإنجليزية لأنها لا تنشر بالعربية */
  const extra = () => en ? [] : items.filter(x => x.l === 'en' && /CoinDesk|The Block|Decrypt/.test(x.s));
  const ago = d => { const m = Math.max(1, Math.round((Date.now() / 1000 - d) / 60)), r = new Intl.RelativeTimeFormat(en ? 'en' : 'ar-u-nu-latn', { numeric: 'auto' }); return m < 60 ? r.format(-m, 'minute') : m < 1440 ? r.format(-Math.round(m / 60), 'hour') : r.format(-Math.round(m / 1440), 'day') };
  const chip = x => `<span class="nc ${x.c}">${C[x.c][en ? 1 : 0]}</span>`;
  const url = x => /^https:\/\//.test(x.u) ? esc(x.u) : '#';

  function drawBar() {
    const v = [...mine().slice(0, 14), ...extra().slice(0, 6)];
    bar.hidden = !v.length; document.body.classList.toggle('nb', !!v.length); if (!v.length) return;
    const one = h => v.map(x => `<a href="${url(x)}" target="_blank" rel="noopener" ${h ? 'tabindex="-1" aria-hidden="true"' : ''}>${chip(x)}<bdi lang="${x.l}">${esc(x.t)}</bdi><span class="s"><bdi>${esc(x.s)}</bdi></span></a>`).join('');
    bar.innerHTML = `<a class="h" href="./#news">${t('الأخبار', 'News')}</a><div class="w"><div class="r">${one(0)}${one(1)}</div></div><button type="button"></button>`;
    bar.querySelector('.r').style.setProperty('--d', Math.round(bar.querySelector('.r').scrollWidth / 2 / 55) + 's');
    const b = bar.querySelector('button'), ui = () => { bar.classList.toggle('stop', stop); b.innerHTML = stop ? '<svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>'; b.setAttribute('aria-label', stop ? t('تشغيل الشريط', 'Play') : t('إيقاف الشريط', 'Pause')) };
    b.onclick = () => { stop = !stop; ui() }; ui();
  }
  function drawList() {
    if (!list) return;
    if (!items.length) { list.innerHTML = `<p>${bad ? t('تعذر جلب الأخبار الآن، سنحاول مجدداً بعد دقائق.', 'Could not load the news. We will try again in a few minutes.') : t('جارٍ جلب الأخبار…', 'Loading news…')}</p>`; return }
    const f = a => a.filter(x => pick === 'all' || x.c === pick), row = x => `<a class="ni" href="${url(x)}" target="_blank" rel="noopener">${chip(x)}<span class="m"><bdi>${esc(x.s)}</bdi> · ${ago(x.d)}</span><b lang="${x.l}" dir="${x.l === 'en' ? 'ltr' : 'rtl'}">${esc(x.t)}</b></a>`;
    const a = f(mine()), e = f(extra());
    list.innerHTML = `<p class="nn" style="margin:-10px 0 16px">${t('آخر فحص للمواقع: ', 'Sites last checked: ')}${ago(at)}. ${t('نفحصها كل ساعة تقريباً، ويظهر الخبر إن وُجد جديد.', 'We check about once an hour and add what is new.')}</p><div class="nf">${Object.entries(F).map(([k, v]) => `<button type="button" data-f="${k}" aria-pressed="${k === pick}">${v[en ? 1 : 0]}</button>`).join('')}</div>${a.map(row).join('')}${e.length ? `<p class="nh">${t('من CoinDesk وThe Block وDecrypt، بالإنجليزية', '')}</p>${e.map(row).join('')}` : ''}${a.length + e.length ? '' : `<p>${t('لا أخبار من هذا النوع في آخر 7 أيام.', 'No news of this kind in the last 7 days.')}</p>`}<p class="nn">${t('العناوين آلية من المواقع المذكورة، والخبر كاملاً في موقعه.', 'Headlines are collected automatically from the sites named; the full story is on each site.')}</p>`;
  }
  list?.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) { pick = b.dataset.f; drawList(); list.querySelector(`[data-f=${pick}]`).focus() } });
  const draw = () => { drawBar(); drawList() };
  const take = j => { if (!Array.isArray(j?.items)) return; const old = Date.now() / 1000 - 7 * 86400; items = j.items.filter(x => C[x.c] && x.d > old); at = j.at };
  async function load() {
    try { const r = await fetch(SRC, { cache: 'no-cache' }); if (!r.ok) throw 0; const j = await r.json(), same = j.at === at; take(j); bad = false; ls('news', JSON.stringify(j)); same ? drawList() : draw() } catch { bad = true; if (!items.length) draw() }
  }
  try { take(JSON.parse(ls('news'))) } catch { }
  draw(); load(); setInterval(() => { if (!document.hidden) load() }, 600000);
  window.NEWS = { lang(l) { if ((l === 'en') !== en) { en = l === 'en'; draw() } } };
}
