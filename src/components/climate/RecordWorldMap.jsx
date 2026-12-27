import React, { useEffect, useMemo, useRef } from 'react';
import { resolveCoords } from './countryCentroids';
import useRecordViewState from '@/components/climate/useRecordViewState';
import useMapEntries from '@/components/climate/map/useMapEntries';
import MapEntryDetail from '@/components/climate/map/MapEntryDetail';
import MapHelpMarks from '@/components/climate/map/MapHelpMarks';
import MapReadingDetail from '@/components/climate/map/MapReadingDetail';
import MapKey from '@/components/climate/map/MapKey';
import MapCoverage from '@/components/climate/map/MapCoverage';
import FounderFigureReading from '@/components/climate/map/FounderFigureReading';
import { founderMarks, founderPlaces } from '@/components/climate/map/founderPlaces';
import { nudge } from './worldPlate';
import WorldPlate from './WorldPlate';
import PlatePlaceIndex from './PlatePlaceIndex';

import { useClimateCategories } from '@/hooks/useClimateCategories';

const EMPTY_ENTRIES = [];

// What each kind is called when the plate says how many stand in a place.
const KIND_WORDS = {
  crisis: ['crisis', 'crises'],
  solution: ['solution', 'solutions'],
  action: ['action', 'actions'],
  wire: ['wire entry', 'wire entries'],
  cartoon: ['drawing', 'drawings'],
};

// How long ago the newest thing on the plate arrived, in words rather than a timestamp.
// The plate has no clock on it; this is the one place it admits that time passes.
function whenItArrived(iso) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (!Number.isFinite(days) || days < 0) return null;
  if (days === 0) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return months === 1 ? 'a month ago' : `${months} months ago`;
}

/* ── THE RECORD, SET WHERE IT HAPPENED ─────────────────────────────────────────────
   Every published solution, crisis and action that names a place, standing on the plate.
   Nothing is animated, nothing slides in, nothing pulses: a mark is information, so it
   is simply there, and stays still.

   A mark you press opens its line underneath the planet rather than a bubble floating
   over it. A bubble covers the thing it is talking about and, on a phone, is a box you
   have to fight to close; the line under the plate keeps the world in view while you
   read what is on it. */
