import React from 'react';
import HeroPlate from '@/components/roadrunner/front/HeroPlate';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE FRONT DOOR IS A PAINTING NOW, NOT A DIAGRAM ─────────────────────────
// Brian, 29 December: "the front door isn't coolasfuck us brio".
//
// He was right, and the reason was worth writing down: what stood here was a linocut built
// out of rectangles in code — a blue field, eight bars, a black mass, and the words cut off
// at the foot. Every shape in it was a shape I could type. A drawing made of numbers is a
// diagram of a lorry, and a diagram cannot have brio however carefully its bars are spaced,
// because brio is the thing that only arrives when somebody's hand is in it: the broken edge,
// the load of paint in the wrong place, the sky that is doing something nobody planned.
//
// So it is a painting. A flat-fronted unit on a dead-straight road at last light, the trailer
// behind it, the driver small at the coupling with one hand on the air line — the machine
// enormous, the man the size he actually is. Dust in the air, poles going to nothing, and a
// horizon far enough away that the road reads as a place rather than a backdrop. The scale is
// the argument: this is the planet of transportation, and it is bigger than the cab.
//
// The plate it hangs on is full bleed to the glass and the works plate sits underneath, so
// nothing frames the picture into a postcard. Everything below the door is untouched.
const ART = 'https://media.base44.com/images/public/6889f31e76713b9cd47e043c/bd97b9a0e41272098c61a5256ee506fc_generated_image.png';

export default function FrontPainting() {
  const { t } = useRoadrunnerLanguage();

  return (
    <HeroPlate
      src={ART}
      medium="oil on linen"
      alt={t('An oil painting: a flat-fronted unit coupled to a tall trailer on a dead-straight road at last light, one man standing small at the coupling, poles running to the horizon.')}
    />
  );
}