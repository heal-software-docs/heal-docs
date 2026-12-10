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
