/* Old-style code on purpose: if the browser is too old for the game, this still runs and says so. */
(function () {
  var done = false, first = '';
  function show(t) { var e = document.getElementById('load'); if (!e) return; e.style.cssText = 'position:fixed;left:16px;right:16px;bottom:24px;padding:16px;text-align:center;background:#2c0f33;color:#fff4dc;border-radius:12px;font:700 17px/1.4 sans-serif;z-index:9'; e.textContent = t; }
  window.onerror = function (m) { if (!done && document.getElementById('load')) { first = first || String(m); show('Foldfall could not start here. Update this phone or browser, or open the link in Safari, Chrome or Firefox.'); } };
  window.foldfallUp = function () { done = true; };
  setTimeout(function () { if (!done && !first) show('Still loading. A stronger connection will help.'); }, 12000);
})();
