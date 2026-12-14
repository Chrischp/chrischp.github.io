(() => {
  'use strict';
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));
  const root = document.documentElement;
  let theme = 'light';
  try { theme = localStorage.getItem('chenhui-homepage-theme') || 'light'; } catch (_) {}
  const setTheme = (next) => {
    root.dataset.theme = next === 'dark' ? 'dark' : 'light';
    $('#theme-toggle').setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    try { localStorage.setItem('chenhui-homepage-theme', root.dataset.theme); } catch (_) {}
  };
  setTheme(theme);
  $('#theme-toggle').addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  const menu = $('.menu-button'), nav = $('nav');
  const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); };
  menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded',String(open)); });
  $$('nav a').forEach(a => a.addEventListener('click', closeMenu));
  const sections = $$('main > section');
  const navLinks = $$('nav a[href^="#"]');
  let pending = false;
  function updateNav() {
    const offset = $('.header').offsetHeight + 110;
    let current = sections[0].id;
    for (const sec of sections) if (sec.getBoundingClientRect().top < offset) current = sec.id;
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) current = sections.at(-1).id;
    navLinks.forEach(a => { const active = a.hash === '#' + current; a.classList.toggle('current',active); if(active) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current'); });
    pending = false;
  }
  addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(updateNav); } }, {passive:true});
  updateNav();
  const more = $('.show-more');
  more.addEventListener('click', () => { const expanded = more.getAttribute('aria-expanded') === 'true'; $$('.older-news').forEach(li => li.hidden = expanded); more.setAttribute('aria-expanded', String(!expanded)); more.textContent = expanded ? 'Show more' : 'Show less'; });
  const papers = JSON.parse($('#publication-data').textContent);
  const cite = $('#cite-dialog'); let selected;
  $$('.cite').forEach(button => button.addEventListener('click', () => {
    selected = papers.find(p => p.id === button.dataset.id);
    if (!selected) return;
    $('#citation-text').textContent = selected.bibtex;
    $('#citation-status').textContent = '';
    cite.showModal();
  }));
  $('#copy-citation').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(selected.bibtex); }
    catch (_) { const temp = document.createElement('textarea'); temp.value = selected.bibtex; cite.append(temp); temp.select(); document.execCommand('copy'); temp.remove(); }
    $('#citation-status').textContent = 'Copied to clipboard.';
  });
  $('#download-citation').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([selected.bibtex + '\n'], {type: 'application/x-bibtex'}));
    const a = document.createElement('a'); a.href = url; a.download = selected.id + '.bib'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  const search = $('#search-dialog'), input = $('#search-input'), results = $('#search-results');
  function renderSearch() {
    const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    results.replaceChildren();
    if (!words.length) { results.textContent = 'Enter a keyword, author, or publication venue.'; return; }
    const matches = papers.filter(p => words.every(w => (p.title+' '+p.authors+' '+p.venue).toLowerCase().includes(w)));
    if (!matches.length) { results.textContent = 'No matching publications.'; return; }
    for (const p of matches) {
      const row = document.createElement('div'); row.className = 'search-result';
      const a = document.createElement('a'); a.href = '#' + p.id; a.textContent = p.title; a.addEventListener('click', () => search.close());
      const desc = document.createElement('p'); desc.textContent = p.venue;
      row.append(a,desc); results.append(row);
    }
  }
  $('#search-open').addEventListener('click', () => { input.value = ''; renderSearch(); search.showModal(); input.focus(); });
  input.addEventListener('input', renderSearch);
  $$('dialog').forEach(dialog => { $('.close-dialog',dialog).addEventListener('click', () => dialog.close()); dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } }); });
  $$('.filter').forEach(button => button.addEventListener('click', () => {
    $$('.filter').forEach(b => { const active = b === button; b.classList.toggle('active',active); b.setAttribute('aria-pressed',String(active)); });
    $$('.project').forEach(p => p.hidden = button.dataset.category !== 'all' && p.dataset.category !== button.dataset.category);
  }));
})();

(() => {
 const imgs = [...document.querySelectorAll('img[data-original-src]')];
 const load = (img) => {
   if (img.dataset.figureAttempted) return;
   img.dataset.figureAttempted='true';
   const real = new Image();
   real.referrerPolicy='no-referrer';
   real.onload=()=>{ img.src=real.src; img.alt=img.dataset.originalAlt||img.alt; img.dataset.figureLoaded='true'; };
   real.onerror=()=>{ img.dataset.figureLoaded='false'; };
   real.src=img.dataset.originalSrc;
 };
 if ('IntersectionObserver' in window) {
   const obs=new IntersectionObserver((entries)=>{for(const e of entries) if(e.isIntersecting){obs.unobserve(e.target);load(e.target);}}, {rootMargin:'350px'});
   imgs.forEach(i=>obs.observe(i));
 } else imgs.forEach(load);
})();
