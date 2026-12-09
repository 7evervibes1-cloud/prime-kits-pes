(function () {
  'use strict';

  var CFG = Object.assign({ supabaseUrl: '', supabaseAnonKey: '' }, window.PRIME_CONFIG || {});
  var view = document.getElementById('postView');
  var missing = document.getElementById('postMissing');
  var toasts = document.getElementById('toasts');

  function base() { return String(CFG.supabaseUrl || '').replace(/\/+$/, ''); }
  function headers() { return { apikey: CFG.supabaseAnonKey, Authorization: 'Bearer ' + CFG.supabaseAnonKey }; }
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function dateText(value) {
    if (!value) return '';
    try { return new Date(value).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }); }
    catch (e) { return ''; }
  }
  function paragraphs(text) {
    return String(text || '').split(/\n{2,}/).map(function (block) {
      var clean = block.trim();
      return clean ? '<p>' + esc(clean).replace(/\n/g, '<br>') + '</p>' : '';
    }).join('');
  }
  function toast(message) {
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    toasts.appendChild(el);
    setTimeout(function () { el.remove(); }, 3500);
  }

  function postId() {
    var params = new URLSearchParams(location.search);
    var id = params.get('id');
    if (!id && location.hash) id = location.hash.replace(/^#/, '');
    return id ? decodeURIComponent(id) : '';
  }

  function render(post) {
    var url = location.origin + location.pathname + '?id=' + encodeURIComponent(post.id);
    var title = post.title || 'News';
    var shareText = encodeURIComponent(title + ' — Prime Kits PES');
    var shareUrl = encodeURIComponent(url);
    view.innerHTML =
      '<span class="date">' + esc(dateText(post.created_at)) + '</span>' +
      '<h1>' + esc(title) + '</h1>' +
      (post.image_url ? '<div class="cover"><img src="' + esc(post.image_url) + '" alt="' + esc(title) + '"></div>' : '') +
      '<div class="body">' + (paragraphs(post.content) || '<p>' + esc(post.excerpt || '') + '</p>') + '</div>' +
      '<div class="share">' +
        '<h2>Share this post</h2>' +
        '<div class="share-row">' +
          '<a class="wa" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(title + '\n' + url) + '">WhatsApp</a>' +
          '<a class="tg" target="_blank" rel="noopener" href="https://t.me/share/url?url=' + shareUrl + '&text=' + shareText + '">Telegram</a>' +
          '<a class="fb" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + shareUrl + '">Facebook</a>' +
          '<a class="x" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?url=' + shareUrl + '&text=' + shareText + '">X</a>' +
          '<button type="button" id="copyPost">Copy link</button>' +
        '</div>' +
      '</div>';
    view.hidden = false;

    document.title = title + ' — Prime Kits PES';
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title + ' — Prime Kits PES');
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', (post.excerpt || title).slice(0, 180));
    var ogImg = document.querySelector('meta[property="og:image"]');
    if (ogImg && post.image_url) ogImg.setAttribute('content', post.image_url);
    var ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', url);

    var copy = document.getElementById('copyPost');
    if (copy) {
      copy.addEventListener('click', function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () { toast('Link copied'); }, function () { toast(url); });
        } else {
          toast(url);
        }
      });
    }
  }

  async function load() {
    var id = postId();
    if (!id || !base()) { missing.hidden = false; return; }
    try {
      var res = await fetch(base() + '/rest/v1/news?select=*&id=eq.' + encodeURIComponent(id) + '&published=eq.true', {
        headers: headers(), cache: 'no-store'
      });
      var rows = res.ok ? await res.json() : [];
      var post = Array.isArray(rows) ? rows[0] : null;
      if (!post) { missing.hidden = false; return; }
      render(post);
    } catch (err) {
      missing.hidden = false;
    }
  }

  load();
})();
