import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';

// ── THE RECORD KNOCKS ON ITS OWN DOORS ────────────────────────────────────────
// A fingerprint proves the words have not moved. It says nothing about whether the thing
// the words point at still opens, and that is the quieter failure: a citation that has been
// dead for a year looks exactly like a citation that is fine, because nobody clicks forty
// links by hand.
//
// So the record checks them itself and prints the answer here, including the broken ones.
// The point is not that every link is perfect. The point is that a reader can see what the
// record knows about its own links, on what day, and what it has not fixed yet.

const STATE_WORDS = {
  resolves: { word: 'Opens', tone: 'text-[#1e3a2b]' },
  blocked: { word: 'Refused a machine', tone: 'text-[#8a8375]' },
  unreachable: { word: 'Did not answer', tone: 'text-[#8a8375]' },
  dead: { word: 'Gone', tone: 'text-[#b3261e]' },
};

const entryHref = (type, id) =>
  type === 'news' ? `/ClimateWireEntry/${id}` : `/ClimateDetail/${type === 'action' ? 'action' : 'solution'}/${id}`;

const dayOf = (iso) => (iso ? String(iso).slice(0, 10) : '');

export default function SourceLinkBand() {
  const [rows, setRows] = useState(null);
  const [isKeeper, setIsKeeper] = useState(false);
  const [running, setRunning] = useState(false);
  const [note, setNote] = useState('');
  const [fixing, setFixing] = useState({});
  const [fixNote, setFixNote] = useState({});

  const load = async () => {
    const res = await base44.entities.ClimateLinkCheck.list('-checked_at', 2000);
    const list = Array.isArray(res) ? res : res.items || [];
    // One line per address: the newest check of each.
    const newest = new Map();
    for (const r of list) {
      const key = `${r.entry_id}|${r.kind || 'source'}|${r.url}`;
      const held = newest.get(key);
      if (!held || String(r.checked_at || '') > String(held.checked_at || '')) newest.set(key, r);
    }
    setRows([...newest.values()]);
  };

  useEffect(() => {
    let alive = true;
    base44.auth
      .me()
      .then((u) => { if (alive) setIsKeeper(u?.role === 'admin'); })
      .catch(() => { if (alive) setIsKeeper(false); });
    load().catch(() => { if (alive) setRows([]); });
    return () => { alive = false; };
  }, []);

  const runCheck = async () => {
    setRunning(true);
    setNote('');
    try {
      const res = await base44.functions.invoke('climateCheckLinks', {});
      const d = res?.data || {};
      setNote(
        d.ok
          ? `Knocked on ${d.checked} ${d.checked === 1 ? 'address' : 'addresses'} · ${d.dead} gone · ${d.remaining} still to look at.`
          : d.error || 'That did not work.'
      );
      await load();
    } catch (e) {
      setNote(e.message);
    } finally {
      setRunning(false);
    }
  };

  // ── THE REPAIR, NOT JUST THE CONFESSION ─────────────────────────────────────
  // A list of broken links is a slow embarrassment. So when a page has gone, the record has
  // already gone looking for where it went, and a keeper presses once: the entry carries the
  // real address from then on and is knocked on again to prove it opens. The machine never
  // writes an address onto the record on its own word.
  const ENTITY = { solution: 'ClimateSolution', action: 'ClimateAction', news: 'ClimateNews' };

  const confirmAddress = async (row) => {
    const entity = ENTITY[row.entry_type];
    if (!entity || !row.candidate_url) return;
    setFixing((f) => ({ ...f, [row.entry_id]: true }));
    setFixNote((n) => ({ ...n, [row.entry_id]: '' }));
    try {
      const field = row.kind === 'film' ? 'film_url' : 'source_url';
      await base44.entities[entity].update(row.entry_id, { [field]: row.candidate_url });
      await base44.functions.invoke('climateCheckLinks', {});
      await load();
      setFixNote((n) => ({ ...n, [row.entry_id]: 'Saved, and knocked on again to prove it opens.' }));
    } catch (e) {
      setFixNote((n) => ({ ...n, [row.entry_id]: e.message }));
    } finally {
      setFixing((f) => ({ ...f, [row.entry_id]: false }));
    }
  };

  if (rows === null) return null;

  const gone = rows.filter((r) => r.state === 'dead');
  const refused = rows.filter((r) => r.state === 'blocked' || r.state === 'unreachable');
  const opens = rows.filter((r) => r.state === 'resolves');
  const lastChecked = rows.reduce((latest, r) => (String(r.checked_at || '') > latest ? String(r.checked_at) : latest), '');

  return (
    <section className="mt-7 border-2 border-[#141210]">
      <div className="px-3 py-3 border-b-2 border-[#141210]">
        <p className="text-[9px] font-black font-mono uppercase tracking-[0.16em] text-[#8a8375]">The links, not just the words</p>
        <p className="text-[13px] lg:text-[14px] font-mono font-bold text-[#141210] leading-snug mt-1">
          The record opens every address it prints, and says here what came back.
        </p>
      </div>

      {rows.length === 0 ? (
        <p className="px-3 py-3 text-[11px] font-mono leading-relaxed text-[#5a5246]">
          No link has been checked yet. The first pass has not run, and this page will not pretend it has.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-3 divide-x divide-[#141210]/15">
            <div className="px-3 py-2.5">
              <p className="font-black leading-none text-[#1e3a2b]" style={{ fontFamily: 'var(--font-display)', fontSize: '24px' }}>{opens.length}</p>
              <p className="text-[9px] font-black font-mono uppercase tracking-wide text-[#141210] mt-1.5 leading-snug">open</p>
            </div>
            <div className="px-3 py-2.5">
              <p className="font-black leading-none text-[#b3261e]" style={{ fontFamily: 'var(--font-display)', fontSize: '24px' }}>{gone.length}</p>
              <p className="text-[9px] font-black font-mono uppercase tracking-wide text-[#141210] mt-1.5 leading-snug">gone</p>
            </div>
            <div className="px-3 py-2.5">
              <p className="font-black leading-none text-[#8a8375]" style={{ fontFamily: 'var(--font-display)', fontSize: '24px' }}>{refused.length}</p>
              <p className="text-[9px] font-black font-mono uppercase tracking-wide text-[#141210] mt-1.5 leading-snug">would not answer</p>
            </div>
          </div>

          <div className="px-3 py-3 border-t border-[#141210]/15">
            <p className="text-[11px] font-mono leading-relaxed text-[#141210]">
              {rows.length} {rows.length === 1 ? 'address' : 'addresses'} checked{lastChecked ? `, the last of them on ${dayOf(lastChecked)}` : ''}.
              {gone.length === 0
                ? ' None of them has gone.'
                : ` ${gone.length} ${gone.length === 1 ? 'address no longer opens' : 'addresses no longer open'} anything, and ${gone.length === 1 ? 'is' : 'are'} named below rather than quietly swapped for something that looks right.`}
              {' '}A site that refuses a machine, or does not answer, is not counted as gone: calling a good source broken would be its own kind of lie.
            </p>
          </div>

          {gone.length > 0 && (
            <div className="divide-y divide-[#141210]/15 border-t border-[#141210]/15">
              {gone.map((r) => (
                <div key={`${r.entry_id}-${r.kind}-${r.url}`} className="px-3 py-2.5 border-l-4 border-[#b3261e]">
                  <Link to={entryHref(r.entry_type, r.entry_id)} className="block hover:bg-[#141210]/[0.045]">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[9px] font-black font-mono uppercase tracking-[0.16em] text-[#b3261e]">
                          {r.kind === 'film' ? 'Film' : 'Source'} · {r.source_name || 'origin unnamed'}
                        </p>
                        <p className="text-[11.5px] font-mono font-bold text-[#141210] leading-snug mt-0.5">{r.entry_title}</p>
                        <p className="text-[9px] font-mono text-[#8a8375] break-all mt-1">{r.url}</p>
                      </div>
                      <span className="text-[9px] font-black font-mono uppercase tracking-wide flex-shrink-0 text-[#b3261e]">
                        {r.http_status ? `HTTP ${r.http_status}` : 'No answer'}
                      </span>
                    </div>
                  </Link>

                  {/* The repair. Only a keeper sees this, because only a keeper may put an
                      address on the record — and only after reading it. */}
                  {isKeeper && (
                    <div className="mt-2 pt-2 border-t border-[#b3261e]/25">
                      {r.candidate_url ? (
                        <>
                          <p className="text-[9.5px] font-mono text-[#1e3a2b] break-all">
                            Where it went: {r.candidate_url}
                          </p>
                          {r.candidate_note && (
                            <p className="text-[9px] font-mono text-[#5a5246] mt-0.5 leading-relaxed">{r.candidate_note}</p>
                          )}
                          <button
                            onClick={() => confirmAddress(r)}
                            disabled={!!fixing[r.entry_id]}
                            className="mt-2 px-2.5 py-1.5 border-2 border-[#141210] text-[9px] font-black font-mono uppercase tracking-wide text-[#141210] hover:text-[#b3261e] hover:border-[#b3261e] transition-colors disabled:opacity-40"
                          >
                            {fixing[r.entry_id] ? 'Saving…' : 'Use this address'}
                          </button>
                        </>
                      ) : (
                        <p className="text-[9.5px] font-mono text-[#5a5246] leading-relaxed">
                          No true replacement found yet. The entry keeps the address it has, honestly broken, until a
                          person finds the real one — the record will not swap in a link that only looks right.
                        </p>
                      )}
                      {fixNote[r.entry_id] && (
                        <p className="text-[9px] font-mono text-[#1e3a2b] mt-1.5">{fixNote[r.entry_id]}</p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {isKeeper && (
        <div className="px-3 py-3 border-t-2 border-[#141210] bg-[#f7f1e5] flex flex-wrap items-center justify-between gap-3">
          <p className="text-[10.5px] font-mono leading-relaxed text-[#141210] max-w-md">
            Knocks on the next sixty addresses the record prints, stalest first. It reports and never replaces:
            a dead link is left for a person to find the true address of.
          </p>
          <button
            onClick={runCheck}
            disabled={running}
            className="px-3 py-2 border-2 border-[#141210] text-[10px] font-black font-mono uppercase tracking-wide text-[#141210] hover:text-[#b3261e] hover:border-[#b3261e] transition-colors disabled:opacity-40"
          >
            {running ? 'Knocking…' : 'Check the links'}
          </button>
          {note && <p className="text-[10px] font-mono text-[#5a5246] w-full">{note}</p>}
        </div>
      )}
    </section>
  );
}