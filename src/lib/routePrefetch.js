import { resolveRecordPath } from '@/lib/recordRoutes';

// Load a destination on a deliberate press or keyboard focus, never by sweeping
// across links or importing every room while the current page is still opening.
// Each entry is a lazy chunk App.jsx already loads on navigation — nothing is
// fetched twice, and a page listed here that turns out to be eager is a no-op.

// key = lowercased route name (first path segment)
const HUBS = {
  // products
  zapp: () => import('@/pages/Zapp'),
  petsounds51: () => import('@/pages/PetSounds51'),
  cb51: () => import('@/pages/CB51'),
  buzzstop: () => import('@/pages/BuzzStop'),
  buzztrip: () => import('@/pages/BuzzTrip'),
  trackt: () => import('@/pages/Trackt'),
  tracktdashboard: () => import('@/pages/TracktDashboard'),
  prof51: () => import('@/pages/Prof51'),

  // free healing & tools
  frequencychamber: () => import('@/pages/FrequencyChamber'),
  chakra51: () => import('@/pages/Chakra51'),
  universal51: () => import('@/pages/Universal51'),
  healingdashboard: () => import('@/pages/HealingDashboard'),
  shed51: () => import('@/pages/Shed51'),
  realitycheck: () => import('@/pages/RealityCheck'),

  // learn51
  magic51: () => import('@/pages/Magic51'),
  learn51: () => import('@/pages/Magic51'),
  learn: () => import('@/pages/Magic51'),
  literacy51: () => import('@/pages/Literacy51'),
  lifeskills51: () => import('@/pages/LifeSkills51'),
  georgiemaths: () => import('@/pages/GeorgieMaths'),
  lennoxmaths: () => import('@/pages/LennoxMaths'),
  readingsupport: () => import('@/pages/ReadingSupport'),
  youngwarriors: () => import('@/pages/YoungWarriors'),
  askmeanything: () => import('@/pages/AskMeAnything'),

  // platform
  welcome: () => import('@/pages/Welcome'),
  platform: () => import('@/pages/Platform'),
  aletheia: () => import('@/pages/Aletheia'),

  // Together We Can Change Climate
  togetherchangeclimate: () => import('@/pages/TogetherChangeClimate'),
  climateplatform: () => import('@/pages/TogetherChangeClimate'),
  climatedetail: () => import('@/pages/ClimateDetail'),
  climatemap: () => import('@/pages/ClimateMapPage'),
  climateimpact: () => import('@/pages/ClimateImpact'),
  climatefounder: () => import('@/pages/ClimateFounder'),
  climatesupport: () => import('@/pages/ClimateSupport'),
  climatebrief: () => import('@/pages/ClimateBrief'),
  climateterms: () => import('@/pages/ClimateTerms'),
  climateprivacy: () => import('@/pages/ClimatePrivacy'),
  // The rest of the record's own doors. Without these, moving Record → Wire → an entry
  // → Method → Music waited on a chunk while the doors either side of them were already
  // in hand — the record felt fast in some places and slow in others for no reason a
  // reader could see.
  climatewire: () => import('@/pages/ClimateWire'),
  climatewireentry: () => import('@/pages/ClimateWireEntry'),
  climatewireshort: () => import('@/pages/ClimateWireShort'),
  climateentryshort: () => import('@/pages/ClimateEntryShort'),
  climatecartoonshort: () => import('@/pages/ClimateCartoonShort'),
  climatecartoonhands: () => import('@/pages/ClimateCartoonHands'),
  climatecartoonhand: () => import('@/pages/ClimateCartoonHand'),
  climatehelpshort: () => import('@/pages/ClimateHelpShort'),
  climateadding: () => import('@/pages/ClimateAdding'),
  climategame: () => import('@/pages/ClimateGame'),
  climateforreview: () => import('@/pages/ClimateForReview'),
  climateledger: () => import('@/pages/ClimateLedger'),
  climateworkshop: () => import('@/pages/ClimateWorkshop'),
  climateworkshopanswers: () => import('@/pages/ClimateWorkshopAnswers'),
  whatwebuilt: () => import('@/pages/WhatWeBuilt'),
  climatemethod: () => import('@/pages/ClimateMethod'),
  climatesearch: () => import('@/pages/ClimateSearch'),
  climateguide: () => import('@/pages/ClimateGuide'),
  climatemusic: () => import('@/pages/ClimateMusic'),
  climatehost: () => import('@/pages/ClimateHost'),
  climatereachplace: () => import('@/pages/ClimateReachPlace'),
  // Three doors on the contents sheet were still cold when tapped — the fingerprints,
  // the corrections and the volunteers — and the keeper's room is cold for the one person
  // who opens it while a queue is waiting on her. A door that has to think before it opens
  // is the same door twice, so they are warmed like every other: on the touch, not before.
  climateseals: () => import('@/pages/ClimateSeals'),
  // The room of drawings and the roll of people who check the record were the two doors on
  // the record's own rail with nothing behind them in this list, so both were cold on every
  // tap — including BASE 1, which lives under /ClimateCartoons and shares this key.
  climatecartoons: () => import('@/pages/ClimateCartoons'),
  'climatecartoons/baseone': () => import('@/pages/ClimateCartoonsBaseOne'),
  'climatecartoons/sheet': () => import('@/pages/ClimateCartoonSheet'),
  'climatecartoons/artist': () => import('@/pages/ClimateCartoonArtist'),
  'climatecartoons/francis': () => import('@/pages/ClimateCartoonFrancis'),
  'climatecartoons/whatthisis': () => import('@/pages/ClimateCartoonsWhatThisIs'),
  'climatecartoons/caib': () => import('@/pages/ClimateCartoonsCAIB'),
  'climatecartoons/paid': () => import('@/pages/ClimateCartoonsPaid'),
  'climatecartoons/answered': () => import('@/pages/ClimateCartoonsAnswered'),
  'climatecartoons/share': () => import('@/pages/ClimateCartoonsShare'),
  'climatecartoons/print': () => import('@/pages/ClimateCartoonPrint'),
  'climatecartoons/exhibition': () => import('@/pages/ClimateCartoonExhibition'),
  'climatecartoons/thread': () => import('@/pages/ClimateCartoonsThread'),
  'climatecartoons/present': () => import('@/pages/ClimateCartoonPresent'),
  climateroll: () => import('@/pages/ClimateRoll'),
  climatecorrections: () => import('@/pages/ClimateCorrections'),
  climatefellows: () => import('@/pages/ClimateFellows'),
  climatekeeperroom: () => import('@/pages/ClimateKeeperRoom'),
  xequalsx: () => import('@/pages/XEqualsX'),
  extractionproofcovenant: () => import('@/pages/ExtractionProofCovenant'),
  uf51token: () => import('@/pages/UF51Token'),
  uf51threadjournal: () => import('@/pages/UF51ThreadJournal'),

  // Roadrunner destinations warm only on a deliberate press or focus.
  roadrunner: () => import('@/pages/RoadrunnerFront'),
  'roadrunner/jobs': () => import('@/pages/RoadrunnerJobs'),
  'roadrunner/book': () => import('@/pages/AdminRoadrunnerInvoices'),
  'roadrunner/trucks': () => import('@/pages/RoadrunnerTrucks'),
  'roadrunner/readings': () => import('@/pages/RoadrunnerReadings'),
  'roadrunner/digestion': () => import('@/pages/RoadrunnerDigestion'),
  'roadrunner/crossing': () => import('@/pages/RoadrunnerCrossing'),
  // The yard was the one door on the rail with nothing behind it in this list, so it was cold
  // on every tap even while its neighbours were already in hand.
  'roadrunner/yard': () => import('@/pages/RoadrunnerYard'),
  'roadrunner/what-it-costs': () => import('@/pages/RoadrunnerWord'),
  roadrunnerarchive: () => import('@/pages/RoadrunnerArchive'),
  roadrunnerterms: () => import('@/pages/RoadrunnerTerms'),
  adminroadrunnerinvoices: () => import('@/pages/AdminRoadrunnerInvoices'),
  digest: () => import('@/pages/RoadrunnerDigestion'),
  crossing: () => import('@/pages/RoadrunnerCrossing'),

  // SORTED — its own shell, its own doors
  sorted: () => import('@/pages/SortedHome'),
  sortedabout: () => import('@/pages/SortedAbout'),
  sortedfaq: () => import('@/pages/SortedFAQ'),
  sortedfororgs: () => import('@/pages/SortedForOrgs'),
  sortedglobalaccess: () => import('@/pages/SortedGlobalAccess'),
};

const started = new Set();

export function prefetchPath(pathname) {
  const parts = resolveRecordPath(pathname).toLowerCase().split('/').filter(Boolean);
  // A BASE 1 visit must fetch BASE 1, not the entire unrelated Wall page.
  const name = ['climatecartoons', 'roadrunner'].includes(parts[0]) && parts[1] ? parts.slice(0, 2).join('/') : parts[0];
  if (!name || started.has(name)) return;
  const load = HUBS[name];
  if (!load) return;
  started.add(name);
  load().catch(() => {
    // A failed prefetch is invisible — navigation will simply load it normally.
    started.delete(name);
  });
}

// No background room sweep: an idle import still downloads and executes a room
// and its dependencies. Only prefetchPath's deliberate callers start that work.