/* Shared by the public pages: visitor analytics, the WhatsApp button and the call-booking link.
   Everything here is driven by site-config.js; with that file empty this script does nothing visible. */
(function () {
  var C = window.AB_CONFIG || {}, es = (document.documentElement.lang || 'en').slice(0, 2) === 'es';

  /* ── analytics ── */
  if (C.ga4) {
    var g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(C.ga4); document.head.appendChild(g);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', C.ga4);
  }
  if (C.plausible) {
    var p = document.createElement('script'); p.defer = true; p.setAttribute('data-domain', C.plausible); p.src = 'https://plausible.io/js/script.js'; document.head.appendChild(p);
    window.plausible = window.plausible || function () { (window.plausible.q = window.plausible.q || []).push(arguments); };
  }
  /* abTrack('apply_submit', {capital: '…'}) records one named action in whichever tool is switched on */
  window.abTrack = function (name, props) {
    try {
      if (window.gtag && C.ga4) window.gtag('event', name, props || {});
      if (window.plausible && C.plausible) window.plausible(name, props ? { props: props } : undefined);
    } catch (e) {}
  };

  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(function () {
    /* ── call booking: the real booking page replaces the email link ── */
    var cal = document.querySelectorAll('.apply-cal');
    for (var i = 0; i < cal.length; i++) {
      if (C.booking) { cal[i].href = C.booking; cal[i].target = '_blank'; cal[i].rel = 'noopener'; }
      cal[i].addEventListener('click', function () { window.abTrack('booking_click'); });
    }

    /* ── application form: started / sent ── */
    var form = document.querySelector('form[name="lead"]');
    if (form) {
      var lang = form.querySelector('input[name="lang"]'); if (lang) lang.value = es ? 'es' : 'en';
      var started = false;
      form.addEventListener('focusin', function () { if (!started) { started = true; window.abTrack('apply_start'); } });
    }

    /* ── chat button: Telegram when a username is set, otherwise WhatsApp ── */
    var tg = String(C.telegram || '').replace(/^@/, '').replace(/[^A-Za-z0-9_]/g, ''), num = String(C.whatsapp || '').replace(/\D/g, '');
    if (tg || num) {
      var msg = es ? 'Hola, quiero saber más sobre AutoBot.' : 'Hi, I would like to know more about AutoBot.';
      var a = document.createElement('a');
      a.className = 'chat-btn'; a.target = '_blank'; a.rel = 'noopener';
      a.href = tg ? 'https://t.me/' + tg + '?text=' + encodeURIComponent(msg) : 'https://wa.me/' + num + '?text=' + encodeURIComponent(msg);
      var label = tg ? 'Telegram' : 'WhatsApp';
      a.setAttribute('aria-label', (es ? 'Escríbenos por ' : 'Chat on ') + label);
      a.innerHTML = (tg
        ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 4 3 11l6 2.2L11 20l3.2-4.3L19 19Z"/><path d="M9 13.2 21 4"/></svg>'
        : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.7-5.2A8.5 8.5 0 1 1 21 11.5Z"/></svg>') + '<span>' + label + '</span>';
      a.addEventListener('click', function () { window.abTrack(tg ? 'telegram_click' : 'whatsapp_click'); });
      var st = document.createElement('style');
      st.textContent = '.chat-btn{position:fixed;right:22px;bottom:22px;z-index:89;display:inline-flex;align-items:center;gap:9px;height:48px;padding:0 20px 0 16px;border-radius:999px;background:#0e0e0c;color:#f2f1ed;border:1px solid rgba(255,255,255,.16);font:500 14px \'DM Sans\',system-ui,sans-serif;text-decoration:none;box-shadow:0 12px 30px -12px rgba(0,0,0,.55)}' +
        '.chat-btn:hover{background:#1c1c19}.chat-btn svg{color:' + (tg ? '#7fb2d6' : '#4ade80') + '}' +
        '@media(max-width:768px){.chat-btn{right:14px;bottom:calc(76px + env(safe-area-inset-bottom));height:46px;padding:0 14px}.chat-btn span{display:none}}';
      document.head.appendChild(st); document.body.appendChild(a);
    }
  });
})();
