/* Саемски попуст (BOOT Düsseldorf 2027) на Sea Ray чамци на лагер.
   Важи до PROMO_END вклучително (по скопско време). После тој датум
   страниците сами ја враќаат редовната цена.
   За да го тргнете попустот порано: ставете PROMO_ACTIVE = false. */
(function(){
  var PROMO_ACTIVE = true;
  var PROMO_END = new Date('2027-02-01T00:00:00+01:00'); // крај на 31.01.2027
  var on = PROMO_ACTIVE && new Date() < PROMO_END;
  if (on) return;
  var i, sale = document.querySelectorAll('.promo-sale'), reg = document.querySelectorAll('.promo-regular');
  for (i = 0; i < sale.length; i++) sale[i].hidden = true;
  for (i = 0; i < reg.length; i++) reg[i].hidden = false;
})();

/* Попуст 10% на Mercury мотори на лагер (mercury-lager.html).
   Важи до MERCURY_END вклучително (по скопско време). После тој датум
   страницата сама ја враќа редовната цена.
   За да го тргнете попустот порано: ставете MERCURY_ACTIVE = false.
   За друг процент: сменете MERCURY_PCT (новите цени се пресметуваат сами). */
(function(){
  var MERCURY_ACTIVE = true;
  var MERCURY_PCT = 10;
  var MERCURY_END = new Date('2027-02-01T00:00:00+01:00'); // крај на 31.01.2027
  var on = MERCURY_ACTIVE && new Date() < MERCURY_END;
  window.MERCURY_PROMO = {on: on, pct: MERCURY_PCT, until: '31.01.2027'};
  if (on) return;
  var i, els = document.querySelectorAll('.promo-mercury');
  for (i = 0; i < els.length; i++) els[i].hidden = true;
})();
