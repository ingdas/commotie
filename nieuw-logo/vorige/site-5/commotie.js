// De geblokte soknoot van Ingmar als bouwdoos. Elk blok: d (pad rond eigen midden), x, y (plaats), k ('s' sok, 'i' inkt, 'g' geel); v: naam voor de beweging.
// Eenheid: hele noot 182 hoog, midden op (0,0). Zelfde eenheid als de letters (hoofdletter = 100).
var SOKKEN = ['klassiek', 'rood', 'strepen', 'dubbel', 'kort', 'bont', 'paar', 'los'];
function blokken(soort) {
  var b = 36.9, g = 4.9, v = 46.7, uit = [], f = function (n) { return +n.toFixed(2); };
  function blok(k, x, y, w, h, vorm, r) {
    var a = f(w / 2), c = f(h / 2), d = vorm === 'hiel' ? 'M' + -a + ' ' + -c + 'H' + a + 'A' + f(w) + ' ' + f(h) + ' 0 0 1 ' + -a + ' ' + c + 'Z'
      : vorm === 'teen' ? 'M' + a + ' ' + -c + 'V' + c + 'A' + f(w) + ' ' + c + ' 0 0 1 ' + a + ' ' + -c + 'Z'
      : vorm === 'vlag' ? 'M' + -a + ' ' + -c + 'A' + f(w) + ' ' + f(h) + ' 0 0 1 ' + a + ' ' + c + 'H' + -a + 'Z'
      : 'M' + -a + ' ' + -c + 'H' + a + 'V' + c + 'H' + -a + 'Z';
    uit.push({ d: d, k: k, v: vorm || (w < 20 ? 'wreef' : ''), x: f(x + w / 2), y: f(y + h / 2), r: r || 0 });
  }
  function voet(x, onder, kh, km, kt) { var y = onder - v; blok(kh, x, y, b, v, 'hiel'); blok(km, x - g - 19.7, y, 19.7, v); blok(kt, x - 2 * g - 19.7 - 23.3, y, 23.3, v, 'teen'); }
  function been(x, boven, onder, kleuren) { var n = kleuren.length, h = (onder - boven - (n - 1) * g) / n; for (var i = n - 1; i >= 0; i--) blok(kleuren[i], x, boven + i * (h + g), b, h); }
  var x = -16.6, T = -91, B = 91, F = 44.3;
  if (soort === 'paar') {
    // twee sokken aan een balk: een paar achtste noten
    var x1 = -43.2, x2 = 59.8;
    voet(x1, B, 'i', 's', 's'); been(x1, T + 32 + g, B - v - g, ['s']); voet(x2, B - 16, 'i', 's', 's'); been(x2, T + 32 + g, B - 16 - v - g, ['s']);
    blok('i', x1, T, b, 32); blok('s', x1 + b + g, T, x2 - x1 - b - 2 * g, 32); blok('i', x2, T, b, 32);
    return uit;
  }
  var kort = soort === 'kort', top = kort ? T + 44 : T, rood = soort === 'rood';
  voet(x, B, rood ? 's' : 'i', 's', 's');
  been(x, top + 32 + g, B - v - g, soort === 'strepen' ? ['s', 'i', 's'] : ['s']);
  blok(rood ? 's' : 'i', x, top, b, 32);
  if (soort === 'dubbel') { blok('s', x + b + g, top, F, 38, 'vlag'); blok('i', x + b + g, top + 38 + g, F, 38, 'vlag'); } else blok('s', x + b + g, top, F, F, 'vlag');
  if (soort === 'los') [[2, 1, -6], [-5, 2, 7], [-9, -3, -10], [0, -3, 4], [4, -7, -8], [11, -7, 10]].forEach(function (q, i) { uit[i].x = f(uit[i].x + q[0]); uit[i].y = f(uit[i].y + q[1]); uit[i].r = q[2]; });
  if (soort === 'bont') ['i', 'g', 's', 's', 'g', 'i'].forEach(function (k, i) { uit[i].k = k; });
  return uit;
}
(function () {
  var $ = function (s, e) { return (e || document).querySelector(s); }, $$ = function (s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); };
  var html = document.documentElement; html.classList.add('js');

  /* menu */
  var mk = $('.menuknop'), nav = $('.balk nav');
  function menu(open) { nav.classList.toggle('open', open); mk.setAttribute('aria-expanded', open); mk.textContent = open ? 'Sluiten' : 'Menu'; }
  mk.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); mk.focus(); } });

  /* de sok wisselen (enkel voor dit voorstel) */
  var q = new URLSearchParams(location.search), NS = 'http://www.w3.org/2000/svg';
  function kiesSok(w) {
    $$('.soknoot').forEach(function (doel) {
      doel.textContent = '';
      blokken(w).forEach(function (p, i) {
        var g = document.createElementNS(NS, 'g'), e = document.createElementNS(NS, 'path');
        g.setAttribute('transform', 'translate(' + p.x + ' ' + p.y + ') rotate(' + p.r + ')');
        e.setAttribute('d', p.d); e.setAttribute('class', (p.k + ' ' + p.v).trim());
        e.style.setProperty('--i', i); g.appendChild(e); doel.appendChild(g);
      });
    });
    druk('sok', w);
  }

  /* kalender: zelfde gegevens als de echte site */
  var M = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
  var KLEIN = { 'images/angsthazen-teaser.png': '../../img/angsthazen.jpg', 'images/zogezegd-zeker-poster.jpg': '../../img/zogezegd-zeker.jpg' };
  function el(n, k, tekst) { var e = document.createElement(n); if (k) e.className = k; if (tekst) e.textContent = tekst; return e; }
  if (typeof VOORSTELLINGEN !== 'undefined') {
    var nu = new Date(), lijst = $('.shows'), tijd = function (v) { return new Date(v.datum + 'T' + (v.tijd || '23:59') + ':00'); };
    var komend = VOORSTELLINGEN.filter(function (v) { return tijd(v) >= nu; }).sort(function (a, b) { return tijd(a) - tijd(b); });
    lijst.textContent = '';
    if (!komend.length) lijst.appendChild(el('li', 'leeg', 'Er zijn momenteel geen geplande voorstellingen. Kom snel nog eens terug!'));
    komend.forEach(function (v) {
      var d = v.datum.split('-'), li = el('li', 'show'), dag = el('p', 'dag', String(+d[2])), mid = el('div'), h = el('h3'), a = el('a', '', v.titel);
      dag.style.margin = 0; dag.appendChild(el('span', 'maand', M[d[1] - 1] + ' ' + d[0]));
      a.href = '../../../kalender/voorstelling.html?id=' + encodeURIComponent(v.id); h.appendChild(a); mid.appendChild(h);
      mid.appendChild(el('p', '', (v.tijd ? v.tijd.replace(':', '.') + ' uur, ' : '') + v.locatie + ', ' + v.stad));
      var lab = v.geannuleerd ? 'Geannuleerd' : v.uitverkocht ? 'Uitverkocht' : v.bijnaUitverkocht ? 'Laatste tickets' : ''; if (lab) mid.appendChild(el('span', 'label', lab));
      li.appendChild(dag); li.appendChild(mid);
      var tk = el('div', 'tickets'); if (v.tickets && !v.geannuleerd && !v.uitverkocht) { var b = el('a', 'knop', 'Tickets'); b.href = v.tickets; b.setAttribute('aria-label', 'Tickets voor ' + v.titel + ' op ' + (+d[2]) + ' ' + M[d[1] - 1]); tk.appendChild(b); } li.appendChild(tk);
      if (v.afbeelding) { var im = el('img'); im.src = KLEIN[v.afbeelding] || (/^https?:/.test(v.afbeelding) ? '' : '../../../') + v.afbeelding; im.alt = ''; im.loading = 'lazy'; li.appendChild(im); }
      lijst.appendChild(li);
    });
    var eerst = komend.filter(function (v) { return v.tickets && !v.geannuleerd && !v.uitverkocht; })[0];
    if (eerst) { var k = $('.eerst'), e = eerst.datum.split('-'); k.href = eerst.tickets; k.textContent = 'Tickets voor ' + (+e[2]) + ' ' + M[e[1] - 1]; }
  }
  $('.jaar').textContent = new Date().getFullYear();

  /* proefbalk */
  function onthoud(n, w) { q.set(n, w); history.replaceState(null, '', '?' + q + location.hash); }
  function druk(groep, w) { $$('[data-' + groep + '-keuze]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-' + groep + '-keuze') === w); }); }
  function kiesKleur(w) { html.dataset.kleur = w; druk('kleur', w); }
  kiesKleur(/^(roze|geel|rood|zwart|jeans|munt|lila|gordijn|nacht|oranje)$/.test(q.get('kleur')) ? q.get('kleur') : 'roze');
  function kiesPlaats(w) { html.dataset.plaats = w; druk('plaats', w); }
  if (q.get('plaats') === 'midden') kiesPlaats('midden');
  if (SOKKEN.indexOf(q.get('sok')) > 0) kiesSok(q.get('sok'));
  $('.proef').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.sokKeuze) { kiesSok(b.dataset.sokKeuze); onthoud('sok', b.dataset.sokKeuze); }
    if (b.dataset.plaatsKeuze) { kiesPlaats(b.dataset.plaatsKeuze); onthoud('plaats', b.dataset.plaatsKeuze); }
    if (b.dataset.kleurKeuze) { kiesKleur(b.dataset.kleurKeuze); onthoud('kleur', b.dataset.kleurKeuze); }
  });
})();
