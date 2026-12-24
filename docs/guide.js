(function () {
  var $ = function (id) { return document.getElementById(id) };
  var menu = $('open-menu'), box = $('search'), query = $('query'), results = $('results');
  menu.addEventListener('click', function () {
    menu.setAttribute('aria-expanded', String($('topics').classList.toggle('open')));
  });
  function open() { box.showModal(); query.select(); }
  $('open-search').addEventListener('click', open);
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !box.open && !e.metaKey && !e.ctrlKey) { e.preventDefault(); open(); }
  });
  box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
  results.addEventListener('click', function () { box.close(); });
  query.addEventListener('input', function () {
    var words = query.value.toLowerCase().split(/\s+/).filter(Boolean), hits = [];
    if (words.length) window.GUIDE.forEach(function (row) {
      var title = (row.t + ' ' + row.p).toLowerCase(), text = row.x.toLowerCase(), score = 0;
      var all = words.every(function (w) {
        var inTitle = title.indexOf(w) >= 0;
        score += inTitle ? 5 : 1;
        return inTitle || text.indexOf(w) >= 0;
      });
      if (all) hits.push([score, row]);
    });
    hits.sort(function (a, b) { return b[0] - a[0]; });
    results.replaceChildren.apply(results, hits.slice(0, 8).map(function (h) {
      var row = h[1], li = document.createElement('li'), a = document.createElement('a'), s = document.createElement('span');
      var at = Math.max(0, row.x.toLowerCase().indexOf(words[0]) - 40);
      a.href = row.u;
      a.textContent = row.t === row.p ? row.p : row.p + ' › ' + row.t;
      s.textContent = (at ? '…' : '') + row.x.slice(at, at + 130) + '…';
      a.appendChild(s); li.appendChild(a);
      return li;
    }));
    $('none').hidden = !words.length || hits.length > 0;
  });
  query.addEventListener('keydown', function (e) {
    var first = results.querySelector('a');
    if (e.key === 'Enter' && first) first.click();
  });
})();
