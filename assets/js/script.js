'use strict';

(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const { SITE, UI } = window;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Runs fn on every frame, only while el is on screen */
  const whileVisible = (el, fn) => {
    let on = false, id = 0;
    const loop = (t) => { fn(t); if (on) id = requestAnimationFrame(loop); };
    new IntersectionObserver(([e]) => {
      cancelAnimationFrame(id);
      on = e.isIntersecting;
      if (on) id = requestAnimationFrame(loop);
    }).observe(el);
  };

  /* ---------- content from config.js ---------- */
  $('[data-projects]').innerHTML = SITE.projects.map(UI.ProjectCard).join('');
  $('[data-skills]').innerHTML = SITE.skills.map(UI.SkillCluster).join('');
  $('[data-research]').innerHTML = SITE.research.map(UI.ResearchTile).join('');
  $('[data-exploring]').innerHTML = SITE.exploring.map(UI.ExploreItem).join('');
  $('[data-year]').textContent = new Date().getFullYear();

  $$('[data-icon]').forEach((el) => el.insertAdjacentHTML('afterbegin', UI.icon(el.dataset.icon)));
  $$('[data-link-text]').forEach((el) => { el.textContent = SITE.links[el.dataset.linkText]; });
  $$('[data-link]').forEach((el) => {
    const key = el.dataset.link, value = SITE.links[key];
    if (!value) { (el.closest('li') || el).hidden = true; return; }
    el.href = key === 'email' ? `mailto:${value}` : key === 'resume' ? value.split('/').map(encodeURIComponent).join('/') : value;
    if (UI.validUrl(value)) { el.target = '_blank'; el.rel = 'noopener'; }
  });

  /* ---------- resume: use whatever file is in the resume folder, any name ---------- */
  const isResume = (name) => /\.(pdf|docx?)$/i.test(name);

  /* GitHub's public file list. On github.io the repository is worked out from the address. */
  const listFromGitHub = async () => {
    const host = location.hostname.match(/^([^.]+)\.github\.io$/i);
    const repo = SITE.links.githubRepo || (host && `${host[1]}/${location.pathname.split('/').filter((p) => p && !p.endsWith('.html'))[0] || location.hostname}`);
    if (!repo) return [];
    const res = await fetch(`https://api.github.com/repos/${repo}/contents/resume`);
    return res.ok ? (await res.json()).map((f) => f.name).filter(isResume) : [];
  };

  /* Folder page shown by VS Code Live Server and similar local servers */
  const listFromServer = async () => {
    const res = await fetch('./resume/', { cache: 'no-store' });
    if (!res.ok) return [];
    const page = new DOMParser().parseFromString(await res.text(), 'text/html');
    return $$('a[href]', page).map((a) => decodeURIComponent(a.getAttribute('href').split(/[?#]/)[0].split('/').pop())).filter(isResume);
  };

  (async () => {
    for (const list of [listFromServer, listFromGitHub]) {
      const files = await list().catch(() => []);
      if (!files.length) continue;
      /* If the old resume was left in the folder, prefer the newly added one */
      const file = files.find((f) => `resume/${f}` !== SITE.links.resume) || files[0];
      $$('[data-link="resume"]').forEach((el) => { el.href = `./resume/${encodeURIComponent(file)}`; el.hidden = false; });
      return;
    }
  })();

  /* ---------- detection box: a bracket that travels between items ---------- */
  const makeBracket = (list) => {
    const box = document.createElement('li');
    box.className = 'bracket';
    box.setAttribute('role', 'presentation');
    list.append(box);
    return (el) => {
      if (!el) { box.style.opacity = 0; return; }
      const a = list.getBoundingClientRect(), b = el.getBoundingClientRect();
      if (!b.width) return;
      Object.assign(box.style, { opacity: 1, width: `${b.width}px`, height: `${b.height}px`, transform: `translate(${b.left - a.left}px, ${b.top - a.top}px)` });
    };
  };

  /* ---------- navigation ---------- */
  const header = $('[data-header]'), toggle = $('[data-nav-toggle]'), navList = $('[data-nav-list]');
  const navLinks = $$('[data-nav-link]'), moveNav = makeBracket(navList);
  const sections = navLinks.map((a) => $(a.hash));
  const toTop = $('[data-to-top]');
  let current = null;

  const setMenu = (open) => {
    header.classList.toggle('nav-active', open);
    toggle.setAttribute('aria-expanded', open);
    $('.nav-toggle-label').textContent = open ? 'Close' : 'Menu';
    if (open) requestAnimationFrame(() => moveNav(current));
  };
  toggle.addEventListener('click', () => setMenu(!header.classList.contains('nav-active')));
  navLinks.forEach((a) => {
    a.addEventListener('click', () => setMenu(false));
    a.addEventListener('mouseenter', () => moveNav(a));
  });
  navList.addEventListener('mouseleave', () => moveNav(current));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('nav-active')) { setMenu(false); toggle.focus(); }
  });
  document.addEventListener('click', (e) => { if (!header.contains(e.target)) setMenu(false); });

  const spy = () => {
    header.classList.toggle('is-stuck', window.scrollY > 20);
    toTop.classList.toggle('is-shown', window.scrollY > window.innerHeight);
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    let i = atEnd ? sections.length - 1 : 0;
    if (!atEnd) sections.forEach((s, k) => { if (s.getBoundingClientRect().top <= window.innerHeight * .35) i = k; });
    if (navLinks[i] === current) return;
    current = navLinks[i];
    navLinks.forEach((a) => (a === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    moveNav(current);
  };
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; spy(); });
  }, { passive: true });
  spy();

  /* ---------- currently exploring: the box moves from topic to topic ---------- */
  const explore = $('[data-exploring]'), topics = $$('button', explore), moveTopic = makeBracket(explore);
  let topic = 0, held = false;
  const setTopic = (i) => { topic = i; topics.forEach((b, k) => b.classList.toggle('is-active', k === i)); moveTopic(topics[i]); };
  topics.forEach((b, i) => ['mouseenter', 'focus', 'click'].forEach((n) => b.addEventListener(n, () => { held = true; setTopic(i); })));
  explore.addEventListener('mouseleave', () => { held = false; });
  explore.addEventListener('focusout', () => { held = false; });
  if (!reduced) {
    let last = 0;
    whileVisible(explore, (t) => { if (!held && t - last > 2400) { last = t; setTopic((topic + 1) % topics.length); } });
  }

  const realign = () => { moveNav(current); setTopic(topic); };
  window.addEventListener('resize', realign);
  if (document.fonts) document.fonts.ready.then(realign);
  realign();

  /* ---------- contact form (Formspree, sent without leaving the page) ---------- */
  const form = $('[data-contact-form]'), status = $('[data-form-status]');
  if (SITE.links.formEndpoint) form.action = SITE.links.formEndpoint;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const button = $('button', form);
    button.disabled = true;
    status.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      status.textContent = 'Message sent. I will reply by email.';
    } catch (err) {
      status.textContent = `Your message was not sent. Check your connection and try again, or email ${SITE.links.email}.`;
    }
    button.disabled = false;
  });
})();
