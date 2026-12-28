(function(){
'use strict';

/* ── Brand/page shortcuts ─────────────────────────────────── */
var PAGES=[
  {n:'Sea Ray — сите чамци на лагер',   kw:'sea ray camci boat spx sdx',               url:'sea-ray-lager.html',  ico:'⛵'},
  {n:'Jeanneau — сите чамци на лагер',  kw:'jeanneau camci camarat fisher boat cap wa',  url:'jeanneau-lager.html', ico:'⛵'},
  {n:'Mercury — сите мотори на лагер',  kw:'mercury motor outboard мотор engine',        url:'mercury-lager.html',  ico:'⚙️'},
  {n:'Vesta — сите приколки на лагер',  kw:'vesta prikolka trailer приколка marine',     url:'vesta-lager.html',    ico:'🚛'},
  {n:'Jobe — водни спортови',           kw:'jobe water sports гуми вејкборд елеци sup',  url:'jobe.html',           ico:'🏄'},
];

/* ── Sub → lager page ────────────────────────────────────── */
var SUB_PAGE={
  'Sea Ray':'sea-ray-lager.html',
  'Jeanneau':'jeanneau-lager.html',
  'Mercury':'mercury-lager.html',
  'Vesta':'vesta-lager.html',
  'Jobe':'jobe.html'
};

/* ── Catalog  (key = exact id/name passed to openProd / openProdModal) ── */
var C=[
  /* ── Sea Ray (individual pages, no key needed) ── */
  {n:'Sea Ray 190 SPX Outboard',sub:'Sea Ray',p:'59.990 €',img:'media/camci-na-lager/spx-190-outboard/screenshot-2026-02-10-201652.png',url:'boat-sr-190-spx-outboard.html'},
  {n:'Sea Ray SPX 210 Outboard',sub:'Sea Ray',p:'95.520 €',img:'media/camci-na-lager/spx-210-outboard/spx210obhorizon.png',url:'boat-sr-spx-210-outboard.html'},
  {n:'Sea Ray SPX 210 — Црна со Horizon линија',sub:'Sea Ray',p:'87.050 €',img:'media/camci-na-lager/spx-210-black-horizonstripe/spx210crnsivalinija.png',url:'boat-sr-spx-210-unit1.html'},
  {n:'Sea Ray SPX 210 — Бела со црна линија',sub:'Sea Ray',p:'',img:'media/camci-na-lager/spx-210-white-black-stripe/spx210belcrnalinija.png',url:'boat-sr-spx-210-unit3.html'},
  {n:'Sea Ray SDX 230 Outboard',sub:'Sea Ray',p:'118.250 €',img:'media/camci-na-lager/sdx-230-outboard/screenshot-2026-10-27-105438.png',url:'boat-sr-sdx-230-ob.html'},
  {n:'Sea Ray SDX 250 Highline',sub:'Sea Ray',p:'',img:'media/camci-na-lager/sdx-250-highline/250-sdx-highline-edition.png',url:'boat-sr-sdx-250-highline.html'},
  {n:'Sea Ray SDX 250 Outboard',sub:'Sea Ray',p:'',img:'media/camci-na-lager/sdx-250-ob/sdx250obteget.png',url:'boat-sr-sdx-250-outboard.html'},
  /* ── Jeanneau (individual pages, no key needed) ── */
  {n:'Jeanneau Cap Camarat 6.5 CC',sub:'Jeanneau',p:'77.590 €',img:'media/camci-na-lager/cap-camarat-6-5-cc/6-5-cc.png',url:'boat-jn-cc-65.html'},
  {n:'Jeanneau Cap Camarat 7.5 WA',sub:'Jeanneau',p:'122.000 €',img:'media/camci-na-lager/cap-camarat-7-5-wa/7-5-wa.png',url:'boat-jn-cc-75-wa.html'},
  {n:'Jeanneau Merry Fisher 895',sub:'Jeanneau',p:'',img:'media/camci-na-lager/merry-fisher-895/mf-895.jpg',url:'boat-jn-mf-895.html'},
  /* ── Mercury — key = PRODUCTS object key ── */
  {n:'Mercury F 3.5',sub:'Mercury',p:'82.190 ден',key:'f35',img:'https://shop.mercurymarine.com/media/catalog/product/0/1/01c1b790f0b120cacc32fa3bee8f20f06e7f670e40d727bcf2b11d270f223d58.jpeg?optimize=low&bg-color=255,255,255&fit=bounds&height=&width=',url:'mercury-lager.html'},
  {n:'Mercury F 5',sub:'Mercury',p:'100.000 ден',key:'f5',img:'https://shop.mercurymarine.com/media/catalog/product/7/f/7fc37e5762b52247eebfacb62c08ddf7898cd66bfee1da2263f23f99a76a64f5.jpeg?optimize=low&bg-color=255,255,255&fit=bounds&height=&width=',url:'mercury-lager.html'},
  {n:'Mercury F 6',sub:'Mercury',p:'108.000 ден',key:'f6',img:'https://shop.mercurymarine.com/media/catalog/product/5/6/56cc88d434039f61b3831ecb20ed16ed4bb8d074f17120ea98cb3e08d81d5eed.jpeg?optimize=low&bg-color=255,255,255&fit=bounds&height=&width=',url:'mercury-lager.html'},
  {n:'Mercury F 9.9 EFI',sub:'Mercury',p:'188.490 ден',key:'f99efi',img:'https://shop.mercurymarine.com/media/catalog/product/c/d/cd9f8bdeca0f86b9e5cdbe5c9d3f2ed03946e947333d0723db1c63b2dde04489.jpeg?optimize=low&bg-color=255,255,255&fit=bounds&height=&width=',url:'mercury-lager.html'},
  {n:'Mercury F 9.9 Карб.',sub:'Mercury',p:'179.200 ден',key:'f99carb',img:'https://shop.mercurymarine.com/media/catalog/product/c/d/cd9f8bdeca0f86b9e5cdbe5c9d3f2ed03946e947333d0723db1c63b2dde04489.jpeg?optimize=low&bg-color=255,255,255&fit=bounds&height=&width=',url:'mercury-lager.html'},
  {n:'Mercury F 20 ELH EFI',sub:'Mercury',p:'268.000 ден',key:'f20',img:'https://media1.svb-media.de/en/images/fullsize/506554/mercury-f20-efi-eh-outboard-motor-short-shaft-electric-start.jpg',url:'mercury-lager.html'},
  {n:'Mercury F 60 ELPT EFI',sub:'Mercury',p:'521.000 ден',key:'f60',img:'https://www.garantboats.eu/images/uploader/pa/584x584.g/pakabinimas-variklis-mercury-f60-elpt-ct-1.png?v=1653563437',url:'mercury-lager.html'},
  {n:'Mercury F 100 ELPT',sub:'Mercury',p:'779.000 ден',key:'f100',img:'https://www.garantboats.eu/images/uploader/pa/572x572.g/pakabinamas-valties-variklis-mercury-f100-xl-ct-1-1.png?v=1689074273',url:'mercury-lager.html'},
  {n:'Mercury F 115 ELPT',sub:'Mercury',p:'835.000 ден',key:'f115',img:'https://www.garantboats.eu/images/uploader/pa/572x572.g/pakabinamas-variklis-mercury-f115-exlpt-4s-kopija-1.png?v=1686118907',url:'mercury-lager.html'},
  {n:'Mercury F 150 XL EFI',sub:'Mercury',p:'1.009.000 ден',key:'f150',img:'https://www.garantboats.eu/images/uploader/pa/564x564.g/pakabinamas-variklis-mercury-f150-xl-1.png?v=1653475532',url:'mercury-lager.html'},
  {n:'Mercury F 150 XL EFI Cold Fusion',sub:'Mercury',p:'1.070.000 ден',key:'f150cf',img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbghtUHDkftIdWapQDn6wnUZbmm1RIzCGOfWIrgMlKnuwtXKPZVKzkhkx4&s=10',url:'mercury-lager.html'},
  {n:'Mercury F 200 XL CMS DTS',sub:'Mercury',p:'1.317.000 ден',key:'f200',img:'https://clevermarin.com/cdn/shop/files/mercury-f200-l-xl-cxl-cms-uzun-extra-uzun-saft-distan-takma-deniz-motoru-f200cms.jpg?v=1765271609',url:'mercury-lager.html'},
  {n:'Mercury F 200 XL CMS DTS Cold Fusion',sub:'Mercury',p:'1.376.000 ден',key:'f200cf',img:'https://cdn11.bigcommerce.com/s-5a502/images/stencil/1280x1280/products/4171/23808/Mercury-200hp-four-stroke-outboard-cold-fusion-white__11386.1677629346.jpg?c=2',url:'mercury-lager.html'},
  {n:'Mercury F 250 XL AMS DTS',sub:'Mercury',p:'1.701.350 ден',key:'f250',img:'https://cdn11.bigcommerce.com/s-5a502/images/stencil/500x659/products/4223/23379/Mercury-250-Outboard--Engine-Verado-Port__34517.1678748169.jpg?c=2',url:'mercury-lager.html'},
  /* ── Vesta — key = PRODUCTS object key ── */
  {n:'Vesta Marine Jet 750',sub:'Vesta',p:'77.250 ден',key:'mj750',img:'https://vesta-trailers.com/wp-content/uploads/2026/07/vesta-trailers-marine-jet-4.jpg',url:'vesta-lager.html'},
  {n:'Vesta Marine 750',sub:'Vesta',p:'105.060 ден',key:'m750',img:'https://vesta-trailers.com/wp-content/uploads/2026/07/vesta-trailers-marine-750-2.jpg',url:'vesta-lager.html'},
  {n:'Vesta Marine 1000',sub:'Vesta',p:'117.420 ден',key:'m1000',img:'https://vesta-trailers.com/wp-content/uploads/2026/07/vesta-trailers-marine-1000-3.jpg',url:'vesta-lager.html'},
  {n:'Vesta Marine 1300',sub:'Vesta',p:'166.860 ден',key:'m1300',img:'https://vesta-trailers.com/wp-content/uploads/2026/07/vesta-trailers-marine-1300-5.jpg',url:'vesta-lager.html'},
  {n:'Vesta Marine 1800',sub:'Vesta',p:'215.680 ден',key:'m1800',img:'https://vesta-trailers.com/wp-content/uploads/2026/07/vesta-trailers-marine-1800-3.jpg',url:'vesta-lager.html'},
  {n:'Vesta Marine 2700',sub:'Vesta',p:'301.580 ден',key:'m2700',img:'https://vesta-trailers.com/wp-content/uploads/2026/07/vesta-trailers-marine-2700-3.jpg',url:'vesta-lager.html'},
  {n:'Vesta Marine 3500',sub:'Vesta',p:'370.180 ден',key:'m3500',img:'https://vesta-trailers.com/wp-content/uploads/2026/07/vesta-trailers-marine-3500-3.jpg',url:'vesta-lager.html'},
  {n:'Vesta Marine 4000',sub:'Vesta',p:'412.820 ден',key:'m4000',img:'https://vesta-trailers.com/wp-content/uploads/2026/12/vesta-trailers-marine-4000-front.jpg',url:'vesta-lager.html'},
  {n:'Vesta Marine 5000',sub:'Vesta',p:'486.980 ден',key:'m5000',img:'https://vesta-trailers.com/wp-content/uploads/2026/11/vesta-marine-5000-front.jpg',url:'vesta-lager.html'},
  {n:'Vesta Marine Jet Duo',sub:'Vesta',p:'',key:'mjduo',img:'https://vesta-trailers.com/wp-content/uploads/2026/07/vesta-trailers-marine-jet-duo-5.jpg',url:'vesta-lager.html'},
  /* ── Jobe — key = exact name in PRODUCTS array ── */
  {n:'Jobe Hotseat 1P',sub:'Jobe',lbl:'Гуми',p:'10.950 ден',key:'Гума за влечење Jobe Hotseat 1P',img:'https://www.jobesports.com/uploads/product/230124003-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Hydra 1P',sub:'Jobe',lbl:'Гуми',p:'10.790 ден',key:'Гума за влечење Jobe Hydra 1P',img:'https://www.jobesports.com/uploads/product/230125001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Revolve 1P',sub:'Jobe',lbl:'Гуми',p:'16.290 ден',key:'Гума за влечење Jobe Revolve 1P',img:'https://www.jobesports.com/uploads/product/230120001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Rumble Red 1P',sub:'Jobe',lbl:'Гуми',p:'7.190 ден',key:'Гума за влечење Jobe Rumble Red 1P',img:'https://www.jobesports.com/uploads/product/230123002-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Rumble Teal 1P',sub:'Jobe',lbl:'Гуми',p:'7.190 ден',key:'Гума за влечење Jobe Rumble Teal 1P',img:'https://www.jobesports.com/uploads/product/230123001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Shark 1P',sub:'Jobe',lbl:'Гуми',p:'16.300 ден',key:'Гума за влечење Jobe Shark 1P',img:'https://www.jobesports.com/uploads/product/230125003-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Trooper 1P',sub:'Jobe',lbl:'Гуми',p:'20.300 ден',key:'Гума за влечење Jobe Trooper 1P',img:'https://www.jobesports.com/uploads/product/230524001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Airstream 2P',sub:'Jobe',lbl:'Гуми',p:'17.850 ден',key:'Гума за влечење Jobe Airstream 2P',img:'https://www.jobesports.com/uploads/product/230225003-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Binar 2P',sub:'Jobe',lbl:'Гуми',p:'28.250 ден',key:'Гума за влечење Jobe Binar 2P',img:'https://www.jobesports.com/uploads/product/230223001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Compound 2P',sub:'Jobe',lbl:'Гуми',p:'33.350 ден',key:'Гума за влечење Jobe Compound 2P',img:'https://www.jobesports.com/uploads/product/230225002-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Double Trouble 2P',sub:'Jobe',lbl:'Гуми',p:'11.500 ден',key:'Гума за влечење Jobe Double Trouble 2P',img:'https://www.jobesports.com/uploads/product/230223003-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Droplet 2P',sub:'Jobe',lbl:'Гуми',p:'17.990 ден',key:'Гума за влечење Jobe Droplet 2P',img:'https://www.jobesports.com/uploads/product/230225001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Proton 2P',sub:'Jobe',lbl:'Гуми',p:'22.790 ден',key:'Гума за влечење Jobe Proton 2P',img:'https://www.jobesports.com/uploads/product/230226003-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Tribal 3P',sub:'Jobe',lbl:'Гуми',p:'26.790 ден',key:'Гума за влечење Jobe Tribal 3P',img:'https://www.jobesports.com/uploads/product/230322001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Binar 3P',sub:'Jobe',lbl:'Гуми',p:'36.450 ден',key:'Гума за влечење Jobe Binar 3P',img:'https://www.jobesports.com/uploads/product/230323001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Droplet 3P',sub:'Jobe',lbl:'Гуми',p:'24.390 ден',key:'Гума за влечење Jobe Droplet 3P',img:'https://www.jobesports.com/uploads/product/230325004-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Proton 3P',sub:'Jobe',lbl:'Гуми',p:'34.350 ден',key:'Гума за влечење Jobe Proton 3P',img:'https://www.jobesports.com/uploads/product/230326002-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Binar 4P',sub:'Jobe',lbl:'Гуми',p:'40.300 ден',key:'Гума за влечење Jobe Binar 4P',img:'https://www.jobesports.com/uploads/product/230423001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Logo Wakeboard',sub:'Jobe',lbl:'Вејкборд',p:'19.000 ден',key:'Вејкборд Jobe Logo',img:'https://www.jobesports.com/uploads/product/272524001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Prolix Wakeboard',sub:'Jobe',lbl:'Вејкборд',p:'23.600 ден',key:'Вејкборд Jobe Prolix (нов модел)',img:'https://www.jobesports.com/uploads/product/272525001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Vanity Wakeboard',sub:'Jobe',lbl:'Вејкборд',p:'20.500 ден',key:'Вејкборд Jobe Vanity',img:'https://www.jobesports.com/uploads/product/272524002-zoom.jpg',url:'jobe.html'},
  {n:'Везови за вејкборд Jobe Nitro',sub:'Jobe',lbl:'Вејкборд',p:'19.390 ден',key:'Везови за вејкборд Jobe Nitro',img:'https://www.jobesports.com/uploads/product/393020001-zoom.jpg',url:'jobe.html'},
  {n:'Везови за вејкборд Jobe Republik',sub:'Jobe',lbl:'Вејкборд',p:'16.890 ден',key:'Везови за вејкборд Jobe Republik',img:'https://www.jobesports.com/uploads/product/393123001-zoom.jpg',url:'jobe.html'},
  {n:'Везови за вејкборд Jobe Host',sub:'Jobe',lbl:'Вејкборд',p:'16.690 ден',key:'Везови за вејкборд Jobe Host',img:'https://www.jobesports.com/uploads/product/393121002-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Jinx Junior Set',sub:'Jobe',lbl:'Вејкборд',p:'31.980 ден',key:'Сет Вејкборд Jobe Jinx Junior + Junior везови',img:'https://www.jobesports.com/uploads/product/278821008-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Logo + Maze Set',sub:'Jobe',lbl:'Вејкборд',p:'29.750 ден',key:'Сет Вејкборд Jobe Logo + Maze везови',img:'https://www.jobesports.com/uploads/product/278824012-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Vanity + Maze Set',sub:'Jobe',lbl:'Вејкборд',p:'36.190 ден',key:'Сет Вејкборд Jobe Vanity + Maze пакет',img:'https://www.jobesports.com/uploads/product/278824010-zoom.jpg',url:'jobe.html'},
  {n:'Скии JOBE Allegre Combo — црвени',sub:'Jobe',lbl:'Скии',p:'17.600 ден',key:'Скии JOBE Allegre Combo — црвени',img:'https://www.jobesports.com/uploads/product/203326002-zoom.jpg',url:'jobe.html'},
  {n:'Скии JOBE Allegre Combo — тиркизни',sub:'Jobe',lbl:'Скии',p:'17.600 ден',key:'Скии JOBE Allegre Combo — тиркизни',img:'https://www.water-motion.gr/4505-superlarge_default/jobe-allegre-combo-waterskis-teal.jpg',url:'jobe.html'},
  {n:'Скии за вода Jobe Allegre Combo — зелени',sub:'Jobe',lbl:'Скии',p:'17.800 ден',key:'Скии за вода Jobe Allegre Combo — зелени',img:'https://www.jobesports.com/uploads/product/203326003-zoom.jpg',url:'jobe.html'},
  {n:'Скии за вода Jobe Hemi Combo',sub:'Jobe',lbl:'Скии',p:'18.490 ден',key:'Скии за вода Jobe Hemi Combo',img:'https://www.jobesports.com/uploads/product/202426001-zoom.jpg',url:'jobe.html'},
  {n:'Скии за вода Jobe Buzz Trainers (почетнички)',sub:'Jobe',lbl:'Скии',p:'14.500 ден',key:'Скии за вода Jobe Buzz Trainers (почетнички)',img:'https://www.jobesports.com/uploads/product/203421001-zoom.jpg',url:'jobe.html'},
  {n:'Скии Jobe Mode Slalom',sub:'Jobe',lbl:'Скии',p:'14.390 ден',key:'Скии Jobe Mode Slalom',img:'https://www.jobesports.com/uploads/product/262526001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Chipper Multi Board',sub:'Jobe',lbl:'Мулти',p:'19.550 ден',key:'Даска Chipper Multi Position Board',img:'https://www.jobesports.com/uploads/product/252525001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Omnia Multi Board',sub:'Jobe',lbl:'Мулти',p:'29.350 ден',key:'Даска Omnia Multi Position Board',img:'https://www.jobesports.com/uploads/product/252325001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Stimmel Multi Board',sub:'Jobe',lbl:'Мулти',p:'19.550 ден',key:'Даска Stimmel Multi Position Board',img:'https://www.jobesports.com/uploads/product/252525002-zoom.jpg',url:'jobe.html'},
  {n:'Елек Jobe Fragment Life Vest машки темна плава',sub:'Jobe',lbl:'Елеци',p:'10.700 ден',key:'Елек Jobe Fragment Life Vest машки темна плава',img:'https://www.jobesports.com/uploads/product/244923010-zoom.jpg',url:'jobe.html'},
  {n:'Елек Jobe Neoprene Life Vest машки бургундска',sub:'Jobe',lbl:'Елеци',p:'7.100 ден',key:'Елек Jobe Neoprene Life Vest машки бургундска',img:'https://www.jobesports.com/uploads/product/244922002-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Segmented Jet Life Vest',sub:'Jobe',lbl:'Елеци',p:'8.790 ден',key:'Елек Jobe Segmented Jet Life Vest машки',img:'https://www.jobesports.com/uploads/product/244921008-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Fragment Vest Men Burgundy',sub:'Jobe',lbl:'Елеци',p:'10.700 ден',key:'Неопренски елек Jobe Fragment Vest Men Burgundy',img:'https://www.jobesports.com/uploads/product/244922009-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Fragment Vest Men Grey',sub:'Jobe',lbl:'Елеци',p:'10.150 ден',key:'Неопренски елек Jobe Fragment Vest Men Grey',img:'https://www.jobesports.com/uploads/product/244924001-zoom.jpg',url:'jobe.html'},
  {n:'Елек Jobe 4 Buckle Vest — плав',sub:'Jobe',lbl:'Елеци',p:'4.550 ден',key:'Елек Jobe 4 Buckle Vest — плав',img:'https://www.jobesports.com/uploads/product/244823020-zoom.jpg',url:'jobe.html'},
  {n:'Елек Jobe Dual Vest — плав',sub:'Jobe',lbl:'Елеци',p:'2.870 ден',key:'Елек Jobe Dual Vest — плав',img:'https://www.jobesports.com/uploads/product/244823024-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Neoprene Vest Women Rose Pink',sub:'Jobe',lbl:'Елеци',p:'8.850 ден',key:'Елек Jobe Neoprene Vest Women Rose Pink',img:'https://www.jobesports.com/uploads/product/244922005-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Unify Life Vest Women',sub:'Jobe',lbl:'Елеци',p:'8.690 ден',key:'Елек Jobe Unify Life Vest Vintage женски розев',img:'https://www.jobesports.com/uploads/product/244923006-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Neoprene Vest Youth Green',sub:'Jobe',lbl:'Елеци',p:'5.520 ден',key:'Елек детски Jobe Neoprene Vest Youth Lime Green',img:'https://www.jobesports.com/uploads/product/244921011-zoom.jpg',url:'jobe.html'},
  {n:'Неопренски елек Jobe Safety Vest детски',sub:'Jobe',lbl:'Елеци',p:'6.590 ден',key:'Неопренски елек Jobe Safety Vest детски',img:'https://www.jobesports.com/uploads/product/244920001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Aero Yarra 10.6 SUP',sub:'Jobe',lbl:'SUP',p:'46.700 ден',key:'СУП даска Jobe Aero Yarra 10.6 Package Steel Blue',img:'https://www.jobesports.com/uploads/product/486425009-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Duna Elite 11.6 SUP',sub:'Jobe',lbl:'SUP',p:'78.200 ден',key:'СУП даска Jobe Duna Elite 11.6 Package',img:'https://www.jobesports.com/uploads/product/486423004-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Leona 10.6 SUP',sub:'Jobe',lbl:'SUP',p:'49.990 ден',key:'СУП даска Jobe Leona 10.6',img:'https://www.jobesports.com/uploads/product/486423003-zoom.jpg',url:'jobe.html'},
  {n:'Весло Jobe за SUP Fiberglass 3 парчиња — лајм',sub:'Jobe',lbl:'SUP',p:'11.950 ден',key:'Весло Jobe за SUP Fiberglass 3 парчиња — лајм',img:'https://www.jobesports.com/uploads/product/486721005-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Foot Pump',sub:'Jobe',lbl:'Пумпи',p:'1.550 ден',key:'Ножна пумпа Jobe Foot Pump',img:'https://www.jobesports.com/uploads/product/410017101-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Air Pump 12V',sub:'Jobe',lbl:'Пумпи',p:'2.100 ден',key:'Пумпа Jobe Air Pump 12V',img:'https://www.jobesports.com/uploads/product/410019003-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Air Pump 230V',sub:'Jobe',lbl:'Пумпи',p:'2.500 ден',key:'Пумпа Jobe Air Pump 230V',img:'https://www.jobesports.com/uploads/product/410019001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Portable Electric Air Pump',sub:'Jobe',lbl:'Пумпи',p:'18.900 ден',key:'Пумпа Jobe Portable Electric Air Pump (USB)',img:'https://www.jobesports.com/uploads/product/410022001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe SUP Pump 12V',sub:'Jobe',lbl:'Пумпи',p:'12.490 ден',key:'Пумпа Jobe за SUP 12V',img:'https://www.jobesports.com/uploads/product/410020001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe PWC Fender Black',sub:'Jobe',lbl:'Друго',p:'1.500 ден',key:'Бова за чамец Jobe PWC Fender Black',img:'https://www.jobesports.com/uploads/product/400020001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Emergency Cord',sub:'Jobe',lbl:'Друго',p:'2.190 ден',key:'Сигурносен каиш Jobe Emergency Cord',img:'https://www.jobesports.com/uploads/product/420021001-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Infinity Defender 2M',sub:'Jobe',lbl:'Друго',p:'20.050 ден',key:'Заштитна бова Infinity Defender 2M',img:'https://www.jobesports.com/uploads/product/281026010-zoom.jpg',url:'jobe.html'},
  {n:'Душек за вода Jobe Mini Manta',sub:'Jobe',lbl:'Infinity',p:'20.000 ден',key:'Душек за вода Jobe Mini Manta',img:'https://www.jobesports.com/uploads/product/280025002-zoom.jpg',url:'jobe.html'},
  {n:'Jobe Infinity Comfort Chair',sub:'Jobe',lbl:'Infinity',p:'15.250 ден',key:'Лежалка Jobe Infinity Comfort Chair',img:'https://www.jobesports.com/uploads/product/281020010-zoom.jpg',url:'jobe.html'}
];

/* ── Latin → Cyrillic transliteration (Macedonian) ─────────── */
function latinToCyrillic(s){
  // Multi-char sequences must come before their component letters
  var map=[
    ['sh','ш'],['ch','ч'],['zh','ж'],
    ['lj','љ'],['nj','њ'],['gj','ѓ'],['kj','ќ'],
    ['dz','ѕ'],
    ['a','а'],['b','б'],['v','в'],['g','г'],['d','д'],
    ['e','е'],['z','з'],['i','и'],['j','ј'],['k','к'],
    ['l','л'],['m','м'],['n','н'],['o','о'],['p','п'],
    ['r','р'],['s','с'],['t','т'],['u','у'],['f','ф'],
    ['h','х'],['c','ц'],['w','в'],['y','и'],['x','кс']
  ];
  var r=s;
  map.forEach(function(p){r=r.split(p[0]).join(p[1]);});
  return r;
}

/* ── Deep link: open the product modal on the target page ─── */
function handleDeepLink(){
  var h=window.location.hash;
  if(!h||h.slice(0,4)!=='#gs:')return;
  var key='';
  try{key=decodeURIComponent(h.slice(4));}catch(e){key=h.slice(4);}
  if(!key)return;
  if(typeof window.openProd==='function'){window.openProd(key);return;}
  if(typeof window.openProdModal==='function'){window.openProdModal(key);}
}

/* ── Init ─────────────────────────────────────────────────── */
function init(){
  /* Handle deep link on this page load */
  setTimeout(handleDeepLink,120);
  window.addEventListener('hashchange',function(){setTimeout(handleDeepLink,60);});

  var header=document.getElementById('site-header');
  if(!header)return;
  var inner=header.querySelector('.max-w-7xl');
  if(!inner)return;
  if(document.getElementById('gs-row'))return;

  var row=document.createElement('div');
  row.id='gs-row';
  row.setAttribute('style','padding:0 0 10px;position:relative;border-top:1px solid rgba(255,255,255,0.08);');
  row.innerHTML=
    '<div style="position:relative;">'+
      '<svg style="position:absolute;left:14px;top:50%;transform:translateY(-50%);opacity:.45;pointer-events:none;" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>'+
      '<input id="gs-input" type="text" autocomplete="off" placeholder="Пребарај производи — чамци, мотори, приколки, Jobe..." '+
        'style="width:100%;padding:8px 40px 8px 40px;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.15);border-radius:8px;color:#fff;font-family:\'Inter\',sans-serif;font-size:.82rem;letter-spacing:.01em;outline:none;'+
        'transition:border-color .2s,background .2s;-webkit-appearance:none;" />'+
      '<button id="gs-clear" aria-label="Исчисти" style="display:none;position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;line-height:0;opacity:.5;">'+
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'+
      '</button>'+
    '</div>'+
    '<div id="gs-drop" role="listbox" style="display:none;position:absolute;top:calc(100% + 4px);left:0;right:0;z-index:1000;background:rgba(8,16,25,0.98);border:1px solid rgba(255,255,255,.1);border-radius:10px;overflow:hidden;max-height:460px;overflow-y:auto;box-shadow:0 24px 48px rgba(0,0,0,.55);backdrop-filter:blur(20px);"></div>';

  inner.appendChild(row);

  var inp=document.getElementById('gs-input');
  var drop=document.getElementById('gs-drop');
  var clearBtn=document.getElementById('gs-clear');
  var focusIdx=-1;

  inp.addEventListener('focus',function(){
    this.style.background='rgba(255,255,255,0.11)';
    this.style.borderColor='rgba(255,255,255,0.3)';
    if(this.value.trim().length>0)showDrop(this.value.trim());
  });
  inp.addEventListener('blur',function(){
    this.style.background='rgba(255,255,255,0.07)';
    this.style.borderColor='rgba(255,255,255,0.15)';
    setTimeout(hideDrop,220);
  });
  drop.addEventListener('mousedown',function(e){e.preventDefault();});
  inp.addEventListener('input',function(){
    var q=this.value.trim();
    clearBtn.style.display=q?'block':'none';
    focusIdx=-1;
    if(q.length>0)showDrop(q);else hideDrop();
  });
  clearBtn.addEventListener('click',function(){
    inp.value='';clearBtn.style.display='none';hideDrop();inp.focus();
  });
  inp.addEventListener('keydown',function(e){
    var items=drop.querySelectorAll('[role="option"]');
    if(!items.length)return;
    if(e.key==='ArrowDown'){e.preventDefault();focusIdx=Math.min(focusIdx+1,items.length-1);setActive(items,focusIdx);}
    else if(e.key==='ArrowUp'){e.preventDefault();focusIdx=Math.max(focusIdx-1,0);setActive(items,focusIdx);}
    else if(e.key==='Enter'){e.preventDefault();if(focusIdx>=0&&items[focusIdx]){window.location.href=items[focusIdx].getAttribute('href');}}
    else if(e.key==='Escape'){hideDrop();inp.blur();}
  });
  document.addEventListener('mousedown',function(e){if(!row.contains(e.target))hideDrop();});

  function setActive(items,idx){
    items.forEach(function(it,i){
      it.style.background=i===idx?'rgba(19,164,216,0.12)':'';
      it.setAttribute('aria-selected',i===idx?'true':'false');
    });
  }
  function hideDrop(){drop.style.display='none';drop.innerHTML='';focusIdx=-1;}

  function buildUrl(r){
    return r.key?r.url+'#gs:'+encodeURIComponent(r.key):r.url;
  }

  function showDrop(q){
    var terms=q.toLowerCase().split(/\s+/).filter(Boolean);
    // Also check each term transliterated to Cyrillic so Latin input finds Cyrillic products
    var transTerms=terms.map(latinToCyrillic);
    function matchesAny(hay,idx){
      return hay.includes(terms[idx])||hay.includes(transTerms[idx]);
    }
    var matchedPages=PAGES.filter(function(pg){
      var kw=pg.kw.toLowerCase();
      return terms.some(function(t,i){return kw.includes(t)||kw.includes(transTerms[i]);});
    });
    var scored=[];
    C.forEach(function(item){
      var hay=(item.n+' '+item.sub+' '+(item.lbl||'')).toLowerCase();
      var score=0;
      terms.forEach(function(t,i){if(matchesAny(hay,i))score++;});
      if(score>0)scored.push({item:item,score:score});
    });
    scored.sort(function(a,b){return b.score-a.score;});
    var subGroups={};var subOrder=[];
    scored.forEach(function(s){
      var sb=s.item.sub;
      if(!subGroups[sb]){subGroups[sb]={items:[],total:0};subOrder.push(sb);}
      subGroups[sb].total++;
    });
    var cap=subOrder.length===1?10:subOrder.length===2?7:5;
    scored.forEach(function(s){
      var sb=s.item.sub;
      if(subGroups[sb].items.length<cap)subGroups[sb].items.push(s.item);
    });
    if(!matchedPages.length&&!subOrder.length){
      drop.innerHTML='<div style="padding:14px 16px;font-family:\'Inter\',sans-serif;font-size:.82rem;color:rgba(255,255,255,.4);">Нема резултати</div>';
      drop.style.display='block';return;
    }
    var html='';
    if(matchedPages.length){
      html+='<div style="padding:8px 16px 4px;font-family:\'Oswald\',sans-serif;font-size:.7rem;letter-spacing:.08em;text-transform:uppercase;color:rgba(124,219,245,.7);">Прегледај страница</div>';
      matchedPages.forEach(function(pg){
        html+='<a href="'+esc(pg.url)+'" role="option" aria-selected="false" '+
          'style="display:flex;align-items:center;gap:10px;padding:9px 16px;text-decoration:none;cursor:pointer;border-bottom:1px solid rgba(255,255,255,.04);" '+
          'onmouseover="this.style.background=\'rgba(19,164,216,0.1)\'" onmouseout="this.style.background=\'\'">';
        html+='<div style="width:34px;height:34px;border-radius:6px;background:rgba(19,164,216,0.15);flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:1rem;">'+pg.ico+'</div>';
        html+='<div style="flex:1;min-width:0;">';
        html+='<div style="color:#fff;font-family:\'Inter\',sans-serif;font-size:.84rem;font-weight:500;">'+esc(pg.n)+'</div>';
        html+='<div style="font-family:\'Inter\',sans-serif;font-size:.72rem;color:#13A4D8;margin-top:1px;">Прегледај ги сите →</div>';
        html+='</div></a>';
      });
    }
    subOrder.forEach(function(sb){
      var grp=subGroups[sb];
      if(!grp.items.length)return;
      html+='<div style="padding:8px 16px 4px;font-family:\'Oswald\',sans-serif;font-size:.7rem;letter-spacing:.08em;text-transform:uppercase;color:rgba(124,219,245,.7);">'+esc(sb)+'</div>';
      grp.items.forEach(function(r){
        var linkUrl=buildUrl(r);
        var thumb=r.img
          ?'<img src="'+esc(r.img)+'" alt="" style="width:48px;height:36px;object-fit:cover;border-radius:4px;flex-shrink:0;background:#0D1E2E;" loading="lazy" />'
          :'<div style="width:48px;height:36px;border-radius:4px;background:#0D1E2E;flex-shrink:0;"></div>';
        var showPrice=r.p&&r.sub==='Jobe'; // only Jobe shows price in results; others show it after the click
        var sublbl=r.lbl?esc(r.lbl)+(showPrice?' · ':''):'';
        var priceStr=showPrice?'<span style="color:#7CDBF5;">'+esc(r.p)+'</span>':'';
        html+='<a href="'+esc(linkUrl)+'" role="option" aria-selected="false" '+
          'style="display:flex;align-items:center;gap:10px;padding:8px 16px;text-decoration:none;cursor:pointer;border-bottom:1px solid rgba(255,255,255,.04);" '+
          'onmouseover="this.style.background=\'rgba(19,164,216,0.1)\'" onmouseout="this.style.background=\'\'">';
        html+=thumb;
        html+='<div style="flex:1;min-width:0;">';
        html+='<div style="color:#fff;font-family:\'Inter\',sans-serif;font-size:.82rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">'+esc(r.n)+'</div>';
        html+='<div style="font-family:\'Inter\',sans-serif;font-size:.72rem;color:rgba(255,255,255,.45);margin-top:1px;">'+sublbl+priceStr+'</div>';
        html+='</div></a>';
      });
      if(grp.total>grp.items.length&&SUB_PAGE[sb]){
        var rem=grp.total-grp.items.length;
        html+='<a href="'+esc(SUB_PAGE[sb])+'" role="option" aria-selected="false" '+
          'style="display:flex;align-items:center;padding:8px 16px 10px;text-decoration:none;cursor:pointer;border-bottom:1px solid rgba(255,255,255,.06);" '+
          'onmouseover="this.style.background=\'rgba(19,164,216,0.07)\'" onmouseout="this.style.background=\'\'">';
        html+='<div style="color:#13A4D8;font-family:\'Inter\',sans-serif;font-size:.78rem;padding-left:58px;">Прикажи уште '+rem+' резултати →</div>';
        html+='</a>';
      }
    });
    drop.innerHTML=html;
    drop.style.display='block';
    focusIdx=-1;
  }

  function esc(s){
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
}

if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();
