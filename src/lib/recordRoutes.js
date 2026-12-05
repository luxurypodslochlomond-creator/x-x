// Navigation metadata only. These names do not add, remove or redirect routes.
const ALIASES = {
  '/record': '/TogetherChangeClimate',
  '/record/terms': '/ClimateTerms', '/record/privacy': '/ClimatePrivacy',
  '/wire': '/ClimateWire', '/thewire': '/ClimateWire',
  '/thewire/method': '/ClimateMethod', '/thewire/cartoons': '/ClimateCartoons',
  '/thewire/search': '/ClimateSearch',
  '/wall': '/ClimateCartoons', '/thewall': '/ClimateCartoons',
  '/cartoons': '/ClimateCartoons', '/thecartoons': '/ClimateCartoons',
  '/music': '/ClimateMusic', '/themusic': '/ClimateMusic',
  '/method': '/ClimateMethod', '/themethod': '/ClimateMethod',
  '/search': '/ClimateSearch', '/thesearch': '/ClimateSearch',
  '/guide': '/ClimateGuide', '/theguide': '/ClimateGuide',
  '/seals': '/ClimateSeals', '/theseals': '/ClimateSeals',
  '/roll': '/ClimateRoll', '/theroll': '/ClimateRoll',
  '/founder': '/ClimateFounder', '/thefounder': '/ClimateFounder',
  '/ledger': '/ClimateLedger', '/brief': '/ClimateBrief',
  '/work': '/WhatWeBuilt', '/review': '/ClimateForReview', '/check': '/ClimateForReview',
  '/workshop': '/ClimateWorkshop', '/answers': '/ClimateWorkshopAnswers',
  '/fellows': '/ClimateFellows', '/witness': '/ClimateFellows', '/support': '/ClimateSupport',
  '/print': '/ClimateCartoons/Print', '/thread': '/ClimateCartoons/Thread',
  '/present': '/ClimateCartoons/Present', '/francis': '/ClimateCartoons/Francis',
  '/caib': '/ClimateCartoons/CAIB', '/paid': '/ClimateCartoons/Paid',
  '/worth': '/ClimateCartoons/Paid', '/answered': '/ClimateCartoons/Answered',
  '/whatthisis': '/ClimateCartoons/WhatThisIs',
  '/baseone': '/ClimateCartoons/BaseOne', '/host': '/ClimateHost',
  '/hands': '/ClimateCartoonHands', '/add': '/ClimateAdding',
  '/play': '/ClimateGame', '/x=x': '/XEqualsX',
  '/custodianroom': '/ClimateKeeperRoom', '/walllinks': '/ClimateKeeperRoom',
};

const ENTRY_PREFIXES = {
  '/wire/': '/ClimateWireShort/', '/e/': '/ClimateEntryShort/',
  '/w/': '/ClimateCartoonShort/', '/hand/': '/ClimateCartoonHand/',
  '/help/': '/ClimateHelpShort/',
};
const RECORD_PATH = /^\/(?:Climate[^/]*|AdminClimate[^/]*|TogetherChangeClimate|XEqualsX(?:Notes)?|WhatWeBuilt|ExtractionProofCovenant|OpenSourceDeclaration|Studio)(?:\/|$)/i;
const STANDALONE = /^\/(?:ClimateCartoons\/(?:Sheet|Francis|Exhibition)|ClimateCartoonShort|ClimateCartoonHands|ClimateCartoonHand|ClimateHelpShort)(?:\/|$)/i;

export function resolveRecordPath(pathname) {
  const path = pathname.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
  const key = path.toLowerCase();
  if (ALIASES[key]) return ALIASES[key];
  for (const [prefix, destination] of Object.entries(ENTRY_PREFIXES)) {
    if (key.startsWith(prefix)) return destination + path.slice(prefix.length);
  }
  return path;
}

export function isRecordPath(pathname) {
  return RECORD_PATH.test(resolveRecordPath(pathname));
}

export function usesRecordLayout(pathname) {
  const path = resolveRecordPath(pathname);
  return RECORD_PATH.test(path) && !STANDALONE.test(path);
}