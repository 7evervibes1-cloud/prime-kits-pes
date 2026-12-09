(function () {
  'use strict';

  var CFG = Object.assign({ supabaseUrl: '', supabaseAnonKey: '' }, window.PRIME_CONFIG || {});
  var GATE_KEY = 'primekits.gate.v2';
  var gateUnlocked = false;
  try { gateUnlocked = localStorage.getItem(GATE_KEY) === '1'; } catch (e) { gateUnlocked = false; }

  var view = document.getElementById('packView');
  var missing = document.getElementById('packMissing');
  var gate = document.getElementById('gateDialog');
  var gateUnlock = document.getElementById('gateUnlock');
  var gateSubscribe = document.getElementById('gateSubscribe');
  var toasts = document.getElementById('toasts');

  function base() { return String(CFG.supabaseUrl || '').replace(/\/+$/, ''); }
  function headers() { return { apikey: CFG.supabaseAnonKey, Authorization: 'Bearer ' + CFG.supabaseAnonKey }; }
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function toast(message) {
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    toasts.appendChild(el);
    setTimeout(function () { el.remove(); }, 4000);
  }
  function closeGate() { if (gate && gate.open) gate.close(); }
  function openGate(action) {
    if (gateUnlock) { gateUnlock.disabled = true; gateUnlock.textContent = 'I subscribed \u2014 unlock'; }
    gate.__action = action;
    if (gate && typeof gate.showModal === 'function') { if (!gate.open) gate.showModal(); }
  }
  function finishGate() {
    gateUnlocked = true;
    try { localStorage.setItem(GATE_KEY, '1'); } catch (e) { /* ignore */ }
    closeGate();
    var action = gate.__action;
    gate.__action = null;
    if (action) action();
  }
  function requestDownload() {
    var run = function () { window.open(gate.__url || '', '_blank', 'noopener'); };
    if (gateUnlocked) { run(); }
    else { openGate(run); }
  }

  function directUrl(url) {
    var value = String(url || '');
    var drive = /drive\.google\.com\/file\/d\/([^/?#]+)/.exec(value);
    return drive ? 'https://drive.google.com/uc?export=download&id=' + drive[1] : value;
  }

  function packId() {    var params = new URLSearchParams(location.search);
    var id = params.get('id');
    if (!id && location.hash) id = location.hash.replace(/^#/, '');
    return id ? decodeURIComponent(id) : '';
  }

  function render(pack) {
    var cover = pack.image_url
      ? '<img src="' + esc(pack.image_url) + '" alt="' + esc(pack.name) + ' cover">'
      : '<span class="ph">' + esc(String(pack.name || 'PACK').slice(0, 3).toUpperCase()) + '</span>';
    var download = pack.file_url
      ? '<button class="btn primary" id="downloadPack" type="button">Download pack</button>'
      : '<button class="btn" type="button" disabled>No file yet</button>';
    view.innerHTML =
      '<div class="cover">' + cover + '</div>' +
      '<div class="info">' +
        '<span class="season">' + esc(pack.season || 'Full pack') + '</span>' +
        '<h1>' + esc(pack.name) + '</h1>' +
        '<p class="desc">' + esc(pack.description || 'Every kit in this pack, with SVG, transparent PNG and a README.') + '</p>' +
        '<div class="actions">' + download +
          '<button class="btn" id="copyPack" type="button">Copy link</button>' +
          '<a class="btn" href="packs.html">All packs</a>' +
        '</div>' +
        '<p class="msg" id="packMsg"></p>' +
      '</div>';
    view.hidden = false;

    var dl = document.getElementById('downloadPack');
    if (dl) {
      dl.addEventListener('click', function () {
        gate.__url = directUrl(pack.file_url);
        requestDownload();
      });
    }
    var copy = document.getElementById('copyPack');
    if (copy) {
      copy.addEventListener('click', function () {
        var url = location.origin + location.pathname + '?id=' + encodeURIComponent(pack.id);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () { toast('Link copied'); }, function () { toast(url); });
        } else {
          toast(url);
        }
      });
    }

    document.title = pack.name + ' — Full Pack | Prime Kits PES';
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', pack.name + ' — Full Pack | Prime Kits PES');
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', (pack.description || 'Full kit pack').slice(0, 180));
    var ogImg = document.querySelector('meta[property="og:image"]');
    if (ogImg && pack.image_url) ogImg.setAttribute('content', pack.image_url);
    var ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', location.origin + location.pathname + '?id=' + encodeURIComponent(pack.id));
  }

  async function load() {
    var id = packId();
    if (!id || !base()) { missing.hidden = false; return; }
    try {
      var res = await fetch(base() + '/rest/v1/packs?select=*&id=eq.' + encodeURIComponent(id) + '&published=eq.true', {
        headers: headers(), cache: 'no-store'
      });
      var rows = res.ok ? await res.json() : [];
      var pack = Array.isArray(rows) ? rows[0] : null;
      if (!pack) { missing.hidden = false; return; }
      render(pack);
    } catch (err) {
      missing.hidden = false;
    }
  }

  gateSubscribe.addEventListener('click', function () {
    gateUnlock.disabled = false;
    gateUnlock.textContent = '\u2713 Unlock download';
  });
  gateUnlock.addEventListener('click', finishGate);
  document.getElementById('gateClose').addEventListener('click', closeGate);

  load();
})();
