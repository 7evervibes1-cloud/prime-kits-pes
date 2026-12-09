(function () {
  'use strict';

  var CFG = Object.assign({ supabaseUrl: '', supabaseAnonKey: '' }, window.PRIME_CONFIG || {});
  var feed = document.getElementById('newsFeed');
  var statusEl = document.getElementById('newsStatus');
  var empty = document.getElementById('newsEmpty');

  function base() { return String(CFG.supabaseUrl || '').replace(/\/+$/, ''); }
  function headers() { return { apikey: CFG.supabaseAnonKey, Authorization: 'Bearer ' + CFG.supabaseAnonKey }; }
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function dateText(value) {
    if (!value) return '';
    try {
      return new Date(value).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch (e) { return ''; }
  }

  function card(post) {
    var href = 'post.html?id=' + encodeURIComponent(post.id);
    var thumb = post.image_url
      ? '<img src="' + esc(post.image_url) + '" alt="" loading="lazy">'
      : '<span class="ph">NEWS</span>';
    var excerpt = post.excerpt || (post.content ? String(post.content).slice(0, 160) + '…' : '');
    return '<article class="news-card">' +
      '<a class="thumb" href="' + href + '">' + thumb + '</a>' +
      '<div class="body">' +
        '<span class="date">' + esc(dateText(post.created_at)) + '</span>' +
        '<h2><a href="' + href + '">' + esc(post.title) + '</a></h2>' +
        '<p>' + esc(excerpt) + '</p>' +
        '<a class="btn sm" href="' + href + '">Read more &rarr;</a>' +
      '</div>' +
    '</article>';
  }

  async function load() {
    if (!base()) { statusEl.textContent = 'Configuration missing.'; return; }
    try {
      var res = await fetch(base() + '/rest/v1/news?select=*&published=eq.true&order=created_at.desc', {
        headers: headers(), cache: 'no-store'
      });
      var rows = res.ok ? await res.json() : [];
      rows = Array.isArray(rows) ? rows : [];
      statusEl.textContent = rows.length ? rows.length + ' post' + (rows.length === 1 ? '' : 's') : '';
      if (!rows.length) { empty.hidden = false; feed.innerHTML = ''; return; }
      empty.hidden = true;
      feed.innerHTML = rows.map(card).join('');
    } catch (err) {
      statusEl.textContent = 'Could not load the news. Please refresh.';
    }
  }

  load();
})();
