import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import RecordBackBar from '@/components/climate/RecordBackBar';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { Globe, Heart } from 'lucide-react';
import ImpactSignal from '@/components/climate/ImpactSignal';
import WorldReadingFeed from '@/components/climate/WorldReadingFeed';
import WorldActionFeed from '@/components/climate/WorldActionFeed';
import { useClimateImpactStats } from '@/hooks/useClimateImpactStats';

// Converts an ISO 2-letter country code to a display name.
function countryName(code) {
  if (!code) return 'Unknown';
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) || code;
  } catch {
    return code;
  }
}

// Known ISO country names (lowercased) — so we can redirect readers who type a real country
// into the self-ID box instead of polluting the nations list.
const knownCountryNames = (() => {
  const set = new Set();
  try {
    const names = new Intl.DisplayNames(['en'], { type: 'region' });
    for (let i = 0; i < 26; i++) {
      for (let j = 0; j < 26; j++) {
        const code = String.fromCharCode(65 + i) + String.fromCharCode(65 + j);
        const name = names.of(code);
        if (name) set.add(name.toLowerCase());
      }
    }
  } catch {}
  return set;
})();

function isKnownCountryName(input) {
  if (!input) return false;
  return knownCountryNames.has(input.trim().toLowerCase());
}

// ── THE STAMP ────────────────────────────────────────────────────────────────
// Brian, 3 December: "anything else you love or coolasfuck missing bro?" This was one.
// Everything else the record prints is dated; its readership was not, so a reader could not
// tell an hour-old figure from a year-old one, and a funder holding the page had no moment to
// check it against. It carries the moment the count was read, in UK time, because that is
// where the record is kept.
function readStamp(ms) {
  if (!ms) return null;
  try {
    const d = new Date(ms);
    const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' }).format(d);
    const time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Europe/London' }).format(d);
    return `${time}, ${day}`;
  } catch {
    return null;
  }
}

