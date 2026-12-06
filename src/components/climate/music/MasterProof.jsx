import React from 'react';

// ── ZERO LOSS, SAID BEFORE THE FORM RATHER THAN AFTER ───────────────────────────
// Every other place on the internet asks a musician to trust a promise about their
// master. This one does the opposite: the first kilobyte of the file is read on their own
// device, before anything is uploaded, and the record prints back what it found — the real
// format, the real length, and a fingerprint of the exact bytes. If the card says 24-bit
// and they meant to send the 16-bit mixdown, they find out at the door and not afterwards.
//
// That is the whole of the claim, and it is checkable rather than believed: what the
// record says about a master is the master's own truth, read out of the file.
const FACTS = [
  {
    head: 'The file itself, never a link',
    body: 'Not a stream, not a download that dies, not a player somewhere else. The master you hand over is stored as you gave it and served from the record.',
  },
  {
    head: 'Read back to you before it leaves your machine',
    body: 'The record opens the file and prints its real format, its real length and its fingerprint — the format read out of the header, never typed in by anybody, including you.',
  },
  {
    head: 'Never converted. Ever.',
    body: 'No re-encoding, no trimming, no normalising, no cut taken. A FLAC stays a FLAC. A 24-bit master does not quietly become a 16-bit one to save space.',
  },
];

export default function MasterProof() {
  return (
    <section className="border-y border-[#141210]/20 py-5">
      <p className="font-mono text-[10px] font-black uppercase tracking-[0.22em] text-[#b3261e] mb-4">
        Zero loss, in three parts
      </p>
      <ol className="space-y-4">
        {FACTS.map((fact, i) => (
          <li key={fact.head} className="flex gap-3">
            <span className="font-mono text-[10px] font-black text-[#5a5246] pt-0.5 w-4 flex-shrink-0">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span>
              <span className="block text-[13px] font-black font-mono uppercase tracking-wide text-[#141210]">
                {fact.head}
              </span>
              <span className="mt-1 block text-[12px] leading-relaxed text-[#5a5246]">
                {fact.body}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}