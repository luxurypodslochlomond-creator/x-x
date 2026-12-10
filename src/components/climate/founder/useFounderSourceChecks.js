import { useEffect, useMemo, useState } from 'react';
import { base44 } from '@/api/base44Client';

// ── THE SOURCES ARE OPENED, AND IT SHOWS ────────────────────────────────────────
// Every other page on the record prints a state beside its links because the record has
// gone and knocked on them. The founder page printed none, so its twenty-five addresses
// were the only ones a reader had to take on trust.
//
// One request for the whole page: twenty-five rows each asking for the same list would be
// twenty-five round trips to say one thing. The promise itself is held, not just the answer,
// because every row asks on the same first render, before any answer has come back.
let settled = null;
let asked = null;

function ask() {
  if (!asked) {
    asked = base44.entities.ClimateLinkCheck
      .filter({ entry_type: 'founder' }, { limit: 200 })
      .then((page) => {
        settled = page.items || [];
        return settled;
      })
      .catch(() => {
        settled = [];
        return settled;
      });
  }
  return asked;
}

export default function useFounderSourceChecks() {
  const [rows, setRows] = useState(settled);

  useEffect(() => {
    if (settled) return;
    let live = true;
    ask().then((list) => { if (live) setRows(list); });
    return () => { live = false; };
  }, []);

  return useMemo(() => {
    const byUrl = new Map();
    (rows || []).forEach((row) => byUrl.set(row.url, row));
    return byUrl;
  }, [rows]);
}

// What the record says about a link, in its own words. Nothing is printed for a link the
// record has not opened yet: no line is more honest than "checked", and a page that has not
// looked has nothing to say.
export function checkLine(row) {
  if (!row || !row.state) return null;
  const when = row.checked_at
    ? new Date(row.checked_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : '';
  const said = {
    resolves: 'opens',
    blocked: 'the site refuses a machine · the source is very likely fine',
    dead: 'no longer opens',
    unreachable: 'did not answer · may be temporary',
  }[row.state] || row.state;
  return { state: row.state, text: when ? `${said} · checked ${when}` : said };
}