// ── FIND YOUR PLACE ─────────────────────────────────────────────────────────
// The second thing missing. A gazetteer is a long list, and there was no way to look for
// your own country in it — you scrolled and hoped. This folds case and accents, so "brasil"
// finds Brasil and "cote" finds Côte d'Ivoire, and a place with no reads answers plainly
// instead of not answering at all.
const foldPlace = (text) => String(text || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

// ── THE BREAKDOWN, AS A LEDGER RATHER THAN A LIST ──
// Rows of name, number and bar read as a table, and a table is a column you scroll
// forever. These are plates instead: the leading place given the full width and the
// biggest numeral, so the shape of the readership is legible before a word of it is read.
// `lead` decides whether the first row is given the whole width and the biggest numeral.
// A country list earns that: it is a shape, and the shape should be legible before a word of
// it is read. A nation list does not. A nation is a name one reader typed for themselves, so
// the plate that made "Sudan · 34" the loudest thing on this page was taking one person's
// reading and printing it at the size of a finding — which is exactly the vanity figure this
// record exists to refuse. Nations are now set at the size they are: a list.
// ── A GAZETTEER, NOT A LEADERBOARD ────────────────────────────────────────────
// Brian, 3 December, on the map's reach band: "why the reach in the open feel old and not us
// and love bro?" Because it was a grid of bordered cells, each one carrying an eight-pixel
// mono index, a progress bar and a coloured numeral — the furniture of a web analytics panel,
// which is the one thing this record is not. A bar beside a name is a ranking: it says this
// place matters more than that one, and the length of the bar is the only thing the eye reads.
// None of that was ever the claim. The claim is simply that these places opened entries, and
// how many times, in the same type as everything else on the page.
//
// So it is set the way the map's own index is set, because it is the same fact said in the
// same room: a rule, the name at reading size, the figure small and quiet beside it, in
// columns. No bars, no boxes, no rank numbers, no colour doing work it has not earned. The
// order is the order of reads and the band's standfirst says so, so nothing is hidden and
// nothing is scored.
function Ledger({ rows, tone, href, label }) {
  const accent = tone === 'red' ? 'text-record-red' : 'text-record-mark';

  return (
    <ul className="mt-3 grid list-none grid-cols-1 gap-x-8 p-0 sm:grid-cols-2 lg:grid-cols-3">
      {rows.map((row) => (
        <li key={href(row)} className="border-b border-record-ink/20">
          <Link
            to={href(row)}
            aria-label={`${label(row)}, ${row.views.toLocaleString()} reads, open the stories`}
            className="flex min-h-11 items-baseline justify-between gap-3 py-2 transition-colors hover:text-record-red"
          >
            <span className="font-body text-[15px] font-semibold leading-snug text-record-ink">{label(row)}</span>
            <span className={`shrink-0 font-mono text-[13px] font-bold tabular-nums ${accent}`}>{row.views.toLocaleString()}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ── THE PAGE IS A POSTER, NOT A PHONE STRETCHED WIDE ──────────────────────────────
   On a desktop this page was one column of mobile blocks pulled across the whole screen:
   a 128-pixel number with a 1,400-pixel paragraph under it, the planet at the width of a
   phone column, the two ledgers stacked below each other for no reason. It read as an old
   website because it was laid out like one.

   It is two things now, and both of them are the point: the number and the planet, side by
   side, as one block — the count of reads and the world those reads came from cannot be
   read separately — and beneath it, the receipts: who is reading, what they are reading,
   and what is being done about it, in two columns that stay a readable width instead of
   running the length of the monitor. On a phone it is still one calm column. */
export default function ClimateImpact({ embedded = false }) {
  // Shares one read of the numbers with the record's impact strip: tapping through
  // from the record shows them at once, and the page refreshes them behind the scenes.
  const { data: stats, isPending, refetch, dataUpdatedAt } = useClimateImpactStats();
  const [find, setFind] = useState('');
  const [readerRegion, setReaderRegion] = useState('');
  const [savedRegion, setSavedRegion] = useState(false);
  const [countryNotice, setCountryNotice] = useState(false);

  useEffect(() => {
    try { setReaderRegion(localStorage.getItem('climate51_reader_region') || ''); } catch {}
  }, []);

  const saveRegion = async () => {
    const trimmed = readerRegion.trim();
    try {
      if (trimmed) {
        if (isKnownCountryName(trimmed)) {
          setCountryNotice(true);
          setSavedRegion(false);
          return;
        }
        setCountryNotice(false);
        localStorage.setItem('climate51_reader_region', trimmed);
        setSavedRegion(true);
        setTimeout(() => setSavedRegion(false), 2000);
        // Register with the server immediately so the nation shows up right away
        try {
          await base44.functions.invoke('climateTrackView', {
            entry_id: 'region_self_id',
            entry_type: 'region_self_id',
            reader_region: trimmed,
          });
          // Refresh stats so the new nation appears
          refetch();
        } catch {}
      } else {
        localStorage.removeItem('climate51_reader_region');
      }
    } catch {}
  };

  if (isPending && !embedded) {
    return (
      <div className="min-h-screen bg-[#efe7d6] flex flex-col items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-[#141210]/20 border-t-[#e2602a] animate-spin" />
        <p className="text-[#5a5246] text-[11px] font-mono uppercase mt-4">Counting the planet…</p>
      </div>
    );
  }

  // A count that could not be made is not a zero. `counted` is what lets this page tell the
  // difference between "nobody has read it yet" and "the server could not answer", which are
  // two completely different things to say to a funder holding this page.
  const counted = typeof stats?.total_views === 'number';
  const total = counted ? stats.total_views : 0;
  const countries = Array.isArray(stats?.countries) ? stats.countries : [];
  const regions = Array.isArray(stats?.regions) ? stats.regions : [];

  // One line finds a place in either list, and the figure says when it was read.
  const stamp = readStamp(dataUpdatedAt);
  const q = foldPlace(find);
  const shownRegions = q ? regions.filter((r) => foldPlace(r.region).includes(q)) : regions;
  const shownCountries = q
    ? countries.filter((c) => foldPlace(countryName(c.country)).includes(q) || foldPlace(c.country).includes(q))
    : countries;

  return (
    <div className="record-reach-page min-h-screen bg-record-bone text-record-ink" style={{ fontFamily: 'var(--font-body)' }}>
      {/* The same bar, the same way back, as every other page of the record. */}
      {!embedded && <RecordBackBar eyebrow="The record · Reach" />}

      {/* ── THE SIGNAL: ONE SENTENCE, EVERY FIGURE A DOOR ── */}
      {!embedded && <ImpactSignal stats={stats} />}

      {/* ── THE RECEIPTS — two columns on a desktop, one calm column on a phone ── */}
      {(embedded || regions.length > 0) && (
        <div id="nations" className="record-page-plate px-4 lg:px-8 py-6 bg-record-paper">
          <div className="mx-auto max-w-[1100px]">
            {/* When the figures were read, then the one line that finds a place in them. */}
            <p className="mb-4 font-record-ui text-[11px] font-bold uppercase tracking-[0.16em] text-record-muted">
              {stamp ? `Figures read at ${stamp}, UK time · they refresh every five minutes` : 'Reading the counts…'}
            </p>
            <div className="mb-5 flex flex-wrap items-end gap-x-4 gap-y-1">
              <div className="flex-1 min-w-[220px] max-w-[340px]">
                <label htmlFor="reach-find" className="block font-record-ui text-[11px] font-extrabold uppercase tracking-[0.2em] text-record-red">
                  Find your place
                </label>
                <input
                  id="reach-find"
                  type="search"
                  value={find}
                  onChange={(e) => setFind(e.target.value)}
                  placeholder="Scotland, Nigeria, Brasil…"
                  autoComplete="off"
                  className="mt-1 w-full border-0 border-b border-record-ink/30 bg-transparent px-0 py-2 font-body text-[15px] text-record-ink placeholder:text-record-muted/70 focus:border-record-ink focus:outline-none"
                />
              </div>
              {q ? (
                <button
                  type="button"
                  onClick={() => setFind('')}
                  className="min-h-11 font-record-ui text-[11px] font-bold uppercase tracking-[0.16em] text-record-red underline underline-offset-4"
                >
                  Clear
                </button>
              ) : (
                <p className="max-w-[46ch] font-body text-[13px] leading-relaxed text-record-muted">
                  A country from a device, or a nation in a reader’s own word. Both are searched.
                </p>
              )}
            </div>
            {/* A printed sub-head: the name in the record's own display face on a rule.
                The little lucide glyph beside it was one more borrowed object on a page
                that draws all of its own. */}
            <div className="mb-3 border-b border-record-ink/25 pb-1.5">
              <h2 className="font-display text-[19px] font-bold uppercase leading-tight tracking-[-0.02em] text-record-ink">
                Named by the reader
              </h2>
            </div>
            {/* The two headings on this page used to be "By Nation" and "By Country", and a
                reader had to stop and work out the difference — which means the page had not
                said it. It says it in the headings now. A nation here is a name the reader
                typed about themselves, because some nations have no country code of their
                own; a country below is where the connection came from. */}
            <p className="mb-4 max-w-[62ch] font-body text-[13.5px] leading-relaxed text-record-muted">
              A name a reader gave for themselves — Scotland, Catalonia, Kurdistan — because some
              nations have no country code of their own. One reader naming one nation is counted on
              every entry they open, so this figure is usually one person reading, not a crowd.
            </p>
            {shownRegions.length === 0 && (
              <p role="status" className="font-body text-sm text-record-muted">
                {isPending ? 'Reading the counts…' : q ? `No reader has named “${find.trim()}” yet.` : 'No reader-named nations yet.'}
              </p>
            )}
            <Ledger
              rows={shownRegions}
              tone="red"
              href={(r) => `/ClimateReachPlace/nation/${encodeURIComponent(r.region)}`}
              label={(r) => r.region}
            />
          </div>
        </div>
      )}

      {(embedded || countries.length > 0) && (
        <div id="countries" className={`record-page-plate px-4 lg:px-8 py-6 bg-record-paper ${regions.length ? 'border-t border-[#141210]/10' : ''}`}>
          <div className="mx-auto max-w-[1100px]">
            <div className="mb-3 border-b border-record-ink/25 pb-1.5">
              <h2 className="font-display text-[19px] font-bold uppercase leading-tight tracking-[-0.02em] text-record-ink">
                Countries stated by readers’ devices
              </h2>
            </div>
            {/* The honest caveat, before the numbers rather than under them: a country of
                connection is not a country of people, and on this record that distinction is
                the difference between evidence and a vanity figure. */}
            <p className="mb-4 max-w-[62ch] font-body text-[13.5px] leading-relaxed text-record-muted">
              A country comes from a reader's device settings, not their IP address or a precise location. It may not be where they are physically reading. Missing places are not guessed.
              {countries.length === 1 && ' Only one country has been stated so far.'}
            </p>
            {shownCountries.length === 0 && (
              <p role="status" className="font-body text-sm text-record-muted">
                {isPending ? 'Reading the counts…' : q ? `Nothing has been read from a place matching “${find.trim()}” yet.` : 'No countries stated yet.'}
              </p>
            )}
            <Ledger
              rows={shownCountries}
              tone="orange"
              href={(c) => `/ClimateReachPlace/country/${c.country}`}
              label={(c) => countryName(c.country)}
            />
          </div>
        </div>
      )}

      {/* Reading and acting, side by side on a desktop: the two halves of the same signal. */}
      <div className="record-impact-feeds record-page-plate mx-auto max-w-[1100px] lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-start">
        <WorldReadingFeed stories={stats?.top_stories || []} />
        <WorldActionFeed actions={stats?.upcoming_actions || []} />
      </div>

      {/* Self-identification — "Where are you reading from?" */}
      <div id="reader-place" className="record-page-plate bg-record-paper border-y border-record-ink/10">
        <div className="mx-auto max-w-2xl px-4 py-6">
          <div className="flex items-start gap-2.5 mb-3">
            <Heart className="w-4 h-4 text-[#b3261e] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-[12px] font-bold text-[#141210] leading-snug">
                Where are you reading from?
              </p>
              <p className="text-[10px] text-[#5a5246] leading-snug mt-0.5">
                Some nations — Scotland, Catalonia, Kurdistan — don't have their own country code.
                If yours doesn't show above, add it here. Voluntary, and kept in your browser: from then on
                it is counted with the entries you read, never with you.
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              aria-label="Your nation or region (optional)"
              value={readerRegion}
              onChange={(e) => { setReaderRegion(e.target.value); setCountryNotice(false); }}
              placeholder="e.g. Scotland, Catalonia, Kurdistan…"
              maxLength={60}
              className="flex-1 min-w-0 px-3 py-2.5 bg-[#efe7d6] border-2 border-[#141210]/20 focus:border-[#e2602a] text-[12px] font-mono text-[#141210] placeholder:text-[#5a5246]/50 outline-none transition-colors"
              onKeyDown={(e) => { if (e.key === 'Enter') saveRegion(); }}
            />
            <button
              onClick={saveRegion}
              className="px-4 py-2.5 bg-[#141210] text-[#efe7d6] text-[10px] font-black font-mono uppercase border-2 border-[#141210] active:bg-[#e2602a] active:text-[#141210] transition-colors"
            >
              {savedRegion ? 'Saved ✓' : 'Add me'}
            </button>
          </div>
          {savedRegion && (
            <p className="text-[10px] text-[#1e3a2b] font-mono mt-2">
              Thank you. Your nation will show here with the entries you read.
            </p>
          )}
          {countryNotice && (
            <p className="text-[10px] text-[#b3261e] font-mono mt-2 leading-relaxed">
              This box is for nations without their own country code, such as Scotland, Catalonia or Kurdistan. A country is counted only when a reader's device states one.
            </p>
          )}
        </div>
      </div>

      {!counted && !isPending && (
        <div className="record-page-plate px-4 py-16 text-center">
          <Globe className="w-12 h-12 text-[#5a5246] mx-auto mb-4" />
          <p className="text-[13px] font-mono text-[#5a5246] leading-relaxed max-w-[320px] mx-auto">
            The counts could not be reached from here just now. Nothing is being hidden and nothing
            is being guessed: the figures will appear when the record can be asked again.
          </p>
        </div>
      )}

      {counted && total === 0 && (
        <div className="record-page-plate px-4 py-16 text-center">
          <Globe className="w-12 h-12 text-[#5a5246] mx-auto mb-4" />
          <p className="text-[13px] font-mono text-[#5a5246] leading-relaxed max-w-[300px] mx-auto">
            The record is live. As it is read, this page fills: every read counted, every nation a reader names, and a place only when a reader's own device says where it is.
          </p>
          <Link to={createPageUrl('TogetherChangeClimate')} className="mt-6 inline-block px-5 py-3 bg-[#141210] text-[#efe7d6] text-[11px] font-black font-mono uppercase border-2 border-[#141210] active:bg-[#e2602a] active:text-[#141210] transition-colors">
            Back to the record
          </Link>
        </div>
      )}

      {/* ── ONE PROMISE, AND THEN THE BOOK'S OWN FOOT ────────────────────────────────
          This page used to end with a foot of its own: a paragraph of caveats set at nine
          pixels, three arrow links, and x = x — and then the record's colophon printed x = x
          again directly underneath it. Two feet on one sheet, the same mark twice, and the
          record's own mark doing the work of a page's decoration. A page does not get its own
          foot inside a book. What was worth keeping is one sentence, and it is the promise
          rather than the decoration: nothing about a reader is stored. The colophon closes
          the sheet, as it does on every other page. */}
      <div className="record-page-plate mx-auto max-w-2xl px-4 pb-1 pt-4">
        <p className="text-center text-[10.5px] leading-relaxed text-[#5a5246]" style={{ fontFamily: 'var(--font-reading)' }}>
          No address is stored and nobody is named. One entry opened is one read, counted once
          from each place in half an hour — so every figure here is reads, never people. A place
          is counted only when a reader's own device states it: the record never guesses a reader's
          country from the network, because on this record it once guessed wrong for every single
          reader, and openings made by us while the record is being worked on are no longer counted.
        </p>
      </div>
    </div>
  );
}