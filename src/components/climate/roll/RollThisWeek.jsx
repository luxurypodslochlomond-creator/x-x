import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';

// ── ONE HAND, ON THE FRONT, FOR A WEEK ──────────────────────────────────────
// Brian, 3 December: "can make it stay a week, the roll… if you think that's right."
// The roll is the warmest thing on this record — real people who open sources, in their
// own words — and it lived four taps deep, behind a link most readers never take. So one
// of them is printed on the front, for a week at a time.
//
// Nothing is stored and nothing is chosen by us: the week number picks the person, so
// every reader sees the same hand all week, the whole roll takes its turn, and no machine
// is ever deciding who is worth showing. A person only appears if they wrote the line
// themselves — the same rule the roll itself keeps.
const WEEK = 7 * 24 * 60 * 60 * 1000;
// A Monday, so the hand changes on a Monday morning rather than mid-week.
const FIRST_MONDAY = Date.UTC(2026, 0, 5);

function personOfTheWeek(people) {
  const withLine = (people || []).filter((p) => p && p.line && p.name);
  if (withLine.length === 0) return null;
  const weeks = Math.floor((Date.now() - FIRST_MONDAY) / WEEK);
  return withLine[((weeks % withLine.length) + withLine.length) % withLine.length];
}

export default function RollThisWeek() {
  const [person, setPerson] = useState(null);

  useEffect(() => {
    let alive = true;
    base44.functions
      .invoke('climateRoll', {})
      .then((res) => {
        if (!alive) return;
        setPerson(personOfTheWeek(res?.data?.people));
      })
      // The front of the record does not depend on the roll: if it cannot be read, the
      // band simply is not there.
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  if (!person) return null;

  return (
    <section className="record-roll-week border-b border-record-ink/20 bg-[#efe7d6] px-4 py-6 lg:px-10">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-record-red">
        This week on the roll · the people who check this record
      </p>

      <p
        className="mt-3 max-w-[46ch] text-[17px] leading-[1.6] text-record-ink"
        style={{ fontFamily: 'var(--font-reading)' }}
      >
        “{person.line}”
      </p>

      <p className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="text-[15px] leading-tight text-record-ink" style={{ fontFamily: 'var(--font-display)' }}>
          {person.name}
        </span>
        <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-record-muted">
          {person.is_keeper ? 'holds the keys' : 'reads the sources'}
        </span>
      </p>

      <Link
        to="/ClimateRoll"
        className="mt-3 inline-flex min-h-11 items-center font-mono text-[11px] uppercase tracking-[0.14em] text-record-red underline underline-offset-4"
      >
        Read the roll
      </Link>
    </section>
  );
}