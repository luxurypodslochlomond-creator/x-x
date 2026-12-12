import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';

// ── THE RECORD'S OWN LIST OF WHAT IS WRONG WITH IT ────────────────────────────
// Every other room here shows what the record has. This counts what it has not got.
//
// It exists because of the failure that actually kills a record like this one — not being
// caught out, but being loved. A record that is admired stops being checked, and a record
// nobody checks is a noticeboard with a red bar on it. So the faults are counted from the
// entries themselves, every time, nothing typed by hand and nothing rounded down.
//
// It is a hook rather than a component because two rooms print the same count now — the
// page for a reader who is checking us, and Base 1's own room — and two rooms that count
// the record separately will eventually disagree about it. One count, read twice.
//
// The only number worth watching is the whole thing going to zero, and it will not. That is
// the point. A record with nothing wrong with it is a record nobody has looked at closely.

const ALL = { limit: 500 };

const published = async (entity) => {
  const page = await base44.entities[entity].filter({ status: 'published' }, ALL);
  return page.items || [];
};

const blank = (value) => !String(value || '').trim();

export default function useRecordFaults() {
  const [faults, setFaults] = useState(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const [solutions, actions, wire, drawings, checks] = await Promise.all([
        published('ClimateSolution'),
        published('ClimateAction'),
        published('ClimateNews'),
        published('ClimateCartoon'),
        base44.entities.ClimateLinkCheck.list('-checked_at', 2000),
      ]);
      if (!alive) return;

      // The three doors that carry a citation and a name.
      const cited = [...solutions, ...actions, ...wire];
      // Only these two have a picture field at all. Counting actions as "no picture" would
      // be a fault the record does not actually have, on the one page that cannot afford one.
      const pictured = [...solutions, ...wire];

      // One line per address: the newest check of each — the same rule the seal page and the
      // link band use, so the three rooms can never disagree about how many are gone.
      const newest = new Map();
      const rows = Array.isArray(checks) ? checks : checks.items || [];
      for (const r of rows) {
        const key = `${r.entry_id}|${r.kind || 'source'}|${r.url}`;
        const held = newest.get(key);
        if (!held || String(r.checked_at || '') > String(held.checked_at || '')) newest.set(key, r);
      }
      const gone = [...newest.values()].filter((r) => r.state === 'dead');

      setFaults([
        {
          n: cited.filter((r) => blank(r.editor)).length,
          what: 'with no name on them',
          why: 'A line nobody signed is a line nobody can be held to. Each one says “Unsigned” where the name should be, rather than being given a name it did not earn.',
          to: '/record',
        },
        {
          n: cited.filter((r) => (r.verification || 'single_source') === 'single_source').length,
          what: 'known from one origin only',
          why: 'One source saying a thing is a claim, not a fact. These are marked single-source on the entry itself and never quietly upgraded once they are famous.',
          to: '/record',
        },
        {
          n: cited.filter((r) => blank(r.source_url)).length,
          what: 'with no link to where they came from',
          why: 'An entry without its origin cannot be checked at all. It stays up and says so, rather than borrowing a link that looks right.',
          to: '/record',
        },
        {
          n: gone.length,
          what: 'printed addresses that no longer open',
          why: 'Named on the seal page rather than swapped for something plausible. A wrong link is the one failure a reader cannot detect, so it is worth less than no link at all.',
          to: '/seals',
        },
        {
          n: pictured.filter((r) => blank(r.image_url)).length,
          what: 'with no picture',
          why: 'A picture is not proof, but its absence is visible. It is counted here rather than covered with a picture that belongs to something else.',
          to: '/record',
        },
        {
          n: drawings.filter((r) => blank(r.for_line)).length,
          what: 'drawings with no line in the drawer’s own words',
          why: 'The record will not write that line for them. A drawing waiting for one is a drawing waiting, and the wall says so rather than inventing a caption.',
          to: '/wall',
        },
        {
          n: wire.filter((r) => blank(r.country)).length,
          what: 'wire stories with no country',
          why: 'Some are regional or global and have no single country to give. Those are honest gaps, and they are counted with the rest rather than guessed at.',
          to: '/wire',
        },
      ]);
    })().catch(() => { if (alive) setFaults([]); });
    return () => { alive = false; };
  }, []);

  return faults;
}