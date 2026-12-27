import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import ClimateRecordShell from '@/components/climate/ClimateRecordShell';

// ── TAKE IT AWAY ──────────────────────────────────────────────────────────────
// Brian, 27 December: "x=x commons coolasfuck… stand up to any scrutiny technological
// or not."
//
// The record could be read by anybody and taken by nobody. That is the difference
// between a commons and a lending library, and it is the one gap a serious reader finds
// first: if the whole thing lives as rows in somebody else's database, then its survival
// depends on a subscription, a server, and a company that has not been founded yet.
//
// So this page is one button and no account. It hands over every published entry with
// its source, its signer, how well it is known, its corrections and its seal — a file a
// stranger can keep, host, mirror, print, or read in twenty years when this address is
// gone. Nothing is asked for in return, and nothing is recorded about who asked.
//
// It says plainly what it leaves behind, too. A copy that hides its own edges is worse
// than a smaller copy that names them, and the two tables left out are named on the page
// rather than discovered later by somebody comparing files.
export default function ClimateTakeAway() {
  const [state, setState] = useState('idle');
  const [counts, setCounts] = useState(null);
  const [error, setError] = useState('');

  const take = async () => {
    setState('working');
    setError('');
    try {
      const res = await base44.functions.invoke('climateRecordExport', {});
      const data = res?.data;
      if (!data || data.error) throw new Error(data?.error || 'The record could not be read just now.');
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `x-equals-x-record-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      setCounts(data.counts || null);
      setState('taken');
    } catch (e) {
      setError(e?.message || 'The record could not be read just now.');
      setState('idle');
    }
  };

  return (
    <ClimateRecordShell
      painted
      eyebrow="THE RECORD"
      marker="The whole record · one file · no account"
      title="Take it away"
      statement="Every published entry, with its source, its signer, how well it is known, any correction made in daylight, and the fingerprint that proves the words have not moved. One file. Nothing asked for in return."
      returnTo="/TogetherChangeClimate"
      returnLabel="Back to the record"
      footer="No account, no email, no record of who took it. A copy is the only part of a record that outlives the server it sits on."
    >
      <div className="mb-6">
        <button
          type="button"
          onClick={take}
          disabled={state === 'working'}
          className="w-full sm:w-auto px-5 py-3 bg-record-ink text-record-paper border border-record-ink font-mono text-[11px] font-bold uppercase tracking-[0.16em] disabled:opacity-60"
        >
          {state === 'working' ? 'Reading the record…' : state === 'taken' ? 'Take it again' : 'Take the whole record'}
        </button>

        {state === 'taken' && (
          <p className="mt-3 text-[13px] leading-[1.6] text-record-botanical" style={{ fontFamily: 'var(--font-reading)' }}>
            It is on your machine now
            {counts ? ` — ${Object.values(counts).reduce((a, b) => a + b, 0)} records across ${Object.keys(counts).length} tables` : ''}. Keep it, host it, copy it on. It does not need us.
          </p>
        )}

        {error && (
          <p className="mt-3 text-[13px] leading-[1.6] text-record-red" style={{ fontFamily: 'var(--font-reading)' }}>
            {error}
          </p>
        )}
      </div>

      <div className="mb-6">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-record-muted mb-2">What is in the file</p>
        <ul className="space-y-2 text-[13px] leading-[1.6] text-record-ink" style={{ fontFamily: 'var(--font-reading)' }}>
          <li>— Every published crisis, solution, action, story on the wire, gathering, photograph, drawing, track and listener line.</li>
          <li>— For each one: who says so, the link to the origin, when the origin published it, how well it is known, and the name of the person who signed it or a plain statement that nobody has.</li>
          <li>— Every correction made in daylight, with its date.</li>
          <li>— The seal of each entry: a fingerprint of its exact words, so your copy can be proved identical to what the record signed.</li>
          <li>— No contact address of anybody's, anywhere. Not a submitter's, not an artist's, not a host's.</li>
        </ul>
      </div>

      <div className="mb-6">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-record-muted mb-2">What it leaves behind, and why</p>
        <p className="text-[13px] leading-[1.6] text-record-ink" style={{ fontFamily: 'var(--font-reading)' }}>
          Two tables are for the record's custodians: the kept copy of what each source said on the day it was cited,
          and the record's own diary of decisions. Neither holds a word a reader cannot already see on the record, and
          every entry in the file still carries the link to its origin. The file says this itself, in its own words,
          so nobody has to find out by comparing.
        </p>
      </div>

      <div>
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-record-muted mb-2">How to check the copy</p>
        <p className="text-[13px] leading-[1.6] text-record-ink" style={{ fontFamily: 'var(--font-reading)' }}>
          Take the fingerprint for any entry, hash that entry as it stands in your file with SHA-256, and compare the
          two. If they match, the words have not moved since they were sealed. If they do not, the record edited
          something after signing it — and that is worth knowing, which is the whole reason the fingerprint travels
          with the copy. The same check runs on the record's own seals page, in your own browser rather than on our
          server, so it never asks you to trust the people who built this.
        </p>
      </div>
    </ClimateRecordShell>
  );
}