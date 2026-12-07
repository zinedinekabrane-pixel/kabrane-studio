/* Cookie-Hinweis für alle Seiten von Kabra Ostschweiz.
   Wird direkt nach <body> geladen (ohne async/defer) und erscheint deshalb vor allem anderen.
   Die Seite setzt keine Cookies für Werbung oder Statistik. Einzige Wahl: Schriften von Google Fonts.
   Schriften-Links stehen im <head> als <link rel="stylesheet" data-kc-font="…"> ohne href und
   werden erst nach Zustimmung geladen. Die Wahl merkt sich der Browser (localStorage). */
(function () {
  var KEY = 'kabra_cookies_v1', d = document, root = d.documentElement;
  var state = null;
  try { state = JSON.parse(localStorage.getItem(KEY) || 'null') } catch (e) { state = null }
  var hoerer = [];

  function schriftenLaden() {
    var l = d.querySelectorAll('link[data-kc-font]');
    for (var i = 0; i < l.length; i++) if (!l[i].getAttribute('href')) l[i].setAttribute('href', l[i].getAttribute('data-kc-font'));
  }
  window.KabraCookies = {
    erlaubt: function (k) { return !!(state && state[k]) },
    oeffnen: function () { oeffnen(true) },
    beiAenderung: function (f) { hoerer.push(f) }
  };
  if (state && state.schriften) schriftenLaden();

  var css = '' +
    'html.kc-lock,html.kc-lock body{overflow:hidden}' +
    '#kc-scrim{position:fixed;inset:0;z-index:2147483000;background:rgba(19,35,31,.46);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}' +
    '#kc{position:fixed;z-index:2147483001;left:50%;bottom:max(20px,env(safe-area-inset-bottom,0px));transform:translateX(-50%);box-sizing:border-box;width:min(560px,calc(100vw - 32px));max-height:calc(100vh - 40px);max-height:calc(100svh - 40px);overflow:auto;' +
      'background:#faf8f4;color:#13231f;border:1px solid rgba(19,35,31,.12);border-radius:20px;padding:26px;box-shadow:0 34px 80px -20px rgba(19,35,31,.45);' +
      'font:400 15.5px/1.55 var(--f-body,"Hanken Grotesk"),"Segoe UI",system-ui,-apple-system,sans-serif;text-align:left;letter-spacing:normal;text-transform:none;animation:kc-in .45s cubic-bezier(.2,.8,.2,1)}' +
    '@keyframes kc-in{from{opacity:0;transform:translate(-50%,28px)}}' +
    '#kc *{box-sizing:border-box}' +
    '#kc h2{margin:0 0 10px;font:600 30px/1.1 var(--f-display,"Bricolage Grotesque"),"Avenir Next","Segoe UI",system-ui,sans-serif;letter-spacing:-.02em;color:#13231f}' +
    '#kc p{margin:0 0 18px;color:#5c6a65}' +
    '#kc .kc-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}' +
    '#kc .kc-btn{display:flex;align-items:center;justify-content:center;min-height:48px;margin:0;padding:12px 18px;border:0;border-radius:999px;cursor:pointer;font:600 15.5px/1.2 var(--f-body,"Hanken Grotesk"),"Segoe UI",system-ui,sans-serif;text-align:center;text-decoration:none;text-transform:none;letter-spacing:normal;transition:background .2s,box-shadow .2s}' +
    '#kc .kc-ja{background:#ff7a45;color:#13231f;box-shadow:0 13px 30px -14px rgba(255,122,69,.55)}#kc .kc-ja:hover{background:#ff8f5f}' +
    '#kc .kc-nein{background:#fff;color:#13231f;box-shadow:inset 0 0 0 1px rgba(19,35,31,.18)}#kc .kc-nein:hover{box-shadow:inset 0 0 0 1px #13231f}' +
    '#kc .kc-link{grid-column:1/-1;justify-self:center;margin:0;padding:8px;border:0;background:none;color:#13231f;cursor:pointer;font:600 15px/1.2 var(--f-body,"Hanken Grotesk"),"Segoe UI",system-ui,sans-serif;text-decoration:underline;text-underline-offset:3px}' +
    '#kc .kc-opts{display:grid;gap:10px;margin:0 0 16px}' +
    '#kc .kc-opt{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 14px;align-items:center;margin:0;padding:12px 14px;border-radius:14px;background:#f2eee6;cursor:pointer}' +
    '#kc .kc-opt b{font-weight:600;color:#13231f}#kc .kc-opt small{grid-column:1;font-size:13.5px;line-height:1.45;color:#5c6a65}' +
    '#kc .kc-sw{grid-row:1/3;grid-column:2;position:relative;width:48px;height:28px}' +
    '#kc .kc-sw input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}' +
    '#kc .kc-sw i{position:absolute;inset:0;border-radius:14px;background:rgba(19,35,31,.2);transition:background .2s;pointer-events:none}' +
    '#kc .kc-sw i::after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2);transition:transform .2s}' +
    '#kc .kc-sw input:checked+i{background:#163a32}#kc .kc-sw input:checked+i::after{transform:translateX(20px)}#kc .kc-sw input:disabled+i{opacity:.5}' +
    '#kc .kc-btn:focus-visible,#kc .kc-link:focus-visible{outline:2px solid #163a32;outline-offset:3px}' +
    '#kc .kc-sw input:focus-visible+i{outline:2px solid #163a32;outline-offset:2px}' +
    '#kc [hidden]{display:none!important}' +
    '.kc-foot{margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}' +
    '@media(max-width:520px){#kc{padding:20px;bottom:max(16px,env(safe-area-inset-bottom,0px))}#kc .kc-row{grid-template-columns:minmax(0,1fr)}#kc h2{font-size:26px}}' +
    '@media(prefers-reduced-motion:reduce){#kc{animation:none}#kc .kc-sw i,#kc .kc-sw i::after{transition:none}}';
  var st = d.createElement('style'); st.id = 'kc-style'; st.textContent = css; (d.head || root).appendChild(st);

  var html = '' +
    '<div id="kc-scrim" hidden></div>' +
    '<section id="kc" role="dialog" aria-modal="true" aria-labelledby="kc-t" aria-describedby="kc-text" hidden>' +
      '<h2 id="kc-t">Cookies</h2>' +
      '<div id="kc-main">' +
        '<p id="kc-text">Diese Website setzt keine Cookies für Werbung oder Statistik. Wenn du zustimmst, laden wir die Schriften von Google Fonts. Dabei erfährt Google deine IP-Adresse. Deine Wahl kannst du unten auf jeder Seite unter «Cookie-Einstellungen» ändern.</p>' +
        '<div class="kc-row"><button class="kc-btn kc-nein" type="button" data-kc="nein">Nur notwendige</button><button class="kc-btn kc-ja" type="button" data-kc="ja">Alle akzeptieren</button><button class="kc-link" type="button" data-kc="wahl">Einstellungen wählen</button></div>' +
      '</div>' +
      '<div id="kc-set" hidden>' +
        '<div class="kc-opts">' +
          '<label class="kc-opt"><b>Notwendig</b><small>Speichert nur deine Wahl hier, in deinem Browser. Immer aktiv.</small><span class="kc-sw"><input type="checkbox" checked disabled aria-label="Notwendig, immer aktiv"><i></i></span></label>' +
          '<label class="kc-opt"><b>Schriften von Google Fonts</b><small>Lädt die Schriften dieser Website von Servern von Google. Ohne sie siehst du eine Standardschrift.</small><span class="kc-sw"><input type="checkbox" id="kc-schriften" aria-label="Schriften von Google Fonts laden"><i></i></span></label>' +
        '</div>' +
        '<div class="kc-row"><button class="kc-btn kc-nein" type="button" data-kc="speichern">Auswahl speichern</button><button class="kc-btn kc-ja" type="button" data-kc="ja">Alle akzeptieren</button></div>' +
      '</div>' +
    '</section>';
  var box = d.createElement('div'); box.innerHTML = html;
  // Das Skript steht direkt nach <body>: Der Hinweis landet damit vor dem ganzen Seiteninhalt
  var ziel = d.body || root;
  while (box.firstChild) ziel.appendChild(box.firstChild);
  var $ = function (id) { return d.getElementById(id) };
  var dlg = $('kc'), scrim = $('kc-scrim'), vorher = null;

  function oeffnen(einstellungen) {
    vorher = d.activeElement;
    $('kc-schriften').checked = !!(state && state.schriften);
    $('kc-main').hidden = !!einstellungen; $('kc-set').hidden = !einstellungen;
    dlg.hidden = false; scrim.hidden = false; root.classList.add('kc-lock');
    var f = einstellungen ? $('kc-schriften') : dlg.querySelector('[data-kc="nein"]');
    if (f && f.focus) f.focus({ preventScroll: true });
  }
  function schliessen() {
    dlg.hidden = true; scrim.hidden = true; root.classList.remove('kc-lock');
    if (vorher && vorher !== d.body && vorher.focus) vorher.focus({ preventScroll: true });
  }
  function speichern(schriften) {
    state = { schriften: !!schriften, zeit: new Date().toISOString() };
    try { localStorage.setItem(KEY, JSON.stringify(state)) } catch (e) { }
    if (state.schriften) schriftenLaden();
    schliessen();
    for (var i = 0; i < hoerer.length; i++) try { hoerer[i](state) } catch (e) { }
  }
  dlg.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-kc]') : null; if (!b) return;
    var a = b.getAttribute('data-kc');
    if (a === 'ja') speichern(true);
    else if (a === 'nein') speichern(false);
    else if (a === 'speichern') speichern($('kc-schriften').checked);
    else if (a === 'wahl') { $('kc-main').hidden = true; $('kc-set').hidden = false; $('kc-schriften').focus({ preventScroll: true }) }
  });
  // Tab bleibt im Hinweis; Escape schliesst nur, wenn schon einmal gewählt wurde
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state) { schliessen(); return }
    if (e.key !== 'Tab') return;
    var f = [].slice.call(dlg.querySelectorAll('button,input:not([disabled])')).filter(function (el) { return el.offsetParent !== null });
    var i = f.indexOf(d.activeElement);
    if (e.shiftKey && i <= 0) { f[f.length - 1].focus(); e.preventDefault() }
    else if (!e.shiftKey && i === f.length - 1) { f[0].focus(); e.preventDefault() }
  });

  // Link «Cookie-Einstellungen» im Fuss jeder Seite
  // Zu den Links im Fuss (auf der Startseite weg von der schwebenden Design-Leiste), sonst ans Ende des Fusses
  function fussLink() {
    var w = d.querySelectorAll('footer .wrap'), ort = d.querySelector('footer .foot-links') || d.querySelector('footer nav') || (w.length ? w[w.length - 1] : (d.querySelector('footer') || d.body));
    if (!ort || d.querySelector('.kc-foot')) return;
    var b = d.createElement('button'); b.type = 'button'; b.className = 'kc-foot'; b.textContent = 'Cookie-Einstellungen';
    b.addEventListener('click', function () { oeffnen(true) });
    ort.appendChild(b);
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', fussLink); else fussLink();

  if (!state) oeffnen(false);
})();
