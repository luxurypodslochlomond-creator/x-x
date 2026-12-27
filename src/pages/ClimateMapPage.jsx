import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import RecordBackBar from '@/components/climate/RecordBackBar';
import RecordWorldMap from '@/components/climate/RecordWorldMap';
import RecordPaintedBand from '@/components/climate/RecordPaintedBand';
import NextActionNear from '@/components/climate/NextActionNear';
import ImpactSignal from '@/components/climate/ImpactSignal';
import WhyThisPlate from '@/components/climate/map/WhyThisPlate';
import MapBandHead from '@/components/climate/map/MapBandHead';
import MapOpeningFigures from '@/components/climate/map/MapOpeningFigures';
import FounderGestures from '@/components/climate/map/FounderGestures';
import MapArtworkView from '@/components/climate/map/MapArtworkView';
import ClimateImpact from '@/pages/ClimateImpact';
import { useClimateImpactStats } from '@/hooks/useClimateImpactStats';
import { reachPlaces } from '@/components/climate/reachPlaces';
import useMapEntries from '@/components/climate/map/useMapEntries';
import { resolveCoords } from '@/components/climate/countryCentroids';
import '@/components/climate/unified-map.css';
import '@/components/climate/map/map-workspace.css';

// Entry locations and readership places are independent observations.
// No connecting line is drawn without evidence that those two observations are linked.
export default function ClimateMapPage() {
  const { data } = useClimateImpactStats();
  const lights = useMemo(() => reachPlaces(data), [data]);

  // ── WHAT IS NOT ON THE PLATE, COUNTED ────────────────────────────────────────
  // The colophon has always said an entry without a place is not guessed onto the plate, and
  // never said how many there are — so the promise had to be believed rather than checked.
  // This reads the same query the plate reads (one cache, no second round trip) and prints
  // the figure. It prints nothing at all when every published entry has not been seen, because
  // a number worked out from a page of entries would be a guess wearing a figure's clothes.
  // ── THE OPENING MUST NOT MOVE UNDER THE READER ───────────────────────────────
  // Brian, 8 December: "map where it was opened jumpy". He is describing the first thing
  // this page does: the headline and its paragraph paint, then the figures arrive a moment
  // later and push the whole page down — so the reader's eye is still on line two while
  // line two is moving. The figures are kept, they simply stand in space already held for
  // them, so nothing below the fold is displaced when the numbers land.
  const { data: mapData, isPending: mapLoading } = useMapEntries();
  const unplaced = useMemo(() => {
    const entries = mapData?.entries || [];
    const total = mapData?.publishedTotal || 0;
    if (!total || entries.length < total) return null;
    const placed = entries.filter((e) => resolveCoords(e.country, e.region)).length;
    return { total, unplaced: Math.max(0, total - placed) };
  }, [mapData]);

  return (
    <div className="record-map-page record-unified-map text-record-ink">
      <RecordBackBar eyebrow="Map · entries & reach" />

      <section className="record-map-opening">
        <div className="relative z-10 mx-auto max-w-[1100px] px-4 py-9 lg:px-10 lg:py-8">
          {/* ── ONE LABEL FOR THE ROOM, NOT TWO ──────────────────────────────────────
              Brian, 27 December: "feels like lots of words on map page". The back bar
              directly above this already says which room the reader is standing in, and
              this line said it again in different words — so on a phone the first thing a
              person met was two labels for one place. It keeps its voice on a wide screen,
              where there is air for it, and stands down on a phone, where the earth should
              be the next thing after the room's name. */}
          <p className="record-map-eyebrow font-record-ui text-[11px] font-extrabold uppercase tracking-[0.2em] text-record-red">
            Where it stands · where it is read
          </p>
          {/* The name of the room is set by the record's own rule in unified-map.css, at the
              same size, weight and tracking as every other room's name — so this page no
              longer opens in a type scale of its own. */}
          <h1 className="record-map-title mt-4 max-w-[24ch] text-record-ink">
            One planet. One record.
          </h1>
          <p
            className="mt-4 max-w-[62ch] text-[15px] leading-[1.65] text-record-ink/80 lg:text-[16px]"
            style={{ fontFamily: 'var(--font-reading)' }}
          >
            Entries stand where their sources say they happened. Lights are where the record was
            opened — not proof that a particular story was read in that place. Rough places only.
          </p>
          {/* The argument, printed as figures rather than only described: how much of the
              record stands on the plate, how much of it honestly does not, and how much of
              the world has opened it. Read from the same queries the plate reads. */}
          <div className={mapLoading ? 'min-h-[112px] sm:min-h-[84px]' : undefined}>
            <MapOpeningFigures publishedTotal={mapData?.publishedTotal} unplaced={unplaced} stats={data} />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-record-ui text-[11px] font-bold uppercase tracking-[0.16em]">
            <Link to="/ClimateFounder" className="inline-flex min-h-11 items-center border-b border-record-red/60 text-record-red transition-colors hover:text-record-ink">
              The record Janine asked for →
            </Link>
            <a href="#reach-details" className="inline-flex min-h-11 items-center border-b border-record-ink/25 text-record-ink/80 transition-colors hover:text-record-ink">
              Who is reading ↓
            </a>
            <MapArtworkView />
          </div>
        </div>
      </section>

      {/* The shell owns the one painting. This section draws geography, not another cover. */}
      {/* The anchor the founder page points at. The figures are a reading of this plate
          now, so a link that says "the figures, set where they happen" must land on the
          plate itself — not on a second world that no longer exists. */}
      <section id="founder-figures" className="record-map-band w-full scroll-mt-36" aria-label="Entries, readership and the founder's figures on the one world map">
        <div className="relative z-10 mx-auto max-w-[1640px] px-2 py-4 lg:px-6 lg:py-6">
          <div className="record-map-frame p-1 lg:p-2">
            <RecordWorldMap lights={lights} alive tone="ink" />
          </div>
        </div>
      </section>

      {/* What the plate is for, said under it, so a reader never has to infer the argument
          from a legend. */}
      <div className="mx-auto max-w-[1640px] px-2 lg:px-0">
        <WhyThisPlate />
        {/* ── ONE WORLD, THREE READINGS, ONE PLATE ────────────────────────────────
            Brian, 28 November: "do we need two maps bro im sure we have three cant we
            unify into single coolasfuck map". He was right, and the second world was one
            I had put there myself the day before: the founder's figures were drawn on a
            plate of their own under the record's, so the page asked a reader to look at
            two planets and work out which one was the map.
            There is one plate now. It holds where the record stands, where it is opened
            and where the harm is counted — chosen in its own key, never layered on top of
            each other, because a mark must never mean two things at once. The figures'
            line opens in the same place every other mark's line opens: under the planet. */}
        {/* Harm at the top, the size a person can start at the foot: Janine's own five,
            read from the same list the record's home prints. */}
        <FounderGestures />
      </div>

      <div className="record-map-desk">
      <ImpactSignal stats={data} />
      <div className="record-reading-panel record-map-near"><NextActionNear /></div>

      <section id="reach-details" aria-labelledby="map-reach-title" className="scroll-mt-36">
        {/* The second observation, given the same head as the first: a rule, the name of
            the band at plate scale, and the sentence that says what it can and cannot prove. */}
        {/* ── THE CHAPTER BREAK OPENS ON THE PAINTING ─────────────────────────────
            Brian, 27 December: "why when scroll down on map page feel boring". He was
            scrolling the half of the page that has no world on it, and he was right: from
            the plate down, every band was the same warm paper at the same weight, and the
            record's own painting — the thing that makes a room a room — did not appear
            once. The page opened on it and then forgot it.
            So the break where the plate stops and the reach begins opens on the painting,
            the way the wire and the founder's page already open. Same words, same order,
            right ground. Nothing is added and nothing is cut. */}
        <RecordPaintedBand className="record-map-reach-band">
          <MapBandHead
            eyebrow="The second observation"
            title="The reach, in the open"
            standfirst="The places, the entries being opened and the actions coming up. Readership is not proof that the climate has improved."
            titleId="map-reach-title"
            red
          />
        </RecordPaintedBand>
        <ClimateImpact embedded />
      </section>

      {/* What the plate does not claim belongs at the foot of the plate, at the same weight
          the opening gives it — so a reader arriving from a link and one who scrolled the
          whole world are told the same thing in the same voice. */}
      <div className="record-map-colophon">
        <p>
          Entry locations are approximate. An entry without a place stays on the record, but is not
          guessed onto the plate.{' '}
          {unplaced
            ? `${unplaced.unplaced} of the record’s ${unplaced.total} entries name no place, so they stand on the record without a mark here. `
            : null}
          <Link to="/ClimateMethod">Method &amp; corrections →</Link>
        </p>
      </div>
      </div>
    </div>
  );
}