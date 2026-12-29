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
// ── THE THIRD PASS: AMBER, RED, AND WHEELS THAT ARE OURS ────────────────────
// Brian, 29 December: "lights should be amber… custom wheels… inside cabin should be that red
// we used before… and not make us look like fannies."
//
// Amber is not a mood, it is the product's own ink — the whole book is set in it, so the
// machine on the front door now burns the same colour the invoices do: five on the visor, a
// row across the panel, a line down both flanks, the rear clusters. The headlamps throw a pale
// amber corridor instead of cold white, because a cold white beam in a warm book is the one
// thing in the frame that looks borrowed.
//
// The cab is lit signal red — the record's own red, #CC2D2A, the one measured off the sleeve
// and used everywhere else on the platform. A driver's silhouette against red at two in the
// morning is the most honest picture of the job there is, and it is the only warm thing in the
// frame that is not a lamp.
//
// The wheels are bespoke heavy-truck forgings: deep dish, multi-spoke face, machined edges,
// thick industrial sidewalls, lug nuts showing. Written down here because it has gone wrong
// before — an earlier pass put car-style wheels on a tractor unit and a driver spotted it in
// one look, which is the sort of detail that makes the whole book look like it was drawn by
// somebody who has never been near a yard. A wheel is the first thing a man checks.
const ART = 'https://media.base44.com/images/public/6889f31e76713b9cd47e043c/53cadbd0f0021e0cf8ee730ec353f0c3_generated_image.png';

export default function FrontPainting() {
  const { t } = useRoadrunnerLanguage();

  return (
    <HeroPlate
      src={ART}
      number="RR 003"
      medium="night study"
      alt={t('A night study: a flat-fronted unit coupled to a tall trailer on an empty motorway, every lamp on it burning amber, the cab lit signal red with the driver a dark shape behind the glass, the wet road returning amber and red, bespoke deep-dish forged alloy wheels beneath it.')}
    />
  );
}