(function(){
'use strict';

/* ── Catalog ──────────────────────────────────────────────── */
var C=[
  /* Sea Ray */
  {n:'Sea Ray 190 SPX Outboard',cat:'Чамец',sub:'Sea Ray',p:'59.990 €',img:'media/camci-na-lager/spx-190-outboard/screenshot-2026-02-10-201652.png',url:'boat-sr-190-spx-outboard.html'},
  {n:'Sea Ray SPX 210 Outboard',cat:'Чамец',sub:'Sea Ray',p:'95.520 €',img:'media/camci-na-lager/spx-210-outboard/spx210obhorizon.png',url:'boat-sr-spx-210-outboard.html'},
  {n:'Sea Ray SPX 210 — Crna Horizont linija',cat:'Чамец',sub:'Sea Ray',p:'87.050 €',img:'media/camci-na-lager/spx-210-black-horizonstripe/spx210crnsivalinija.png',url:'boat-sr-spx-210-unit1.html'},
  {n:'Sea Ray SPX 210 — Bela Crna linija',cat:'Чамец',sub:'Sea Ray',p:'',img:'media/camci-na-lager/spx-210-white-black-stripe/spx210belcrnalinija.png',url:'boat-sr-spx-210-unit3.html'},
  {n:'Sea Ray SDX 230 Outboard',cat:'Чамец',sub:'Sea Ray',p:'118.250 €',img:'media/camci-na-lager/sdx-230-outboard/screenshot-2026-10-27-105438.png',url:'boat-sr-sdx-230-ob.html'},
  {n:'Sea Ray SDX 250 Highline',cat:'Чамец',sub:'Sea Ray',p:'',img:'media/camci-na-lager/sdx-250-highline/250-sdx-highline-edition.png',url:'boat-sr-sdx-250-highline.html'},
  {n:'Sea Ray SDX 250 Outboard',cat:'Чамец',sub:'Sea Ray',p:'',img:'media/camci-na-lager/sdx-250-ob/sdx250obteget.png',url:'boat-sr-sdx-250-outboard.html'},
  /* Jeanneau */
  {n:'Jeanneau Cap Camarat 6.5 CC',cat:'Чамец',sub:'Jeanneau',p:'77.590 €',img:'media/camci-na-lager/cap-camarat-6-5-cc/6-5-cc.png',url:'boat-jn-cc-65.html'},
  {n:'Jeanneau Cap Camarat 7.5 WA',cat:'Чамец',sub:'Jeanneau',p:'122.000 €',img:'media/camci-na-lager/cap-camarat-7-5-wa/7-5-wa.png',url:'boat-jn-cc-75-wa.html'},
  {n:'Jeanneau Merry Fisher 895',cat:'Чамец',sub:'Jeanneau',p:'',img:'media/camci-na-lager/merry-fisher-895/mf-895.jpg',url:'boat-jn-mf-895.html'},
  /* Mercury engines */
  {n:'Mercury F 3.5',cat:'Мотор',sub:'Mercury',p:'82.190 ден',img:'https://shop.mercurymarine.com/media/catalog/product/0/1/01c1b790f0b120cacc32fa3bee8f20f06e7f670e40d727bcf2b11d270f223d58.jpeg?optimize=low&bg-color=255,255,255&fit=bounds&height=&width=',url:'mercury-lager.html'},
  {n:'Mercury F 5',cat:'Мотор',sub:'Mercury',p:'100.000 ден',img:'https://shop.mercurymarine.com/media/catalog/product/7/f/7fc37e5762b52247eebfacb62c08ddf7898cd66bfee1da2263f23f99a76a64f5.jpeg?optimize=low&bg-color=255,255,255&fit=bounds&height=&width=',url:'mercury-lager.html'},
  {n:'Mercury F 6',cat:'Мотор',sub:'Mercury',p:'108.000 ден',img:'https://shop.mercurymarine.com/media/catalog/product/5/6/56cc88d434039f61b3831ecb20ed16ed4bb8d074f17120ea98cb3e08d81d5eed.jpeg?optimize=low&bg-color=255,255,255&fit=bounds&height=&width=',url:'mercury-lager.html'},
  {n:'Mercury F 9.9 EFI',cat:'Мотор',sub:'Mercury',p:'188.490 ден',img:'https://shop.mercurymarine.com/media/catalog/product/c/d/cd9f8bdeca0f86b9e5cdbe5c9d3f2ed03946e947333d0723db1c63b2dde04489.jpeg?optimize=low&bg-color=255,255,255&fit=bounds&height=&width=',url:'mercury-lager.html'},
  {n:'Mercury F 9.9 Karb.',cat:'Мотор',sub:'Mercury',p:'179.200 ден',img:'https://shop.mercurymarine.com/media/catalog/product/c/d/cd9f8bdeca0f86b9e5cdbe5c9d3f2ed03946e947333d0723db1c63b2dde04489.jpeg?optimize=low&bg-color=255,255,255&fit=bounds&height=&width=',url:'mercury-lager.html'},
  {n:'Mercury F 20 ELH EFI',cat:'Мотор',sub:'Mercury',p:'268.000 ден',img:'https://media1.svb-media.de/en/images/fullsize/506554/mercury-f20-efi-eh-outboard-motor-short-shaft-electric-start.jpg',url:'mercury-lager.html'},
  {n:'Mercury F 60 ELPT EFI',cat:'Мотор',sub:'Mercury',p:'521.000 ден',img:'https://www.garantboats.eu/images/uploader/pa/584x584.g/pakabinimas-variklis-mercury-f60-elpt-ct-1.png?v=1653563437',url:'mercury-lager.html'},
  {n:'Mercury F 100 ELPT',cat:'Мотор',sub:'Mercury',p:'779.000 ден',img:'https://www.garantboats.eu/images/uploader/pa/572x572.g/pakabinamas-valties-variklis-mercury-f100-xl-ct-1-1.png?v=1689074273',url:'mercury-lager.html'},
  {n:'Mercury F 115 ELPT',cat:'Мотор',sub:'Mercury',p:'835.000 ден',img:'https://www.garantboats.eu/images/uploader/pa/572x572.g/pakabinamas-variklis-mercury-f115-exlpt-4s-kopija-1.png?v=1686118907',url:'mercury-lager.html'},
  {n:'Mercury F 150 XL EFI',cat:'Мотор',sub:'Mercury',p:'1.009.000 ден',img:'https://www.garantboats.eu/images/uploader/pa/564x564.g/pakabinamas-variklis-mercury-f150-xl-1.png?v=1653475532',url:'mercury-lager.html'},
  {n:'Mercury F 150 XL EFI Cold Fusion',cat:'Мотор',sub:'Mercury',p:'1.070.000 ден',img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbghtUHDkftIdWapQDn6wnUZbmm1RIzCGOfWIrgMlKnuwtXKPZVKzkhkx4&s=10',url:'mercury-lager.html'},
  {n:'Mercury F 200 XL CMS DTS',cat:'Мотор',sub:'Mercury',p:'1.317.000 ден',img:'https://clevermarin.com/cdn/shop/files/mercury-f200-l-xl-cxl-cms-uzun-extra-uzun-saft-distan-takma-deniz-motoru-f200cms.jpg?v=1765271609',url:'mercury-lager.html'},
  {n:'Mercury F 200 XL CMS DTS Cold Fusion',cat:'Мотор',sub:'Mercury',p:'1.376.000 ден',img:'https://cdn11.bigcommerce.com/s-5a502/images/stencil/1280x1280/products/4171/23808/Mercury-200hp-four-stroke-outboard-cold-fusion-white__11386.1677629346.jpg?c=2',url:'mercury-lager.html'},
  {n:'Mercury F 250 XL AMS DTS',cat:'Мотор',sub:'Mercury',p:'1.701.350 ден',img:'https://cdn11.bigcommerce.com/s-5a502/images/stencil/500x659/products/4223/23379/Mercury-250-Outboard--Engine-Verado-Port__34517.1678748169.jpg?c=2',url:'mercury-lager.html'},
  /* Vesta trailers */
  {n:'Vesta Marine Jet 750',cat:'Приколка',sub:'Vesta',p:'77.250 ден',img:'https://vesta-trailers.com/wp-content/uploads/2026/07/vesta-trailers-marine-jet-4.jpg',url:'vesta-lager.html'},
  {n:'Vesta Marine 750',cat:'Приколка',sub:'Vesta',p:'105.060 ден',img:'https://vesta-trailers.com/wp-content/uploads/2026/07/vesta-trailers-marine-750-2.jpg',url:'vesta-lager.html'},
  {n:'Vesta Marine 1000',cat:'Приколка',sub:'Vesta',p:'117.420 ден',img:'https://vesta-trailers.com/wp-content/uploads/2026/07/vesta-trailers-marine-1000-3.jpg',url:'vesta-lager.html'},
  {n:'Vesta Marine 1300',cat:'Приколка',sub:'Vesta',p:'166.860 ден',img:'https://vesta-trailers.com/wp-content/uploads/2026/07/vesta-trailers-marine-1300-5.jpg',url:'vesta-lager.html'},
  {n:'Vesta Marine 1800',cat:'Приколка',sub:'Vesta',p:'215.680 ден',img:'https://vesta-trailers.com/wp-content/uploads/2026/07/vesta-trailers-marine-1800-3.jpg',url:'vesta-lager.html'},
  {n:'Vesta Marine 2700',cat:'Приколка',sub:'Vesta',p:'301.580 ден',img:'https://vesta-trailers.com/wp-content/uploads/2026/07/vesta-trailers-marine-2700-3.jpg',url:'vesta-lager.html'},
  {n:'Vesta Marine 3500',cat:'Приколка',sub:'Vesta',p:'370.180 ден',img:'https://vesta-trailers.com/wp-content/uploads/2026/07/vesta-trailers-marine-3500-3.jpg',url:'vesta-lager.html'},
  {n:'Vesta Marine 4000',cat:'Приколка',sub:'Vesta',p:'412.820 ден',img:'',url:'vesta-lager.html'},
  {n:'Vesta Marine 5000',cat:'Приколка',sub:'Vesta',p:'486.980 ден',img:'',url:'vesta-lager.html'},
  {n:'Vesta Marine Jet Duo',cat:'Приколка',sub:'Vesta',p:'',img:'https://vesta-trailers.com/wp-content/uploads/2026/07/vesta-trailers-marine-jet-duo-5.jpg',url:'vesta-lager.html'},
  /* Jobe — Gumi */
  {n:'Jobe Hotseat 1P',cat:'Jobe',sub:'Гуми',p:'10.950 ден',img:'https://www.jobesports.com/uploads/product/230124003-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Hydra 1P',cat:'Jobe',sub:'Гуми',p:'10.790 ден',img:'https://www.jobesports.com/uploads/product/230125001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Revolve 1P',cat:'Jobe',sub:'Гуми',p:'16.290 ден',img:'https://www.jobesports.com/uploads/product/230120001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Rumble Red 1P',cat:'Jobe',sub:'Гуми',p:'7.190 ден',img:'https://www.jobesports.com/uploads/product/230123002-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Rumble Teal 1P',cat:'Jobe',sub:'Гуми',p:'7.190 ден',img:'https://www.jobesports.com/uploads/product/230123001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Shark 1P',cat:'Jobe',sub:'Гуми',p:'16.300 ден',img:'https://www.jobesports.com/uploads/product/230125003-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Trooper 1P',cat:'Jobe',sub:'Гуми',p:'20.300 ден',img:'https://www.jobesports.com/uploads/product/230524001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Airstream 2P',cat:'Jobe',sub:'Гуми',p:'17.850 ден',img:'https://www.jobesports.com/uploads/product/230225003-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Binar 2P',cat:'Jobe',sub:'Гуми',p:'28.250 ден',img:'https://www.jobesports.com/uploads/product/230223001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Compound 2P',cat:'Jobe',sub:'Гуми',p:'33.350 ден',img:'https://www.jobesports.com/uploads/product/230225002-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Double Trouble 2P',cat:'Jobe',sub:'Гуми',p:'11.500 ден',img:'https://www.jobesports.com/uploads/product/230223003-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Droplet 2P',cat:'Jobe',sub:'Гуми',p:'17.990 ден',img:'https://www.jobesports.com/uploads/product/230225001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Proton 2P',cat:'Jobe',sub:'Гуми',p:'22.790 ден',img:'https://www.jobesports.com/uploads/product/230226003-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Tribal 3P',cat:'Jobe',sub:'Гуми',p:'26.790 ден',img:'https://www.jobesports.com/uploads/product/230322001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Binar 3P',cat:'Jobe',sub:'Гуми',p:'36.450 ден',img:'https://www.jobesports.com/uploads/product/230323001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Droplet 3P',cat:'Jobe',sub:'Гуми',p:'24.390 ден',img:'https://www.jobesports.com/uploads/product/230325004-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Proton 3P',cat:'Jobe',sub:'Гуми',p:'34.350 ден',img:'https://www.jobesports.com/uploads/product/230326002-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Binar 4P',cat:'Jobe',sub:'Гуми',p:'40.300 ден',img:'https://www.jobesports.com/uploads/product/230423001-zoom.jpg',url:'jobe.html'},
  /* Jobe — Vejkbord */
  {n:'Jobe Logo Wakeboard',cat:'Jobe',sub:'Вејкборд',p:'19.000 ден',img:'https://www.jobesports.com/uploads/product/272524001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Prolix Wakeboard',cat:'Jobe',sub:'Вејкборд',p:'23.600 ден',img:'https://www.jobesports.com/uploads/product/272525001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Vanity Wakeboard',cat:'Jobe',sub:'Вејкборд',p:'20.500 ден',img:'https://www.jobesports.com/uploads/product/272524002-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Nitro Vezovi',cat:'Jobe',sub:'Вејкборд',p:'19.390 ден',img:'https://www.jobesports.com/uploads/product/393020001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Republik Vezovi',cat:'Jobe',sub:'Вејкборд',p:'16.890 ден',img:'https://www.jobesports.com/uploads/product/393123001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Host Vezovi',cat:'Jobe',sub:'Вејкборд',p:'16.690 ден',img:'https://www.jobesports.com/uploads/product/393121002-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Jinx Junior Set Wakeboard',cat:'Jobe',sub:'Вејкборд',p:'31.980 ден',img:'https://www.jobesports.com/uploads/product/278821008-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Logo + Maze Set Wakeboard',cat:'Jobe',sub:'Вејкборд',p:'29.750 ден',img:'https://www.jobesports.com/uploads/product/278824012-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Vanity + Maze Set Wakeboard',cat:'Jobe',sub:'Вејкборд',p:'36.190 ден',img:'https://www.jobesports.com/uploads/product/278824010-zoom.jpg',url:'jobe.html'},
  /* Jobe — Skii */
  {n:'Jobe Allegre Combo Skii Crveni',cat:'Jobe',sub:'Скии',p:'17.600 ден',img:'https://www.jobesports.com/uploads/product/203326002-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Allegre Combo Skii Tirkizni',cat:'Jobe',sub:'Скии',p:'17.600 ден',img:'https://www.water-motion.gr/4505-superlarge_default/jobe-allegre-combo-waterskis-teal.jpg',url:'jobe.html'},
  {n:'Jobe Allegre Combo Skii Zeleni',cat:'Jobe',sub:'Скии',p:'17.800 ден',img:'https://www.jobesports.com/uploads/product/203326003-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Hemi Combo Skii',cat:'Jobe',sub:'Скии',p:'18.490 ден',img:'https://www.jobesports.com/uploads/product/202426001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Buzz Trainers Skii',cat:'Jobe',sub:'Скии',p:'14.500 ден',img:'https://www.jobesports.com/uploads/product/203421001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Mode Slalom Mono Skii',cat:'Jobe',sub:'Скии',p:'14.390 ден',img:'https://www.jobesports.com/uploads/product/262526001-zoom.jpg',url:'jobe.html'},
  /* Jobe — Multi */
  {n:'Jobe Chipper Multi Position Board',cat:'Jobe',sub:'Мулти',p:'19.550 ден',img:'https://www.jobesports.com/uploads/product/252525001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Omnia Multi Position Board',cat:'Jobe',sub:'Мулти',p:'29.350 ден',img:'https://www.jobesports.com/uploads/product/252325001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Stimmel Multi Position Board',cat:'Jobe',sub:'Мулти',p:'19.550 ден',img:'https://www.jobesports.com/uploads/product/252525002-zoom.jpg',url:'jobe.html'},
  /* Jobe — Eleci */
  {n:'Jobe Fragment Life Vest Maski',cat:'Jobe',sub:'Елеци',p:'10.700 ден',img:'https://www.jobesports.com/uploads/product/244923010-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Neoprene Life Vest Maski',cat:'Jobe',sub:'Елеци',p:'7.100 ден',img:'https://www.jobesports.com/uploads/product/244922002-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Segmented Jet Life Vest Maski',cat:'Jobe',sub:'Елеци',p:'8.790 ден',img:'https://www.jobesports.com/uploads/product/244921008-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Fragment Vest Men Burgundy',cat:'Jobe',sub:'Елеци',p:'10.700 ден',img:'https://www.jobesports.com/uploads/product/244922009-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Fragment Vest Men Grey',cat:'Jobe',sub:'Елеци',p:'10.150 ден',img:'https://www.jobesports.com/uploads/product/244924001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe 4 Buckle Vest Maski Plav',cat:'Jobe',sub:'Елеци',p:'4.550 ден',img:'https://www.jobesports.com/uploads/product/244823020-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Dual Vest Maski',cat:'Jobe',sub:'Елеци',p:'2.870 ден',img:'https://www.jobesports.com/uploads/product/244823024-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Neoprene Vest Women Rose Pink',cat:'Jobe',sub:'Елеци',p:'8.850 ден',img:'https://www.jobesports.com/uploads/product/244922005-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Unify Life Vest Women',cat:'Jobe',sub:'Елеци',p:'8.690 ден',img:'https://www.jobesports.com/uploads/product/244923006-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Neoprene Vest Youth Green',cat:'Jobe',sub:'Елеци',p:'5.520 ден',img:'https://www.jobesports.com/uploads/product/244921011-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Safety Vest Detski',cat:'Jobe',sub:'Елеци',p:'6.590 ден',img:'https://www.jobesports.com/uploads/product/244920001-zoom.jpg',url:'jobe.html'},
  /* Jobe — SUP */
  {n:'Jobe Aero Yarra 10.6 SUP',cat:'Jobe',sub:'SUP',p:'46.700 ден',img:'https://www.jobesports.com/uploads/product/486425009-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Duna Elite 11.6 SUP',cat:'Jobe',sub:'SUP',p:'78.200 ден',img:'https://www.jobesports.com/uploads/product/486423004-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Leona 10.6 SUP',cat:'Jobe',sub:'SUP',p:'49.990 ден',img:'https://www.jobesports.com/uploads/product/486423003-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Veslo za SUP Fiberglass',cat:'Jobe',sub:'SUP',p:'11.950 ден',img:'https://www.jobesports.com/uploads/product/486721005-zoom.jpg',url:'jobe.html'},
  /* Jobe — Pumpi */
  {n:'Jobe Foot Pump',cat:'Jobe',sub:'Пумпи',p:'1.550 ден',img:'https://www.jobesports.com/uploads/product/410017101-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Air Pump 12V',cat:'Jobe',sub:'Пумпи',p:'2.100 ден',img:'https://www.jobesports.com/uploads/product/410019003-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Air Pump 230V',cat:'Jobe',sub:'Пумпи',p:'2.500 ден',img:'https://www.jobesports.com/uploads/product/410019001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Portable Electric Air Pump USB',cat:'Jobe',sub:'Пумпи',p:'18.900 ден',img:'https://www.jobesports.com/uploads/product/410022001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe SUP Pump 12V',cat:'Jobe',sub:'Пумпи',p:'12.490 ден',img:'https://www.jobesports.com/uploads/product/410020001-zoom.jpg',url:'jobe.html'},
  /* Jobe — Drugo */
  {n:'Jobe PWC Fender Black',cat:'Jobe',sub:'Друго',p:'1.500 ден',img:'https://www.jobesports.com/uploads/product/400020001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Emergency Cord',cat:'Jobe',sub:'Друго',p:'2.190 ден',img:'https://www.jobesports.com/uploads/product/420021001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Infinity Defender 2M',cat:'Jobe',sub:'Друго',p:'20.050 ден',img:'https://www.jobesports.com/uploads/product/281026010-zoom.jpg',url:'jobe.html'},
  /* Jobe — Infinity */
  {n:'Jobe Mini Manta Dusek',cat:'Jobe',sub:'Infinity',p:'20.000 ден',img:'https://www.jobesports.com/uploads/product/280025002-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Infinity Comfort Chair',cat:'Jobe',sub:'Infinity',p:'15.250 ден',img:'https://www.jobesports.com/uploads/product/281020010-zoom.jpg',url:'jobe.html'}
];

/* ── Init ─────────────────────────────────────────────────── */
function init(){
  var header=document.getElementById('site-header');
  if(!header)return;
  var inner=header.querySelector('.max-w-7xl');
  if(!inner)return;

  /* Inject search row */
  var row=document.createElement('div');
  row.id='gs-row';
  row.setAttribute('style','padding:0 0 10px;position:relative;border-top:1px solid rgba(255,255,255,0.08);');
  row.innerHTML=
    '<div style="position:relative;">'+
      '<svg style="position:absolute;left:14px;top:50%;transform:translateY(-50%);opacity:.45;pointer-events:none;flex-shrink:0;" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>'+
      '<input id="gs-input" type="text" autocomplete="off" placeholder="Пребарај производи — чамци, мотори, приколки, Jobe..." '+
        'style="width:100%;padding:8px 40px 8px 40px;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.15);border-radius:8px;color:#fff;font-family:\'Inter\',sans-serif;font-size:.82rem;letter-spacing:.01em;outline:none;'+
        'transition:border-color .2s,background .2s;-webkit-appearance:none;"/>'+
      '<button id="gs-clear" aria-label="Исчисти пребарување" style="display:none;position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;line-height:0;opacity:.5;">'+
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'+
      '</button>'+
    '</div>'+
    '<div id="gs-drop" role="listbox" style="display:none;position:absolute;top:calc(100% + 4px);left:0;right:0;z-index:1000;background:rgba(8,16,25,0.98);border:1px solid rgba(255,255,255,.1);border-radius:10px;overflow:hidden;max-height:420px;overflow-y:auto;box-shadow:0 24px 48px rgba(0,0,0,.55);backdrop-filter:blur(20px);"></div>';

  inner.appendChild(row);

  var inp=document.getElementById('gs-input');
  var drop=document.getElementById('gs-drop');
  var clearBtn=document.getElementById('gs-clear');
  var focusIdx=-1;

  /* Hover / focus styles for input via JS */
  inp.addEventListener('focus',function(){
    this.style.background='rgba(255,255,255,0.11)';
    this.style.borderColor='rgba(255,255,255,0.3)';
    if(this.value.trim().length>0)showDrop(this.value.trim());
  });
  inp.addEventListener('blur',function(){
    this.style.background='rgba(255,255,255,0.07)';
    this.style.borderColor='rgba(255,255,255,0.15)';
    setTimeout(hideDrop,180);
  });

  inp.addEventListener('input',function(){
    var q=this.value.trim();
    clearBtn.style.display=q?'block':'none';
    focusIdx=-1;
    if(q.length>0)showDrop(q);else hideDrop();
  });

  clearBtn.addEventListener('click',function(){
    inp.value='';
    clearBtn.style.display='none';
    hideDrop();
    inp.focus();
  });

  inp.addEventListener('keydown',function(e){
    var items=drop.querySelectorAll('[role="option"]');
    if(!items.length)return;
    if(e.key==='ArrowDown'){e.preventDefault();focusIdx=Math.min(focusIdx+1,items.length-1);setActive(items,focusIdx);}
    else if(e.key==='ArrowUp'){e.preventDefault();focusIdx=Math.max(focusIdx-1,0);setActive(items,focusIdx);}
    else if(e.key==='Enter'){e.preventDefault();if(focusIdx>=0&&items[focusIdx]){window.location.href=items[focusIdx].getAttribute('href');}}
    else if(e.key==='Escape'){hideDrop();inp.blur();}
  });

  /* Close on outside click */
  document.addEventListener('mousedown',function(e){
    if(!row.contains(e.target))hideDrop();
  });

  function setActive(items,idx){
    items.forEach(function(it,i){
      it.style.background=i===idx?'rgba(19,164,216,0.12)':'';
      it.setAttribute('aria-selected',i===idx?'true':'false');
    });
  }

  function hideDrop(){drop.style.display='none';drop.innerHTML='';focusIdx=-1;}

  function showDrop(q){
    var results=search(q);
    if(!results.length){
      drop.innerHTML='<div style="padding:14px 16px;font-family:\'Inter\',sans-serif;font-size:.82rem;color:rgba(255,255,255,.4);">Нема резултати</div>';
      drop.style.display='block';
      return;
    }

    /* Group by cat */
    var groups={};
    results.forEach(function(r){
      if(!groups[r.cat])groups[r.cat]=[];
      groups[r.cat].push(r);
    });

    var catOrder=['Чамец','Мотор','Приколка','Jobe'];
    var html='';
    catOrder.forEach(function(cat){
      if(!groups[cat])return;
      html+='<div style="padding:8px 16px 4px;font-family:\'Oswald\',sans-serif;font-size:.7rem;letter-spacing:.08em;text-transform:uppercase;color:rgba(124,219,245,.7);">'+esc(cat)+'</div>';
      groups[cat].forEach(function(r){
        var thumb=r.img
          ?'<img src="'+esc(r.img)+'" alt="" style="width:48px;height:36px;object-fit:cover;border-radius:4px;flex-shrink:0;background:#0D1E2E;" loading="lazy" />'
          :'<div style="width:48px;height:36px;border-radius:4px;background:#0D1E2E;flex-shrink:0;display:flex;align-items:center;justify-content:center;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#13A4D8" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></div>';
        var priceStr=r.p?'<span style="color:#7CDBF5;font-size:.72rem;">'+esc(r.p)+'</span>':'';
        html+='<a href="'+esc(r.url)+'" role="option" aria-selected="false" '+
          'style="display:flex;align-items:center;gap:10px;padding:8px 16px;text-decoration:none;cursor:pointer;border-bottom:1px solid rgba(255,255,255,.04);" '+
          'onmouseover="this.style.background=\'rgba(19,164,216,0.1)\'" onmouseout="this.style.background=\'\'">';
        html+=thumb;
        html+='<div style="flex:1;min-width:0;">';
        html+='<div style="color:#fff;font-family:\'Inter\',sans-serif;font-size:.82rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">'+esc(r.n)+'</div>';
        html+='<div style="font-family:\'Inter\',sans-serif;font-size:.72rem;color:rgba(255,255,255,.45);margin-top:1px;">'+esc(r.sub)+(priceStr?' · '+priceStr:'')+'</div>';
        html+='</div></a>';
      });
    });

    drop.innerHTML=html;
    drop.style.display='block';
    focusIdx=-1;
  }

  function search(q){
    var terms=q.toLowerCase().split(/\s+/).filter(Boolean);
    var scored=[];
    C.forEach(function(item){
      var haystack=(item.n+' '+item.cat+' '+item.sub).toLowerCase();
      var score=0;
      terms.forEach(function(t){if(haystack.includes(t))score++;});
      if(score>0)scored.push({item:item,score:score});
    });
    scored.sort(function(a,b){return b.score-a.score;});
    /* Keep at most 4 per category */
    var catCount={};var out=[];
    scored.forEach(function(s){
      var c=s.item.cat;
      if(!catCount[c])catCount[c]=0;
      if(catCount[c]<4){catCount[c]++;out.push(s.item);}
    });
    return out.slice(0,16);
  }

  function esc(s){
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
}

/* Run after DOM ready */
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}

})();
