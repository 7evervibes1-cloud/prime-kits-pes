/* Prime Kits PES — EN / FR / AR language switcher.
   Translates the UI chrome (nav, headings, buttons, filters, footer).
   Long content (FAQ answers, articles, news posts) stays in its original language. */
(function () {
  'use strict';

  var KEY = 'primekits.lang';
  var lang = 'en';
  try { lang = localStorage.getItem(KEY) || 'en'; } catch (e) { lang = 'en'; }
  if (['en', 'fr', 'ar'].indexOf(lang) === -1) lang = 'en';

  var T = {
    navHome: { en: 'Home', fr: 'Accueil', ar: 'الرئيسية' },
    navKits: { en: 'Kits', fr: 'Kits', ar: 'الكيتات' },
    navFree: { en: 'Free kits', fr: 'Kits gratuits', ar: 'كيتات مجانية' },
    navVip: { en: 'VIP', fr: 'VIP', ar: 'VIP' },
    navVipLong: { en: 'VIP kits', fr: 'Kits VIP', ar: 'كيتات VIP' },
    navPacks: { en: 'Packs', fr: 'Packs', ar: 'الباكات' },
    navPacksLong: { en: 'Full packs', fr: 'Packs complets', ar: 'باكات كاملة' },
    navNews: { en: 'News', fr: 'Actus', ar: 'الأخبار' },
    navSupport: { en: 'Support', fr: 'Soutien', ar: 'الدعم' },
    navGuide: { en: 'Guide', fr: 'Guide', ar: 'الدليل' },
    navFaq: { en: 'FAQ', fr: 'FAQ', ar: 'أسئلة' },
    eyebrow: { en: 'SEASON 2026/27 · FREE DOWNLOADS', fr: 'SAISON 2026/27 · TÉLÉCHARGEMENTS GRATUITS', ar: 'موسم 2026/27 · تحميلات مجانية' },
    heroLede: { en: 'Hand-built football kit concepts for your favourite clubs and national teams. Pick a design, open the detail view, and download editable SVG and high-resolution PNG files — no sign-in, no paywall.', fr: 'Des concepts de maillots faits main pour vos clubs et sélections préférés. Choisissez un design, ouvrez la fiche et téléchargez des SVG éditables et des PNG haute résolution — sans compte, sans paywall.', ar: 'تصاميم كيتات كرة قدم مصنوعة باليد لفرقك و منتخباتك المفضلة. ختار تصميم، حل التفاصيل، و حمّل SVG قابل للتعديل و PNG بجودة عالية — بلا حساب و بلا خلاص.' },
    viewKitShort: { en: 'View kit →', fr: 'Voir le kit →', ar: 'شوف الكيت →' },
    explore: { en: 'EXPLORE KITS', fr: 'VOIR LES KITS', ar: 'استكشف الكيتات' },
    subscribe: { en: 'SUBSCRIBE ON YOUTUBE', fr: "S'ABONNER SUR YOUTUBE", ar: 'اشترك فـ YOUTUBE' },
    statKits: { en: 'Kit designs', fr: 'Créations', ar: 'تصاميم كيتات' },
    statLeagues: { en: 'Leagues & collections', fr: 'Ligues & collections', ar: 'دوريات و مجموعات' },
    statFiles: { en: 'Editable files', fr: 'Fichiers éditables', ar: 'ملفات قابلة للتعديل' },
    statFree: { en: 'Free', fr: 'Gratuit', ar: 'مجاني' },
    statNoSign: { en: 'No sign-in required', fr: 'Sans inscription', ar: 'بلا تسجيل' },
    vipTitle: { en: 'VIP kits', fr: 'Kits VIP', ar: 'كيتات VIP' },
    vipSub: { en: 'Premium packs — home, away and goalkeeper in one file.', fr: 'Packs premium — domicile, extérieur et gardien dans un fichier.', ar: 'باكات بريميوم — الداخل، الخارج و الحراس فـ ملف واحد.' },
    vipAll: { en: 'All VIP kits →', fr: 'Tous les kits VIP →', ar: 'كل كيتات VIP →' },
    browseTitle: { en: 'Browse the collection', fr: 'Parcourir la collection', ar: 'تصفح المجموعة' },
    browseSub: { en: 'Search by club, filter by league or kit type, then open a kit to download it.', fr: 'Cherchez un club, filtrez par ligue ou type, puis ouvrez un kit pour le télécharger.', ar: 'قلب على فريق، فلتر بالدوري ولا النوع، و من بعد حل الكيت باش تحملو.' },
    searchPh: { en: 'Search Barcelona, stripes, national…', fr: 'Chercher Barcelone, rayures, national…', ar: 'قلب على برشلونة، خطوط، منتخبات…' },
    sortLabel: { en: 'Sort', fr: 'Trier', ar: 'ترتيب' },
    sortNew: { en: 'Newest first', fr: 'Plus récents', ar: 'الأحدث أول' },
    sortDown: { en: 'Most downloaded', fr: 'Plus téléchargés', ar: 'الأكثر تحميلاً' },
    sortCustom: { en: 'Custom order', fr: 'Ordre perso', ar: 'ترتيب مخصص' },
    downloadAll: { en: 'Download all SVGs', fr: 'Télécharger tous les SVG', ar: 'تحميل كل الـ SVG' },
    resetFilters: { en: 'Reset filters', fr: 'Réinitialiser', ar: 'مسح الفلاتر' },
    viewKit: { en: 'View kit', fr: 'Voir le kit', ar: 'شوف الكيت' },
    supportTitle: { en: 'Built by MATCH FORGE', fr: 'Créé par MATCH FORGE', ar: 'من صنع MATCH FORGE' },
    supportText: { en: 'Every kit is free to download after a quick subscribe to MATCH FORGE. It takes one click, unlocks on your device, and keeps the project alive.', fr: "Chaque kit est gratuit après un abonnement rapide à MATCH FORGE. Un clic, débloqué sur votre appareil, et le projet continue.", ar: 'كل كيت مجاني من بعد اشتراك سريع فـ MATCH FORGE. كليك واحد، كيتحل فـ جهازك، و كيخلي المشروع يعيش.' },
    supportBtn: { en: 'Subscribe on YouTube', fr: "S'abonner sur YouTube", ar: 'اشترك فـ YouTube' },
    newsTitle: { en: 'Latest news', fr: 'Dernières actus', ar: 'آخر الأخبار' },
    newsSub: { en: 'New kits, league packs and channel updates.', fr: 'Nouveaux kits, packs et actus de la chaîne.', ar: 'كيتات جديدة، باكات و أخبار القناة.' },
    newsAll: { en: 'All news →', fr: 'Toutes les actus →', ar: 'كل الأخبار →' },
    guideTitle: { en: 'How to use a kit', fr: 'Comment utiliser un kit', ar: 'كيفاش تستعمل الكيت' },
    guideSub: { en: 'From download to editable artwork in three steps.', fr: "Du téléchargement à l'artwork éditable en trois étapes.", ar: 'من التحميل حتى الملف القابل للتعديل فـ 3 خطوات.' },
    step1: { en: 'Pick a kit', fr: 'Choisir un kit', ar: 'ختار كيت' },
    step2: { en: 'Download the ZIP', fr: 'Télécharger le ZIP', ar: 'حمّل الـ ZIP' },
    step3: { en: 'Edit or import', fr: 'Modifier ou importer', ar: 'عدّل ولا استورد' },
    guideCta: { en: 'Read the full PES guide →', fr: 'Lire le guide PES complet →', ar: 'قرا الدليل الكامل →' },
    gateTitle: { en: 'Unlock your download', fr: 'Débloquer le téléchargement', ar: 'حل التحميل' },
    gateSub: { en: 'Subscribe to MATCH FORGE on YouTube, then press unlock.', fr: "Abonnez-vous à MATCH FORGE sur YouTube, puis appuyez sur débloquer.", ar: 'اشترك فـ MATCH FORGE فـ YouTube، و من بعد كليكي حل.' },
    gateUnlock: { en: 'I subscribed — unlock', fr: 'Je suis abonné — débloquer', ar: 'اشتركت — حل' },
    gateFine: { en: 'No account and no Google sign-in. The unlock is remembered on this device.', fr: 'Pas de compte ni de connexion Google. Le déblocage est mémorisé sur cet appareil.', ar: 'بلا حساب و بلا Google. الفتح كيتسجل فـ هاد الجهاز.' },
    footBrowse: { en: 'Browse', fr: 'Parcourir', ar: 'تصفح' },
    footCommunity: { en: 'Community', fr: 'Communauté', ar: 'المجتمع' },
    footSite: { en: 'Site', fr: 'Site', ar: 'الموقع' },
    footAllKits: { en: 'All kits', fr: 'Tous les kits', ar: 'كل الكيتات' },
    footNational: { en: 'National teams', fr: 'Équipes nationales', ar: 'المنتخبات' },
    footPacks: { en: 'Full packs', fr: 'Packs complets', ar: 'باكات كاملة' }
  };

  function txt(key) { return T[key] && T[key][lang] ? T[key][lang] : (T[key] ? T[key].en : ''); }

  var RULES = [
    ['.links a[href="#top"], .links a[href="index.html"]', 'navHome'],
    ['.links a[href="#kits"], .links a[href="index.html#kits"]', 'navKits'],
    ['.links a[href="vip.html"]', 'navVip'],
    ['.links a[href="packs.html"]', 'navPacks'],
    ['.links a[href="news.html"]', 'navNews'],
    ['.links a[href="#support"], .links a[href="index.html#support"]', 'navSupport'],
    ['.links a[href="guides.html"], .links a[href="#guide"]', 'navGuide'],
    ['.links a[href="#faq"], .links a[href="index.html#faq"]', 'navFaq'],
    ['[data-site="eyebrow"]', 'eyebrow'],
    ['[data-site="lede"]', 'heroLede'],
    ['.stats .stat:nth-child(4) b', 'statFree'],
    ['.hero-spot .spot-link', 'viewKitShort'],
    ['.actions a[href="#kits"]', 'explore'],
    ['.actions a[data-youtube]', 'subscribe'],
    ['.stats .stat:nth-child(1) span', 'statKits'],
    ['.stats .stat:nth-child(2) span', 'statLeagues'],
    ['.stats .stat:nth-child(3) span', 'statFiles'],
    ['.stats .stat:nth-child(4) span', 'statNoSign'],
    ['#vipHome .section-sub', 'vipSub'],
    ['#vipHome .section-head a', 'vipAll'],
    ['#kitsTitle', 'browseTitle'],
    ['#kits .section-sub', 'browseSub'],
    ['#q', 'searchPh', 'placeholder'],
    ['#sortSel option[value="newest"]', 'sortNew'],
    ['#sortSel option[value="downloads"]', 'sortDown'],
    ['#sortSel option[value="custom"]', 'sortCustom'],
    ['#downloadAll', 'downloadAll'],
    ['#reset', 'resetFilters'],
    ['.card-actions [data-open]', 'viewKit'],
    ['#supportTitle', 'supportTitle'],
    ['[data-site="supportText"]', 'supportText'],
    ['#support .btn', 'supportBtn'],
    ['#newsHomeTitle', 'newsTitle'],
    ['#newsHome .section-sub', 'newsSub'],
    ['#newsHome .section-head a', 'newsAll'],
    ['#guideTitle', 'guideTitle'],
    ['#guide .section-sub', 'guideSub'],
    ['#guide .steps .step:nth-child(1) h3', 'step1'],
    ['#guide .steps .step:nth-child(2) h3', 'step2'],
    ['#guide .steps .step:nth-child(3) h3', 'step3'],
    ['#guide .btn', 'guideCta'],
    ['#gateTitle', 'gateTitle'],
    ['#gateDialog .gate-card > p', 'gateSub'],
    ['#gateUnlock', 'gateUnlock'],
    ['#gateDialog .gate-fine', 'gateFine'],
    ['.foot-grid > div:nth-child(2) h4', 'footBrowse'],
    ['.foot-grid > div:nth-child(3) h4', 'footCommunity']
  ];

  function apply() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    RULES.forEach(function (rule) {
      var nodes = document.querySelectorAll(rule[0]);
      if (!nodes.length) return;
      var value = txt(rule[1]);
      if (!value) return;
      nodes.forEach(function (node) {
        if (rule[2] === 'placeholder') node.setAttribute('placeholder', value);
        else node.textContent = value;
      });
    });
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
    });
  }

  function injectStyles() {
    if (document.getElementById('i18nStyles')) return;
    var style = document.createElement('style');
    style.id = 'i18nStyles';
    style.textContent = [
      '.lang-switch{display:flex;gap:2px;margin:0 8px;padding:3px;border:1px solid var(--line-2,#28456f);border-radius:999px;background:rgba(10,20,36,.6)}',
      '.lang-switch button{background:none;border:0;color:#9db0cd;font:inherit;font-size:10.5px;font-weight:800;letter-spacing:.06em;padding:5px 8px;border-radius:999px;cursor:pointer}',
      '.lang-switch button[aria-pressed="true"]{background:#1b2f4f;color:#fff}',
      '[dir="rtl"] .hero-spot{left:auto;right:16px}',
      '[dir="rtl"] .fav{right:auto;left:10px}',
      '[dir="rtl"] .quick{right:auto;left:10px}',
      '[dir="rtl"] .badge{left:auto;right:10px}',
      'html[dir="rtl"] body{overflow-x:hidden}',
      '@media (max-width:900px){.lang-switch{display:none}}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function buildSwitcher() {
    if (document.getElementById('langSwitcher')) return;
    var head = document.querySelector('header .head') || document.querySelector('header .wrap') || document.querySelector('header');
    if (!head) return;
    injectStyles();
    var wrap = document.createElement('div');
    wrap.id = 'langSwitcher';
    wrap.className = 'lang-switch';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Language');
    wrap.innerHTML = ['en', 'fr', 'ar'].map(function (code) {
      return '<button type="button" data-lang="' + code + '">' + code.toUpperCase() + '</button>';
    }).join('');
    var anchor = head.querySelector('.head-actions') || head.lastElementChild;
    head.insertBefore(wrap, anchor);
    wrap.addEventListener('click', function (event) {
      var btn = event.target.closest('[data-lang]');
      if (!btn) return;
      lang = btn.getAttribute('data-lang');
      try { localStorage.setItem(KEY, lang); } catch (e) { /* ignore */ }
      apply();
    });
  }

  buildSwitcher();
  apply();
  window.PRIME_I18N = { apply: apply, getLang: function () { return lang; } };
})();
