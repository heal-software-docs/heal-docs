/* HEAL Docs static site, the docs-as-code design (export.mjs --design rail; loaded after heal.js, only when the design is on):
   "Copy for LLM" copies the page's Markdown, "Was this doc helpful?" sends the answer from the page when the site is built with
   --feedback-url (else it thanks a Yes and turns a No into a prefilled GitHub issue), and the left navigation can be hidden on
   wide screens (remembered in this browser). */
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

  // ---------- "Was this doc helpful?" (heal-helpful.html). Built with --feedback-url (owner 2026-12-18: "make it similar to
  // newrelic") the answer is sent from the page to that address (static-site/feedback-google: a Google Sheet, no IT needed;
  // or static-site/feedback-lambda: AWS): Yes at once; No opens a short
  // form (what was missing, an optional email) that "Send feedback" sends; then a thank-you with Reset. One POST per answer, as
  // JSON in a text/plain body: a simple request, so the browser sends no CORS pre-check. The thank-you shows at once (a Google
  // web app takes 2-10 s to answer); if the answer is turned down or can't be sent, the error replaces it and the answer comes
  // back to be sent again. Without --feedback-url, Yes is thanked and No opens a prefilled GitHub issue (below).
  function sendFromPage(box, yes, no, thanks, more, d) {
    var question = box.querySelector('.heal-helpful-question'), buttons = box.querySelector('.heal-helpful-buttons');
    var area = more.querySelector('textarea'), email = more.querySelector('input[type=email]'), trap = more.querySelector('input[name=website]');
    var send = more.querySelector('.heal-helpful-send'), error = box.querySelector('.heal-helpful-error'), reset = thanks.querySelector('.heal-helpful-reset');
    // the receivers' own check (feedback-google/Code.gs, feedback-lambda/index.mjs); the browser's type=email lets name@company through
    var EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]+$/;
    var press = function (b) { yes.setAttribute('aria-pressed', String(b === yes)); no.setAttribute('aria-pressed', String(b === no)); };
    var oops = function (message) { error.textContent = message; error.hidden = false; };
    var shown = 0;   // the answer on screen: Reset or a newer answer makes an older one's failure moot
    var post = function (helpful) {
      var mine = ++shown;
      error.hidden = true; more.hidden = true; question.hidden = true; buttons.hidden = true; thanks.hidden = false; reset.focus();
      fetch(d.endpoint, {
        method: 'POST', mode: 'cors', credentials: 'omit', headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify({ helpful: helpful, missingText: helpful ? '' : area.value.trim(), email: helpful ? '' : email.value.trim(),
          articleId: d.articleId || '', articleTitle: d.title, pageUrl: d.url || location.href.split('#')[0], version: d.version, website: trap.value })
      }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(function (answer) {
        // the receiver must say {"ok":true}: a Google Apps Script web app answers 200 even when it turns an answer down
        if (!answer || answer.ok !== true) throw new Error((answer && answer.error) || 'not saved');
      }).catch(function () {
        if (mine !== shown) return;
        var focused = box.contains(document.activeElement);   // never pull a reader who has moved on back to the box
        thanks.hidden = true; question.hidden = false; buttons.hidden = false; more.hidden = helpful;
        oops("Couldn't send your feedback. Please try again.");
        if (focused) (helpful ? yes : send).focus({ preventScroll: true });
      });
    };
    press(null);
    yes.addEventListener('click', function () { press(yes); post(true); });
    no.addEventListener('click', function () { press(no); error.hidden = true; more.hidden = false; area.focus(); });
    more.addEventListener('submit', function (e) {
      e.preventDefault();
      var address = email.value.trim();
      if (address && !(email.checkValidity() && EMAIL.test(address))) { oops('Check the email address, or leave it empty.'); email.focus(); return; }
      post(false);
    });
    reset.addEventListener('click', function () {
      shown++;
      more.reset(); press(null); error.hidden = true; thanks.hidden = true; question.hidden = false; buttons.hidden = false; yes.focus();
    });
    box.hidden = false;
  }
  document.querySelectorAll('.heal-helpful').forEach(function (box) {
    var yes = box.querySelector('[data-helpful=yes]'), no = box.querySelector('[data-helpful=no]');
    var thanks = box.querySelector('.heal-helpful-thanks'), more = box.querySelector('.heal-helpful-more'), d = box.dataset;
    if (d.endpoint) { sendFromPage(box, yes, no, thanks, more, d); return; }
    var area = more.querySelector('textarea'), github = more.querySelector('.heal-helpful-github');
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

  // ---------- right column: "On this page" takes the free height and gives it back when the feedback form opens
  // (heal-rail.css), but the card must not shrink below its fixed parts, or the form would be cut off under "Edit this doc".
  // Its minimum = the "On this page" part's minimum (CSS min-height for long lists, else its height) + the feedback box as it
  // opens and closes; a window too short for that scrolls the whole column instead.
  if (window.ResizeObserver) document.querySelectorAll('.md-sidebar--secondary .heal-rail-card').forEach(function (card) {
    var nav = card.querySelector('.md-nav--secondary'), help = card.querySelector('.heal-helpful');
    var outer = function (el, h) { var cs = getComputedStyle(el); return h + (parseFloat(cs.marginTop) || 0) + (parseFloat(cs.marginBottom) || 0); };
    var fit = function () {
      var min = 0;   // (Material gives "On this page" a negative bottom margin, so margins count)
      if (nav && nav.offsetParent) min += outer(nav, parseFloat(getComputedStyle(nav).minHeight) || nav.offsetHeight);
      if (help && help.offsetParent) min += outer(help, help.offsetHeight);
      card.style.minHeight = min ? Math.ceil(min + card.offsetHeight - card.clientHeight) + 'px' : '';
    };
    var watch = new ResizeObserver(fit);
    [nav, help].forEach(function (el) { if (el) watch.observe(el); });
    fit();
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

// ---------- home page: the role's learning path (staircase 2026-12-16, reworked the same day to the owner's design
// brief; since the owner's second note that day no step numbers and no line: heal-rail.css puts a small arrow between each
// two cards). Chooses each path's layout from the width available and its number of steps (heal-rail.css describes the
// three layouts) and keeps the role's sentence clear of a staircase. Pointing at a card lights the arrow into it (CSS).
// Since the owner's later note that day ("remove the description, keep only the title") a card in a row shows only its
// icon and title and grows to show the rest when pointed at: measure() gives each card the height that takes (CSS does
// the rest). Without JavaScript the steps stay the
// vertical list, every card with its description.
(function () {
  var paths = [].slice.call(document.querySelectorAll('.heal-path'));
  var section = document.querySelector('.heal-hub-start');
  if (!paths.length || !section) return;
  var clamp = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };
  var stepsOf = function (p) { return [].slice.call(p.querySelectorAll('.heal-path-step')); };
  var visible = function (p) { return p.offsetParent !== null; };

  // --- the layout. A card must stay readable: at least MIN_ROW px wide (MIN_TWO in two rows beside the guide), and never
  // narrower than the longest word of any step title needs (minCard). Every role with up to 8 steps is measured as if it had
  // as many steps as the longest of them, so at a given width all those roles get the same layout (and the same gaps) and
  // choosing another role does not change the shape of the page. Seven or eight steps make the compact staircase (closer
  // cards, a slimmer guide); 9 or more steps never make one row. In a staircase the gaps hold the arrows: each gap is as wide
  // as the space allows between GAPS[0] and GAPS[1] (heal-rail.css sizes the arrows from it), and the upright guide is 18% of
  // the width (184-250px), or GUIDE_MIN when that keeps the steps in one row; both are set on the path (--gap, --guide-w).
  // GAP_TWO is the two rows' --gap and SPINE_GAP their --guide-gap in heal-rail.css.
  var MIN_ROW = 136, MIN_TWO = 150, MIN_WIDE = 640, GAP_TWO = 14, GUIDE_MIN = 184, SPINE_GAP = 30;
  var GAPS = [18, 28], GAPS_COMPACT = [16, 22];
  var minCard = MIN_ROW;
  // the widest gap (whole pixels, up to lim[1]) that leaves k cards of the minimum width beside a guide g px wide, or 0 when
  // even lim[0] leaves too little. With a guide there are k gaps (the last one before the guide), without one k - 1
  function gapFor(W, k, g, hasGuide, lim) {
    var gaps = hasGuide ? k : k - 1, spare = W - g - k * Math.max(MIN_ROW, minCard);
    if (gaps < 1) return spare >= 0 ? lim[1] : 0;
    var gap = Math.floor(Math.min(lim[1], spare / gaps));
    return gap >= lim[0] ? gap : 0;
  }
  function choose(n, nRef, hasGuide, W) {
    var below = { layout: 'timeline', guide: hasGuide ? 'below' : '' };
    if (!n || W < MIN_WIDE) return below;
    var fit = n <= 8 ? Math.max(n, nRef) : n;
    if (n <= 8) {
      var compact = fit >= 7, lim = compact ? GAPS_COMPACT : GAPS, up = null;
      var sizes = !hasGuide ? [0] : compact ? [GUIDE_MIN] : [clamp(W * .18, GUIDE_MIN, 250), GUIDE_MIN];
      for (var s = 0; s < sizes.length && !up; s++) { var gp = gapFor(W, fit, sizes[s], hasGuide, lim); if (gp) up = { gap: gp, guideW: sizes[s] }; }
      if (!up && n <= 2) up = { gap: lim[0], guideW: sizes[sizes.length - 1] };
      if (up) {
        // the guide on its side at the end of a short staircase (one to three steps), where an upright guide would be taller
        // than the cards and stretch them
        if (hasGuide && n <= 3) {
          var side = clamp(W * .36, 360, 460), gs = gapFor(W, n, side, true, GAPS);
          if (gs) return { layout: 'stairs', guide: 'end', compact: false, gap: gs, guideW: side };
        }
        return { layout: 'stairs', guide: hasGuide ? 'right' : '', compact: n >= 7, gap: up.gap, guideW: up.guideW };
      }
    }
    // two rows: n + 1 columns over the width plus one gap (the cards' outer edges line up with the page), each card two wide.
    // The guide beside two rows only when it leaves each card MIN_TWO; otherwise it goes under them
    var two = function (w) { return 2 * (w + GAP_TWO) / (fit + 1) - GAP_TWO; }, min1 = Math.max(MIN_ROW, minCard);
    if (hasGuide && two(W - clamp(W * .22, 196, 250) - SPINE_GAP) >= Math.max(MIN_TWO, min1)) return { layout: 'spine', guide: 'right' };
    if (two(W) >= min1) return { layout: 'spine', guide: hasGuide ? 'below' : '' };
    return below;
  }
  // the longest word of any step title (roles with up to 8 steps), set at the narrowest card's title size and padding
  // (heal-rail.css --title-xs, --pad-xs) plus the card's border: capitalised words are never hyphenated, so no card may be
  // narrower. Measured again once the fonts are in (until then the fallback font's widths stand in).
  function measureWords() {
    var t = document.querySelector('.heal-path-title'), cv = document.createElement('canvas'), c = cv.getContext && cv.getContext('2d');
    if (!t || !c) return;
    var ps = getComputedStyle(paths[0]), ts = getComputedStyle(t);
    var px = parseFloat(ps.getPropertyValue('--title-xs')) || 14, pad = parseFloat(ps.getPropertyValue('--pad-xs')) || 11;
    var em = (parseFloat(ts.letterSpacing) || 0) / (parseFloat(ts.fontSize) || 16), widest = 0;
    c.font = ts.fontWeight + ' ' + px + 'px ' + ts.fontFamily;
    paths.forEach(function (p) {
      if (stepsOf(p).length > 8) return;
      [].forEach.call(p.querySelectorAll('.heal-path-title'), function (el) {
        el.textContent.split(/\s+/).forEach(function (w) { if (w) widest = Math.max(widest, c.measureText(w).width + em * px * w.length); });
      });
    });
    minCard = Math.ceil(widest + 2 * pad + 2 + 1);
    // the same word's width per px of type: a title-only card sets its title as large as that word allows (heal-rail.css)
    paths.forEach(function (p) { p.style.setProperty('--word', (widest / px).toFixed(3)); });
  }
  function width() { var p = paths.filter(visible)[0]; return (p || section).getBoundingClientRect().width; }
  function layout(W) {
    var counts = paths.map(function (p) { return stepsOf(p).length; });
    var ordinary = counts.filter(function (n) { return n > 0 && n <= 8; });
    var nRef = ordinary.length ? Math.max.apply(null, ordinary) : 0;
    paths.forEach(function (p, k) {
      var c = choose(counts[k], nRef, !!p.querySelector('.heal-path-guide'), W);
      if (p.getAttribute('data-layout') !== c.layout) p.setAttribute('data-layout', c.layout);
      if (c.guide) p.setAttribute('data-guide', c.guide); else p.removeAttribute('data-guide');
      if (c.compact) p.setAttribute('data-compact', ''); else p.removeAttribute('data-compact');
      if (c.layout === 'stairs') { p.style.setProperty('--gap', c.gap + 'px'); if (c.guideW) p.style.setProperty('--guide-w', (Math.round(c.guideW * 10) / 10) + 'px'); else p.style.removeProperty('--guide-w'); }
      else { p.style.removeProperty('--gap'); p.style.removeProperty('--guide-w'); }
    });
  }

  // where a box will be once its entrance (it slides up into place) is over: its box less the slide still to go
  function settled(el) {
    var r = el.getBoundingClientRect(), host = el.closest('.heal-path-step, .heal-path-guide-step'), dy = 0;
    if (host) { var t = getComputedStyle(host).translate; if (t && t !== 'none') dy = parseFloat(t.split(' ')[1]) || 0; }
    return { left: r.left, right: r.right, top: r.top - dy, bottom: r.bottom - dy, width: r.width, height: r.height };
  }

  // --- the role's sentence sits over the low steps of a staircase. It may run over a card only where it stays clear of the
  // card's top (the arrows sit lower, halfway down the cards), and over the guide (at the end of a short staircase it starts
  // left of the middle) only above it. Several widths are tried (as set, or stopping short of each step and of the guide in
  // turn); the one that needs the steps moved down least wins (as set, or the widest, when several need nothing), and the
  // steps move down by what it still needs.
  function placeLead(p) {
    var lead = p.querySelector('.heal-path-lead'), stairs = p.querySelector('.heal-path-stairs');
    stairs.style.marginTop = ''; p.style.removeProperty('--lead-max');
    if (p.getAttribute('data-layout') !== 'stairs' || !lead) return;
    var list = stepsOf(p), pr = p.getBoundingClientRect(), gel = p.getAttribute('data-guide') ? p.querySelector('.heal-path-guide') : null;
    var need = function () {
      var n = 0, rg = document.createRange(), boxes = list.map(settled);
      var g = gel && gel.offsetParent !== null ? settled(gel) : null;
      rg.selectNodeContents(lead);
      [].forEach.call(rg.getClientRects(), function (lr) {
        if (lr.width < 1) return;
        for (var i = 0; i < list.length; i++) if (boxes[i].left < lr.right && boxes[i].right > lr.left) n = Math.max(n, lr.bottom + 14 - boxes[i].top);
        if (g && g.left < lr.right && g.right > lr.left) n = Math.max(n, lr.bottom + 14 - g.top);
      });
      return n;
    };
    var best = { w: '', need: need() }, lefts = list.slice(1).map(function (li) { return settled(li).left - pr.left; });
    if (gel && gel.offsetParent !== null) lefts.push(settled(gel).left - pr.left);
    lefts.sort(function (a, b) { return a - b; });
    for (var i = lefts.length - 1; i >= 0 && best.need > 0; i--) {
      var w = Math.floor(lefts[i] - 24);
      if (w < pr.width * .28 || w > pr.width * .62) continue;
      p.style.setProperty('--lead-max', w + 'px');
      var nd = need();
      if (nd < best.need - .5) best = { w: w + 'px', need: nd };
    }
    if (best.w) p.style.setProperty('--lead-max', best.w); else p.style.removeProperty('--lead-max');
    if (best.need > 0) stairs.style.marginTop = Math.ceil(best.need) + 'px';
  }

  // where the first and the last card stand in the path's box: when that changes, the sentence is placed again
  function sig(p) {
    var b = p.getBoundingClientRect(), s = stepsOf(p), k = Math.round(b.width) + 'x' + Math.round(b.height);
    if (s.length) { var a = settled(s[0]), z = settled(s[s.length - 1]); k += ':' + Math.round(a.left - b.left) + ',' + Math.round(a.top - b.top) + ':' + Math.round(z.left - b.left) + ',' + Math.round(z.top - b.top); }
    return k;
  }
  // --- a card in a row (stairs, two rows) shows only its icon and title until it is pointed at; heal-rail.css then lets it
  // grow to show its description and link (heal-path-more). A taller step already has room under its title, so a card grows
  // only by what does not fit there: that goes on the card (--more), and data-pop on the path turns the pop-up on (without
  // it, with no script or in the list, every card keeps its text). The text's height is the boxes' own heights (the
  // description's top margin is the one gap; the link's margin may be stretched), so an open card measures the same as a
  // closed one; the room is the holder's height less what the card is growing by just then. heal-rail.css applies it
  // only on a screen that can point.
  function measure(p) {
    var L = p.getAttribute('data-layout');
    if (L !== 'stairs' && L !== 'spine') { p.removeAttribute('data-pop'); return; }
    var cards = [].slice.call(p.querySelectorAll('.heal-path-card'));
    // the height each card's text (description and link) needs: layout sizes (offsetHeight), so a card that is open, and
    // so scaled, measures the same as a closed one; 1px for the rounding
    var need = cards.map(function (a) {
      var more = a.querySelector('.heal-path-more'), h = 0;
      if (more) [].forEach.call(more.children, function (c, k) { h += c.offsetHeight; if (!k) h += parseFloat(getComputedStyle(c).marginTop) || 0; });
      return h ? Math.ceil(h) + 1 : 0;
    });
    p.setAttribute('data-pop', '');
    // what the card's picture can give that text: its height at rest less its smallest (heal-rail.css); the card grows
    // only by the rest (--more). The picture and the text's holder together, less what the card has grown, are the
    // picture's height at rest, open or not.
    cards.forEach(function (a, i) {
      var more = a.querySelector('.heal-path-more'), pic = a.querySelector('.heal-path-icon'), give = 0;
      if (more && pic && getComputedStyle(more).display !== 'contents') {
        var rest = pic.offsetHeight + more.offsetHeight - (parseFloat(getComputedStyle(a).getPropertyValue('--grow')) || 0);
        give = Math.max(0, Math.floor(rest - (parseFloat(getComputedStyle(pic).minHeight) || 0)));
      }
      a.style.setProperty('--need', need[i] + 'px');
      a.style.setProperty('--more', Math.max(0, need[i] - give) + 'px');
    });
  }
  function place(p) { p.healPlaced = null; if (!visible(p)) return; measure(p); placeLead(p); p.healPlaced = sig(p); }

  // --- when: the layout at once (before the first paint where possible) and again once the fonts are in (their real widths
  // may change the longest word and the sentence's lines). A new width chooses the layouts again; a role whose box changes (a
  // role chosen, a sentence wrapping) has its sentence placed again.
  var lastW = width();
  measureWords();
  layout(lastW);
  paths.forEach(place);
  var fontsIn = function () { measureWords(); lastW = width(); layout(lastW); paths.forEach(place); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fontsIn);
  var refresh = function () {
    var W = width();
    if (Math.abs(W - lastW) > .5) { lastW = W; layout(W); paths.forEach(place); return; }
    paths.forEach(function (p) { if (visible(p) && sig(p) !== p.healPlaced) place(p); });
  };
  if (window.ResizeObserver) {
    var ro = new ResizeObserver(refresh);
    ro.observe(section); paths.forEach(function (p) { ro.observe(p); });
  } else window.addEventListener('resize', refresh);
  [].forEach.call(document.querySelectorAll('.heal-role-radio'), function (r) {
    r.addEventListener('change', function () { paths.forEach(function (p) { if (visible(p)) place(p); }); });
  });
})();

/* ==== role switcher: slider (the owner's pick, 2026-12-18): the teal button slides to the chosen role ==== */
(function () {
  var group = document.querySelector('.heal-hub-roles');
  if (!group) return;
  var radios = [].slice.call(document.querySelectorAll('.heal-role-radio'));
  var narrow = window.matchMedia('(max-width: 820px)');   // phones: separate chips, no track and no sliding button
  function place(animate) {
    var r = radios.filter(function (x) { return x.checked; })[0];
    var on = r && group.querySelector('label[for="' + r.id + '"]');
    if (!on || narrow.matches) { group.removeAttribute('data-thumb'); return; }
    [].forEach.call(group.querySelectorAll('label'), function (l) { l.toggleAttribute('data-on', l === on); });
    if (!animate) group.classList.add('heal-no-anim');   // first placement and resizes: jump, do not slide
    group.style.setProperty('--thumb-x', on.offsetLeft + 'px');
    group.style.setProperty('--thumb-w', on.offsetWidth + 'px');
    group.setAttribute('data-thumb', '');
    if (!animate) requestAnimationFrame(function () { requestAnimationFrame(function () { group.classList.remove('heal-no-anim'); }); });
  }
  place(false);   // heal.js has already restored the reader's saved role
  radios.forEach(function (r) { r.addEventListener('change', function () { place(true); }); });
  if (window.ResizeObserver) new ResizeObserver(function () { place(false); }).observe(group);
  else window.addEventListener('resize', function () { place(false); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { place(false); });
})();
/* ==== end of the role switcher slider ==== */
