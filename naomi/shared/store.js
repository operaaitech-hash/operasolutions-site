/* Naomi Bridal Boutique preview: shared data for the bride app and the boutique dashboard.
   Everything lives in this browser (localStorage), so a booking made in the app shows in the dashboard. */
(function () {
  var KEY = 'nbb-preview-v1';
  var IMG = '../img/';

  var DRESSES = [
    { id: 'b1', kind: 'bridal', img: 'b-strapless', name: 'Strapless satin, cathedral train', sil: 'A-line', band: '£1,500 to £2,000' },
    { id: 'b2', kind: 'bridal', img: 'b-lace-aline', name: 'Lace A-line, thin straps', sil: 'A-line', band: '£1,000 to £1,500' },
    { id: 'b3', kind: 'bridal', img: 'b-fit-flare', name: 'Lace bodice, fit and flare', sil: 'Fishtail', band: '£1,500 to £2,000' },
    { id: 'b4', kind: 'bridal', img: 'b-ballgown-garden', name: 'Beaded bodice ballgown', sil: 'Ballgown', band: '£2,000 to £2,500' },
    { id: 'b5', kind: 'bridal', img: 'b-halter-crepe', name: 'Halter neck crepe, side split', sil: 'Fitted', band: '£1,000 to £1,500' },
    { id: 'b6', kind: 'bridal', img: 'b-beach-ballgown', name: 'Sweetheart tulle ballgown', sil: 'Ballgown', band: '£1,500 to £2,000' },
    { id: 'b7', kind: 'bridal', img: 'b-offshoulder-slit', name: 'Off the shoulder, lace split', sil: 'Fitted', band: '£2,000 to £2,500' },
    { id: 'b8', kind: 'bridal', img: 'b-satin-slit', name: 'Off the shoulder satin, split', sil: 'A-line', band: '£1,000 to £1,500' },
    { id: 'b9', kind: 'bridal', img: 'b-lace-sleeve', name: 'Lace sleeves, crepe split', sil: 'Fitted', band: '£1,500 to £2,000' },
    { id: 'b10', kind: 'bridal', img: 'b-black-tulle', name: 'Black corset, layered tulle', sil: 'Ballgown', band: '£1,000 to £1,500' },
    { id: 'p1', kind: 'prom', img: 'p-royal-fitted', name: 'Royal blue beaded, fitted', sil: 'Fitted', band: '£399 to £499' },
    { id: 'p2', kind: 'prom', img: 'p-blue-satin', name: 'Sky blue satin, cowl neck', sil: 'A-line', band: '£399 to £499' },
    { id: 'p3', kind: 'prom', img: 'p-red-slit', name: 'Red corset, side split', sil: 'Fitted', band: '£499 to £599' },
    { id: 'p4', kind: 'prom', img: 'p-blue-fishtail', name: 'Cobalt sequin fishtail', sil: 'Fishtail', band: '£599 to £699' },
    { id: 'p5', kind: 'prom', img: 'p-burgundy-ballgown', name: 'Burgundy ruffle ballgown', sil: 'Ballgown', band: '£599 to £699' },
    { id: 'p6', kind: 'prom', img: 'p-navy-mermaid', name: 'Navy lace, mermaid tiers', sil: 'Fishtail', band: '£499 to £599' },
    { id: 'p7', kind: 'prom', img: 'p-black-satin', name: 'Black satin, cowl and split', sil: 'Fitted', band: '£399 to £499' }
  ];

  var SCHOOLS = ['Tollbar Academy', 'Cleethorpes Academy', 'Healing School', 'Ormiston Maritime Academy',
    'Oasis Academy Wintringham', 'Caistor Grammar School', 'Franklin College', 'Havelock Academy'];

  var COLLECTIONS = [
    { name: 'Stella York', line: 'Glamorous, dramatic, Australian inspired' },
    { name: 'Eva Lendel', line: 'Clean lines and masterful lacework' },
    { name: 'Bianco Evento', line: 'European bridal, beautiful value' },
    { name: 'To The Nines', line: 'Prom and evening wear' }
  ];

  /* ---------- dates ---------- */
  function today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function iso(d) { var x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
  function parse(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function nice(s, opts) {
    var d = typeof s === 'string' ? parse(s) : s; opts = opts || {};
    var out = d.getDate() + ' ' + (opts.short ? MONTHS[d.getMonth()].slice(0, 3) : MONTHS[d.getMonth()]);
    if (opts.day) out = (opts.short ? DAYS[d.getDay()].slice(0, 3) : DAYS[d.getDay()]) + ' ' + out;
    if (opts.year) out += ' ' + d.getFullYear();
    return out;
  }
  function daysBetween(a, b) { return Math.round((parse(iso(b)) - parse(iso(a))) / 86400000); }
  function money(n) { return '£' + Math.round(n).toLocaleString('en-GB'); }

  /* Opening hours from the boutique's own site */
  function slotsFor(d) {
    var w = d.getDay();
    if (w === 1 || w === 5) return [];            // closed Mondays and Fridays
    if (w === 4) return ['17:00'];                 // Thursday evening appointments, 5pm to 7pm
    return ['10:00', '11:45', '13:30', '15:15'];   // 1 hour 30 appointments, 10am to 5pm
  }
  function feeFor(d) { var w = d.getDay(); return (w === 0 || w === 6 || w === 4) ? 20 : 0; }
  function guestsFor(d) { var w = d.getDay(); return (w === 0 || w === 6) ? 3 : 2; }

  /* ---------- seed ---------- */
  var FIRST = ['Chloe', 'Ellie', 'Hannah', 'Jess', 'Amy', 'Megan', 'Lauren', 'Beth', 'Katie', 'Georgia', 'Rebecca', 'Lucy', 'Abbie', 'Holly', 'Sophie', 'Olivia', 'Grace', 'Millie', 'Lily', 'Emma'];
  var LAST = ['Marshall', 'Barker', 'Croft', 'Whitfield', 'Holgate', 'Rhodes', 'Pickering', 'Ashworth', 'Dunn', 'Hale', 'Sutton', 'Fenwick', 'Ward', 'Simpson', 'Kirk', 'Bramley', 'Walsh', 'Cooper', 'Thorpe', 'Nolan'];

  function seed() {
    var t = today(), appts = [], n = 0;
    var notes = ['Loves lace, nothing too heavy', 'Wants sleeves, church wedding', 'Beach ceremony abroad', 'Curvy bride, wants structure', 'Barn venue, boho feel', 'Bringing mum and two sisters', 'Second fitting of shortlist', 'Prom, Tollbar, likes blue', 'Prom, Cleethorpes Academy', 'Winter wedding, likes long sleeves'];
    for (var i = 0; i < 28; i++) {
      var d = addDays(t, i), slots = slotsFor(d);
      slots.forEach(function (s, j) {
        // booked up two to three weeks ahead, a few gaps further out
        var full = i < 9 ? ((i * 7 + j * 3) % 9 !== 0) : i < 18 ? ((i + j) % 3 === 0) : ((i + j) % 5 === 0);
        if (!full) return;
        var fn = FIRST[n % FIRST.length], ln = LAST[(n * 7) % LAST.length], note = notes[n % notes.length];
        var prom = note.indexOf('Prom') === 0;
        appts.push({ id: 'a' + n, date: iso(d), time: s, name: fn + ' ' + ln, guests: 1 + (n % guestsFor(d)), kind: prom ? 'prom' : 'bridal',
          note: note, budget: prom ? '£399 to £499' : ['£1,000 to £1,500', '£1,500 to £2,000', '£2,000 to £2,500'][n % 3],
          wedding: prom ? null : iso(addDays(t, 200 + (n * 37) % 420)), fee: feeFor(d), source: n % 4 === 0 ? 'Phone' : 'Website', shortlist: [] });
        n++;
      });
    }
    var brides = [
      { name: 'Chloe Marshall', wedding: iso(addDays(t, 96)), dress: 'b4', stage: 4, total: 2350, paid: 1880, monthly: 235 },
      { name: 'Hannah Croft', wedding: iso(addDays(t, 158)), dress: 'b1', stage: 3, total: 1890, paid: 1260, monthly: 158 },
      { name: 'Megan Rhodes', wedding: iso(addDays(t, 241)), dress: 'b9', stage: 2, total: 1650, paid: 825, monthly: 138 },
      { name: 'Lauren Pickering', wedding: iso(addDays(t, 289)), dress: 'b2', stage: 2, total: 1290, paid: 645, monthly: 108 },
      { name: 'Beth Ashworth', wedding: iso(addDays(t, 318)), dress: 'b6', stage: 1, total: 1790, paid: 895, monthly: 100 },
      { name: 'Georgia Hale', wedding: iso(addDays(t, 41)), dress: 'b7', stage: 5, total: 2450, paid: 2450, monthly: 0 },
      { name: 'Rebecca Sutton', wedding: iso(addDays(t, 372)), dress: 'b3', stage: 1, total: 1750, paid: 875, monthly: 73 },
      { name: 'Lucy Fenwick', wedding: iso(addDays(t, 61)), dress: 'b5', stage: 4, total: 1180, paid: 1062, monthly: 118 },
      { name: 'Abbie Ward', wedding: iso(addDays(t, 430)), dress: 'b8', stage: 1, total: 1150, paid: 575, monthly: 48 },
      { name: 'Holly Simpson', wedding: iso(addDays(t, 205)), dress: 'b10', stage: 0, total: 1390, paid: 0, monthly: 0 }
    ];
    var prom = [
      { school: 'Tollbar Academy', dress: 'p1', name: 'Maisie Kirk', date: iso(addDays(t, -40)) },
      { school: 'Tollbar Academy', dress: 'p3', name: 'Ruby Bramley', date: iso(addDays(t, -12)) },
      { school: 'Cleethorpes Academy', dress: 'p2', name: 'Isla Walsh', date: iso(addDays(t, -25)) },
      { school: 'Cleethorpes Academy', dress: 'p5', name: 'Freya Cooper', date: iso(addDays(t, -6)) },
      { school: 'Healing School', dress: 'p6', name: 'Evie Thorpe', date: iso(addDays(t, -18)) },
      { school: 'Caistor Grammar School', dress: 'p4', name: 'Poppy Nolan', date: iso(addDays(t, -3)) }
    ];
    var samples = [
      { dress: 'b2', size: 'UK 14', was: 1350, now: 699 },
      { dress: 'b8', size: 'UK 12', was: 1190, now: 599 },
      { dress: 'b6', size: 'UK 18', was: 1790, now: 899 },
      { dress: 'b10', size: 'UK 10', was: 1390, now: 649 }
    ];
    return { appts: appts, brides: brides, prom: prom, samples: samples, me: null, myAppt: null, shortlist: [], messages: null, myDress: null };
  }

  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.seededOn === iso(today())) return s; } catch (e) { }
    var s2 = seed(); s2.seededOn = iso(today()); save(s2); return s2;
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { } }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) { } }
  function dress(id) { for (var i = 0; i < DRESSES.length; i++) if (DRESSES[i].id === id) return DRESSES[i]; return null; }
  function taken(s, date, time) { return s.appts.some(function (a) { return a.date === date && a.time === time; }); }
  function promTaken(s, school, dressId) {
    for (var i = 0; i < s.prom.length; i++) if (s.prom[i].school === school && s.prom[i].dress === dressId) return s.prom[i];
    return null;
  }
  var STAGES = ['Said yes', 'Deposit paid', 'Ordered', 'Arrived in store', 'Fittings', 'Ready to collect'];

  window.NBB = { IMG: IMG, DRESSES: DRESSES, SCHOOLS: SCHOOLS, COLLECTIONS: COLLECTIONS, STAGES: STAGES,
    today: today, addDays: addDays, iso: iso, parse: parse, nice: nice, daysBetween: daysBetween, money: money,
    slotsFor: slotsFor, feeFor: feeFor, guestsFor: guestsFor, load: load, save: save, reset: reset, dress: dress,
    taken: taken, promTaken: promTaken, DAYS: DAYS, MONTHS: MONTHS };
})();
