// Picks the language of the 404 page: the language entry in the path (/en/…), the studio's saved choice, then the browser's language,
// and English when none of those is one of ours, like the studio itself (src/i18n/locale.js). Without this script every language shows.
(function () {
  var root = document.documentElement, pick = null;
  var fromPath = /^\/(tr|en|es|de)(?:\/|$)/.exec(location.pathname);
  if (fromPath) pick = fromPath[1];
  if (!pick) { try { var saved = localStorage.getItem('moryuna.locale.v1'); if (saved === 'tr' || saved === 'en' || saved === 'es' || saved === 'de') pick = saved; } catch (error) { /* no storage */ } }
  if (!pick) {
    var langs = navigator.languages || [navigator.language];
    for (var i = 0; i < langs.length && !pick; i++) { var code = String(langs[i] || '').slice(0, 2).toLowerCase(); if (code === 'tr' || code === 'en' || code === 'es' || code === 'de') pick = code; }
  }
  pick = pick || 'en';
  root.setAttribute('lang', pick);
  root.setAttribute('data-pick', pick);
  var brand = document.querySelector('.brand a'); // the wordmark opens the store in the same language (English is the store's root)
  if (brand && pick !== 'en') brand.setAttribute('href', 'https://moryuna.com/' + pick);
})();
