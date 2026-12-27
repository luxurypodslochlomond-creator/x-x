import React, { useId, useMemo } from 'react';
import { landDots, projectPct, PLATE_W, PLATE_H } from './worldPlate';
import '@/components/climate/record-reach.css';
import MapSignalMark from '@/components/climate/MapSignalMark';

/* ── ONE PLATE, EVERY SCREEN ───────────────────────────────────────────────────────
   The world is drawn at exactly two-to-one, so the frame never letterboxes and a mark
   can be placed by percentage and land on the right degree. Nothing pans, nothing
   zooms, nothing loads late: what a reader sees is the whole planet, at once — Arctic at
   the top, Antarctica along the bottom.

   This file is now the only place a world is drawn on this record. It was one of three:
   the Map page and the Reach page used this plate on paper, and the band at the foot of
   every page drew its own copy of the same coastlines in the dark. Three drawings of one
   world is three chances to disagree, so the band uses this plate too, in ink. Same
   stipple, same projection, same graticule — a different ground, never a different Earth.

   Two grounds, and they mean two different things:
     paper — a plate to be read and pressed. Every mark is a real button.
     ink   — an instrument in the dark. Lights glow, and nothing is pressable, because a
             foot on every page is a reading, not a control panel.

   Every mark is a real button, so a dot can be tapped with a thumb and reached with a
   keyboard, and the label a screen reader reads is the same label the dot carries. */
const MARKS = {
  crisis: { fill: '#b3261e', shape: 'rounded-full', size: 10 },
  solution: { fill: '#141210', shape: 'rounded-full', size: 8 },
  action: { fill: '#efe7d6', shape: 'rotate-45', size: 8 },
  // A line on the wire. The record's ink, not its warning: a report is not an emergency.
  wire: { fill: '#141210', shape: 'rounded-full', size: 7 },
  // A drawing. Paper, and a square rather than a dot — a page, hung: the one mark on this
  // map that is a picture and not a fact about a place.
  cartoon: { fill: '#efe7d6', shape: 'rounded-sm', size: 9 },
  country: { fill: '#b3261e', shape: 'rounded-full', size: 9 },
  nation: { fill: '#efe7d6', shape: 'rounded-full', size: 9 },
};

/* The atlas is printed on paper land, so its marks are printed in the record's inks —
   the same five meanings as the paper plate, not a second palette that means nothing.
   Each is given a bone hairline instead of a dark halo, so an ink mark still reads when
   it stands out on the dark water and stays quiet when it stands on the land. */
const MARKS_ON_PAINT = {
  crisis: 'rgb(var(--record-map-crisis))',
  solution: 'rgb(var(--record-map-solution))',
  action: 'rgb(var(--record-map-action))',
  wire: 'rgb(var(--record-map-wire))',
  cartoon: 'rgb(var(--record-paper))',
};

const GROUND = {
  paper: {
    bg: 'bg-[#efe7d6]',
    grid: '#141210', gridOpacity: 0.13,
    equator: '#141210', equatorOpacity: 0.26,
    land: '#3a342c', landOpacity: 0.62, landWidth: 2.1,
    ring: '#efe7d6',
    // On paper the reach is the record's ember, not its signal yellow: yellow on warm
    // paper is a smudge, and the reach is a fact worth seeing, not a highlighter.
    light: 'rgb(var(--record-map-reader))',
    halo: 'rgb(var(--record-signal))',
  },
  ink: {
    bg: 'bg-transparent',
    grid: '#e2602a', gridOpacity: 0.12,
    equator: '#ffd447', equatorOpacity: 0.35,
    land: '#efe7d6', landOpacity: 0.6, landWidth: 1.7,
    // Bone, not ink: an ink mark on dark water needs a light hairline to be seen at all.
    ring: '#efe7d6',
    // The lamp on the dark plate: warm bone core, the same amber halo as on paper. It is
    // the same light on both grounds, never a sixth colour competing with an action.
    light: 'rgb(var(--record-map-reader-lit))',
    halo: 'rgb(var(--record-signal))',
  },
};

// Public-domain Natural Earth 1:110m land, projected to the same 120 × 60 frame as the marks.
// Stored locally to this app so no map tiles or external map service are needed.
const WORLD_LAND = 'https://media.base44.com/images/public/6889f31e76713b9cd47e043c/161f79bf8_record-world-land.svg';

