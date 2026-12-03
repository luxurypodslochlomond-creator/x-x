// Janine's five gestures. Each has a usable first step, not an empty search.
//
// Brian, 1 December: "small gestures look old clingy text don't think kids or adults will
// want to use it needs to be coolasfuck."
//
// He was right and the reason was the voice, not the content. Every step had been written in
// the language of a leaflet — "Choose what is possible for you", "consider borrowing",
// "check whether something you own will do the job". Nobody has ever read a sentence like
// that and then gone and mended a jumper. The facts and the sources are unchanged: the same
// five gestures from the same list, pointing at the same pages. Only the way it speaks has
// changed — one line to catch somebody, one short paragraph to tell them the first move, and
// the honesty kept where it matters (if walking is not possible for you, that is not a
// failure; take another one).
//
// ── THIRD PASS, 3 DECEMBER: EVERY ONE OF THEM NOW SAYS WHY ─────────────────────
// Brian: "smallest gestures not feel like us coolasfuck bro, for all right reasons — food
// rarely goes off — need coolasfuck language for tight reasons, zero bullshit."
//
// He put his finger on the weakest line on the page. "Eat what is going off" was asking a
// reader to eat something they had already decided was bad, which almost nobody will do, and
// it was also not the truth: most of the food a household throws away never went off at all.
// It was bought to be eaten, pushed to the back of a shelf and forgotten. So the gesture says
// that instead, and it says the one thing about dates that is actually true — a best-before is
// a guess at quality, a use-by is about safety — because a record that shortens a fact to make
// a nicer line has started lying to be liked.
//
// The other four carry their reason too. Not a slogan and not a statistic: the one sentence
// that makes the step worth taking. If the reason is thin, the gesture does not belong here.
export const GESTURE_STEPS = [
  {
    slug: 'repairing-knitwear',
    label: 'Mend one thing',
    start: 'Pick the thing you keep meaning to fix.',
    step: 'One hole, one seam, ten minutes. A needle and whatever thread you already have will do, and so will a shoe, a bike puncture or a cracked phone case. It does not have to be invisible. The materials were paid for the day it was made; a repair is the only thing you can buy that costs nothing to make.',
    source: 'Repair What You Wear',
    guide: 'Watch the mends',
    href: 'https://repairwhatyouwear.com/knitwear-mends/',
  },
  {
    slug: 'buying-less',
    label: 'Use what you have',
    start: 'Before you buy it, look for it.',
    step: 'Check the cupboard, the drawer, the back of the wardrobe first. If it is not there, borrow it, mend it, or find it second-hand. The one already in your house is the only one nobody had to make again for you.',
    source: 'United Nations · ActNow',
    guide: 'The ten actions',
    href: 'https://www.un.org/en/actnow/ten-actions',
  },
  {
    slug: 'walking',
    label: 'Walk one trip',
    start: 'One journey you would have driven.',
    step: 'Pick a short trip you make every week and walk it. If walking is not possible for you, take another one from this list — that is not a failure. A short trip is the one a car is worst at: the engine never warms up, so it burns most per mile on exactly the journeys your legs were for.',
    source: 'United Nations · ActNow',
    guide: 'The transport guidance',
    href: 'https://www.un.org/en/actnow/transport',
  },
  {
    slug: 'mass-transportation',
    label: 'Take the bus once',
    start: 'One journey on a bus or a train.',
    step: 'Look up the route, the fare and the step-free access for a trip you already make. Then take it, once. The bus runs whether or not you are on it — so the seat you take costs the road nothing it was not already spending.',
    source: 'United Nations · ActNow',
    guide: 'The public transport guidance',
    href: 'https://www.un.org/en/actnow/transport',
  },
  {
    slug: 'not-wasting-food',
    label: 'Cook what you forgot',
    start: 'The thing at the back of the fridge.',
    step: 'Look in the fridge before you shop, then build the next meal around whatever has been in there longest. Most of what a household bins never went off — it was bought to be eaten, pushed out of sight, and forgotten. A best-before date is a guess at how good something still tastes; a use-by date is the one that is about safety.',
    source: 'WRAP · Love Food Hate Waste',
    guide: 'Storage and leftovers',
    href: 'https://www.lovefoodhatewaste.com/',
  },
  // ── THE ONE THAT IS EDUCATION ────────────────────────────────────────────────
  // Brian, 1 December: "education coolasfuck stuff linked to this." The five above are
  // Janine's list and they are northern — a wardrobe, a fridge, a bus. A child in Lagos,
  // Jakarta or Kabul reads them and knows they were not written for her. This sixth one is
  // the record's own, and it works in every country on earth because it needs nothing but a
  // person to tell: play the game, then teach somebody the rule.
  //
  // It carries no outside source, and that is not laziness — it is the one gesture whose
  // source is this record. Inventing a link for a gesture we cannot source would put the
  // first lie on the record, which is the one thing it cannot survive.
  // ── THE ONE THAT IS ALREADY IN YOUR POCKET ──────────────────────────────────
  // Brian, 3 December, with a screenshot of his own battery page: "you think a small gesture
  // could be low power mode too but need to make sure zero bullshit".
  //
  // He is right, and it passes the same test the sixth one passes: it needs nothing, it works
  // in every country, and a child can do it. It is the one switch on a phone that makes the
  // machine do LESS rather than more, which is why it belongs on a record that refuses to
  // sell anybody anything.
  //
  // Zero bullshit is the reason it carries no link. Every other gesture points at a page
  // somebody else keeps, and the one honest source for this is the phone's own settings
  // screen — so it names that and links nowhere, rather than inventing a support address
  // that might 404 in a year. And the step says out loud that a phone is a tiny load: a
  // gesture that oversells itself is the first lie on the record.
  {
    slug: 'low-power-mode',
    label: 'Turn the phone down',
    start: 'One switch that is already on your phone.',
    step: 'Open Settings, then Battery, and turn on Low Power Mode on an iPhone or Battery Saver on an Android. The phone stops fetching mail in the background, downloading updates it does not need and lighting up for every notification, and it lasts longer between charges. It is a small thing and it is called a small gesture on purpose — a phone is a tiny load. But it is one switch that makes the machine do less instead of more, and almost nothing sold to you does that.',
    source: 'Your phone · Settings, then Battery',
  },
  {
    slug: 'teach-it-once',
    label: 'Teach it once',
    start: 'One person, one true thing.',
    step: 'Play the three doors, then teach somebody the rule: everything on this record is a problem, a fix, or something you can do. A fact told to one person travels further than a page nobody opens.',
    source: 'This record · Three doors',
    guide: 'Open the game',
    href: '/play',
  },
].map((gesture) => ({ ...gesture, to: `/TogetherChangeClimate#gesture-${gesture.slug}` }));

export const GESTURES = GESTURE_STEPS.map(({ label }) => label);