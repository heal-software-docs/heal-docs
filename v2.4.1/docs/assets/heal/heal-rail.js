/* HEAL Docs static site, the docs-as-code design (export.mjs --design rail; loaded after heal.js, only when the design is on):
   "Copy for LLM" copies the page's Markdown, "Was this doc helpful?" thanks a Yes and turns a No into a prefilled GitHub issue
   (nothing is sent anywhere by this site), and the left navigation can be hidden on wide screens (remembered in this browser). */
(function () {
  // ---------- "Copy for LLM": the page's Markdown (written next to the page by build.mjs) on the clipboard
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {   // plain http (an internal preview): the older copy command
      var area = document.createElement('textarea');
      area.value = text; area.setAttribute('readonly', ''); area.style.position = 'fixed'; area.style.top = '-1000px';
      document.body.appendChild(area); area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(area);
      if (ok) resolve(); else reject(new Error('copy failed'));
    });
  }
  document.querySelectorAll('[data-heal-copy-md]').forEach(function (button) {
    var label = button.querySelector('span'), text = label.textContent, timer, markdown = null;
    var url = new URL(button.getAttribute('data-heal-copy-md'), location.href).href;
    // fetched when the pointer or focus reaches the button, so the copy itself happens inside the click
    var load = function () {
      if (!markdown) markdown = fetch(url, { credentials: 'omit' })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
        .then(function (t) { return t.replace(/^﻿/, ''); })
        .catch(function (err) { markdown = null; throw err; });
      return markdown;
    };
    var show = function (message, done) {
      label.textContent = message; button.classList.toggle('is-done', done);
      clearTimeout(timer); timer = setTimeout(function () { label.textContent = text; button.classList.remove('is-done'); }, 2000);
    };
    button.addEventListener('pointerenter', function () { load().catch(function () {}); });
    button.addEventListener('focus', function () { load().catch(function () {}); });
    button.addEventListener('click', function () {
      var copying;
      if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write && window.isSecureContext) {
        // a promised item keeps Safari's click permission while the text is still loading
        copying = navigator.clipboard.write([new ClipboardItem({ 'text/plain': load().then(function (t) { return new Blob([t], { type: 'text/plain' }); }) })])
          .catch(function () { return load().then(copyText); });
      } else copying = load().then(copyText);
      copying.then(function () { show('Copied', true); }, function () { show('Could not copy', false); });
    });
    button.hidden = false;
  });

  // ---------- "Was this doc helpful?": Yes thanks the reader; No asks what was missing and opens a GitHub issue with it
  document.querySelectorAll('.heal-helpful').forEach(function (box) {
    var yes = box.querySelector('[data-helpful=yes]'), no = box.querySelector('[data-helpful=no]');
    var thanks = box.querySelector('.heal-helpful-thanks'), more = box.querySelector('.heal-helpful-more');
    var area = more.querySelector('textarea'), github = more.querySelector('.heal-helpful-github'), d = box.dataset;
    // the issue form (doc-feedback.yml in the repository) takes its fields from the address
    var issueUrl = function () {
      var p = new URLSearchParams();
      p.set('template', d.template);
      p.set('title', 'Docs feedback: ' + d.title + ' (' + d.version + ')');
      p.set('page', d.url || location.href.split('#')[0]);
      p.set('version', d.version);
      var words = area.value.trim();
      if (words) p.set('details', words);
      return d.issues + '?' + p.toString();
    };
    var thank = function (message) { thanks.textContent = message; thanks.hidden = false; };
    yes.setAttribute('aria-pressed', 'false'); no.setAttribute('aria-pressed', 'false');
    yes.addEventListener('click', function () {
      yes.setAttribute('aria-pressed', 'true'); no.setAttribute('aria-pressed', 'false');
      more.hidden = true; thank('Thanks for your feedback!');
    });
    no.addEventListener('click', function () {
      no.setAttribute('aria-pressed', 'true'); yes.setAttribute('aria-pressed', 'false');
      thanks.hidden = true; more.hidden = false; github.href = issueUrl(); area.focus();
    });
    area.addEventListener('input', function () { github.href = issueUrl(); });
    github.addEventListener('click', function () {
      github.href = issueUrl();
      setTimeout(function () { more.hidden = true; thank('Thanks! Finish the issue on GitHub, in the new tab.'); }, 0);
    });
    box.hidden = false;
  });

  // ---------- hide or show the left navigation on wide screens; main.html applies the saved choice before the page draws
  var root = document.documentElement;
  var setNav = function (hidden) {
    root.classList.toggle('heal-nav-hidden', hidden);
    try { localStorage.setItem('healNavHidden', hidden ? '1' : '0'); } catch (err) { /* storage is optional */ }
    var next = document.querySelector(hidden ? '.heal-nav-show' : '.heal-nav-hide');
    if (next) next.focus();
  };
  document.querySelectorAll('.heal-nav-hide').forEach(function (b) { b.addEventListener('click', function () { setNav(true); }); });
  document.querySelectorAll('.heal-nav-show').forEach(function (b) { b.addEventListener('click', function () { setNav(false); }); });
})();

