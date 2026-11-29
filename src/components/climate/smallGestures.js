// Janine's five gestures. Each has a usable first step, not an empty search.
export const GESTURE_STEPS = [
  {
    slug: 'repairing-knitwear', label: 'Repairing a sweater / cardigan',
    start: 'Keep one favourite jumper in use.',
    step: 'Choose one small hole or loose seam. Find the matching knitwear mend in the guide, and use a needle and suitable thread or yarn you already have if possible.',
    source: 'Repair What You Wear', guide: 'Watch the knitwear mends',
    href: 'https://repairwhatyouwear.com/knitwear-mends/',
  },
  {
    slug: 'buying-less', label: 'Buying less',
    start: 'Use what is already here.',
    step: 'Before buying one new thing, check whether something you own will do the job. If not, consider borrowing, repairing or buying second-hand.',
    source: 'United Nations · ActNow', guide: 'Read the reduce, reuse and repair guidance',
    href: 'https://www.un.org/en/actnow/ten-actions',
  },
  {
    slug: 'walking', label: 'Walking',
    start: 'Try one short journey without the car.',
    step: 'Choose a familiar short trip you would otherwise drive. Walk it if the route is safe and accessible for you. If walking is not an option, choose another gesture.',
    source: 'United Nations · ActNow', guide: 'Read the transport guide',
    href: 'https://www.un.org/en/actnow/transport',
  },
  {
    slug: 'mass-transportation', label: 'Using mass transportation',
    start: 'Find the bus or train for one journey.',
    step: 'Check your local operator’s route, fare, timetable and accessibility for a journey you already make. Try it instead of driving when it is practical and affordable.',
    source: 'United Nations · ActNow', guide: 'Read the public transport guidance',
    href: 'https://www.un.org/en/actnow/transport',
  },
  {
    slug: 'not-wasting-food', label: 'Not wasting food',
    start: 'Plan the next meal around what needs using.',
    step: 'Check your fridge and cupboards before shopping. Choose food that needs using for your next meal, follow use-by dates and storage instructions, and buy only what you need.',
    source: 'WRAP · Love Food Hate Waste', guide: 'Find food storage and leftover guidance',
    href: 'https://www.lovefoodhatewaste.com/',
  },
].map((gesture) => ({ ...gesture, to: `/TogetherChangeClimate#gesture-${gesture.slug}` }));

export const GESTURES = GESTURE_STEPS.map(({ label }) => label);