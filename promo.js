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
