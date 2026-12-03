import React from 'react';
import { Link } from 'react-router-dom';
import ClimateRecordShell from '@/components/climate/ClimateRecordShell';
import AskTheRecord from '@/components/climate/AskTheRecord';

// ── THE PAGE A VOLUNTEER IS SENT ───────────────────────────────────────────────
// Janine, 3 December: "We need to add solutions and crises. I will ask my new volunteer
// Chloe to search and tell her she and others can add to the platform… correct?"
//
// Correct — and the record had no single page to hand her. Everything a first-time
// contributor needs was already true and already written, but it was spread across the
// form's small print, the fellows page and the method, so a volunteer was being asked to
// assemble the rules of somebody else's record before she could send one thing. That is
// the friction that loses a volunteer on day one rather than on the tenth entry.
//
// This page has one job: Janine sends the link, Chloe reads it once, and then she sends
// something. Nothing here is a new promise. Every line is already true of the form.
const DOORS = [
  {
    n: '01',
    title: 'A crisis',
    line: 'Something at risk, somewhere, that people need to know about. Not a general worry — a thing that is happening, with a place and something to read.',
  },
  {
    n: '02',
    title: 'A solution',
    line: 'Something that works and that somebody else could copy. Any scale: one street, one school, one country.',
  },
  {
    n: '03',
    title: 'An action',
    line: 'Something a person can join or do — a cleanup, a planting, a meeting, a push on a policy. One way to reach it.',
  },
];

const STEPS = [
  'Find the thing and copy its link.',
  'Open the form and pick the door it belongs in.',
  'Paste the link and a few sentences into the box on the second screen. The machine reads what you pasted and fills the answers in for you to check.',
  'Correct anything it got wrong, then send it. Four screens: what it is, what happened, where it is and who says so, and who you are.',
];

function Label({ children }) {
  return <p className="text-[10px] font-black font-mono uppercase tracking-[0.22em] text-[#6b6258] mb-2">{children}</p>;
}