// lights are the places the record is being read from — the reach, on the same plate as
// the entries. One world, two facts about it: where the record stands, and where it is read.
export default function RecordWorldMap({ lights = [], alive = false, tone = 'paper' }) {
  const { data, isPending: loading, isError, refetch } = useMapEntries();
  const entries = data?.entries || EMPTY_ENTRIES;
  const publishedTotal = data?.publishedTotal || 0;
  const [picked, setPicked] = useRecordViewState('map-picked', null);
  const [only, setOnly] = useRecordViewState('map-kind', null);
  const [readingMode, setReadingMode] = useRecordViewState('map-readership', false);
  const [readingPlace, setReadingPlace] = useRecordViewState('map-reading-place', null);
  // ── THE THIRD READING OF THE ONE WORLD ─────────────────────────────────────────
  // The founder's figures used to stand on a second plate drawn under this one: two
  // worlds on one page, and a reader left to work out which of them was the map. They
  // are a reading of the same world, so they are chosen here, in this plate's own key,
  // and they open in the same line under the planet. Chosen, never layered — nobody
  // should have to guess whether a red mark is a crisis the record wrote or a number
  // somebody else counted.
  const [harmMode, setHarmMode] = useRecordViewState('map-harm', false);
  const [harmPicked, setHarmPicked] = useRecordViewState('map-harm-place', null);
  const founderOn = useMemo(() => founderPlaces(), []);
  const harmMarks = useMemo(() => founderMarks(), []);
  const { categories } = useClimateCategories();
  const catLabel = (id) => categories.find((c) => c.id === id)?.label || (id || '').replaceAll('_', ' ');



  // ── THE PLATE'S CONTENTS, AND WHAT THE READER HAS CHOSEN TO SEE ────────────────
  // These are two different things and they were one. `placed` is everything the plate
  // honestly holds; `marks` is the part of it the reader has asked for. Keeping them apart
  // is what stops a filter from moving the world — see the clusters below.
  const placedMarks = useMemo(() => entries
    .map((e) => {
      const base = resolveCoords(e.country, e.region);
      return base ? { ...e, lat: base[0], lng: base[1] } : null;
    })
    .filter(Boolean)
    .map((entry, i) => ({
      ...entry, tone: entry.type,
      // ── EVERY MARK KEEPS ITS OWN PLACE IN THE CYCLE ───────────────────────────
      // The transmissions are rings that pulse out of step with each other, and the step
      // was worked out from a mark's position in the list that had already been filtered.
      // So pressing "Crises" renumbered every survivor, every ring jumped to a different
      // point in its pulse at once, and the plate flickered — which is half of what the
      // judder was. The number is stamped on the mark here, once, from the whole plate,
      // and a filter can no longer renumber anything.
      phase: i,
      aria: `${entry.country || entry.region}: ${entry.title}`,
    })), [entries]);

  const marks = useMemo(
    () => (only ? placedMarks.filter((m) => m.type === only) : placedMarks),
    [placedMarks, only],
  );
  const unplaced = useMemo(() => entries.filter(entry => !resolveCoords(entry.country, entry.region)), [entries]);

  // ── ONE MARK FOR EACH KIND, IN EACH PLACE ──────────────────────────────────────
  // This grouped every entry in a country into a single mark, coloured by whichever entry
  // happened to come first. So a country holding a crisis, a drawing and a line on the wire
  // wore one colour and hid the other two: the plate said "one planet, one record" and then
  // showed one kind of thing standing in it. Nigeria is exactly that case — drawings and a
  // wire entry in the same place — and the drawings were the ones being hidden.
  //
  // A place now carries one mark for each kind standing in it, set a little apart by the
  // same nudge the reach lights already use, so a country's whole contents are visible at
  // once. Pressing any of them still opens every entry standing there, because the reading
  // panel lists the place and not the kind.
  // ── A FILTER MUST NOT MOVE THE WORLD ───────────────────────────────────────────
  // Brian, 27 December: "when press crisis etc get a judder on map bro". He was right and
  // it was not a rendering hiccup — it was arithmetic. The spread of marks inside a place
  // is worked out from each mark's position in the list, and that list used to be the
  // *filtered* one. So pressing "Crises" renumbered every remaining mark, and the
  // solutions, actions and drawings standing beside it jumped to new pixels on the plate.
  // The dots did not flicker; they moved, which is exactly what a judder is.
  //
  // The spread is now worked out once, from everything the plate holds, and the filter
  // only decides which of those marks are drawn. A mark that survives a filter keeps the
  // exact place it had, and its transmission keeps its own place in its cycle instead of
  // restarting. Nothing about the plate moves except what the reader asked to change.
  const allClusters = useMemo(() => {
    const groups = new Map();
    placedMarks.forEach((mark) => {
      const key = `${mark.lat},${mark.lng},${mark.type}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(mark);
    });
    const at = new Map();
    return [...groups.values()].map((group) => {
      // ── AND PRESSING A MARK NO LONGER REBUILDS THE WORLD ──────────────────────
      // This used to pick whichever entry in the group was selected as the group's
      // representative, which put `picked` in the dependencies of the whole plate — so
      // every press of a mark rebuilt all sixty-four of them. The representative is the
      // first entry now, which changes nothing a reader sees: a group is one kind in one
      // place, so its colour and its position were already fixed, and the line that opens
      // when a mark is pressed reads the pressed entry itself, not this label.
      const mark = group[0];
      const place = `${mark.lat},${mark.lng}`;
      const index = at.get(place) || 0;
      at.set(place, index + 1);
      const [dx, dy] = nudge(index);
      const words = KIND_WORDS[mark.type] || ['entry', 'entries'];
      const many = `${group.length} ${words[group.length === 1 ? 0 : 1]}`;
      const name = mark.country || mark.region;
      return { ...mark, dx, dy, count: group.length, aria: `${name}: ${many}`, title: group.length > 1 ? `${name} · ${many}` : mark.title };
    });
  }, [placedMarks]);

  const clusters = useMemo(
    () => (only ? allClusters.filter((c) => c.tone === only) : allClusters),
    [allClusters, only],
  );

  const counts = useMemo(() => {
    const c = { crisis: 0, solution: 0, action: 0, wire: 0, cartoon: 0 };
    entries.forEach((e) => { if (resolveCoords(e.country, e.region)) c[e.type] += 1; });
    return c;
  }, [entries]);

  // ── THE RIGHT NUMBERS ───────────────────────────────────────────────────────────
  // Not reads, not reach, not people. The plate's own arithmetic: what it is holding, in
  // how many countries, how many of those are drawings, and how much of it a second,
  // independent origin also says. Every one of these can be checked by pressing a mark.
  const figures = useMemo(() => {
    const placedRows = entries.filter((e) => resolveCoords(e.country, e.region));
    const countries = new Set(placedRows.map((e) => (e.country || '').trim()).filter(Boolean));
    return {
      placed: placedRows.length,
      countries: countries.size,
      drawings: placedRows.filter((e) => e.type === 'cartoon').length,
      second: placedRows.filter((e) => e.verification === 'corroborated' && e.corroborating_source?.trim()).length,
    };
  }, [entries]);

  // A plate with no dates on it says the record has finished. One line under the count,
  // saying when the newest entry standing here arrived — so a reader can tell a living
  // record from one that stopped last March, without scrolling to anything.
  const newestArrival = useMemo(() => {
    const stamps = entries.map((e) => e.arrived).filter(Boolean).sort();
    return stamps.length ? whenItArrived(stamps[stamps.length - 1]) : null;
  }, [entries]);

  // One press opens, a second press on the same thing puts it down — the same act whether
  // it came from a mark on the plate or a name in the index under it.
  const pick = (mark) => { setPicked(entries.find((entry) => entry.id === mark.id) || mark); setReadingPlace(null); };
  const selectedEntry = picked ? entries.find(entry => entry.id === picked.id) || picked : null;
  const closeDetail = () => { setPicked(null); setReadingPlace(null); setHarmPicked(null); };

  // ── THE LINE OPENS WHERE THE MARK IS, AND THE WORLD STAYS PUT ───────────────────
  // This used to scroll the page down to the line it had just opened, because on a phone
  // the planet is taller than the window and the line sat below the fold. So the press
  // worked and the result was still wrong: the mark you touched left the top of the screen
  // while you read about it, and the two things that belong together were never in the
  // same view. The line now comes up at the foot of the screen instead (see
  // map-workspace.css), so nothing has to move and nothing is scrolled out from under you.
  // On a wide screen the line already stands beside the planet; either way, nothing moves.
  const detailRef = useRef(null);
  const selectionReady = useRef(false);
  useEffect(() => {
    if (!selectionReady.current) { selectionReady.current = true; return; }
    const el = detailRef.current;
    if ((!picked && !readingPlace && !harmPicked) || !el) return;
    el.scrollTop = 0;
  }, [picked, readingPlace, harmPicked]);

  // Everything standing in the same place as what was pressed. A place with three entries
  // would otherwise show only the first and hide the other two behind a dot nobody
  // happens to hit twice, which is the map keeping something back.
  const placeOf = entry => String(entry.country || entry.region || '').trim().toLowerCase();
  const here = selectedEntry ? entries.filter(entry => placeOf(selectedEntry) ? placeOf(entry) === placeOf(selectedEntry) : entry.id === selectedEntry.id) : [];


  return (
    // ── ONE FRAME, NOT TWO ──────────────────────────────────────────────────────
    // The page already draws a hairline frame around this instrument (.record-map-frame).
    // On the ink ground the instrument drew a second red border inside it, so the plate
    // arrived in a frame inside a frame with a gap of paper between them — the one detail
    // that made a plate of the whole world look like a diagram somebody had mounted. The
    // dark plate needs no box of its own: its own edge is the edge.
    <div className={`record-map-instrument ${tone === 'ink' ? 'bg-transparent' : 'border-2 border-[#141210] bg-[#f7f1e5]'}`}>
      {/* The count and the key, on the same paper as the plate — a plate is captioned
          above its engraving, not over it. */}
      <MapKey
        mode={harmMode ? 'harm' : readingMode ? 'readership' : 'entries'}
        onMode={(next) => { setReadingMode(next === 'readership'); setHarmMode(next === 'harm'); closeDetail(); }}
        harmCountries={harmMarks.length}
        only={only}
        onOnly={setOnly}
        counts={counts}
        placed={marks.length}
        total={publishedTotal}
        lights={lights}
        loading={loading}
        isError={isError}
        newestArrival={newestArrival}
      />

      <div className="record-map-stage">
      <WorldPlate
        marks={harmMode ? harmMarks : readingMode ? [] : clusters}
        lights={readingMode ? lights : []}
        alive={alive}
        selectedId={harmMode ? harmPicked : picked?.id}
        onSelect={harmMode ? (m) => setHarmPicked(harmPicked === m.id ? null : m.id) : pick}
        onLight={(place) => { setReadingPlace(place); setPicked(null); }}
        selectedLightId={readingPlace?.id}
        label={
          harmMode
            ? `The founder's figures in ${harmMarks.length} countries`
            : readingMode
              ? `Readership in ${lights.length} approximate places`
              : `${marks.length} entries, grouped by approximate place`
        }
        tone={tone}
      />
      <aside ref={detailRef} className="record-map-reading" data-open={picked || readingPlace || harmPicked ? 'true' : 'false'} aria-label="Selected place" data-record-layout="compact">
        <div className="record-map-detail" aria-live="polite">
          {isError && !readingMode && !harmMode ? <div className="record-map-picked" role="alert"><p>The entries could not be loaded. The map is not empty.</p><button type="button" onClick={() => refetch()} className="record-map-open">Try again</button></div>
            : harmPicked ? <FounderFigureReading place={founderOn.find((p) => p.place === harmPicked)} onClose={closeDetail} />
            : readingPlace ? <MapReadingDetail place={readingPlace} onClose={closeDetail} />
              : selectedEntry ? <MapEntryDetail key={selectedEntry.id} entry={selectedEntry} entries={entries} here={here} onPick={pick} onClose={closeDetail} category={catLabel} />
                : marks.length && !loading && !harmMode && !readingMode
                  ? <div className="record-map-help"><MapHelpMarks /></div>
                  : <p className="record-map-help text-sm leading-relaxed text-record-muted">{harmMode ? 'Choose a country to read the figure counted there, what it measures and who published it. These are not entries: they are the reason the record is written.' : loading ? 'Setting the entries in their places…' : readingMode ? 'Select a lit place to read its count. A light is entry openings, never people.' : 'No entries in this selection have a stated place. Nothing is guessed onto the map.'}</p>}
        </div>
      </aside>
      </div>

      {!readingMode && !harmMode && <>
        <PlatePlaceIndex marks={marks} selectedId={picked?.id} onPick={pick} collapsible />
        <MapCoverage unplaced={unplaced} figures={figures} loading={loading} isError={isError} onPick={pick} />
      </>}

      {tone === 'ink' && alive && (
        <p className="record-map-geography-credit bg-record-bone px-3 py-2 font-mono text-xs text-record-muted">
          Geography: <a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Natural Earth · public domain</a>.
          {' '}Equal spacing of latitude and longitude; polar areas appear enlarged.
        </p>
      )}
    </div>
  );
}