(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.addEventListener('pageshow', function (e) {
    if (e.persisted) root.classList.remove('is-leaving');
  });

  if (reduce) return;

  var LEAVE_MS = 110;
  var navigating = false;

  document.addEventListener('click', function (e) {
    if (navigating || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var el = e.target;
    if (!el || !el.closest) return;
    var a = el.closest('a[href]');
    if (!a) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download')) return;

    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#' || /^(mailto:|tel:|viber:|javascript:)/i.test(href)) return;

    var url;
    try { url = new URL(a.href, location.href); } catch (err) { return; }
    if (location.protocol === 'file:') {
      if (url.protocol !== 'file:') return;
    } else if (url.origin !== location.origin) {
      return;
    }
    if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
    if (url.href === location.href) return;

    e.preventDefault();
    navigating = true;
    root.classList.add('is-leaving');
    setTimeout(function () { location.href = url.href; }, LEAVE_MS);
  });

  window.addEventListener('pageshow', function () { navigating = false; });
})();