// ---------- home page: the hero's glow follows the mouse and the dots under the pointer light up (owner 2026-12-10, "when
// hover mouse the glow light should move"). Mouse and pen only (a finger scrolls the page), never with reduced motion. The
// glow eases toward the pointer and back to the top centre when it leaves; the animation stops once the glow is in place.
(function () {
  var hero = document.querySelector('.heal-hub-hero');
  if (!hero || !window.requestAnimationFrame) return;
  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var dx = 0, dy = 0, tx = 0, ty = 0, raf = 0;
  function step() {
    dx += (tx - dx) * 0.09; dy += (ty - dy) * 0.09;
    if (Math.abs(tx - dx) < 0.4 && Math.abs(ty - dy) < 0.4) { dx = tx; dy = ty; raf = 0; } else { raf = window.requestAnimationFrame(step); }
    hero.style.setProperty('--glow-dx', dx.toFixed(1) + 'px');
    hero.style.setProperty('--glow-dy', dy.toFixed(1) + 'px');
  }
  function go() { if (!raf) raf = window.requestAnimationFrame(step); }
  hero.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch' || (reduce && reduce.matches)) return;
    var r = hero.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
    tx = px - r.width / 2; ty = py;   // the glow's centre rests at the top centre
    hero.style.setProperty('--lit-x', Math.round(px) + 'px');
    hero.style.setProperty('--lit-y', Math.round(py) + 'px');
    hero.classList.add('heal-hub-hero--lit');
    go();
  }, { passive: true });
  hero.addEventListener('pointerleave', function () { tx = 0; ty = 0; hero.classList.remove('heal-hub-hero--lit'); go(); });
})();

// ---------- home page: the chosen role's sentence under "Get started" types itself out (owner 2026-12-10) the first time the
// section is on screen, and again whenever the role changes. The whole sentence stays in the page, the part not typed yet
// transparent, so the layout never moves and screen readers read it whole. Not with reduced motion or without
// IntersectionObserver (the sentence then simply shows).
(function () {
  var leads = [].slice.call(document.querySelectorAll('.heal-hub-type'));
  var section = document.querySelector('.heal-hub-start');
  if (!leads.length || !section || !('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var timer = 0;
  leads.forEach(function (el) {
    var text = el.textContent, shown = document.createElement('span'), caret = document.createElement('span'), rest = document.createElement('span');
    shown.className = 'heal-hub-type-shown'; caret.className = 'heal-hub-type-caret'; caret.setAttribute('aria-hidden', 'true'); rest.className = 'heal-hub-type-rest';
    rest.textContent = text; el.textContent = '';
    el.appendChild(shown); el.appendChild(caret); el.appendChild(rest);
    el.healType = { text: text, shown: shown, rest: rest };
  });
  function show(el, n) { var t = el.healType; t.shown.textContent = t.text.slice(0, n); t.rest.textContent = t.text.slice(n); }
  function type(el) {
    clearTimeout(timer);
    leads.forEach(function (o) { if (o !== el) { show(o, o.healType.text.length); o.classList.add('heal-hub-typed'); } });
    var i = 0, text = el.healType.text;
    el.classList.remove('heal-hub-typed');
    (function next() {
      show(el, i);
      if (i >= text.length) { el.classList.add('heal-hub-typed'); return; }
      var ch = text.charAt(i++);
      timer = setTimeout(next, ch === ',' || ch === '.' ? 120 : 18);   // a bit faster (owner 2026-12-10): was 180 / 28
    })();
  }
  function current() { for (var i = 0; i < leads.length; i++) if (leads[i].offsetParent !== null) return leads[i]; return null; }
  var io = new IntersectionObserver(function (entries) {
    if (!entries.some(function (e) { return e.isIntersecting; })) return;
    io.disconnect();
    var el = current(); if (el) type(el);
  }, { threshold: 1 });
  leads.forEach(function (el) { io.observe(el.parentNode); });   // the sentence itself (a hidden role's never intersects)
  [].forEach.call(document.querySelectorAll('.heal-role-radio'), function (r) {
    r.addEventListener('change', function () { window.requestAnimationFrame(function () { var el = current(); if (el) type(el); }); });
  });
})();
