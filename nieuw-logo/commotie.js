// De logo's: altijd een noot die ook een sok is. svg: tekening van 182 hoog en w breed, linksboven op 0,0. Klassen: s = sok, i = inkt, l = lijn; a-... = beweging.
var LOGOS = (function () {
  var H = 182, u = H / 5, n = function (v) { return +v.toFixed(2); };
  function stijl(b, o, i) { return b ? ' ' + 'style="transform-origin:' + n(o[0] * u) + 'px ' + n(o[1] * u) + 'px' + (i ? ';--i:' + i : '') + '"' : ''; }
  function kl(k, b) { return ' class="' + k + (b ? ' a-' + b : '') + '"'; }
  function R(k, x, y, w, h, b, o, i) { return '<rect' + kl(k, b) + stijl(b, o || [0, 0], i) + ' x="' + n(x * u) + '" y="' + n(y * u) + '" width="' + n(w * u) + '" height="' + n(h * u) + '"/>'; }
  function C(k, x, y, r, b, o, i) { return '<circle' + kl(k, b) + stijl(b, o || [x + .5, y + .5], i) + ' cx="' + n((x + .5) * u) + '" cy="' + n((y + .5) * u) + '" r="' + n(r * u) + '"/>'; }
  function P(k, d, b, o, i) { return '<path' + kl(k, b) + stijl(b, o || [0, 0], i) + ' d="' + d + '"/>'; }
  function p() { return Array.prototype.map.call(arguments, function (a) { return typeof a === 'number' ? n(a * u) : a; }).join(' '); }
  function lijnstuk(x1, y1, x2, y2, b, o) { return '<line' + kl('l', b) + stijl(b, o || [0, 0]) + ' x1="' + n(x1 * u) + '" y1="' + n(y1 * u) + '" x2="' + n(x2 * u) + '" y2="' + n(y2 * u) + '"/>'; }
  // teen en hiel: kwartcirkels in de onderste rij
  var teen = p('M', 0, 5, 'A', 1, 1, '0 0 1', 1, 4, 'V', 5, 'Z'), hiel = p('M', 2, 4, 'A', 1, 1, '0 0 1', 1, 5, 'V', 4, 'Z');
  // vlag: loopt een stukje onder het been door, zodat er bij het wapperen geen kier komt
  function vlag(k, x, br, val, dik, onder) { return P(k, p('M', x, 0, 'L', x + br, val, 'V', val + dik, 'L', x, dik) + (onder ? p('H', x - .3, 'V', 0) : '') + 'Z', 'vlag', [x - (onder ? .1 : 0), dik / 2]); }
  var g = .07;
  function lijn(b) {
    if (b === 'tekenen') return '<path class="l a-tekenen" pathLength="100" d="' + p('M', .5, 4.5, 'H', 1.5, 'V', .5, 'L', 3.2, 1.75) + '"/>';
    var veer = b === 'veren';
    return lijnstuk(.5, 4.5, 1.5, 4.5, b === 'tikken' ? 'tik' : 'stil', [1.5, 4.5]) + lijnstuk(1.5, 4.5, 1.5, veer ? .7 : .5, 'stil') +
      (veer ? '<g class="a-veer">' + lijnstuk(1.5, 4.1, 1.5, .5) : '') + lijnstuk(1.5, .5, 3.2, 1.75, b === 'vlag' ? 'waai' : 'vlag', [1.5, .5]) + (veer ? '</g>' : '');
  }
  // meerkleurig: kr rood, kg geel, kb blauw, kd donkerrood (stijl.css past ze aan de achtergrond aan)
  var D = p('M', .5, 4.5, 'H', 1.5, 'V', .5, 'L', 3.2, 1.75);
  function L(k, d, b, o) { return '<path' + kl('l ' + k, b) + stijl(b, o || [0, 0]) + ' d="' + d + '"/>'; }
  return [
    { id: 'kwartcirkels', naam: 'Rechthoek en kwartcirkels', w: 3.4 * u, svg: vlag('i', 2, 1.4, .9, 1, true) + P('s', teen, 'teen', [1, 5]) + R('s', 1, 0, 1, 4.02) + P('i', hiel) },
    { id: 'blokjes', naam: 'Blokjes', w: 3.4 * u, svg: P('i', hiel, 'golf', [0, 0], 0) + '<g transform="translate(' + n(-2 * g * u) + ' 0)">' + P('s', teen, 'golf', [0, 0], 1) + '</g>' + R('s', 1, 1 + g, 1, 3 - 3 * g, 'golf', [0, 0], 2) + R('s', 1, 0, 1, 1 - g, 'golf', [0, 0], 3) + vlag('i', 2 + 2 * g, 1.4, .9, 1) },
    { id: 'lijn-tekenen', naam: 'Eén lijn, tekent zichzelf', w: 3.7 * u, svg: lijn('tekenen') },
    { id: 'lijn-tikken', naam: 'Eén lijn, tikt met de voet', w: 3.7 * u, svg: lijn('tikken') },
    { id: 'lijn-wapperen', naam: 'Eén lijn, wappert', w: 3.7 * u, svg: lijn('vlag') },
    { id: 'lijn-veren', naam: 'Eén lijn, veert', w: 3.7 * u, svg: lijn('veren') },
    { id: 'sportsok', naam: 'Sportsok', w: 3.3 * u, svg: vlag('s', 2, 1.3, .85, .9, true) + C('s', .1, 4, .5, 'teen', [1.1, 5]) + R('s', 1, 0, 1, 4.02) + R('i', 1, 4, 1, 1) + R('i', 1, .55, 1, .28, 'streep', [0, 0], 1) + R('i', 1, 1.1, 1, .28, 'streep', [0, 0], 0) },
    { id: 'cirkels', naam: 'Cirkels', w: 4 * u, svg: [[0, 4, 's'], [1, 4, 'i'], [1, 3, 's'], [1, 2, 's'], [1, 1, 's'], [1, 0, 's'], [2, .5, 'i'], [3, 1.5, 'i']].map(function (c, i) { return C(c[2], c[0], c[1], .46, 'bol', 0, i); }).join('') },
    { id: 'dikke-sok', naam: 'Dikke sok', w: 4 * u, svg: '<g class="a-wieg" style="transform-origin:' + n(2 * u) + 'px ' + H + 'px">' + vlag('i', 2.6, 1.4, .95, 1.1, true) + P('s', p('M', 0, 5, 'A', 1.6, 1.6, '0 0 1', 1.1, 3.48, 'V', 0, 'H', 2.6, 'V', 4, 'A', 1, 1, '0 0 1', 1.6, 5, 'Z')) + R('i', 1.1, .5, 1.5, .32, 'streep', [0, 0], 0) + '</g>' }
  ].concat([
    { id: 'lijn-drie-kleuren', naam: 'Eén lijn, drie kleuren', w: 3.7 * u, svg:
      L('kb', p('M', .5, 4.5, 'H', 1.5), 'tik', [1.5, 4.5]) + L('kg', p('M', 1.5, .5, 'L', 3.2, 1.75), 'vlag', [1.5, .5]) + L('kr', p('M', 1.5, 4.5, 'V', .5), 'stil') + C('kd', 1, 4, .5, 'stil') + C('kd', 1, 0, .5, 'stil') },
    { id: 'lijn-in-lijn', naam: 'Lijn in lijn', w: 3.7 * u, svg:
      '<path class="l kr" d="' + D + '"/><path class="l kg a-puls1" d="' + D + '" style="stroke-width:22"/><path class="l kb a-puls2" d="' + D + '" style="stroke-width:8"/>' },
    { id: 'lijn-strepen', naam: 'Eén lijn, gestreepte sok', w: 3.7 * u, svg:
      L('kb', p('M', 1.5, .5, 'L', 3.2, 1.75), 'vlag', [1.5, .5]) + '<path class="l kr" d="' + p('M', .5, 4.5, 'H', 1.5, 'V', .5) + '"/>' +
      R('kg', 1, 1.25, 1, .3, 'streep', [0, 0], 2) + R('kb', 1, 1.85, 1, .3, 'streep', [0, 0], 1) + R('kg', 1, 2.45, 1, .3, 'streep', [0, 0], 0) + '<path class="kg" d="' + p('M', .62, 4, 'H', .5, 'A', .5, .5, '0 0 0', .5, 5, 'H', .62, 'Z') + '"/>' },
    { id: 'lijn-verkleurt', naam: 'Eén lijn, wisselt van kleur', w: 3.7 * u, svg:
      '<path class="l kr a-onder" d="' + D + '"/><path class="l kb a-over" pathLength="100" d="' + D + '"/>' },
    { id: 'blokjes-bont', naam: 'Blokjes in kleur', w: 3.4 * u, svg: P('kb', hiel, 'golf', [0, 0], 0) + '<g transform="translate(' + n(-2 * g * u) + ' 0)">' + P('kg', teen, 'golf', [0, 0], 1) + '</g>' + R('kr', 1, 1 + g, 1, 3 - 3 * g, 'golf', [0, 0], 2) + R('kd', 1, 0, 1, 1 - g, 'golf', [0, 0], 3) + vlag('kg', 2 + 2 * g, 1.4, .9, 1) },
    { id: 'negen-stippen', naam: 'Negen stippen, één per speler', w: 5 * u, svg: [[0, 4, 'kg'], [1, 4, 'kr'], [2, 4, 'kb'], [2, 3, 'kr'], [2, 2, 'kd'], [2, 1, 'kr'], [2, 0, 'kg'], [3, .5, 'kb'], [4, 1.5, 'kr']].map(function (c, i) { return C(c[2], c[0], c[1], .46, 'bol', 0, i); }).join('') },
    { id: 'dikke-sok-strepen', naam: 'Dikke sok met strepen', w: 4 * u, svg: '<g class="a-wieg" style="transform-origin:' + n(2 * u) + 'px ' + H + 'px">' + vlag('kb', 2.6, 1.4, .95, 1.1, true) + P('kr', p('M', 0, 5, 'A', 1.6, 1.6, '0 0 1', 1.1, 3.48, 'V', 0, 'H', 2.6, 'V', 4, 'A', 1, 1, '0 0 1', 1.6, 5, 'Z')) + R('kg', 1.1, .5, 1.5, .32, 'streep', [0, 0], 2) + R('kb', 1.1, 1.14, 1.5, .32, 'streep', [0, 0], 1) + R('kg', 1.1, 1.78, 1.5, .32, 'streep', [0, 0], 0) + '</g>' }
  ].map(function (l) { l.bont = true; return l; }));
})();
(function () {
  var $ = function (s, e) { return (e || document).querySelector(s); }, $$ = function (s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); };
  var html = document.documentElement; html.classList.add('js');

  /* menu */
  var mk = $('.menuknop'), nav = $('.balk nav');
  function menu(open) { nav.classList.toggle('open', open); mk.setAttribute('aria-expanded', open); mk.textContent = open ? 'Sluiten' : 'Menu'; }
  mk.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); mk.focus(); } });

  /* het gekozen logo tonen (enkel voor dit voorstel) */
  var q = new URLSearchParams(location.search), gekozen = LOGOS.filter(function (l) { return l.id === q.get('logo'); })[0];
  if (gekozen) {
    var kop = $('.logo .soknoot'), voet = $('.voet .soknoot'), x0 = 836.5 / 2;
    kop.innerHTML = gekozen.svg; kop.setAttribute('transform', 'translate(' + (x0 - gekozen.w * 2.15 / 2) + ' -553.3) scale(2.15)');
    voet.innerHTML = gekozen.svg; voet.setAttribute('transform', 'translate(' + (146 - gekozen.w) / 2 + ' 0)');
  }

  /* kalender: zelfde gegevens als de echte site */
  var M = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
  var KLEIN = { 'images/angsthazen-teaser.png': '../img/angsthazen.jpg', 'images/zogezegd-zeker-poster.jpg': '../img/zogezegd-zeker.jpg' };
  function el(n, k, tekst) { var e = document.createElement(n); if (k) e.className = k; if (tekst) e.textContent = tekst; return e; }
  if (typeof VOORSTELLINGEN !== 'undefined') {
    var nu = new Date(), lijst = $('.shows'), tijd = function (v) { return new Date(v.datum + 'T' + (v.tijd || '23:59') + ':00'); };
    var komend = VOORSTELLINGEN.filter(function (v) { return tijd(v) >= nu; }).sort(function (a, b) { return tijd(a) - tijd(b); });
    lijst.textContent = '';
    if (!komend.length) lijst.appendChild(el('li', 'leeg', 'Er zijn momenteel geen geplande voorstellingen. Kom snel nog eens terug!'));
    komend.forEach(function (v) {
      var d = v.datum.split('-'), li = el('li', 'show'), dag = el('p', 'dag', String(+d[2])), mid = el('div'), h = el('h3'), a = el('a', '', v.titel);
      dag.style.margin = 0; dag.appendChild(el('span', 'maand', M[d[1] - 1] + ' ' + d[0]));
      a.href = '../../kalender/voorstelling.html?id=' + encodeURIComponent(v.id); h.appendChild(a); mid.appendChild(h);
      mid.appendChild(el('p', '', (v.tijd ? v.tijd.replace(':', '.') + ' uur, ' : '') + v.locatie + ', ' + v.stad));
      var lab = v.geannuleerd ? 'Geannuleerd' : v.uitverkocht ? 'Uitverkocht' : v.bijnaUitverkocht ? 'Laatste tickets' : ''; if (lab) mid.appendChild(el('span', 'label', lab));
      li.appendChild(dag); li.appendChild(mid);
      var tk = el('div', 'tickets'); if (v.tickets && !v.geannuleerd && !v.uitverkocht) { var b = el('a', 'knop', 'Tickets'); b.href = v.tickets; b.setAttribute('aria-label', 'Tickets voor ' + v.titel + ' op ' + (+d[2]) + ' ' + M[d[1] - 1]); tk.appendChild(b); } li.appendChild(tk);
      if (v.afbeelding) { var im = el('img'); im.src = KLEIN[v.afbeelding] || (/^https?:/.test(v.afbeelding) ? '' : '../../') + v.afbeelding; im.alt = ''; im.loading = 'lazy'; li.appendChild(im); }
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
  $('.proef').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { kiesKleur(b.dataset.kleurKeuze); onthoud('kleur', b.dataset.kleurKeuze); } });
})();
