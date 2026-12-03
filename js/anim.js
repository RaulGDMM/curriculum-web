/* Animaciones de carga: entrada escalonada del hero, typing con cursor,
   terminal "ejecutándose", contadores y aparición de secciones al hacer scroll. */
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let run = 0; // invalida animaciones en curso al cambiar de idioma

  async function type(el, text, speed, id) {
    el.textContent = '';
    for (const ch of text) {
      if (id !== run) return false;
      el.textContent += ch;
      await sleep(speed + Math.random() * speed * 0.6);
    }
    return true;
  }

  function countUp(el) {
    const raw = el.textContent.trim();
    const m = raw.match(/^(\d+)(.*)$/);
    if (!m) return;
    const end = +m[1], suffix = m[2], t0 = performance.now(), dur = 1400;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * e) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    el.textContent = '0' + suffix;
    requestAnimationFrame(step);
  }

  window.heroAnim = async function (first) {
    const id = ++run;
    const hi = document.querySelector('h1 .grad');
    const cmd = document.getElementById('termCmd');
    const out = document.getElementById('termOut');
    const okMark = document.querySelector('.term .ok');
    if (reduce) return;

    const hiText = hi.textContent, cmdText = cmd.textContent, outText = out.textContent;
    if (first) document.body.classList.add('intro');
    hi.textContent = ''; cmd.textContent = ''; out.textContent = '';
    okMark.style.visibility = 'hidden';
    hi.classList.add('caret');

    await sleep(first ? 650 : 150);
    if (!(await type(hi, hiText, 55, id))) return;
    await sleep(350);
    hi.classList.remove('caret');
    cmd.classList.add('caret');
    if (!(await type(cmd, cmdText, 40, id))) return;
    await sleep(450);
    cmd.classList.remove('caret');
    okMark.style.visibility = '';
    out.textContent = outText;
    out.classList.add('pop');
    setTimeout(() => out.classList.remove('pop'), 800);
  };

  window.statsAnim = function () {
    if (reduce) return;
    document.querySelectorAll('.stat b').forEach((b, i) => setTimeout(() => countUp(b), 900 + i * 120));
  };

  document.addEventListener('DOMContentLoaded', () => {
    // Cabecera: se oculta al bajar y reaparece al subir; barra de progreso de lectura
    const nav = document.getElementById('nav');
    const bar = document.createElement('div'); bar.className = 'progress'; document.body.appendChild(bar);
    let lastY = scrollY, ticking = false;
    const onScroll = () => {
      const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      nav.classList.toggle('scrolled', y > 10);
      const menuOpen = document.getElementById('navLinks').classList.contains('open');
      if (!menuOpen && Math.abs(y - lastY) > 6) nav.classList.toggle('hidden', y > lastY && y > 120);
      lastY = y; ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    if (reduce || !('IntersectionObserver' in window)) return;

    // Aparición al hacer scroll: títulos, bloques y elementos escalonados
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) {
        const t = e.target; t.classList.add('in'); io.unobserve(t);
        setTimeout(() => { t.classList.remove('reveal', 'in', 'up', 'left', 'right', 'zoom'); t.style.transitionDelay = ''; }, 1500);
      }
    }), { threshold: 0.14, rootMargin: '0px 0px -60px 0px' });
    const watch = (sel, kind) => document.querySelectorAll(sel).forEach((el) => {
      if (el.dataset.rv) return; el.dataset.rv = '1';
      el.classList.add('reveal', kind);
      const sibs = [...el.parentElement.children].filter((x) => x.matches(sel));
      el.style.transitionDelay = `${Math.min(sibs.indexOf(el), 6) * 90}ms`;
      io.observe(el);
    });
    // se reaplica tras cada render (cambio de idioma regenera el DOM)
    window.revealAll = () => {
      watch('.section h2, .section-intro, .sub', 'up');
      watch('.t-item', 'left');
      watch('.feature', 'zoom');
      watch('.page', 'up');
      watch('.pillar, .about-grid .cats', 'up');
      watch('.edu-list li, .skill-row, .langs-list li', 'right');
      watch('.contact-grid > .card', 'zoom');
    };
    window.revealAll();
    // red de seguridad: lo que ya quedó por encima del viewport se muestra siempre
    addEventListener('scroll', () => document.querySelectorAll('.reveal:not(.in)').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (el.offsetParent && r.top < innerHeight * 0.9) { el.classList.add('in'); io.unobserve(el); }
    }), { passive: true });

    // Parallax suave del fondo cuadriculado y la foto
    const avatar = document.querySelector('.avatar');
    addEventListener('scroll', () => {
      if (scrollY < 900) avatar.style.translate = `0 ${scrollY * 0.12}px`;
    }, { passive: true });
  });
})();