export default function ClimateAdding() {
  return (
    <ClimateRecordShell
      painted
      eyebrow="For whoever is sending something in"
      marker="What counts · the one rule · what happens next"
      title="Adding to the record"
      statement="Find something real, bring its link, and the record carries the rest."
      returnTo="/TogetherChangeClimate"
      returnLabel="Back to the record"
      footer="Together we can change the course of climate change. Built in honour of Janine M. H. Selendy and Horizon International — and released to the world, the planet, all of us."
    >
      {/* ── THE ONE RULE ── */}
      <section className="border-2 border-[#141210] bg-[#141210] px-4 py-5 lg:px-6 lg:py-6 mb-9">
        <p className="text-[10px] font-black font-mono uppercase tracking-[0.22em] text-[#f4efe4]/60 mb-2">The one rule</p>
        <p className="text-[#f4efe4] leading-tight" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 6vw, 34px)', letterSpacing: '-0.01em' }}>
          No source, no entry.
        </p>
        <p className="text-[12px] font-mono text-[#f4efe4]/75 leading-relaxed mt-2">
          One link to where the claim comes from, or the words of the person who saw it. That is the whole of what is asked. It is not to be difficult: an entry with no source is a rumour, and a rumour costs this record the only thing it has.
        </p>
        {/* ── HER LINE, UNDER THE RULE ──────────────────────────────────────────
            Janine, 3 December: "Remember always that everything we share has to be accurate."
            It is the one rule said in her own words by the person the record is built in
            honour of, so it is printed under the rule and signed — not paraphrased into the
            record's voice, because her voice is the reason anybody trusts the rule. */}
        <p className="mt-4 border-t border-[#f4efe4]/20 pt-3 text-[13.5px] leading-relaxed text-[#f4efe4]/90" style={{ fontFamily: 'var(--font-reading)' }}>
          &ldquo;Remember always that everything we share has to be accurate.&rdquo;
          <span className="mt-1.5 block text-[10px] font-black font-mono uppercase tracking-[0.2em] text-[#f4efe4]/55">
            Janine Selendy · the one rule, in her words
          </span>
        </p>
      </section>

      <AskTheRecord
        suggestions={[
          'What counts as a solution?',
          'Will my email be published?',
          'What happens after I send something?',
        ]}
      />

      {/* ── THE THREE DOORS, ONE LINE EACH ── */}
      <section className="mb-9">
        <Label>What goes in, and which door</Label>
        <div className="grid gap-3 lg:grid-cols-3">
          {DOORS.map(door => (
            <div key={door.n} className="border-2 border-[#141210] bg-[#efe7d6] p-4">
              <span className="inline-grid place-items-center min-w-[1.9rem] h-[1.9rem] border-2 border-[#141210] bg-[#e2602a] text-[#f4efe4] text-[11px] font-black font-mono -rotate-3 mb-3">{door.n}</span>
              <h2 className="font-black uppercase text-[#141210] leading-tight mb-1.5" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(18px, 5vw, 22px)' }}>{door.title}</h2>
              <p className="text-[13px] text-[#141210]/80 leading-relaxed" style={{ fontFamily: 'var(--font-reading)' }}>{door.line}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── THE FASTEST WAY IN ── */}
      <section className="mb-9">
        <Label>From a link to an entry</Label>
        <ol className="space-y-2.5">
          {STEPS.map((step, index) => (
            <li key={step} className="relative pl-7 text-[13.5px] text-[#141210] leading-relaxed" style={{ fontFamily: 'var(--font-reading)' }}>
              <span className="absolute left-0 top-0 font-mono font-black text-[#b3261e]">{String(index + 1).padStart(2, '0')}</span>
              {step}
            </li>
          ))}
        </ol>
      </section>

      {/* ── WHAT HAPPENS NEXT, AND WHAT IS NOT PRINTED ── */}
      <section className="grid gap-4 lg:grid-cols-2 mb-9">
        <div>
          <Label>What happens after you send it</Label>
          <ul className="space-y-2.5">
            {[
              'It waits for a person to read it. Nothing goes up on the machine’s word — the machine fills the form, it does not decide.',
              'If it goes up, it goes up with its source and its credit attached, and it can be opened by anyone on earth without a sign-in.',
              'If it is held back, that is a decision a person made, and it is kept with the reason written down.',
              'It is never sold, never ranked, and nothing on this record is behind a payment.',
            ].map(line => (
              <li key={line} className="relative pl-5 text-[13px] text-[#141210] leading-relaxed" style={{ fontFamily: 'var(--font-reading)' }}>
                <span className="absolute left-0 top-0 text-[#141210] font-black">✓</span>{line}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Label>Your name and your email</Label>
          <ul className="space-y-2.5">
            {[
              'A name and an email are asked for so the record can answer you about what you sent.',
              'Your email is never printed, never handed to a reader, and never sold.',
              'If giving your name could put you at risk, write “no name”. Nothing checks it, and a person still reads what you sent.',
              'No account, no charge, any country, any language. Send as many as you like — there is no quota and nobody is counting.',
            ].map(line => (
              <li key={line} className="relative pl-5 text-[13px] text-[#141210] leading-relaxed" style={{ fontFamily: 'var(--font-reading)' }}>
                <span className="absolute left-0 top-0 text-[#141210] font-black">✓</span>{line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── THE WAY IN ── */}
      <section className="border-t-2 border-[#141210] pt-5">
        <p className="text-[13px] text-[#141210] leading-relaxed mb-3" style={{ fontFamily: 'var(--font-reading)' }}>
          The form is on the record’s own front page, in the ink band near the top that says “Add to the record”. If you would rather send it as a mail, send it as a mail — the record will read it.
        </p>
        <Link
          to="/TogetherChangeClimate"
          className="inline-flex min-h-11 items-center border-2 border-[#141210] bg-[#141210] px-4 py-2 font-black uppercase tracking-[0.08em] text-[#f4efe4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b3261e]"
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(15px, 4vw, 18px)' }}
        >
          Open the record
        </Link>
      </section>
    </ClimateRecordShell>
  );
}