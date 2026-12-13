/* MORYUNA visit counter (docs/guides/olcum.md, "Ziyaret sayacı"). Cookieless: nothing is stored on the device, no identifier is created or read.
   It sends one small text/plain message to MORYUNA's own API (api.moryuna.com) per page view, and "design_start" / "share" when the studio calls
   window.moryunaHit(name). The address and the browser are never read here: the server turns them into a one-day anonymous code and keeps neither.
   The visitor's choice wins: after Reddet on the studio's measurement card (the localStorage record moryuna.olcum-izni.v1 = denied, READ here, never written) nothing is counted.
   Silent when: Global Privacy Control or Do Not Track is on, the page is not the live site (localhost, previews, tests), or the browser is automated. */
(function () {
  'use strict';
  try {
    var w = window, n = navigator, d = document, loc = w.location;
    if (loc.hostname !== 'tasarla.moryuna.com') return;
    if (n.globalPrivacyControl === true || n.doNotTrack === '1' || w.doNotTrack === '1' || n.msDoNotTrack === '1') return;
    if (n.webdriver) return;
    var URL_HIT = 'https://api.moryuna.com/v1/hit', EVENTS = { pageview: 1, design_start: 1, share: 1 };
    var once = {}, shares = 0, lastPath = null;

    function langOf() {
      var l = (d.documentElement.getAttribute('lang') || '').slice(0, 2).toLowerCase();
      if (/^[a-z]{2}$/.test(l)) return l;
      var m = /^\/(tr|en|es|de)(\/|$)/.exec(loc.pathname);
      return m ? m[1] : '';
    }
    function refHost() {
      try {
        var h = d.referrer ? new URL(d.referrer).hostname.toLowerCase() : '';
        return h && h !== loc.hostname ? h : '';
      } catch (e) { return ''; }
    }
    function declined() {
      try { return w.localStorage.getItem('moryuna.olcum-izni.v1') === 'denied'; } catch (e) { return false; }
    }
    function send(event, first) {
      if (declined()) return; // checked at every send: a Reddet pressed during the visit stops the rest
      var body = JSON.stringify({ s: 'studio', e: event, p: loc.pathname.slice(0, 120), l: langOf(), r: first ? refHost() : '' });
      try { if (n.sendBeacon && n.sendBeacon(URL_HIT, new Blob([body], { type: 'text/plain;charset=UTF-8' }))) return; } catch (e) { /* fall through */ }
      try { w.fetch(URL_HIT, { method: 'POST', body: body, headers: { 'content-type': 'text/plain;charset=UTF-8' }, keepalive: true, mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer' }).catch(function () {}); } catch (e) { /* silent */ }
    }
    function pageview(first) {
      if (lastPath === loc.pathname) return;
      lastPath = loc.pathname;
      send('pageview', first);
    }
    // The studio and the pages call this by name; an unknown name is ignored. design_start counts once per page load, share at most five times.
    w.moryunaHit = function (name) {
      try {
        if (!EVENTS[name] || name === 'pageview') return;
        if (name === 'design_start') { if (once.design_start) return; once.design_start = 1; }
        if (name === 'share' && ++shares > 5) return;
        send(name, false);
      } catch (e) { /* silent */ }
    };
    // The first page view waits for an idle moment (no work on the first paint); a page left before that still counts, once.
    var first = true;
    function go() { var f = first; first = false; pageview(f); }
    var idle = w.requestIdleCallback || function (fn) { return w.setTimeout(fn, 1200); };
    var started = false;
    function start() {
      if (started) return; started = true;
      idle(go, { timeout: 4000 });
    }
    if (d.visibilityState === 'prerender') d.addEventListener('visibilitychange', start, { once: true }); else start();
    d.addEventListener('visibilitychange', function () { if (d.visibilityState === 'hidden' && first) go(); });
    w.addEventListener('pagehide', function () { if (first) go(); });
    w.addEventListener('pageshow', function (e) { if (e.persisted) { lastPath = null; first = false; pageview(false); } });
    w.addEventListener('popstate', function () { if (!first) pageview(false); });
  } catch (e) { /* the counter never breaks a page */ }
}());
