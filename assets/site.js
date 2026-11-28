(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = document.getElementById('top');
  const hero = document.querySelector('.hero, .phero');
  const onScroll = () => top.classList.toggle('fixed', scrollY > (hero ? hero.offsetHeight - 80 : 40));
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // which part of the site we are in
  const section = document.body.dataset.nav;
  if (section) document.querySelectorAll(`[data-nav="${section}"]`).forEach(el => el.classList.add('active'));

  // menus
  document.querySelectorAll('.dd > button').forEach(b => b.addEventListener('click', () => {
    const dd = b.parentElement, open = !dd.classList.contains('open');
    document.querySelectorAll('.dd.open').forEach(x => { x.classList.remove('open'); x.firstElementChild.setAttribute('aria-expanded', 'false'); });
    dd.classList.toggle('open', open); b.setAttribute('aria-expanded', String(open));
  }));
  document.addEventListener('click', e => { if (!e.target.closest('.dd')) document.querySelectorAll('.dd.open').forEach(x => x.classList.remove('open')); });
  const burger = document.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', () => { const o = top.classList.toggle('open'); burger.setAttribute('aria-expanded', String(o)); burger.textContent = o ? 'Close' : 'Menu'; });
    document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => { top.classList.remove('open'); burger.textContent = 'Menu'; }));
  }

  // count stats up when they scroll in
  const count = el => {
    if (reduce) return;
    const end = +el.dataset.count, suf = el.dataset.suffix || '', from = +(el.dataset.from || 0);
    const t0 = performance.now(), dur = 1400;
    const tick = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(from + (end - from) * e) + suf; if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    const v = e.target.querySelector('[data-count]'); if (v) count(v);
    io.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));

  // filter buttons: a group with data-filter-for="<selector>", buttons with data-f, items with data-c (space separated)
  document.querySelectorAll('[data-filter-for]').forEach(group => {
    const items = document.querySelectorAll(group.dataset.filterFor + ' [data-c]');
    const btns = group.querySelectorAll('button[data-f]');
    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      items.forEach(t => { t.hidden = b.dataset.f !== 'all' && !t.dataset.c.split(' ').includes(b.dataset.f); });
    }));
  });
  // home page calculator tabs
  const tabs = document.querySelectorAll('.tabs button');
  tabs.forEach(b => b.addEventListener('click', () => {
    tabs.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    document.querySelectorAll('#tgrid .tool').forEach(t => { t.hidden = b.dataset.f !== 'all' && t.dataset.c !== b.dataset.f; });
  }));
  // blog search
  const q = document.getElementById('postq');
  if (q) q.addEventListener('input', () => {
    const v = q.value.trim().toLowerCase();
    document.querySelectorAll('#posts .post').forEach(p => { p.hidden = !!v && !p.textContent.toLowerCase().includes(v); });
  });

  // open now, from the published hours (Mon to Fri, 9 to 6, Toronto)
  const st = document.querySelectorAll('[data-open-status]');
  if (st.length) {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(p => [p.type, p.value]));
    const di = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(parts.weekday), h = +parts.hour + (+parts.minute) / 60;
    const wd = di > -1 && di < 5, open = wd && h >= 9 && h < 18;
    const msg = open ? 'Open now, until 6 PM' : wd && h < 9 ? 'Closed, opens today at 9 AM' : di >= 4 ? 'Closed, opens Monday at 9 AM' : 'Closed, opens tomorrow at 9 AM';
    st.forEach(el => { el.innerHTML = `<span class="dot${open ? ' on' : ''}"></span>${msg}`; });
  }

  // cookies
  const ck = document.getElementById('cookie');
  if (ck) {
    let asked = false;
    try { asked = !!localStorage.getItem('muia-cookies'); } catch {}
    const show = () => { if (!asked) ck.classList.add('show'); };
    // shown after the first scroll so it never sits over the first screen's buttons
    addEventListener('scroll', function once() { if (scrollY > 120) { show(); removeEventListener('scroll', once); } }, { passive: true });
    ck.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { try { localStorage.setItem('muia-cookies', b.dataset.c); } catch {} ck.classList.remove('show'); }));
  }
})();
