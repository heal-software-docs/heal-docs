/* HEAL Docs static site: Ctrl K / ⌘K opens search (as in the portal), "Was this page helpful?" sends votes to the portal,
   the home page remembers the chosen role, and "Save as PDF" prints the page with the print layout. */
(function () {
  var mac = /Mac|iPhone|iPad/.test(navigator.platform || '');
  document.querySelectorAll('.heal-kbd').forEach(function (k) { k.textContent = mac ? '⌘K' : 'Ctrl K'; });

  document.addEventListener('keydown', function (e) {
    if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || (e.key !== 'k' && e.key !== 'K')) return;
    var toggle = document.getElementById('__search');
    if (!toggle) return;
    e.preventDefault();
    if (!toggle.checked) toggle.click();
    var input = document.querySelector('.md-search__input');
    if (input) input.focus();
  });

  // "Was this page helpful?": Yes sends at once, No asks what was missing first (as the portal's KBArticleFeedback)
  document.querySelectorAll('.heal-article-feedback').forEach(function (box) {
    var row = box.querySelector('.heal-article-feedback-row'), form = box.querySelector('form'), error = box.querySelector('.heal-article-feedback-error');
    var yes = box.querySelector('[data-helpful=yes]'), no = box.querySelector('[data-helpful=no]');
    var buttons = function (disabled) { box.querySelectorAll('button').forEach(function (b) { b.disabled = disabled; }); };
    function send(helpful, missingText) {
      error.hidden = true; buttons(true);
      fetch(box.dataset.endpoint, {
        method: 'POST', mode: 'cors', credentials: 'omit', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ articleId: box.dataset.articleId, articleTitle: box.dataset.articleTitle, helpful: helpful, missingText: missingText || '', pageUrl: location.href })
      }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        form.hidden = true;
        var done = document.createElement('div');
        done.className = 'heal-article-feedback-success'; done.setAttribute('role', 'status');
        done.appendChild(document.createElement('span')).setAttribute('aria-hidden', 'true');
        done.appendChild(document.createTextNode(helpful ? 'Thanks, glad it helped.' : 'Thanks for telling us. We will use it to improve this page.'));
        row.replaceChildren(done);
      }).catch(function () {
        error.textContent = 'Unable to save feedback. Please try again.'; error.hidden = false; buttons(false);
      });
    }
    yes.addEventListener('click', function () { yes.setAttribute('aria-pressed', 'true'); no.setAttribute('aria-pressed', 'false'); form.hidden = true; send(true); });
    no.addEventListener('click', function () {
      no.setAttribute('aria-pressed', 'true'); yes.setAttribute('aria-pressed', 'false'); form.hidden = false; form.querySelector('input').focus();
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); send(false, form.querySelector('input').value.trim()); });
  });

  // glossary: filter by text and first letter (as the portal's HealGlossaryPage), copy a term's link, and keep a linked
  // term clear of the sticky search bar
  var glossary = document.querySelector('.heal-glossary');
  if (glossary) {
    var q = glossary.querySelector('#heal-glossary-q'), clear = glossary.querySelector('.heal-glossary-clear');
    var count = glossary.querySelector('.heal-glossary-count'), empty = glossary.querySelector('.heal-glossary-state');
    var letterButtons = glossary.querySelectorAll('.heal-glossary-alphabet button'), terms = glossary.querySelectorAll('.heal-glossary-term');
    var groups = glossary.querySelectorAll('.heal-glossary-group'), sticky = glossary.querySelector('.heal-glossary-sticky'), letter = '';
    var fold = function (t) { return (t || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); };
    var apply = function () {
      var words = fold(q.value).split(/\s+/).filter(Boolean), shown = 0;
      terms.forEach(function (t) {
        var match = (!letter || t.dataset.letter === letter) && words.every(function (w) { return t.dataset.search.indexOf(w) !== -1; });
        t.hidden = !match; if (match) shown++;
      });
      groups.forEach(function (g) { g.hidden = !g.querySelector('.heal-glossary-term:not([hidden])'); });
      count.textContent = shown + (q.value || letter ? ' of ' + terms.length : '') + (terms.length === 1 ? ' term' : ' terms');
      empty.hidden = shown > 0; clear.hidden = !q.value;
      letterButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.letter === letter)); });
    };
    var reset = function () { q.value = ''; letter = ''; apply(); q.focus(); };
    q.addEventListener('input', function () { letter = ''; apply(); });
    clear.addEventListener('click', reset);
    glossary.querySelector('.heal-glossary-reset').addEventListener('click', reset);
    letterButtons.forEach(function (b) { b.addEventListener('click', function () { letter = b.dataset.letter === letter ? '' : b.dataset.letter; apply(); }); });
    glossary.querySelectorAll('.heal-glossary-copy').forEach(function (b) {
      b.addEventListener('click', function () {
        var url = location.href.split('#')[0] + '#' + b.dataset.anchor;
        var copied = function () { b.classList.add('is-copied'); b.title = 'Link copied'; setTimeout(function () { b.classList.remove('is-copied'); b.title = 'Copy link to term'; }, 1600); };
        // where the clipboard is unavailable (plain http), put the link in the address bar instead
        try { navigator.clipboard.writeText(url).then(copied, function () { location.hash = b.dataset.anchor; }); }
        catch (err) { location.hash = b.dataset.anchor; }
      });
    });
    var setOffset = function () { glossary.style.setProperty('--heal-glossary-sticky-height', sticky.offsetHeight + 'px'); };
    setOffset(); window.addEventListener('resize', setOffset);
    if (location.hash) { var target = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (target) target.scrollIntoView(); }
  }

  // "Save as PDF": the browser's print window with the print layout (heal.css @media print). While printing, collapsed
  // sections are opened and the light colours used; both are put back afterwards.
  document.querySelectorAll('[data-heal-print]').forEach(function (b) { b.addEventListener('click', function () { window.print(); }); });
  var printOpened = [], printScheme = null;
  window.addEventListener('beforeprint', function () {
    document.querySelectorAll('details:not([open])').forEach(function (d) { d.setAttribute('open', ''); printOpened.push(d); });
    printScheme = document.body.getAttribute('data-md-color-scheme');
    if (printScheme && printScheme !== 'default') document.body.setAttribute('data-md-color-scheme', 'default');
  });
  window.addEventListener('afterprint', function () {
    printOpened.forEach(function (d) { d.removeAttribute('open'); });
    printOpened = [];
    if (printScheme) document.body.setAttribute('data-md-color-scheme', printScheme);
    printScheme = null;
  });

  // same storage key as the portal home, so a reader's role carries over within this site
  var radios = document.querySelectorAll('.heal-role-radio');
  if (!radios.length) return;
  try {
    var saved = localStorage.getItem('healDocsRole');
    if (saved === 'integrator') saved = 'implementer'; // six roles (2026-12-15): Integrator -> Implementation engineer
    var radio = saved && document.getElementById('heal-role-' + saved);
    if (radio) radio.checked = true;
  } catch (err) { /* storage is optional */ }
  radios.forEach(function (r) {
    r.addEventListener('change', function () {
      try { localStorage.setItem('healDocsRole', r.value); } catch (err) { /* storage is optional */ }
    });
  });

})();