export default function WorldPlate({ marks = [], lights = [], selectedId, onSelect, label, tone = 'paper', alive = false, onLight, selectedLightId }) {
  const d = useMemo(() => landDots(), []);
  const g = GROUND[tone] || GROUND.paper;
  const landId = useId().replaceAll(':', '');
  const atlas = tone === 'ink' && alive;
  // On the painted planet the coast is engraved in ink; on the paper plate it is the
  // ground's own land line.
  const coast = atlas
    ? { color: 'rgb(var(--record-paper))', width: 1.5, opacity: 0.65 }
    : { color: g.land, width: g.landWidth, opacity: g.landOpacity };

  // Readership totals do not link an individual reading place to an entry.
  // Keep the two kinds of mark, but never invent a nearest-entry connection.

  return (
    <div
      className={`record-world-plate relative w-full aspect-[2/1] overflow-hidden ${g.bg}${atlas ? ' record-world-atlas' : ''}`}
      role="group"
      aria-label={label || 'A map of the world'}
    >
      <svg
        viewBox={`0 0 ${PLATE_W} ${PLATE_H}`}
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        {atlas && (
          <g className="record-map-coastline" aria-hidden="true">
            <defs>
              <mask id={landId} maskUnits="userSpaceOnUse" x="0" y="0" width={PLATE_W} height={PLATE_H}>
                <image href={WORLD_LAND} width={PLATE_W} height={PLATE_H} preserveAspectRatio="none" />
              </mask>
            </defs>
            {/* ── THE PAINTING IS THE WORLD ──────────────────────────────────────────
                This used to be printed straight over the painting: black water, yellow
                land — a flat map of a world, laid on top of the painted one. That is a
                map covering the thing it is a map of, which is the one thing this record
                should never do.

                So the painting stays, and only the geography is drawn on it, in the
                record's inks: a pale paper wash where the land is, thin enough that every
                brushstroke underneath still shows through, and the coast engraved as a
                stipple of ink. The water is left exactly as it was painted — open, deep
                and alive — so a reader is looking at the planet, with the record standing
                on it, rather than at a chart about the planet. */}
            {/* The land was washed at a third, which let the painting through so strongly
                that the continents read as dark shapes rather than as ground — a reader
                could not tell where the land was, only where the paint was. The wash is
                half the paper now, so the land mass stands up pale and unmistakable and
                the brushwork still moves underneath it. The sea is barely veiled at all,
                because the sea is the painting's. */}
            {/* ── THE LAND HAD GONE BACK TO DOTS ────────────────────────────────────
                Brian, 10 December: "why plate not feel right… why not coolafuck visuals
                in places bro". Seen on the page he was looking at, the continents were a
                field of grey dots on near-black: at 96% ink under a half-strength paper
                wash, the land sat at the same value as the stipple drawn along its own
                coast, so the mass and the line were one texture and the world stopped
                being a world. The wash is three-quarters paper now, so the land stands
                pale and unmistakable and the coast is a line on top of it, which is what
                an engraving is. The sea keeps the painting, barely veiled. */}
            <rect width={PLATE_W} height={PLATE_H} fill="rgb(var(--record-ink))" fillOpacity=".04" />
            <rect width={PLATE_W} height={PLATE_H} fill="rgb(var(--record-paper))" fillOpacity=".76" mask={`url(#${landId})`} />
          </g>
        )}
        {/* The atlas holds still. The symbols, not a moving wash, carry the signal. */}
        {/* The grid a plate carries so the eye can find a latitude — every thirty degrees,
            with the equator given one hair more weight. Hairlines, never a net. */}
        <g stroke={g.grid} strokeWidth="0.6" opacity={g.gridOpacity} vectorEffect="non-scaling-stroke">
          {[10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110].map((x) => (
            <line key={`lon-${x}`} x1={x} y1={0} x2={x} y2={PLATE_H} vectorEffect="non-scaling-stroke" />
          ))}
          {[10, 20, 40, 50].map((y) => (
            <line key={`lat-${y}`} x1={0} y1={y} x2={PLATE_W} y2={y} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
        <line x1={0} y1={30} x2={PLATE_W} y2={30} stroke={g.equator} strokeWidth="0.6" opacity={g.equatorOpacity} vectorEffect="non-scaling-stroke" />

        {/* The land. One path, round caps — a stipple engraving of every coast on Earth. */}
        <path
          d={d}
          stroke={coast.color}
          strokeWidth={coast.width}
          strokeLinecap="round"
          fill="none"
          opacity={coast.opacity}
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* ── LIGHTS: THE REACH, DRAWN WHERE IT HAPPENED ────────────────────────────
          Sized from the same curve the reach page uses, so the foot of a page and the page
          itself cannot tell two different stories about the same count.

          Brian, 19 November: "show real readership when tap the icon — see info for right
          reasons." So a light is a button when the plate is handed an onLight: press one
          and it says that place's own count, in words, underneath the planet. A light with
          no handler stays exactly what it was — a glow, not a control — because a plate
          that is only being looked at should not invite a press it cannot answer.

          The button is 30px around a 5–14px dot, so a thumb can find a country without
          changing how the plate looks. Nothing is claimed by pressing: the line under the
          plate says reads, never people. */}
      {lights.map((l) => {
        const { left, top } = projectPct(l.lat, l.lng);
        const dot = {
          width: `${l.size}px`,
          height: `${l.size}px`,
          background: g.light,
          boxShadow: `0 0 ${l.size * 2.2}px ${l.size * 0.7}px rgb(var(--record-signal) / .55), 0 0 ${l.size * 5}px ${l.size * 1.6}px rgb(var(--record-signal) / .22)`,
          animationDelay: l.delay,
        };
        const at = {
          left: `${left}%`,
          top: `${top}%`,
          transform: `translate(-50%,-50%) translate(${l.dx || 0}px, ${l.dy || 0}px)`,
        };

        if (!onLight) {
          return (
            <span
              key={l.id}
              aria-hidden="true"
              className="record-reach-light absolute rounded-full"
              style={{ ...at, ...dot }}
            />
          );
        }

        const on = selectedLightId === l.id;
        return (
          <button
            key={l.id}
            type="button"
            onClick={() => onLight(l)}
            aria-label={`${l.name}: ${l.reads}`}
            aria-pressed={on}
            title={`${l.name} · ${l.reads}`}
            /* Forty-four pixels under a thumb, thirty on a desk: the dot never changes size,
               only the room around it to be pressed. */
            className="absolute grid h-11 w-11 place-items-center border-0 bg-transparent p-0 sm:h-[30px] sm:w-[30px]"
            style={{ ...at, zIndex: on ? 3 : 2 }}
          >
            {on && (
              <span
                aria-hidden="true"
                className="absolute rounded-full"
                style={{ width: l.size + 14, height: l.size + 14, border: `2px solid ${g.light}`, opacity: 0.9 }}
              />
            )}
            <span aria-hidden="true" className="record-reach-light rounded-full" style={dot} />
          </button>
        );
      })}

      {/* ── TRANSMISSIONS ─────────────────────────────────────────────────────────
          Every mark on this plate is sending, not just sitting: a crisis, a solution, an
          action, a line on the wire, a drawing — each broadcasts outward from the place it
          happened, slowly and out of step with its neighbours, so the plate reads as a
          record talking rather than a pinboard being looked at. Rings on the compositor
          only: nothing here re-renders, and nothing here is a claim. */}
      {marks.map((m) => {
        const { left, top } = projectPct(m.lat, m.lng);
        const t = MARKS[m.tone] || MARKS.solution;
        const fill = (tone === 'ink' && MARKS_ON_PAINT[m.tone]) || t.fill;
        return (
          <span
            key={`tx-${m.id}`}
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              transform: `translate(-50%,-50%) translate(${m.dx || 0}px, ${m.dy || 0}px)`,
            }}
          >
            <span
              className="record-transmit"
              /* The phase is stamped on the mark, never taken from its place in the list
                 being drawn: a filtered list would renumber every survivor and set every
                 ring off at once. See the note where it is set, in RecordWorldMap. */
              style={{ borderColor: fill, animationDelay: `${((m.phase ?? 0) % 11) * -1.3}s` }}
            />
          </span>
        );
      })}

      {marks.map((m) => {
        const { left, top } = projectPct(m.lat, m.lng);
        const t = MARKS[m.tone] || MARKS.solution;
        const fill = (tone === 'ink' && MARKS_ON_PAINT[m.tone]) || t.fill;
        const on = selectedId != null && m.id === selectedId;
        const size = m.size ?? t.size;
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => onSelect && onSelect(m)}
            aria-label={m.aria || m.label}
            aria-current={on ? 'true' : undefined}
            aria-pressed={on}
            data-kind={m.tone}
            title={m.label || m.title}
            className="record-entry-marker group absolute grid place-items-center p-0 bg-transparent border-0 cursor-pointer"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: 30,
              height: 30,
              transform: `translate(-50%,-50%) translate(${m.dx || 0}px, ${m.dy || 0}px)`,
              zIndex: on ? 3 : 2,
            }}
          >
            {on && (
              <span
                aria-hidden="true"
                className="record-map-selection absolute rounded-full"
                style={{ width: size + 14, height: size + 14, border: `2px solid ${fill}`, opacity: 0.9 }}
              />
            )}
            <span
              aria-hidden="true"
              className={`record-map-dot ${t.shape} transition-transform duration-200 group-hover:scale-150 group-focus-visible:scale-150`}
              style={{
                width: size,
                height: size,
                background: fill,
                boxShadow: `0 0 0 1.5px ${g.ring}`,
              }}
            />
            {atlas && <MapSignalMark kind={m.tone} />}
            {/* ── SEVERAL HERE IS A RING, NOT A NUMBER ────────────────────────────────
                This used to print the count on the mark in a little paper bubble, which
                put a digit in the middle of a world and made the plate read as a chart.
                A place holding more than one entry now wears one extra ring — a stack,
                the way a plate says there is more than one thing under a point — and the
                number itself is said in words underneath when the mark is pressed. */}
            {m.count > 1 && (
              <span
                aria-hidden="true"
                className="record-map-stack"
                style={{ width: size + 16, height: size + 16, borderColor: fill }}
              />
            )}
            {/* Every mark names itself before it is pressed. It used to name itself only
                once it was already open, which left a reader poking at shapes to find out
                what they were — the one thing a map should never make you do. */}
            {atlas && <span className="record-map-spot-label">{m.title || m.label}</span>}
          </button>
        );
      })}
    </div>
  );
}