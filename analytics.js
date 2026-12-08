/* Prime Kits PES — Google Analytics 4 loader with a simple consent banner.
   Loads only when window.PRIME_CONFIG.gaMeasurementId is set (e.g. G-XXXXXXXXXX). */
(function () {
  var cfg = window.PRIME_CONFIG || {};
  var id = String(cfg.gaMeasurementId || '').trim();
  if (!/^G-[A-Z0-9]{4,20}$/i.test(id)) return;

  var KEY = 'primekits.consent.v1';
  var consent = null;
  try { consent = localStorage.getItem(KEY); } catch (err) { consent = null; }

  function injectStyles() {
    if (document.getElementById('pkConsentStyles')) return;
    var style = document.createElement('style');
    style.id = 'pkConsentStyles';
    style.textContent = [
      '#pkConsent{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;display:flex;justify-content:center;pointer-events:none}',
      '#pkConsent .pk-consent-card{pointer-events:auto;max-width:560px;width:100%;background:#0b1424;border:1px solid #28456f;border-radius:14px;padding:14px 16px;box-shadow:0 18px 50px rgba(0,0,0,.55);color:#c9d7ec;font:13px/1.5 Inter,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;display:flex;flex-wrap:wrap;align-items:center;gap:12px}',
      '#pkConsent p{margin:0;flex:1 1 260px}',
      '#pkConsent .pk-consent-actions{display:flex;gap:8px;margin-left:auto}',
      '#pkConsent button{border-radius:999px;border:1px solid #28456f;background:#0e1a2f;color:#f2f6ff;font:inherit;font-weight:800;font-size:12px;padding:8px 14px;cursor:pointer}',
      '#pkConsent button[data-pk-accept]{background:linear-gradient(180deg,#ff2a4a,#e0102f);border-color:#ff5d75}',
      '#pkConsent button:hover{filter:brightness(1.1)}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function loadGa() {
    if (window.__pkGaLoaded) return;
    window.__pkGaLoaded = true;
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(script);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id, { anonymize_ip: true });
  }

  function showBanner() {
    if (document.getElementById('pkConsent')) return;
    injectStyles();
    var wrap = document.createElement('div');
    wrap.id = 'pkConsent';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-label', 'Analytics cookies');
    wrap.innerHTML = '<div class="pk-consent-card">' +
      '<p>We use analytics cookies to understand how the site is used. No ads, no personal data sold.</p>' +
      '<div class="pk-consent-actions">' +
        '<button type="button" data-pk-decline>Decline</button>' +
        '<button type="button" data-pk-accept>Accept</button>' +
      '</div>' +
    '</div>';
    document.body.appendChild(wrap);
    wrap.querySelector('[data-pk-accept]').addEventListener('click', function () {
      try { localStorage.setItem(KEY, 'yes'); } catch (err) { /* ignore */ }
      wrap.remove();
      loadGa();
    });
    wrap.querySelector('[data-pk-decline]').addEventListener('click', function () {
      try { localStorage.setItem(KEY, 'no'); } catch (err) { /* ignore */ }
      wrap.remove();
    });
  }

  if (consent === 'yes') loadGa();
  else if (consent !== 'no') showBanner();
})();
