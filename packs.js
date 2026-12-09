const encoder = new TextEncoder();
const SEASON = '2026/27';
let svgSeq = 0;

const CRC_TABLE = (function () {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) { c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; }
    table[n] = c >>> 0;
  }
  return table;
})();

const SHIRT_PATH = 'M250 36 C238 36 228 40 219 46 L200 58 L26 236 C18 246 20 260 30 266 L100 314 C108 320 120 318 126 310 L140 294 L128 600 C128 610 134 616 144 616 L456 616 C466 616 472 610 472 600 L460 294 L474 310 C480 318 492 320 500 314 L570 266 C580 260 582 246 574 236 L400 58 L381 46 C372 40 362 36 350 36 C332 66 268 66 250 36 Z';

function esc(str) {
  return String(str).replace(/[&<>"']/g, function (ch) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
  });
}

function hexLum(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(function (c) { return c + c; }).join('') : h, 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

function readableOn(hex) { return hexLum(hex) > 0.62 ? '#0a1220' : '#ffffff'; }

function kitSVG(kit) {
  const u = 'p' + (++svgSeq);
  const c = kit.colors;
  const accentInk = readableOn(c.accent);
  const trimInk = readableOn(c.trim);

  let pattern = '';
  switch (kit.pattern) {
    case 'stripes': {
      let bars = '';
      for (let i = 1; i < 9; i += 2) {
        bars += '<rect x="' + (i * 66.6667).toFixed(1) + '" y="0" width="67.7" height="760"/>';
      }
      pattern = '<g fill="' + c.second + '">' + bars + '</g>';
      break;
    }
    case 'pinstripes': {
      let bars = '';
      for (let x = 0; x < 600; x += 28) {
        bars += '<rect x="' + x + '" y="0" width="6" height="760"/>';
      }
      pattern = '<g fill="' + c.second + '" opacity=".9">' + bars + '</g>';
      break;
    }
    case 'hoops': {
      let bars = '';
      for (let y = 0; y < 760; y += 84) {
        bars += '<rect x="0" y="' + (y + 12) + '" width="600" height="46"/>';
      }
      pattern = '<g fill="' + c.second + '">' + bars + '</g>';
      break;
    }
    case 'halves':
      pattern = '<rect x="300" y="0" width="300" height="760" fill="' + c.second + '"/>';
      break;
    case 'sash':
      pattern =
        '<path d="M-60 118 L620 498 L620 602 L-60 222 Z" fill="' + c.second + '"/>' +
        '<path d="M-60 108 L620 488" stroke="' + c.accent + '" stroke-width="4" opacity=".9"/>' +
        '<path d="M-60 230 L620 610" stroke="' + c.accent + '" stroke-width="4" opacity=".9"/>';
      break;
    case 'band':
      pattern =
        '<rect x="225" y="0" width="150" height="760" fill="' + c.second + '"/>' +
        '<rect x="216" y="0" width="6" height="760" fill="' + c.accent + '" opacity=".85"/>' +
        '<rect x="378" y="0" width="6" height="760" fill="' + c.accent + '" opacity=".85"/>';
      break;
    case 'gradient':
      pattern = '<rect x="0" y="0" width="600" height="760" fill="url(#grad-' + u + ')"/>';
      break;
    case 'yoke':
      pattern = '<path d="M0 0 L600 0 L600 132 C500 162 420 140 300 140 C180 140 100 162 0 132 Z" fill="' + c.second + '"/>';
      break;
    case 'sleeves':
      pattern =
        '<path d="M200 58 L26 236 L100 314 L140 294 Z" fill="' + c.second + '"/>' +
        '<path d="M400 58 L574 236 L500 314 L460 294 Z" fill="' + c.second + '"/>';
      break;
    default:
      pattern = '';
  }

  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 660" width="600" height="660" role="img" aria-label="' +
    esc(kit.club) + ' ' + esc(kit.type) + ' kit concept">' +
    '<defs>' +
      '<clipPath id="clip-' + u + '"><path d="' + SHIRT_PATH + '"/></clipPath>' +
      '<linearGradient id="shade-' + u + '" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0" stop-color="#000" stop-opacity=".34"/>' +
        '<stop offset=".18" stop-color="#000" stop-opacity="0"/>' +
        '<stop offset=".7" stop-color="#000" stop-opacity="0"/>' +
        '<stop offset="1" stop-color="#000" stop-opacity=".42"/>' +
      '</linearGradient>' +
      '<linearGradient id="light-' + u + '" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#fff" stop-opacity=".17"/>' +
        '<stop offset=".42" stop-color="#fff" stop-opacity="0"/>' +
        '<stop offset="1" stop-color="#000" stop-opacity=".16"/>' +
      '</linearGradient>' +
      '<linearGradient id="grad-' + u + '" x1="0" y1="0" x2=".85" y2="1">' +
        '<stop offset="0" stop-color="' + c.base + '"/>' +
        '<stop offset="1" stop-color="' + c.second + '"/>' +
      '</linearGradient>' +
      '<filter id="ds-' + u + '" x="-25%" y="-15%" width="150%" height="140%">' +
        '<feDropShadow dx="0" dy="12" stdDeviation="12" flood-color="#000" flood-opacity=".42"/>' +
      '</filter>' +
    '</defs>' +
    '<g filter="url(#ds-' + u + ')" stroke-linejoin="round">' +
      '<path d="' + SHIRT_PATH + '" fill="' + c.base + '" stroke="' + c.base + '" stroke-width="10"/>' +
      '<g clip-path="url(#clip-' + u + ')">' + pattern +
        '<rect x="0" y="0" width="600" height="660" fill="url(#light-' + u + ')"/>' +
        '<rect x="0" y="0" width="600" height="660" fill="url(#shade-' + u + ')"/>' +
        '<path d="M150 310 L142 594" stroke="' + c.accent + '" stroke-opacity=".3" stroke-width="3"/>' +
        '<path d="M450 310 L458 594" stroke="' + c.accent + '" stroke-opacity=".3" stroke-width="3"/>' +
      '</g>' +
      '<path d="' + SHIRT_PATH + '" fill="none" stroke="#02060d" stroke-opacity=".5" stroke-width="2.4"/>' +
      '<g clip-path="url(#clip-' + u + ')">' +
      '<path d="M250 36 C268 66 332 66 350 36 C334 92 266 92 250 36 Z" fill="#070b14" opacity=".92"/>' +
      '<path d="M250 36 C268 66 332 66 350 36" fill="none" stroke="' + c.trim + '" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M26 236 L100 314" fill="none" stroke="' + c.trim + '" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M574 236 L500 314" fill="none" stroke="' + c.trim + '" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M134 604 L466 604" fill="none" stroke="' + c.trim + '" stroke-width="8" opacity=".92"/>' +
      '<path d="M208 198 l4.5 13 13.5 .8 -10.8 8.3 3.6 13.4 -10.8 -7.6 -10.8 7.6 3.6 -13.4 -10.8 -8.3 13.5 -.8 Z" fill="' + c.trim + '" opacity=".95"/>' +
      '<path d="M182 232 h52 v38 c0 26 -13 41 -26 48 c-13 -7 -26 -22 -26 -48 Z" fill="' + c.accent + '" stroke="#ffffff" stroke-opacity=".55" stroke-width="1.6"/>' +
      '<text x="208" y="279" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="20" font-weight="800" fill="' + accentInk + '">' + esc(kit.short) + '</text>' +
      '<circle cx="392" cy="262" r="20" fill="' + c.trim + '" opacity=".95"/>' +
      '<text x="392" y="267" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="800" letter-spacing=".5" fill="' + trimInk + '">PES</text>' +
      '<text x="300" y="582" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="700" letter-spacing="5" fill="' + c.ink + '" fill-opacity=".5">PRIME KITS</text>' +
      '</g>' +
    '</g>' +
  '</svg>';
}

function kitBase(kit) {
  return 'prime-kits-' + kit.id + '-' + kit.season.replace(/\//g, '');
}

function makeReadme(kit, photoFile) {
  const today = new Date().toISOString().slice(0, 10);
  const base = kitBase(kit);
  const lines = [
    'PRIME KITS PES - ' + kit.club + ' ' + kit.type + ' kit (' + kit.season + ')',
    '==================================================',
    '',
    'Collection: ' + leagueName(kit.league),
    'Palette: ' + kit.colors.base + ' / ' + kit.colors.second + ' / ' + kit.colors.accent,
    'Generated: ' + today,
    '',
    'FILES',
    '  ' + base + '.svg   scalable, fully editable vector artwork',
    '  ' + base + '.png   transparent 1200 x 1320 mockup'
  ];
  if (photoFile) lines.push('  ' + photoFile + '   original uploaded photo');
  lines.push(
    '  README.txt           this file',
    '',
    'HOW TO USE',
    '  1. Design reference: open the SVG to change colours, collar or sponsor area.',
    '  2. PES / eFootball: this is a front-view concept, not a UV-mapped texture.',
    '     To build a game-ready kit, rebuild the artwork on a 1024x1024 (PES 2021)',
    '     or 2048x2048 texture layout with your kit tool, then test it in-game with',
    '     the exact game version and patch you use.',
    '  3. Keep this note if you republish the artwork somewhere.',
    '',
    'TERMS',
    '  Personal use only. Do not resell or re-upload these files as your own pack.',
    '  Club names, colours and any real-world marks belong to their respective owners.',
    '  This is an unofficial fan concept, not affiliated with or endorsed by any club,',
    '  league, federation, kit manufacturer or game publisher.',
    '',
    'Prime Kits PES - youtube.com/@matchforge-l4o',
    ''
  );
  return lines.join('\r\n');
}

function crc32(bytes) {
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) {
    crc = (crc >>> 8) ^ CRC_TABLE[(crc ^ bytes[i]) & 0xFF];
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function zipStore(files) {
  const chunks = [];
  const central = [];
  let offset = 0;
  const now = new Date();
  const dosTime = ((now.getHours() & 31) << 11) | ((now.getMinutes() & 63) << 5) | ((now.getSeconds() / 2) & 31);
  const dosDate = (((now.getFullYear() - 1980) & 127) << 9) | (((now.getMonth() + 1) & 15) << 5) | (now.getDate() & 31);

  files.forEach(function (file) {
    const name = encoder.encode(file.name);
    const data = file.data;
    const crc = crc32(data);

    const local = new Uint8Array(30 + name.length);
    const lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, name.length, true);
    lv.setUint16(28, 0, true);
    local.set(name, 30);

    const cd = new Uint8Array(46 + name.length);
    const cv = new DataView(cd.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, name.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    cd.set(name, 46);

    chunks.push(local, data);
    central.push(cd);
    offset += local.length + data.length;
  });

  const cdSize = central.reduce(function (sum, part) { return sum + part.length; }, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, cdSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  return new Blob(chunks.concat(central, [eocd]), { type: 'application/zip' });
}

async function renderPNG(kit) {
    const svg = kitSVG(kit);
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
    try {
      const img = new Image();
      img.decoding = 'sync';
      await new Promise(function (resolve, reject) {
        img.onload = function () { resolve(); };
        img.onerror = function () { reject(new Error('Could not render the SVG')); };
        img.src = url;
      });
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 1320;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      return await new Promise(function (resolve, reject) {
        canvas.toBlob(function (blob) { blob ? resolve(blob) : reject(new Error('PNG encoding failed')); }, 'image/png');
      });
    } finally {
      URL.revokeObjectURL(url);
    }
  }


const LEAGUE_NAMES = {};
function leagueName(key) { return LEAGUE_NAMES[key] || key; }

(function () {
  'use strict';

  var CFG = Object.assign({
    supabaseUrl: '',
    supabaseAnonKey: '',
    youtubeUrl: 'https://youtube.com/@matchforge-l4o'
  }, window.PRIME_CONFIG || {});

  var GATE_KEY = 'primekits.gate.v2';
  var gateUnlocked = false;
  try { gateUnlocked = localStorage.getItem(GATE_KEY) === '1'; } catch (e) { gateUnlocked = false; }

  var KITS = [];
  var PACKS = [];
  var LEAGUES = [];
  var pending = null;

  var grid = document.getElementById('packsGrid');
  var statusEl = document.getElementById('packsStatus');
  var gate = document.getElementById('gateDialog');
  var gateUnlock = document.getElementById('gateUnlock');
  var gateSubscribe = document.getElementById('gateSubscribe');
  var toasts = document.getElementById('toasts');

  function base() { return String(CFG.supabaseUrl || '').replace(/\/+$/, ''); }
  function ready() { return !!(base() && CFG.supabaseAnonKey); }
  function headers() { return { apikey: CFG.supabaseAnonKey, Authorization: 'Bearer ' + CFG.supabaseAnonKey }; }

  function toast(message, kind) {
    if (!toasts) return;
    var el = document.createElement('div');
    el.className = 'toast' + (kind ? ' ' + kind : '');
    el.textContent = message;
    toasts.appendChild(el);
    setTimeout(function () { el.remove(); }, 4200);
  }

  function normalize(row) {
    var kit = Object.assign({}, row);
    kit.colors = Object.assign({ base: '#1b2a4a', second: '#0b1424', accent: '#f2c14e', trim: '#f4f6fb', ink: '#ffffff' }, row.colors || {});
    kit.season = kit.season || '2026/27';
    kit.pattern = kit.pattern || 'plain';
    kit.id = kit.id || 'kit';
    kit.club = kit.club || 'Kit';
    kit.type = kit.type || 'Home';
    kit.league = kit.league || 'other';
    return kit;
  }

  function downloadBlob(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
  }

  async function buildPack(kits, label, filename) {
    if (!kits.length) { toast('No kits in this pack', 'err'); return; }
    var files = [];
    for (var i = 0; i < kits.length; i += 1) {
      var kit = kits[i];
      toast('Packing ' + (i + 1) + '/' + kits.length + ' kits\u2026');
      files.push({ name: kit.id + '.svg', data: encoder.encode(kitSVG(kit)) });
      var png = await renderPNG(kit);
      files.push({ name: kit.id + '.png', data: new Uint8Array(await png.arrayBuffer()) });
      files.push({ name: kit.id + '-README.txt', data: encoder.encode(makeReadme(kit, '')) });
    }
    files.push({
      name: 'README.txt',
      data: encoder.encode(
        'PRIME KITS PES - ' + label + ' (' + kits.length + ' kits)\r\n' +
        'Season ' + SEASON + '\r\n\r\n' +
        'Each kit: SVG (editable), PNG (1200x1320 transparent) and a README.\r\n' +
        'Concept mockups, not UV-mapped game textures. Personal use only.\r\n' +
        'https://www.primekitspes.com\r\n'
      )
    });
    downloadBlob(zipStore(files), filename);
    toast(label + ' pack downloaded (' + kits.length + ' kits)', 'ok');
  }

  function openGate(action) {
    pending = action;
    if (gateUnlock) {
      gateUnlock.disabled = true;
      gateUnlock.textContent = 'I subscribed \u2014 unlock';
    }
    if (gate && typeof gate.showModal === 'function') {
      if (!gate.open) gate.showModal();
    } else if (gate) {
      gate.setAttribute('open', '');
    }
  }

  function closeGate() {
    if (gate && gate.open) gate.close();
  }

  function finishGate() {
    gateUnlocked = true;
    try { localStorage.setItem(GATE_KEY, '1'); } catch (e) { /* ignore */ }
    closeGate();
    var action = pending;
    pending = null;
    if (action) action();
  }

  function requestPack(action) {
    if (!gateUnlocked) { openGate(action); return; }
    action();
  }

  function thumbFor(kit) {
    try { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(kitSVG(kit)); }
    catch (e) { return ''; }
  }

  function packCard(key, label, kits) {
    var isAll = key === '__all';
    var thumbs = kits.slice(0, 4).map(function (kit) {
      return '<img src="' + esc(thumbFor(kit)) + '" alt="" loading="lazy">';
    }).join('');
    var more = kits.length > 4 ? '<span class="more">+' + (kits.length - 4) + '</span>' : '';
    return '<article class="pack' + (isAll ? ' all' : '') + '">' +
      '<div class="pack-top"><div><h2>' + esc(label) + '</h2><p>' + kits.length + ' kit' + (kits.length === 1 ? '' : 's') + '</p></div>' +
      '<span class="tag">' + (isAll ? 'ALL KITS' : 'FULL PACK') + '</span></div>' +
      '<div class="thumbs">' + thumbs + more + '</div>' +
      '<button class="btn primary" type="button" data-pack="' + esc(key) + '">Download ZIP</button>' +
    '</article>';
  }

  function directUrl(url) {
    var value = String(url || '');
    var drive = /drive\.google\.com\/file\/d\/([^/?#]+)/.exec(value);
    return drive ? 'https://drive.google.com/uc?export=download&id=' + drive[1] : value;
  }

  function manualCard(p) {
    var href = 'pack.html?id=' + encodeURIComponent(p.id);
    var cover = p.image_url
      ? '<a class="pack-link" href="' + href + '"><img class="pack-cover" src="' + esc(p.image_url) + '" alt="" loading="lazy"></a>'
      : '';
    var button = p.file_url
      ? '<button class="btn primary" type="button" data-file="' + esc(directUrl(p.file_url)) + '">Download pack</button>'
      : '<button class="btn" type="button" disabled>No file yet</button>';
    return '<article class="pack">' + cover +
      '<div class="pack-top"><div><h2><a href="' + href + '">' + esc(p.name) + '</a></h2><p>' + esc(p.season || '') + '</p></div>' +
      '<span class="tag">FULL PACK</span></div>' +
      (p.description ? '<p class="pack-desc">' + esc(p.description) + '</p>' : '') +
      button +
      '<a class="pack-open" href="' + href + '">Open pack page &rarr;</a>' +
    '</article>';
  }

  function renderManualPacks() {
    grid.innerHTML = PACKS.map(manualCard).join('');
    statusEl.textContent = PACKS.length + ' pack' + (PACKS.length === 1 ? '' : 's');
  }

  function render() {
    if (PACKS.length) { renderManualPacks(); return; }
    if (!KITS.length) {
      statusEl.textContent = 'No published kits yet.';
      grid.innerHTML = '';
      return;
    }
    var groups = new Map();
    KITS.forEach(function (kit) {
      if (!groups.has(kit.league)) groups.set(kit.league, []);
      groups.get(kit.league).push(kit);
    });
    var order = [];
    LEAGUES.forEach(function (row) { if (groups.has(row.id)) order.push(row.id); });
    groups.forEach(function (_, key) { if (order.indexOf(key) === -1) order.push(key); });

    var html = packCard('__all', 'All kits', KITS);
    order.forEach(function (key) {
      html += packCard(key, leagueName(key), groups.get(key));
    });
    grid.innerHTML = html;
    statusEl.textContent = KITS.length + ' kits across ' + groups.size + ' leagues.';
  }

  grid.addEventListener('click', function (event) {
    var fileBtn = event.target.closest('[data-file]');
    if (fileBtn) {
      var fileUrl = fileBtn.getAttribute('data-file');
      requestPack(function () { window.open(fileUrl, '_blank', 'noopener'); });
      return;
    }
    var btn = event.target.closest('[data-pack]');
    if (!btn) return;
    var key = btn.getAttribute('data-pack');
    var kits = key === '__all' ? KITS.slice() : KITS.filter(function (kit) { return kit.league === key; });
    var label = key === '__all' ? 'All kits' : leagueName(key);
    var file = key === '__all' ? 'prime-kits-all-pack.zip' : 'prime-kits-' + key + '-pack.zip';
    var original = btn.textContent;
    var run = async function () {
      btn.disabled = true;
      btn.textContent = 'Packing\u2026';
      try {
        await buildPack(kits, label, file);
      } catch (err) {
        console.error(err);
        toast('Could not build the pack. Try again.', 'err');
      } finally {
        btn.disabled = false;
        btn.textContent = original;
      }
    };
    requestPack(function () { run(); });
  });

  gateSubscribe.addEventListener('click', function () {
    gateUnlock.disabled = false;
    gateUnlock.textContent = '\u2713 Unlock download';
  });
  gateUnlock.addEventListener('click', finishGate);
  document.getElementById('gateClose').addEventListener('click', closeGate);

  async function load() {
    if (!ready()) {
      statusEl.textContent = 'Configuration missing.';
      return;
    }
    try {
      var results = await Promise.all([
        fetch(base() + '/rest/v1/kits?select=*&published=eq.true&order=created_at.desc', { headers: headers(), cache: 'no-store' }),
        fetch(base() + '/rest/v1/leagues?select=*&order=sort_order.asc,name.asc', { headers: headers(), cache: 'no-store' }).catch(function () { return null; }),
        fetch(base() + '/rest/v1/packs?select=*&published=eq.true&order=sort_order.asc,created_at.desc', { headers: headers(), cache: 'no-store' }).catch(function () { return null; })
      ]);
      var kitsRes = results[0];
      var leaguesRes = results[1];
      var packsRes = results[2];
      var rows = kitsRes.ok ? await kitsRes.json() : [];
      KITS = (Array.isArray(rows) ? rows : []).map(normalize);
      if (packsRes && packsRes.ok) {
        var prows = await packsRes.json();
        PACKS = Array.isArray(prows) ? prows : [];
      }
      if (leaguesRes && leaguesRes.ok) {
        var lrows = await leaguesRes.json();
        LEAGUES = Array.isArray(lrows) ? lrows : [];
        LEAGUES.forEach(function (row) { LEAGUE_NAMES[row.id] = row.name; });
      }
      render();
    } catch (err) {
      statusEl.textContent = 'Could not load the kits. Please refresh.';
    }
  }

  load();
})();
