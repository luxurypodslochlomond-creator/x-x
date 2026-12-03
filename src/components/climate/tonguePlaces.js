// ── A READER ARRIVES WITH A PLACE, NOT WITH A TONGUE ────────────────────────────
// Brian, 3 December: "I tried to type Chile or chilean into tongue / language... we don't
// do that bro." He was right, and the fault was structural rather than careless: the picker
// only ever answered to the name of a tongue. A reader who types "Chile" is not wrong and is
// not confused — Chile is what they know. The list said nothing back, and then the free-typing
// box would have taken "Chile" as a tongue and asked the machine to translate a whole record
// into a country.
//
// So a place is answered as a place. Nothing here claims a country is one tongue; it says
// which tongues are spoken there and lets the reader choose, which is the same correction the
// list already makes for Nigeria, Russia, China and Spain. A tongue is not a country, and a
// country is not a tongue — but a reader who names one should never be turned away.
//
// Every code here must be a tongue on the record's list. tongueCoverage.test.jsx checks it,
// so a place can never point at a tongue that is not there.
export const PLACES = [
  // ── the islands this record is written on ──
  { place: 'England', names: ['england', 'englander'], codes: ['en'] },
  { place: 'Britain', names: ['britain', 'british', 'uk', 'united kingdom'], codes: ['en', 'cy', 'gd', 'sco', 'ga'] },
  { place: 'Wales', names: ['wales', 'welsh', 'cymru'], codes: ['cy'] },
  { place: 'Scotland', names: ['scotland', 'scottish', 'alba'], codes: ['gd', 'sco'] },
  { place: 'Ireland', names: ['ireland', 'irish', 'eire', 'éire'], codes: ['ga'] },
  { place: 'The Isle of Man', names: ['isle of man', 'manx', 'mannin'], codes: ['gv'] },
  { place: 'Cornwall', names: ['cornwall', 'cornish', 'kernow'], codes: ['kw'] },
  { place: 'Brittany', names: ['brittany', 'breton', 'breizh'], codes: ['br'] },

  // ── Europe ──
  { place: 'Spain', names: ['spain', 'spanish', 'espana', 'españa'], codes: ['es', 'ca', 'gl', 'eu', 'ast', 'an', 'oc'] },
  { place: 'Catalonia', names: ['catalonia', 'catalan', 'catalunya'], codes: ['ca'] },
  { place: 'The Basque Country', names: ['basque country', 'basque', 'euskadi'], codes: ['eu'] },
  { place: 'Galicia', names: ['galicia', 'galician'], codes: ['gl'] },
  { place: 'France', names: ['france', 'french'], codes: ['fr', 'br', 'oc', 'co', 'ca'] },
  { place: 'Germany', names: ['germany', 'german', 'deutschland'], codes: ['de', 'nds', 'hsb', 'dsb'] },
  { place: 'Italy', names: ['italy', 'italian', 'italia'], codes: ['it', 'sc', 'scn', 'nap', 'vec', 'lmo'] },
  { place: 'Portugal', names: ['portugal', 'portuguese'], codes: ['pt'] },
  { place: 'The Netherlands', names: ['netherlands', 'dutch', 'holland'], codes: ['nl', 'fy'] },
  { place: 'Belgium', names: ['belgium', 'belgian', 'belgique'], codes: ['nl', 'fr', 'de'] },
  { place: 'Switzerland', names: ['switzerland', 'swiss', 'schweiz', 'suisse'], codes: ['de', 'fr', 'it', 'rm'] },
  { place: 'Austria', names: ['austria', 'austrian'], codes: ['de'] },
  { place: 'Sweden', names: ['sweden', 'swedish', 'sverige'], codes: ['sv', 'se'] },
  { place: 'Norway', names: ['norway', 'norwegian', 'norge'], codes: ['no', 'se'] },
  { place: 'Denmark', names: ['denmark', 'danish', 'danmark'], codes: ['da'] },
  { place: 'Finland', names: ['finland', 'finnish', 'suomi'], codes: ['fi', 'se'] },
  { place: 'Iceland', names: ['iceland', 'icelandic'], codes: ['is'] },
  { place: 'The Faroe Islands', names: ['faroe', 'faroese'], codes: ['fo'] },
  { place: 'Greenland', names: ['greenland', 'greenlandic', 'kalaallit'], codes: ['kl'] },
  { place: 'Poland', names: ['poland', 'polish', 'polska'], codes: ['pl', 'csb', 'szl'] },
  { place: 'Czechia', names: ['czechia', 'czech', 'cesko'], codes: ['cs'] },
  { place: 'Slovakia', names: ['slovakia', 'slovak'], codes: ['sk'] },
  { place: 'Hungary', names: ['hungary', 'hungarian', 'magyar'], codes: ['hu'] },
  { place: 'Romania', names: ['romania', 'romanian'], codes: ['ro'] },
  { place: 'Bulgaria', names: ['bulgaria', 'bulgarian'], codes: ['bg'] },
  { place: 'Greece', names: ['greece', 'greek', 'hellas'], codes: ['el', 'grc'] },
  { place: 'Turkey', names: ['turkey', 'turkish', 'turkiye', 'türkiye'], codes: ['tr', 'ku'] },
  { place: 'Russia', names: ['russia', 'russian'], codes: ['ru', 'tt', 'ce', 'ba', 'cv', 'sah', 'os', 'av'] },
  { place: 'Ukraine', names: ['ukraine', 'ukrainian'], codes: ['uk', 'rue'] },
  { place: 'Belarus', names: ['belarus', 'belarusian'], codes: ['be'] },
  { place: 'Lithuania', names: ['lithuania', 'lithuanian'], codes: ['lt'] },
  { place: 'Latvia', names: ['latvia', 'latvian'], codes: ['lv'] },
  { place: 'Estonia', names: ['estonia', 'estonian'], codes: ['et'] },
  { place: 'Malta', names: ['malta', 'maltese'], codes: ['mt'] },
  { place: 'Luxembourg', names: ['luxembourg'], codes: ['lb'] },
  { place: 'Albania', names: ['albania', 'albanian'], codes: ['sq'] },
  { place: 'Serbia', names: ['serbia', 'serbian'], codes: ['sr'] },
  { place: 'Croatia', names: ['croatia', 'croatian'], codes: ['hr'] },
  { place: 'Bosnia', names: ['bosnia', 'bosnian'], codes: ['bs'] },
  { place: 'Slovenia', names: ['slovenia', 'slovenian'], codes: ['sl'] },
  { place: 'North Macedonia', names: ['macedonia', 'macedonian'], codes: ['mk'] },

  // ── West Asia and the Caucasus ──
  { place: 'Israel', names: ['israel', 'israeli'], codes: ['he', 'ar', 'yi'] },
  { place: 'Palestine', names: ['palestine', 'palestinian'], codes: ['ar'] },
  { place: 'Lebanon', names: ['lebanon', 'lebanese'], codes: ['ar', 'arc'] },
  { place: 'Syria', names: ['syria', 'syrian'], codes: ['ar', 'arc'] },
  { place: 'Iraq', names: ['iraq', 'iraqi'], codes: ['ar', 'ku', 'arc'] },
  { place: 'Iran', names: ['iran', 'iranian', 'persia'], codes: ['fa', 'bal', 'az', 'peo'] },
  { place: 'Armenia', names: ['armenia', 'armenian'], codes: ['hy'] },
  { place: 'Georgia', names: ['georgia', 'georgian'], codes: ['ka'] },
  { place: 'Azerbaijan', names: ['azerbaijan', 'azerbaijani'], codes: ['az'] },
  { place: 'Kurdistan', names: ['kurdistan', 'kurdish'], codes: ['ku'] },
  { place: 'Afghanistan', names: ['afghanistan', 'afghan'], codes: ['ps', 'fa', 'uz', 'tk', 'bal'] },
  { place: 'Pakistan', names: ['pakistan', 'pakistani'], codes: ['ur', 'pa', 'pnb', 'sd', 'ps', 'bal'] },

  // ── Central Asia ──
  { place: 'Kazakhstan', names: ['kazakhstan', 'kazakh'], codes: ['kk', 'ru'] },
  { place: 'Uzbekistan', names: ['uzbekistan', 'uzbek'], codes: ['uz', 'ru'] },
  { place: 'Kyrgyzstan', names: ['kyrgyzstan', 'kyrgyz'], codes: ['ky', 'ru'] },
  { place: 'Tajikistan', names: ['tajikistan', 'tajik'], codes: ['tg'] },
  { place: 'Turkmenistan', names: ['turkmenistan', 'turkmen'], codes: ['tk'] },

  // ── South Asia ──
  { place: 'India', names: ['india', 'indian'], codes: ['hi', 'bn', 'ta', 'te', 'mr', 'pa', 'ur', 'gu', 'kn', 'ml', 'or', 'as', 'ks', 'sd', 'ne', 'sa', 'bho', 'mai', 'awa', 'hne', 'syl'] },
  { place: 'Bangladesh', names: ['bangladesh', 'bangladeshi'], codes: ['bn', 'syl'] },
  { place: 'Sri Lanka', names: ['sri lanka', 'srilanka'], codes: ['si', 'ta'] },
  { place: 'Nepal', names: ['nepal', 'nepali'], codes: ['ne', 'mai', 'bho'] },
  { place: 'Bhutan', names: ['bhutan', 'bhutanese'], codes: ['bo'] },
  { place: 'The Maldives', names: ['maldives', 'maldivian'], codes: ['dv'] },
  { place: 'Myanmar', names: ['myanmar', 'burma', 'burmese'], codes: ['my', 'rhg'] },
  { place: 'Tibet', names: ['tibet', 'tibetan'], codes: ['bo'] },

  // ── East and South-East Asia ──
  { place: 'China', names: ['china', 'chinese'], codes: ['zh', 'yue', 'nan', 'wuu', 'hak', 'cjy', 'hsn', 'gan', 'bo', 'ug'] },
  { place: 'Taiwan', names: ['taiwan', 'taiwanese'], codes: ['zh-TW', 'nan', 'hak'] },
  { place: 'Hong Kong', names: ['hong kong'], codes: ['yue', 'zh-TW'] },
  { place: 'Japan', names: ['japan', 'japanese'], codes: ['ja', 'ain'] },
  { place: 'Korea', names: ['korea', 'korean'], codes: ['ko'] },
  { place: 'Mongolia', names: ['mongolia', 'mongolian'], codes: ['mn'] },
  { place: 'Thailand', names: ['thailand', 'thai'], codes: ['th'] },
  { place: 'Vietnam', names: ['vietnam', 'vietnamese'], codes: ['vi'] },
  { place: 'Cambodia', names: ['cambodia', 'khmer'], codes: ['km'] },
  { place: 'Laos', names: ['laos', 'lao'], codes: ['lo'] },
  { place: 'Indonesia', names: ['indonesia', 'indonesian'], codes: ['id', 'jv', 'su', 'mad', 'min'] },
  { place: 'Malaysia', names: ['malaysia', 'malaysian'], codes: ['ms', 'zh', 'ta'] },
  { place: 'The Philippines', names: ['philippines', 'filipino', 'pilipinas'], codes: ['tl', 'ceb', 'ilo', 'hil'] },
  { place: 'Singapore', names: ['singapore'], codes: ['zh', 'ms', 'ta', 'en'] },

  // ── The Pacific ──
  { place: 'Hawaiʻi', names: ['hawaii', 'hawaiian', 'hawaiʻi'], codes: ['haw'] },
  { place: 'New Zealand', names: ['new zealand', 'aotearoa'], codes: ['mi', 'en'] },
  { place: 'Samoa', names: ['samoa'], codes: ['sm'] },
  { place: 'Fiji', names: ['fiji', 'fijian'], codes: ['fj', 'hi'] },
  { place: 'Tonga', names: ['tonga'], codes: ['to'] },
  { place: 'Tuvalu', names: ['tuvalu'], codes: ['tvl'] },
  { place: 'The Marshall Islands', names: ['marshall islands', 'marshallese'], codes: ['mh'] },
  { place: 'Palau', names: ['palau'], codes: ['pau'] },
  { place: 'Guam and the Marianas', names: ['guam', 'chamorro', 'marianas'], codes: ['ch'] },
  { place: 'Papua New Guinea', names: ['papua new guinea'], codes: ['tpi'] },
  { place: 'Vanuatu', names: ['vanuatu'], codes: ['bi'] },
  { place: 'The Solomon Islands', names: ['solomon islands'], codes: ['tpi', 'pis'] },
  { place: 'Kiribati', names: ['kiribati', 'gilbertese'], codes: ['gil'] },
  { place: 'Nauru', names: ['nauru', 'nauruan'], codes: ['nau'] },
  { place: 'Niue', names: ['niue', 'niuean'], codes: ['niu'] },
  { place: 'Tokelau', names: ['tokelau', 'tokelauan'], codes: ['tkl'] },
  { place: 'Rotuma', names: ['rotuma', 'rotuman'], codes: ['rtm'] },
  { place: 'Rapa Nui', names: ['easter island', 'rapa nui'], codes: ['rongorongo'] },

  // ── Africa ──
  { place: 'Nigeria', names: ['nigeria', 'nigerian'], codes: ['yo', 'ig', 'ha', 'bin', 'fon', 'urh', 'ish', 'efi', 'ibb', 'anw', 'tiv', 'ijc', 'kau', 'fuv', 'nup', 'igl', 'idu', 'bom', 'pcm', 'kri'] },
  { place: 'Ghana', names: ['ghana', 'ghanaian'], codes: ['ak', 'ee', 'gaa', 'dag', 'mos'] },
  { place: 'Benin', names: ['benin'], codes: ['fon', 'yo', 'fuv'] },
  { place: 'Togo', names: ['togo'], codes: ['ee', 'fon'] },
  { place: 'Senegal', names: ['senegal'], codes: ['wo', 'fuv', 'mnk'] },
  { place: 'Mali', names: ['mali'], codes: ['bm', 'fuv', 'mnk'] },
  { place: 'Burkina Faso', names: ['burkina faso'], codes: ['mos', 'bm', 'fuv'] },
  { place: 'Niger', names: ['niger'], codes: ['ha', 'fuv', 'kau'] },
  { place: 'Cameroon', names: ['cameroon'], codes: ['fuv', 'ibb'] },
  { place: 'Kenya', names: ['kenya', 'kenyan'], codes: ['sw', 'ki', 'luo'] },
  { place: 'Tanzania', names: ['tanzania'], codes: ['sw', 'luo'] },
  { place: 'Uganda', names: ['uganda'], codes: ['lg', 'sw'] },
  { place: 'Ethiopia', names: ['ethiopia', 'ethiopian'], codes: ['am', 'om', 'ti', 'so'] },
  { place: 'Eritrea', names: ['eritrea'], codes: ['ti', 'ar'] },
  { place: 'Somalia', names: ['somalia', 'somali'], codes: ['so', 'ar'] },
  { place: 'Sudan', names: ['sudan', 'sudanese'], codes: ['ar', 'din'] },
  { place: 'South Sudan', names: ['south sudan'], codes: ['din', 'ar'] },
  { place: 'Egypt', names: ['egypt', 'egyptian'], codes: ['arz', 'ar', 'cop', 'egy'] },
  { place: 'Morocco', names: ['morocco', 'moroccan'], codes: ['ar', 'zgh'] },
  { place: 'Algeria', names: ['algeria', 'algerian'], codes: ['ar', 'zgh'] },
  { place: 'Tunisia', names: ['tunisia'], codes: ['ar'] },
  { place: 'Libya', names: ['libya'], codes: ['ar'] },
  { place: 'South Africa', names: ['south africa', 'south african'], codes: ['zu', 'xh', 'af', 'st', 'tn', 'ts', 've', 'nr', 'ss'] },
  { place: 'Zimbabwe', names: ['zimbabwe'], codes: ['sn', 'nr', 'ny'] },
  { place: 'Zambia', names: ['zambia'], codes: ['bem', 'ny'] },
  { place: 'Malawi', names: ['malawi'], codes: ['ny'] },
  { place: 'Botswana', names: ['botswana'], codes: ['tn', 'nr'] },
  { place: 'Namibia', names: ['namibia'], codes: ['af'] },
  { place: 'Eswatini', names: ['eswatini', 'swaziland', 'swazi'], codes: ['ss'] },
  { place: 'Lesotho', names: ['lesotho'], codes: ['st'] },
  { place: 'Madagascar', names: ['madagascar'], codes: ['mg'] },
  { place: 'Rwanda', names: ['rwanda'], codes: ['rw', 'sw'] },
  { place: 'The Congo', names: ['congo'], codes: ['ln', 'sw', 'lg'] },
  { place: 'Angola', names: ['angola'], codes: ['pt', 'ln'] },
  { place: 'Mozambique', names: ['mozambique'], codes: ['pt', 'sn', 'ny'] },

  // ── The Americas ──
  { place: 'Mexico', names: ['mexico', 'mexican'], codes: ['es', 'nah', 'yua'] },
  { place: 'Guatemala', names: ['guatemala'], codes: ['es', 'quc'] },
  { place: 'Cuba', names: ['cuba', 'cuban'], codes: ['es'] },
  { place: 'The Dominican Republic', names: ['dominican republic'], codes: ['es'] },
  { place: 'Puerto Rico', names: ['puerto rico'], codes: ['es'] },
  { place: 'Haiti', names: ['haiti', 'haitian'], codes: ['ht', 'fr'] },
  { place: 'Jamaica', names: ['jamaica', 'jamaican'], codes: ['jam', 'en'] },
  { place: 'Colombia', names: ['colombia', 'colombian'], codes: ['es-CO', 'es'] },
  { place: 'Venezuela', names: ['venezuela'], codes: ['es'] },
  { place: 'Ecuador', names: ['ecuador'], codes: ['es', 'qu'] },
  { place: 'Peru', names: ['peru', 'peruvian'], codes: ['es', 'qu', 'ay'] },
  { place: 'Bolivia', names: ['bolivia'], codes: ['es', 'qu', 'ay', 'gn'] },
  { place: 'Chile', names: ['chile', 'chilean', 'chileno', 'chilena'], codes: ['es', 'arn'] },
  { place: 'Argentina', names: ['argentina', 'argentinian'], codes: ['es', 'gn'] },
  { place: 'Paraguay', names: ['paraguay'], codes: ['es', 'gn'] },
  { place: 'Uruguay', names: ['uruguay'], codes: ['es'] },
  { place: 'Brazil', names: ['brazil', 'brazilian', 'brasil'], codes: ['pt', 'gn'] },
  { place: 'Suriname', names: ['suriname'], codes: ['nl', 'srn'] },
  { place: 'Curaçao, Aruba and Bonaire', names: ['curacao', 'curaçao', 'aruba', 'bonaire'], codes: ['pap', 'nl'] },
  { place: 'Canada', names: ['canada', 'canadian'], codes: ['en', 'fr', 'cr', 'iu', 'ojb', 'moh'] },
  { place: 'The United States', names: ['united states', 'usa', 'american', 'america'], codes: ['en', 'nv', 'lkt', 'ojb', 'hop', 'apw', 'chr', 'es'] },
  { place: 'Alaska', names: ['alaska'], codes: ['iu', 'apw'] },
  { place: 'The Navajo Nation', names: ['navajo nation', 'dine', 'diné'], codes: ['nv'] },
  { place: 'Lakota country', names: ['lakota country', 'pine ridge'], codes: ['lkt'] },

  // ── The ancient world, which a reader also types ──
  { place: 'Babylon', names: ['babylon', 'babylonian', 'babylonia'], codes: ['bab', 'akk'] },
  { place: 'Sumer', names: ['sumer', 'sumerian', 'uruk'], codes: ['sux', 'annunaki'] },
  { place: 'Akkad and Assyria', names: ['akkad', 'akkadian', 'assyria', 'assyrian'], codes: ['akk'] },
  { place: 'Rome', names: ['rome', 'roman', 'latium'], codes: ['la'] },
  // Brian, 3 December: "the Dead Sea scrolls what language was that". Aramaic, Hebrew, and a
  // little Greek — so the reader who types the place the scrolls were found in is handed
  // exactly those three, which is the honest answer to the question he actually asked.
  { place: 'Qumran and the Dead Sea', names: ['qumran', 'dead sea', 'dead sea scrolls'], codes: ['arc', 'he', 'grc'] },
  { place: 'Anatolia', names: ['anatolia', 'hittite', 'hittites'], codes: ['hit'] },
  { place: 'Phoenicia', names: ['phoenicia', 'phoenician', 'carthage', 'carthaginian'], codes: ['phn'] },
  { place: 'The Maya lands', names: ['maya', 'mayan', 'yucatan', 'yucatán'], codes: ['yua', 'quc'] },
  { place: 'The Aztec world', names: ['aztec', 'aztecs', 'mexica'], codes: ['nah'] },
  { place: 'The Inca world', names: ['inca', 'incas', 'tawantinsuyu'], codes: ['qu'] },
  { place: 'The Mapuche lands', names: ['mapuche', 'araucania'], codes: ['arn'] },
  { place: 'Scandinavia in the sagas', names: ['norse', 'viking', 'vikings'], codes: ['non', 'is', 'no', 'da', 'sv'] },
];

// Accents off, case off — the same rule the tongues themselves are matched by, so "Chile",
// "chile" and "Chilena" are one answer.
function fold(text) {
  return String(text || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

// What places answer to what was typed. Three letters is the floor: below that, "in" and "an"
// would answer for half the world, which is noise rather than an answer.
export function findPlaces(typed, limit = 3) {
  const q = fold(typed);
  if (q.length < 3) return [];
  const hits = PLACES.filter((entry) =>
    entry.names.some((name) => {
      const n = fold(name);
      return n === q || (n.length >= 4 && (n.startsWith(q) || q.startsWith(n)));
    })
  );
  return hits.slice(0, limit);
}