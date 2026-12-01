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
export const GESTURE_STEPS = [
  {
    slug: 'repairing-knitwear',
    label: 'Mend a sweater',
    start: 'Pick the hole you keep ignoring.',
    step: 'One hole, one seam, ten minutes. A needle and whatever yarn or thread you already have will do. It does not have to be invisible.',
    source: 'Repair What You Wear',
    guide: 'Watch the mends',
    href: 'https://repairwhatyouwear.com/knitwear-mends/',
  },
  {
    slug: 'buying-less',
    label: 'Buy one thing less',
    start: 'Before you buy it, look for it.',
    step: 'Check the cupboard, the drawer, the back of the wardrobe first. If it is not there, borrow it, mend it, or find it second-hand.',
    source: 'United Nations · ActNow',
    guide: 'The ten actions',
    href: 'https://www.un.org/en/actnow/ten-actions',
  },
  {
    slug: 'walking',
    label: 'Walk one trip',
    start: 'One journey you would have driven.',
    step: 'Pick a short trip you make every week and walk it. If walking is not possible for you, take another one from this list — that is not a failure.',
    source: 'United Nations · ActNow',
    guide: 'The transport guidance',
    href: 'https://www.un.org/en/actnow/transport',
  },
  {
    slug: 'mass-transportation',
    label: 'Take the bus once',
    start: 'One journey on a bus or a train.',
    step: 'Look up the route, the fare and the step-free access for a trip you already make. Then take it, once.',
    source: 'United Nations · ActNow',
    guide: 'The public transport guidance',
    href: 'https://www.un.org/en/actnow/transport',
  },
  {
    slug: 'not-wasting-food',
    label: 'Eat what is going off',
    start: 'Cook the thing that is nearly done.',
    step: 'Look in the fridge before you shop, and build the next meal around whatever is closest to its date.',
    source: 'WRAP · Love Food Hate Waste',
    guide: 'Storage and leftovers',
    href: 'https://www.lovefoodhatewaste.com/',
  },
].map((gesture) => ({ ...gesture, to: `/TogetherChangeClimate#gesture-${gesture.slug}` }));

export const GESTURES = GESTURE_STEPS.map(({ label }) => label);