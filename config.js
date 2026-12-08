/* ============================================================
   Prime Kits PES — configuration
   ------------------------------------------------------------
   This project is already wired to the Supabase project
   "gtgxdofambhtacgfuxpj". The publishable key below is public
   by design (RLS protects the data).

   Do NOT put the service_role key or any secret key in this
   file — it is served to every visitor.
   ============================================================ */
window.PRIME_CONFIG = {
  supabaseUrl: 'https://gtgxdofambhtacgfuxpj.supabase.co',
  supabaseAnonKey: 'sb_publishable_WoEBiLeDVnmPrctR4jCFqA_8my6rq_f',

  // Ask visitors to subscribe to the YouTube channel before a download unlocks.
  // Set to false to disable the gate completely.
  downloadGate: true,

  // Optional: pin the hero "Kit of the week" to a kit id (empty = automatic weekly rotation).
  featuredKitId: '',

  // Google Analytics 4 measurement ID (leave empty to disable analytics).
  gaMeasurementId: 'G-KD7QPJX7LL',

  // VIP kits page: where buyers should reach you.
  telegramNumber: '212706132194', // digits only, international format
  whatsappNumber: '',             // optional fallback, digits only
  vipContactUrl: '',              // fallback link when a VIP kit has no buy_url

  // Optional overrides (leave empty to keep the built-in texts)
  youtubeUrl: 'https://youtube.com/@matchforge-l4o'
};
