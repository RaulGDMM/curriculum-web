// Render del CV a partir de js/content.js. Sin dependencias.
(function () {
  'use strict';

  const SUPPORTED = ['es', 'en', 'fr'];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);

  function pickLang() {
    const q = new URLSearchParams(location.search).get('lang');
    if (SUPPORTED.includes(q)) return q;
    const saved = localStorage.getItem('lang');
    if (SUPPORTED.includes(saved)) return saved;
    const nav = (navigator.language || 'es').slice(0, 2);
    return SUPPORTED.includes(nav) ? nav : 'es';
  }

  // Fechas desde valores canónicos: nunca se re-traduce texto ya traducido.
  function fmt(d, lang) { return d ? `${MONTHS[lang][d[1] - 1]} ${d[0]}` : CONTENT[lang].exp.current; }
  function period(m, lang) { return `${fmt(m.from, lang)} – ${fmt(m.to, lang)}`; }

  function render(lang) {
    const c = CONTENT[lang];
    document.documentElement.lang = lang;
    document.title = c.meta.title;
    $('meta[name="description"]').setAttribute('content', c.meta.description);

    $$('[data-t]').forEach((el) => { const v = get(c, el.dataset.t); if (typeof v === 'string') el.textContent = v; });
    $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));

    $('#termCmd').textContent = c.hero.term[0];
    $('#termOut').textContent = c.hero.term[1];
    $('#cvLink').href = `cv/CV_Raul_Garcia_de_Marina_${lang.toUpperCase()}.pdf`;

    $('#stats').innerHTML = c.stats.map(([n, l]) => `<div class="stat"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('');
    $('#pillars').innerHTML = c.about.pillars.map(([t, d]) => `<div class="pillar"><h4>${esc(t)}</h4><p>${esc(d)}</p></div>`).join('');

    // Experiencia
    $('#timeline').innerHTML = EXPERIENCE_META.map((m) => {
      const it = c.exp.items[m.id];
      const clients = it.clients ? it.clients.map((cl) => `
        <div class="client">
          <div class="client-head"><h4>${esc(cl.name)}</h4><span class="mono muted small">${esc(cl.period)}</span></div>
          <ul>${cl.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
        </div>`).join('') : '';
      const bullets = it.bullets ? `<ul>${it.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : '';
      return `
      <article class="t-item${m.to ? '' : ' current'}">
        <div class="t-date mono">${esc(period(m, lang))}</div>
        <div class="card t-card">
          <h3>${esc(it.role)}</h3>
          <div class="company">${esc(it.company)}</div>
          ${it.intro ? `<p class="muted">${esc(it.intro)}</p>` : ''}
          ${clients}${bullets}
          <div class="tags">${m.stack.map((s) => `<i>${esc(s)}</i>`).join('')}</div>
        </div>
      </article>`;
    }).join('');

    $('#older').innerHTML = `<h3 class="sub">${esc(c.exp.early)}</h3><ul class="early">` +
      EARLY_META.map((m) => { const [r, co] = c.exp.earlyItems[m.id]; return `<li><span class="mono muted small">${esc(period(m, lang))}</span><b>${esc(r)}</b><span class="muted">${esc(co)}</span></li>`; }).join('') + '</ul>';
    const open = !$('#older').hidden;
    $('#moreBtn').textContent = open ? c.exp.showLess : c.exp.showMore;

    // Proyectos
    $('#studioLink').href = lang === 'es' ? LINKS.pages + 'local-ai-studio/index.html' : LINKS.pages + 'local-ai-studio/index-en.html';
    $('#studioPoints').innerHTML = c.projects.studio.points.map((p) => `<li>${esc(p)}</li>`).join('');
    $('#videos').innerHTML = VIDEOS.map((v) => {
      const [t, d] = c.projects.videos[v.key];
      return `<button class="video" data-yt="${v.id}" aria-label="${esc(c.projects.studio.play)}: ${esc(t)}">
        <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy">
        <span class="play">▶</span>
        <span class="v-cap"><b>${esc(t)}</b><span>${esc(d)}</span></span>
      </button>`;
    }).join('');

    $('#pages').innerHTML = PAGES_META.map((p) => {
      const [t, d] = c.projects.pages[p.id];
      const url = lang !== 'es' && p.urlEn ? p.urlEn : p.url;
      return `<a class="card page" href="${url}" target="_blank" rel="noopener">
        <div class="page-icon">${p.icon}</div><h4>${esc(t)}</h4><p>${esc(d)}</p>
        <div class="tags">${p.tags.map((s) => `<i>${esc(s)}</i>`).join('')}</div>
        <span class="open mono">${esc(c.projects.open)} ↗</span></a>`;
    }).join('') + `<a class="card page" href="${LINKS.cvRepo}" target="_blank" rel="noopener">
        <div class="page-icon">📄</div><h4>${esc(c.projects.cvTitle)}</h4><p>${esc(c.projects.cvText)}</p>
        <div class="tags"><i>HTML</i><i>CSS</i><i>JS</i><i>i18n</i></div><span class="open mono">${esc(c.projects.cvCta)} ↗</span></a>`;

    // Formación
    $('#eduList').innerHTML = c.edu.items.map(([y, t, o]) => `<li><span class="mono accent">${esc(y)}</span><div><b>${esc(t)}</b>${o ? `<span class="muted"> · ${esc(o)}</span>` : ''}</div></li>`).join('');
    $('#skills').innerHTML = c.edu.skills.map(([g, list]) => `<div class="skill-row"><span class="mono muted small">${esc(g)}</span><div class="tags">${list.map((s) => `<i>${esc(s)}</i>`).join('')}</div></div>`).join('');
    $('#langsList').innerHTML = c.edu.langs.map(([l, lv]) => `<li><b>${esc(l)}</b> — <span class="muted">${esc(lv)}</span></li>`).join('');
  }

  // vCard → QR (servicio externo, solo imagen)
  function setupContact() {
    const email = ['raulgarciademarina', 'yahoo.es'].join('@');
    $('#email').textContent = email;
    const vcard = ['BEGIN:VCARD', 'VERSION:3.0', 'FN:Raúl García de Marina Maroto', 'N:García de Marina Maroto;Raúl;;;',
      'TITLE:Senior QA Automation & AI-Augmented Quality Engineer', 'ORG:Kairos DS', 'EMAIL;TYPE=INTERNET:' + email,
      'URL:' + LINKS.linkedin, 'URL:' + LINKS.github, 'URL:https://raulgdmm.github.io/curriculum-web/', 'END:VCARD'].join('\n');
    $('#qr').src = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=8&data=' + encodeURIComponent(vcard);
    $('#copyBtn').addEventListener('click', () => {
      navigator.clipboard.writeText(email).then(() => {
        const c = CONTENT[current].contact; const b = $('#copyBtn');
        b.textContent = c.copied; setTimeout(() => { b.textContent = CONTENT[current].contact.copy; }, 1600);
      });
    });
    $('#contactForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = e.target; const msg = $('#formMsg'); const c = CONTENT[current].contact.form;
      try {
        const r = await fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error(r.status);
        f.reset(); msg.textContent = c.sent; msg.className = 'form-msg ok';
      } catch (_) { msg.textContent = c.error; msg.className = 'form-msg err'; }
    });
  }

  let current = pickLang();

  function setLang(lang) {
    current = lang;
    localStorage.setItem('lang', lang);
    const u = new URL(location.href); u.searchParams.set('lang', lang);
    history.replaceState(null, '', u);
    render(lang);
    window.revealAll && window.revealAll();
    window.heroAnim && window.heroAnim(false);
  }

  document.addEventListener('DOMContentLoaded', () => {
    render(current);
    window.heroAnim && window.heroAnim(true);
    window.statsAnim && window.statsAnim();
    setupContact();
    $('#year').textContent = new Date().getFullYear();

    $$('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
    $('#themeBtn').addEventListener('click', () => {
      const light = document.documentElement.classList.toggle('light');
      localStorage.setItem('theme', light ? 'light' : 'dark');
    });
    $('#menuBtn').addEventListener('click', () => {
      const open = $('#navLinks').classList.toggle('open');
      $('#menuBtn').setAttribute('aria-expanded', String(open));
    });
    $$('#navLinks a').forEach((a) => a.addEventListener('click', () => $('#navLinks').classList.remove('open')));

    $('#moreBtn').addEventListener('click', () => {
      const o = $('#older'); o.hidden = !o.hidden;
      $('#moreBtn').setAttribute('aria-expanded', String(!o.hidden));
      $('#moreBtn').textContent = o.hidden ? CONTENT[current].exp.showMore : CONTENT[current].exp.showLess;
    });

    // Vídeos: miniatura → iframe al hacer clic (no carga YouTube hasta entonces)
    $('#videos').addEventListener('click', (e) => {
      const b = e.target.closest('.video'); if (!b) return;
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`;
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true; f.title = b.querySelector('b').textContent;
      const box = document.createElement('div'); box.className = 'video playing';
      box.appendChild(f); b.replaceWith(box);
    });

    // Sombra de la nav al hacer scroll
    const nav = $('#nav');
    addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 8), { passive: true });
  });
})();
