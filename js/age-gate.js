/*!
 * EmboldenLabs 21+ age gate
 * Add to EVERY page, inside <head>, before your stylesheet link:
 *   <script src="js/age-gate.js"></script>
 * (no "defer" / "async" so the page never flashes before the gate appears)
 */
(function () {
  'use strict';

  /* ---------- Settings you may want to change ---------- */
  var STORAGE_KEY = 'emboldenlabs_age_verified';
  var REMEMBER_DAYS = 30;                       // how long "I am 21 or older" is remembered
  var EXIT_URL = 'https://www.google.com';      // where "Exit" sends people
  var LOGO_SRC = 'img/LOGO.png';
  var VIALS = [                                 // right-hand panel images (rear, front, rear)
    'img/GHKCutransparent.png',
    'img/EL3transparent.png',
    'img/Wolverinetransparent.png'
  ];
  var TERMS_URL = 'terms.html';
  var RUO_URL = 'ruo.html';
  var SKIP_PAGES = ['terms.html', 'ruo.html'];  // visitors must be able to read these before agreeing
  /* ------------------------------------------------------ */

  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (SKIP_PAGES.indexOf(page) !== -1) return;

  function isVerified() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      return Number(raw) > Date.now();
    } catch (e) {
      try { return sessionStorage.getItem(STORAGE_KEY) === '1'; } catch (e2) { return false; }
    }
  }

  function remember() {
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now() + REMEMBER_DAYS * 86400000));
    } catch (e) {
      try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch (e2) { /* storage blocked: gate shows again next visit */ }
    }
  }

  if (isVerified()) return;

  /* ---------- Styles (injected immediately so nothing flashes) ---------- */
  var css = '\
html.ag-lock, html.ag-lock body { overflow: hidden !important; }\
#ag-overlay {\
  --ag-ink: #0d1b3d; --ag-muted: #566178; --ag-line: #d9deea;\
  --ag-primary: #0f3d91; --ag-primary-hover: #0b2f73;\
  --ag-panel: #f8f9fc;\
  --ag-dark-1: #0a1a45; --ag-dark-2: #040b1f;\
  position: fixed; inset: 0; z-index: 2147483647;\
  display: grid; grid-template-columns: 1fr 1fr;\
  background: var(--ag-panel);\
  font-family: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;\
  color: var(--ag-ink);\
}\
#ag-overlay *, #ag-overlay *::before, #ag-overlay *::after { box-sizing: border-box; }\
.ag-left {\
  display: flex; flex-direction: column; justify-content: center;\
  padding: 48px clamp(28px, 7vw, 100px); overflow-y: auto;\
}\
.ag-card { width: 100%; max-width: 440px; margin: 0 auto; }\
.ag-brand { display: flex; align-items: center; gap: 12px; margin-bottom: 44px; }\
.ag-brand img { height: 52px; width: auto; display: block; }\
.ag-brand-text { font-weight: 800; font-size: 22px; letter-spacing: .04em; color: var(--ag-ink); }\
.ag-brand-text span { color: var(--ag-primary); }\
.ag-badge {\
  display: inline-block; font-size: 12px; font-weight: 700; letter-spacing: .12em;\
  text-transform: uppercase; color: var(--ag-primary); margin-bottom: 14px;\
}\
.ag-title {\
  margin: 0 0 18px; font-size: clamp(30px, 3.4vw, 44px); line-height: 1.08;\
  font-weight: 800; letter-spacing: -.02em; color: #050c1f;\
}\
.ag-copy { margin: 0 0 30px; font-size: 16px; line-height: 1.6; color: var(--ag-muted); }\
.ag-copy a { color: var(--ag-primary); text-decoration: underline; text-underline-offset: 2px; }\
.ag-copy a:hover { color: var(--ag-primary-hover); }\
.ag-btn {\
  display: block; width: 100%; padding: 17px 20px; border-radius: 999px;\
  font: inherit; font-size: 15px; font-weight: 700; cursor: pointer; text-align: center;\
  transition: background-color .15s ease, border-color .15s ease, transform .1s ease;\
}\
.ag-btn:active { transform: translateY(1px); }\
.ag-btn-primary { background: var(--ag-primary); color: #fff; border: 2px solid var(--ag-primary); margin-bottom: 12px; }\
.ag-btn-primary:hover { background: var(--ag-primary-hover); border-color: var(--ag-primary-hover); }\
.ag-btn-secondary { background: #fff; color: var(--ag-ink); border: 1px solid var(--ag-line); }\
.ag-btn-secondary:hover { border-color: var(--ag-ink); }\
.ag-btn:focus-visible { outline: 3px solid #5b8cff; outline-offset: 3px; }\
.ag-foot {\
  margin-top: 32px; padding-top: 20px; border-top: 1px solid var(--ag-line);\
  font-size: 12px; line-height: 1.5; color: #7a849a;\
}\
.ag-right {\
  position: relative; overflow: hidden;\
  background: radial-gradient(ellipse at 50% 35%, var(--ag-dark-1) 0%, var(--ag-dark-2) 75%);\
}\
.ag-right::before {\
  content: ""; position: absolute; inset: 0;\
  background: radial-gradient(circle at 50% 55%, rgba(60,120,255,.28), transparent 55%);\
}\
.ag-vial { position: absolute; height: auto; filter: drop-shadow(0 30px 40px rgba(0,0,0,.55)); }\
.ag-vial-1 { width: 34%; left: 8%;  top: 20%; transform: rotate(-14deg); opacity: .92; }\
.ag-vial-2 { width: 44%; left: 28%; top: 14%; transform: rotate(8deg); z-index: 2; }\
.ag-vial-3 { width: 32%; right: 5%; top: 26%; transform: rotate(14deg); opacity: .92; }\
@media (prefers-reduced-motion: no-preference) {\
  #ag-overlay { animation: ag-in .25s ease-out; }\
  @keyframes ag-in { from { opacity: 0; } to { opacity: 1; } }\
}\
@media (max-width: 820px) {\
  #ag-overlay { grid-template-columns: 1fr; }\
  .ag-right { display: none; }\
  .ag-left { padding: 32px 24px; }\
  .ag-brand { margin-bottom: 32px; }\
}\
';

  var style = document.createElement('style');
  style.id = 'ag-style';
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);
  document.documentElement.classList.add('ag-lock');

  /* ---------- Markup ---------- */
  function buildGate() {
    var overlay = document.createElement('div');
    overlay.id = 'ag-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'ag-title');
    overlay.setAttribute('aria-describedby', 'ag-desc');

    var vialsHtml = VIALS.map(function (src, i) {
      return '<img class="ag-vial ag-vial-' + (i + 1) + '" src="' + src + '" alt="" />';
    }).join('');

    overlay.innerHTML =
      '<div class="ag-left">' +
        '<div class="ag-card">' +
          '<div class="ag-brand">' +
            '<img src="' + LOGO_SRC + '" alt="EmboldenLabs logo" />' +
            '<div class="ag-brand-text">EMBOLDEN<span>LABS</span></div>' +
          '</div>' +
          '<span class="ag-badge">Research use only</span>' +
          '<h1 class="ag-title" id="ag-title">You must be 21 or older to enter</h1>' +
          '<p class="ag-copy" id="ag-desc">EmboldenLabs supplies research compounds strictly for in-vitro laboratory use, ' +
            'not for human or veterinary consumption. By entering, you confirm you are at least 21 years old ' +
            'and agree to our <a href="' + TERMS_URL + '" target="_blank" rel="noopener">Terms</a> and ' +
            '<a href="' + RUO_URL + '" target="_blank" rel="noopener">Research Use Only Agreement</a>.</p>' +
          '<button type="button" class="ag-btn ag-btn-primary" id="ag-enter">I am 21 or older. Enter site</button>' +
          '<button type="button" class="ag-btn ag-btn-secondary" id="ag-exit">Exit</button>' +
          '<p class="ag-foot">For laboratory research use only. Not for human or animal consumption.</p>' +
        '</div>' +
      '</div>' +
      '<div class="ag-right" aria-hidden="true">' + vialsHtml + '</div>';

    document.body.appendChild(overlay);

    var enterBtn = overlay.querySelector('#ag-enter');
    var exitBtn = overlay.querySelector('#ag-exit');
    var previouslyFocused = document.activeElement;

    // Hide the page behind the gate from screen readers while it is open
    var siblings = Array.prototype.filter.call(document.body.children, function (el) {
      return el !== overlay && el.tagName !== 'SCRIPT';
    });
    siblings.forEach(function (el) { el.setAttribute('aria-hidden', 'true'); if ('inert' in el) el.inert = true; });

    function closeGate() {
      remember();
      overlay.remove();
      siblings.forEach(function (el) { el.removeAttribute('aria-hidden'); if ('inert' in el) el.inert = false; });
      document.documentElement.classList.remove('ag-lock');
      var s = document.getElementById('ag-style');
      if (s) s.remove();
      document.removeEventListener('keydown', trapFocus, true);
      if (previouslyFocused && previouslyFocused.focus) { try { previouslyFocused.focus(); } catch (e) {} }
    }

    function trapFocus(e) {
      if (e.key !== 'Tab') return;
      var focusables = overlay.querySelectorAll('a[href], button');
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }

    enterBtn.addEventListener('click', closeGate);
    exitBtn.addEventListener('click', function () { window.location.href = EXIT_URL; });
    document.addEventListener('keydown', trapFocus, true);
    enterBtn.focus();
  }

  if (document.body) {
    buildGate();
  } else {
    document.addEventListener('DOMContentLoaded', buildGate);
  }
})();