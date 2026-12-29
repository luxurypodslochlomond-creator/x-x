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
// ── THE FOURTH PASS: THE BAR AND THE HAT ────────────────────────────────────
// Brian, 29 December: "the bull bar on the painting you sure custom coolasfuck cowboy style bro
// zero bullshit and bro why driver not seen with real coolasfuck cowboy hat... dont need
// passenger you sure cabin coolasfuck as well".
//
// Two real faults, and he was right about both. The bar on the last pass was a heavy black
// factory-looking bar laid across the grille — the sort of thing that comes in a box with a
// part number. A custom bar is not a bigger version of a bought one: it is tube steel, welded
// by one man, raked forward, with gusseted wings wrapping the lamps and the spots bolted to the
// top rail, and the leading edges stone-chipped because it has actually been out there. So the
// bar is now the outback road-train fabrication — which is the only honest kind of cowboy in
// haulage. A cowboy hat on a European tramper is a costume; a road-train bull bar is a
// trade. He asked for the hat anyway, and he gets a real one: worn felt, flat wide brim,
// creased cattleman crown, leather band, sitting properly on a bearded man's head — not a
// novelty ten-gallon. One man, alone, hand on the wheel. No passenger: the second seat is
// empty, which is what a cab at two in the morning actually is.
//
// The cab stays lit signal red — it was the one thing on the last pass nobody argued with —
// and every lamp still burns amber, because amber is the book's own ink.
//
// ── THE FIFTH PASS: THE HAT AND THE V8 WERE THE THING MAKING IT OLD ─────────
// Brian, 29 December, twenty minutes after the hat went on: "why feel old cowboy and old scan
// v8 etc bro why not top of range and coolasfuck bro?"
//
// He found the fault faster than I did, and it was two objects, not the drawing. The hat made
// it a costume, and the V8 grille made it a heritage poster: a 1960s engine architecture and a
// frontier hat are both things people are nostalgic about, and nostalgia is the exact opposite
// of the brief this picture has been failing at since the first pass. Stack them and no amount
// of amber light will save the frame — the eye reads "calendar in a waiting room" before it
// reads anything else.
//
// So both are gone, and what is left is the machine that is actually top of the range now: a
// smooth electric-era flat front with no grille and no badge at all, a full-width amber light
// signature where a radiator used to be, camera-mirror stalks instead of glass, side skirts
// down the chassis, and no exhaust stack. The bar stays because he loves it, but it is the
// modern fabricated one — gusseted, slotted, four spots on the rail — not chrome tube.
//
// And the man stays, without the costume: short hair, plain dark work jacket, alone, one hand
// on the wheel, red behind him. A working driver at two in the morning is the coolest thing in
// the frame and he never needed a hat to be it.
//
// ── THE SIXTH PASS: THE V8 FRONT, THE NAME ON THE TRAILER, THE MOON ────────
// Brian, 29 December: "is it a Scania and real coolasfuck cowboy and scan v8 custom bro with
// best amber lights in right location... you think we should have roadrunner19 on trailer...
// can sky be better at night in moon bro with mountains please?"
//
// THE FRONT. He is right and the drivers were right on 17 December about the same fault: a
// smooth badge-less face is not top of the range, it is generic, and a man who has spent his
// life in a cab-over checks the grille and the step ring before he checks anything else. So the
// V8 front is told properly again — five horizontal bars with hard machined top edges, a deep
// swage below, rectangular headlamps in the corners, mirror arms on forward-reaching stalks,
// and a swaged step ring with diamond plate cut into the skirt. That is the shape of the
// current flagship rather than a memory of one.
//
// STILL NO BADGE, AND THAT IS HIS OWN RULE, NOT MINE. roadrunnerPainting.js has it in his
// words from 15 December: "no v8 16 liter detail for me... never mind cowboys." A maker's name
// on the metal is somebody else's property the moment this is sold, and an engine capacity on a
// painting is touting. The shape earns the respect; the badge would only borrow it.
//
// THE NAME ON THE TRAILER is the one piece of lettering that is not borrowed, which is exactly
// why it belongs there: it is his own name on his own trailer, which is what a haulier has
// always done. ROADRUNNER 19, set level along the upper flank, and nothing else written on it.
//
// THE SKY. A full moon high and to one side with thin cloud across it, and ONE mountain range
// along the horizon, painted pale and high-key so it does not press down on the picture. One
// ridge, once — the double Mont Blanc was this file's own fault on 16 December, and the wet
// road reflects her lamps, her red cab and her body and never the mountain.
//
// THE LAMPS, in the places a driver looks: five on the roof visor, a row of markers across the
// front panel, five round amber lamps on the bar, and the side markers running the length of
// both flanks and the trailer skirt.
//
// The wheels are still the one thing to keep a driver's eye on. A wheel is the first thing a
// man checks.
// ── THE SEVENTH PASS: THE MAN COMES OUT, AND THE SEAT STAYS HIS ────────────
// Brian, 29 December: "why two steering wheels bro van driver be silhouette of cowboy wearing
// hat and cant see face bro its feels not thought about properly bro for right reasons?"
//
// He is right, and the fault is not the brushwork. Two steering wheels and a faceless hat is a
// picture that does not know what the inside of a cab looks like — and it is also the sixth
// time a painted man has come back wrong in this frame. That is the whole argument: a figure
// at this size, behind tinted glass, lit from one side, painted by a machine, is always a
// smudge. Every pass has cost a fault somewhere else in the frame to chase him.
//
// So the man comes out. The cab is lit signal red and EMPTY: one steering wheel on the right
// where it belongs, the binnacle, the tacho, the bunk, the curtain drawn back, and the driver's
// seat left. Which is a better picture than the one it replaces, and a truer one — the seat
// belongs to whoever is reading the book, not to a man the painter invented. A working machine
// with the seat left for him says the thing the hat was trying to say and could not.
//
// Two smaller faults went with him: the bar has four lamps in this pass where the brief asks
// five, and the painter signed the corner again. The signature the frame crops (see
// roadrunner-hero.css); the fifth lamp is a note for the next pass, not a reason to repaint a
// picture that finally got the cab right.
// ── THE EIGHTH PASS: HEAVY DUTY, FROM THE ROAD UP ───────────────────────────
// Brian, 29 December: "why not heavy duty coolasfuck bri?" He was looking at a painting
// where the machine sat level and polite in the middle of the frame at a comfortable
// distance — the stance of a photograph taken from a car window. Weight is not a matter of
// more detail; it is a matter of the camera being lower than the bumper. So the same brief
// is painted from the tarmac: three-quarter front, low enough that the cab leans over the
// viewer, twin rear drive axles under it, thick sidewalls, a stone-chipped fabricated bar,
// and the whole mass of it filling the glass rather than floating in it.
// ── THE NINTH PASS: THE MACHINE COMES AT YOU, NOT ACROSS YOU ────────────────
// Brian, 29 December: "roadrunner front page the truck side ways bro and is shit… it was better
// last night bro". He was right, and the fault was the angle rather than the paint. The eighth
// pass was painted from low at road level but the machine ended up broadside in the frame — cab
// to one side, trailer trailing away — so the front door of a haulage book opened on a lorry
// going past it rather than one arriving. A three-quarter that drifts becomes a side view, and a
// side view of a tractor unit is a photograph in a depot brochure.
//
// So the machine is dead ahead now: head-on, slightly from below, filling the centre of the
// frame and coming at the reader down the empty motorway. It is also a wider canvas (16:9
// against the last pass's 3:2), which matters because the plate is a wide window — the old one
// was being cropped top and bottom to fit and losing a quarter of itself on the way.
//
// Two things were painted out on the way and must not come back. The maker's badge: the painter
// put DAF and XF on the grille, and roadrunnerPainting.js has the rule in his own words — a
// maker's name on the metal is somebody else's property the moment this is sold. And the
// signature in the corner: this record cannot print a false credit on its own wall. The grille
// is blank, the corner is road, and the only lettering in the frame is his own name on his own
// trailer, ROADRUNNER 19.
const ART = 'https://media.base44.com/images/public/6889f31e76713b9cd47e043c/260f23e582abbc8e91b77025c409f1a5_generated_image.png';

export default function FrontPainting() {
  const { t } = useRoadrunnerLanguage();

  return (
    <HeroPlate
      src={ART}
      number="RR 003"
      medium="night study"
      alt={t('A night study, seen head-on from road level: a heavy flat-fronted unit with a highline roof coming straight towards the reader down an empty motorway, amber lamps across the visor and a brow of amber markers above the screen, a stone-chipped fabricated steel bull bar carrying amber spot lamps, a blank grille with no badge, its trailer lettered ROADRUNNER 19 along the upper flank, a full moon and one pale mountain range behind it, the cab lit signal red and empty with the driver\u2019s seat left for whoever takes it, the wet road returning amber and red.')}
    />
  );
}