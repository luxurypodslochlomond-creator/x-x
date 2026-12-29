import React from 'react';
import HeroPlate from '@/components/roadrunner/front/HeroPlate';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── WHY THE LAST ONE DID NOT LAND, AND WHY THIS IS THE NIGHT ────────────────
// Brian, 29 December: "why painting still not landing for future of transportation coolasfuck".
//
// The fault was not the drawing. It was the hour. A flat-fronted unit at last light, on a
// road running to a hazy horizon, is a picture about where lorries have been — every album
// cover, every calendar in a waiting room, every "our heritage since 1974" wall in a
// transport office is that exact picture. It is a lovely painting and it is a nostalgia
// painting, and nostalgia is the opposite of the future of transportation. Two things were
// arguing inside one frame: a 19th-century medium, and a brief about what comes next.
//
// The future of transportation does not look like an oil painting of a diesel lorry. It looks
// like *light doing the work*: a machine lit from inside, a corridor cut through rain, an
// empty road that belongs to nobody, a man small behind glass at 2 a.m. while the country he
// is crossing sleeps. Night is where haulage is genuinely ahead of everything else — nothing
// on land moves goods through the dark like it does — and night is also the only hour that
// has no nostalgia in it at all, because there is nothing behind you to be sentimental about.
//
// So the same machine, painted again, at the hour that is actually the future: the lamps are
// the only colour in the frame, the wet road returns them, and the scale is the argument. No
// lettering, no badge, no engine size — see roadrunnerPainting.js for why that rule exists.
//
// And the plate underneath now says what the picture is rather than what it is not: it is a
// night study, not "oil on linen". The old line claimed a medium this was not painted in, and
// a record that corrects other people's citations cannot leave a false one on its own wall.
const ART = 'https://media.base44.com/images/public/6889f31e76713b9cd47e043c/cf1eddb1684c5779b31415d34b733bfa_generated_image.png';

export default function FrontPainting() {
  const { t } = useRoadrunnerLanguage();

  return (
    <HeroPlate
      src={ART}
      number="RR 002"
      medium="night study"
      alt={t('A night study: a flat-fronted unit coupled to a tall trailer on an empty motorway, its headlamps cutting a corridor through drizzle, amber markers running the length of the trailer, one man small behind the lit windscreen, the wet road returning the lamps.')}
    />
  );
}