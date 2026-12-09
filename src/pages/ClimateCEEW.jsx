import React from 'react';
import ClimateRecordShell from '@/components/climate/ClimateRecordShell';
import CopyLine from '@/components/climate/CopyLine';
import CeewWallPreview from '@/components/climate/ceew/CeewWallPreview';
import { RECORD_HOME } from '@/components/climate/recordAddress';

// ── THE BODY THE WALL IS BEING BUILT TOWARD ──────────────────────────────────
// Brian, 9 December: "could do some coolasfuck research on CEEW and can you do what's
// needed please". So this is the research, written down where he can use it: what the
// Council on Energy, Environment and Water says it is, in its own published words, what
// Alina Sen already runs there, the one number their outreach lives on, and an ask small
// enough that saying no to any part of it costs her nothing.
//
// It is read from their own pages and nowhere else — /our-story, /funding, /our-team and
// Alina's own staff page — because the first thing a communications office checks is
// whether you have actually read them, and the second is whether you have quoted them
// right. Every line below is theirs. The only things on this page that are ours are the
// ask and the note at the foot of it.
//
// It is behind the record's key, like the host brief, and for the same reason: a page that
// names a person and proposes something to her before she has read it is a document for one
// correspondent, not a page for the world. She gets the note; nobody gets to quote it back
// at her first.

const CEEW = 'https://www.ceew.in';

const WHAT_THEY_SAY = [
  {
    q: '“One of Asia’s leading not-for-profit policy research institutions.”',
    w: 'CEEW uses data, integrated analysis, and strategic outreach to explain, and change, the use, reuse, and misuse of resources. Not a campaign. An institution that has decided the argument is won by evidence.',
    to: `${CEEW}/our-story`,
  },
  {
    q: '“Funding and findings are mutually exclusive. Non-partisan. Editorial independence is sacred.”',
    w: 'One of three values printed on their own story page. The other two are Integrated and International.',
    to: `${CEEW}/our-story`,
  },
  {
    q: '“We separate clients from funding institutions. Funders are never given the right to final review of any of our publications prior to release.”',
    w: 'Their funding page, in their own words. This is the same promise the record makes and prints on its own method page, arrived at separately, by people who have been defending it for a decade longer.',
    to: `${CEEW}/funding`,
  },
  {
    q: '“It makes all its research and analysis freely available to the public.”',
    w: 'Also their funding page. Nothing behind a sign-in, which is the record’s own rule and the reason the wall has never asked a reader to make an account.',
    to: `${CEEW}/funding`,
  },
];

const MONEY = [
  ['56.56%', 'Foundations'],
  ['30.15%', 'Bilateral and multilateral bodies'],
  ['6.28%', 'Interest and other income'],
  ['3.59%', 'Corporations'],
  ['2.83%', 'NGOs and other institutions'],
  ['0.53%', 'Individuals'],
  ['0.06%', 'Governments'],
];

const ALINA = [
  'Communications Fellow at CEEW, and at CEEW since 2017. She leads the publications, films and special-projects vertical inside the Outreach team.',
  'Four hundred and more research publications have gone out under that team, along with Humans of CEEW, the annual reports, the anniversary films and public service ads.',
  'She conceptualised and manages What On Earth!®, CEEW’s cartoon series on sustainability. It is a registered mark. It is hers.',
  'She has put climate science beside music bands, a card deck game (CEEW Deal for Climate), and performance poets, to reach people who will never read a policy paper.',
  'Thirty years across sectors before and beyond this: PlanB Communication Partners, a design outfit in New Delhi; Naandi Foundation, where she launched the Mahindra Group’s first CSR platform; The Times of India; Books for Change for ActionAid; Johns Hopkins; Oxfam’s Centre for Development Communication. Sophia College, Mumbai; a postgraduate diploma in Social Communications Media.',
];

const ASK = [
  {
    n: '01',
    title: 'A room on the wall for the series',
    body: 'Not a campaign, not a takeover: a permanent room where each What On Earth! drawing has its own address, CEEW’s credit printed on it, and a link to where it was first published. Nothing of theirs is carried without their word, and any drawing comes down the same day they ask. The wall has never removed anything quietly and will not start with theirs.',
  },
  {
    n: '02',
    title: 'One person’s name beside the room',
    body: 'Hers, or whoever she names. Every room on the record is signed by a person, so a reader can hold somebody to it rather than a logo. A room with no name on it says so plainly, which is worse for everybody than a name.',
  },
  {
    n: '03',
    title: 'If a line exists for it, the cartoonists paid',
    body: 'If a line exists for it, CEEW pays its own cartoonists from it — not us. The record never sends money into India: it prints the payment in the open, with the fee and the date, exactly as it prints its own. That single decision keeps the room out of a foreign contribution, out of a cross-border transfer, and out of anybody’s compliance file, and it is why the money part of this ask is the easiest one to say yes to.',
  },
];

const NOT_CLAIMED = [
  'That CEEW is a partner. A partner is a word with money and obligation in it, and nothing is signed.',
  'That CEEW is a collective of the record. The cartoonists are a collective. An institution is an institution, and calling it something warmer is the kind of flattery that gets a first letter filed.',
  'That CEEW funds the record, or has been asked to. They have not.',
  'That Alina has agreed to anything. She has answered four questions and been generous with her time. That is all, and it is enough to write to her.',
];

// ── WHAT THE ARTIST KEEPS ────────────────────────────────────────────────────
// Brian, 9 December: "artists looked after bro in terms of best on earth for them to get
// noticed for right reasons". So this is written as a promise a cartoonist could hold the
// record to, not as a warm sentence about valuing artists. Every line is a rule the wall
// already keeps, and the one that is law is named as law.
const ARTIST = [
  'Your drawing stays yours. Nothing is assigned, nothing is signed over, and there is no form that takes it from you.',
  'Your name is printed on it, spelled the way you spell it, and never after anybody else’s. If the name is wrong, it is wrong in public and gets fixed in public.',
  'What the drawing is for is printed in your own words, quoted, and the record never writes that line for you.',
  'Nothing is re-drawn, restyled, recoloured or cropped into a different meaning. What hangs on the wall is the file you sent.',
  'No machine’s reading of your drawing is ever printed as your words. If the record’s machine has a reading, it is labelled as the machine’s and kept apart from yours.',
  'You can ask for it to come down, and it comes down the same day, and the record says it came down instead of going quiet about it.',
  'Nobody pays to be on the wall, nothing on the wall is ever sold, and no drawing is ever put behind a sign-in or an account.',
];

// ── THE FOUR QUESTIONS INDIA PUTS IN FRONT OF THIS ──────────────────────────
// Alina raised it and she is right to: there is legislation over there, and a UK community
// interest company turning up with a good idea and a cheque is exactly how a good idea becomes
// somebody else's compliance problem. Named plainly, with what the record does about each —
// and with the one decision that takes three of the four off the table entirely.
const INDIA = [
  {
    title: 'The Foreign Contribution (Regulation) Act',
    body: 'Foreign money reaching an Indian hand is regulated, and since 2020 more tightly: contributions confined to one designated account, sub-granting to other organisations prohibited, administrative costs capped. CEEW is FCRA-registered, which means it can receive foreign money, and also means its finance office carries the compliance on every rupee of it. The whole question turns on one distinction that is theirs to draw and not ours: whether money from us is a gift, which is a contribution, or an invoice, which is payment for work. It has to be answered by their advisers, in writing, before anything is sent.',
  },
  {
    title: 'The Digital Personal Data Protection Act, 2023',
    body: 'It reaches a foreign platform that handles the personal data of people in India, which is exactly what a submission form does the moment it takes a cartoonist’s email address. So the address is asked for with its purpose written on the form, it is used for nothing but reaching that person about that drawing, only a keeper can read it back, and it is deleted on request. Nothing else about a contributor is collected: no phone, no address, no account, and no tracking of any kind.',
  },
  {
    title: 'India’s Copyright Act, 1957, section 57',
    body: 'The author’s special rights — to be named, and to stop the work being distorted — survive assignment. An Indian cartoonist keeps their name and the integrity of their drawing even after the copyright has been signed away. So the wall’s rule about names and about never altering a drawing is not generosity on our part: it is their own law, printed.',
  },
  {
    title: 'What On Earth!® is a registered mark',
    body: 'It belongs to CEEW. It is never used as the wall’s own name, never turned into a section heading, never put on anything the record makes, and never reproduced without the ® kept and their credit beside it. The wall names the series only where it is describing the series.',
  },
];

const NOTE = `A note to Alina Sen, CEEW

Dear Alina,

Thank you for the four questions, and for answering them straight. I have put the answers in writing so that nothing rests on a phone call: ${RECORD_HOME}/ClimateCartoons/Answered

One thing I did not say clearly, and want to say plainly now.

What On Earth! is the closest thing I have seen to what this record is for. A cartoon series about sustainability, made to be understood by anyone, with a name on every drawing. The wall does the same thing with two additions and one removal. Each drawing gets a permanent address, so it can still be cited in ten years. Each drawing prints the entry it answers, so a reader can follow it to the source. And nothing comes down when a campaign ends.

It is not an empty room either. The wall already carries 32 drawings from Nigeria, the DRC, Egypt and Tanzania, every one with the artist's name on it and a link to where it was first published. What On Earth! would be standing beside them rather than filling a gap.

One more thing, and it is the part that matters most to me. I am not going to send money into India. If there is a line for paying cartoonists, it should be yours, paid by you, and the record will print the payment in the open so anyone can see where it went. What crosses the border is a link, not a transfer. I would rather the room open with nothing in it than open with a compliance question attached to your name.

The ask is small, and you can refuse any part of it.

1. A room on the wall for the series, with CEEW credited on every drawing and a link to where each was first published. Nothing of yours is carried without your word, and any drawing comes down the same day you ask.

2. One person's name beside the room, yours or whoever you name, so a reader can hold a person to it rather than a logo.

3. If a line exists for it, the cartoonists paid, by CEEW, from your own outreach budget. I will not send money across a border and put your finance office in the middle of it. The record prints the payment in the open, with the fee and the date, so you would see exactly where it went and to whose hand.

I am not asking CEEW to endorse the record, to fund it, or to be called a partner. Nothing is signed, so I will not use a word that suggests something is. The record prints what it has not got, in public, on the same page as what it has. That is the only reason it is worth an institution's time.

With thanks and respect,
Brian Hughes
Universal Frequency51 CIC, Scotland`;

function Section({ n, title, children }) {
  return (
    <section className="mb-8 lg:mb-11">
      <div className="flex items-baseline gap-2 mb-2.5">
        <span className="text-[10px] font-black font-mono text-[#e2602a]">{n}</span>
        <h2
          className="font-black uppercase text-[#141210] leading-tight"
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(19px, 1.9vw, 27px)', letterSpacing: '-0.01em' }}
        >
          {title}
        </h2>
      </div>
      <div className="space-y-3 text-[12px] lg:text-[13px] font-mono leading-relaxed lg:leading-[1.8] text-[#141210]">
        {children}
      </div>
    </section>
  );
}

export default function ClimateCEEW() {
  return (
    <ClimateRecordShell
      eyebrow="For Alina Sen · Communications Fellow, CEEW"
      marker="Read from their own pages, 9 December 2026 · nothing here is claimed on their behalf"
      title="CEEW"
      statement="The Council on Energy, Environment and Water, in its own published words: what it says it is, what Alina Sen already runs there, the room she would be joining, what the artist keeps, the four questions India's own law puts in front of it, and the one ask — small enough that she can say no to any part of it and still say yes to the rest."
      returnTo="/ClimateCartoons"
      returnLabel="Back to the wall"
      footer="Written for one correspondent, and kept behind the record's key for that reason. If she says yes, the room goes on the wall and her name goes on it. If she says no, this page stays here as the record of having read them properly before asking."
    >
      <div className="flex flex-wrap items-center gap-2 mb-7">
        <CopyLine text={NOTE} label="Copy the note to Alina" />
        <a
          href={`${CEEW}/alina-sen`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-2 border-2 border-[#141210] text-[10px] font-black font-mono uppercase tracking-wide text-[#141210] hover:text-[#b3261e] hover:border-[#b3261e] transition-colors"
        >
          Her own staff page
        </a>
        <a
          href={`${CEEW}/funding`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-2 border-2 border-[#141210] text-[10px] font-black font-mono uppercase tracking-wide text-[#141210] hover:text-[#b3261e] hover:border-[#b3261e] transition-colors"
        >
          Their funding page
        </a>
      </div>

      <Section n="01" title="What they say they are">
        <p>
          Quoted, not summarised. Every line below is theirs, and each one opens the page it came from so
          that nothing on this sheet has to be taken on our word.
        </p>
        <div className="border-2 border-[#141210] divide-y divide-[#141210]/15 mt-1">
          {WHAT_THEY_SAY.map((item) => (
            <div key={item.q} className="px-3 lg:px-4 py-3">
              <p className="text-[12px] lg:text-[13px] font-black font-mono leading-relaxed text-[#141210]">{item.q}</p>
              <p className="text-[11px] lg:text-[11.5px] font-mono leading-relaxed text-[#5a5246] mt-1.5">{item.w}</p>
              <a
                href={item.to}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-[9.5px] font-black font-mono uppercase tracking-wide text-[#b3261e] hover:underline"
              >
                {item.to.replace('https://www.', '')} →
              </a>
            </div>
          ))}
        </div>
        <p className="text-[11px] font-mono leading-relaxed text-[#5a5246] border-l-4 border-l-[#141210]/25 pl-3 mt-1">
          Read those four together and something plain falls out: the record is not asking CEEW to adopt a new
          principle. It is asking them to recognise one they already publish, and to let a cartoon series they
          already own stand somewhere it will still be standing after the campaign ends.
        </p>
      </Section>

      <Section n="02" title="The number the series lives on">
        <p>
          From their own funding page, for 2023–24. Their money is mostly philanthropic and institutional, and
          they publish the split themselves, which almost nobody does.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-1">
          {MONEY.map(([n, label]) => (
            <div key={label} className="border-2 border-[#141210] px-2.5 py-2">
              <p className="text-[15px] font-black font-mono text-[#b3261e] leading-none">{n}</p>
              <p className="text-[9px] font-mono uppercase tracking-wide text-[#5a5246] mt-1 leading-snug">{label}</p>
            </div>
          ))}
        </div>
        <p className="mt-3">
          And the line that matters here: <strong>Outreach is 3.60% of their focus-area spend</strong>. Against
          14.16% for clean air and 14.13% for industrial sustainability. A cartoon series lives inside that
          3.60%, which means the wall is not asking for a new department. It is asking for a room off a corridor
          that already exists.
        </p>
        <p className="text-[11px] font-mono leading-relaxed text-[#5a5246] border-l-4 border-l-[#141210]/25 pl-3">
          Named among their funders, all published by CEEW: the Gates Foundation, the Bloomberg Family Foundation,
          the MacArthur Foundation, the IKEA Foundation, the European Climate Foundation, the Sequoia Climate Fund,
          Open Philanthropy, the World Resources Institute, NRDC, the Clean Air Fund and Rainmatter. That list is
          theirs to publish and ours only to read — and it is worth knowing that the bodies who fund evidence are
          also the bodies who fund the telling of it.
        </p>
      </Section>

      <Section n="03" title="What Alina already runs">
        <p>
          From her own staff page at CEEW. This is the part that changes the letter: the wall is not a new idea
          being sold to her. It is her own idea, with a permanent address.
        </p>
        <ul className="border-2 border-[#141210] divide-y divide-[#141210]/12">
          {ALINA.map((line) => (
            <li key={line} className="px-3 py-2.5 text-[11.5px] lg:text-[12.5px] font-mono leading-relaxed text-[#141210]">
              {line}
            </li>
          ))}
        </ul>
        <p className="text-[11px] font-mono leading-relaxed text-[#5a5246] border-l-4 border-l-[#141210]/25 pl-3 mt-1">
          Two things on that page worth keeping in mind when writing to her. Her stated pet peeve is discourtesy,
          so the note is short and thanks her first. And the line she has chosen to put on her own page is JRD
          Tata’s: <em>“Quality is first engineered. Only then is it inspected.”</em> A wall where every drawing
          carries its source, its credit and its own address is that sentence, built.
        </p>
      </Section>

      <Section n="04" title="The room she would be joining">
        <p>
          Not an empty room asking India for content. The wall already carries thirty-two drawings, sent in by
          Francis Umendu Odupute from the CartoonAFRICA and CAIB SDG campaigns: Nigeria, the DRC, Egypt, Tanzania,
          every one with the artist’s own name on it, the campaign it came from, the country it was drawn in, and a
          link to where it was first published.
        </p>
        <div className="mt-1">
          <CeewWallPreview />
        </div>
        <p className="text-[11px] font-mono leading-relaxed text-[#5a5246] border-l-4 border-l-[#141210]/25 pl-3">
          The room she manages it from is at{' '}
          <a href="/ceew/room" className="text-[#1e3a2b] underline decoration-dotted">/ceew/room</a> — the
          wall in her hand, behind one code, with the card and the square inside it. Not in the nav, not
          linked from the wall: a bench is not a brochure.
        </p>
        <p>
          So the question on the table is not whether a wall of climate cartoons works. It is whether What On
          Earth! should stand beside these — which is a smaller question, and a fairer one to be asked.
        </p>
      </Section>

      <Section n="05" title="What the artist keeps">
        <p>
          Written as promises a cartoonist could hold the record to, not as a sentence about valuing artists. Every
          one of them is a rule the wall already keeps.
        </p>
        <ul className="border-2 border-[#141210] divide-y divide-[#141210]/12 mt-1">
          {ARTIST.map((line) => (
            <li key={line} className="px-3 py-2.5 text-[11.5px] lg:text-[12.5px] font-mono leading-relaxed text-[#141210]">
              {line}
            </li>
          ))}
        </ul>
        <p>
          And getting noticed, which is the part an artist is actually owed: every drawing has its own address, so
          it can be printed for a classroom, hung in a hall, or cited by a paper — and cited again in ten years,
          which a post cannot be.
        </p>
      </Section>

      <Section n="06" title="Before a single rupee moves">
        <p>
          Alina raised it and she is right to. Four things sit between a good intention and a paid cartoonist in
          India, and not one of them is ours to decide.
        </p>
        <div className="border-2 border-[#141210] divide-y divide-[#141210]/15 mt-1">
          {INDIA.map((law) => (
            <div key={law.title} className="px-3 lg:px-4 py-3">
              <h3 className="text-[11.5px] lg:text-[12.5px] font-black font-mono uppercase tracking-wide text-[#141210]">{law.title}</h3>
              <p className="text-[11.5px] lg:text-[12.5px] font-mono leading-relaxed text-[#3a342c] mt-1.5">{law.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-1">
          All four collapse into one decision, and it is the decision this page makes:{' '}
          <strong>the record never sends money into India.</strong> CEEW pays its own cartoonists from the outreach
          line it already holds, and the record prints the payment as a fact CEEW confirms, with the fee and the
          date, exactly as it prints its own. No foreign contribution, no cross-border transfer, no sub-grant, no
          reverse-charge question, nothing for anybody’s finance office to be nervous about. What crosses the border
          is a link.
        </p>
        <p>
          And if CEEW would rather not pay at all: the room still stands, the drawings go up unpaid, and the wall
          says so in plain words rather than pretending otherwise. A wall that only works when money is behind it is
          a campaign, and this is not one.
        </p>
        <p className="text-[11px] font-mono leading-relaxed text-[#5a5246] border-l-4 border-l-[#141210]/25 pl-3">
          None of this is legal advice and none of it is our call. CEEW's own finance and legal people answer it,
          and their answer goes on this page in their words, so that nobody has to remember it correctly in a
          meeting six weeks later.
        </p>
      </Section>

      <Section n="07" title="The one ask, in three parts">
        <p>Each part can be refused on its own. None of them requires her to sign anything.</p>
        <div className="border-2 border-[#141210] divide-y divide-[#141210]/15 mt-1">
          {ASK.map((a) => (
            <div key={a.n} className="px-3 lg:px-4 py-3">
              <div className="flex items-baseline gap-2">
                <span className="text-[9.5px] font-black font-mono text-[#b3261e]">{a.n}</span>
                <h3 className="text-[11.5px] lg:text-[12.5px] font-black font-mono uppercase tracking-wide text-[#141210]">{a.title}</h3>
              </div>
              <p className="text-[11.5px] lg:text-[12.5px] font-mono leading-relaxed text-[#3a342c] mt-1.5">{a.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section n="08" title="What this page does not claim">
        <p>
          Printed beside the ask rather than buried under it, because an institution reads for the overstatement
          first and stops at the first one it finds.
        </p>
        <ul className="space-y-2">
          {NOT_CLAIMED.map((line) => (
            <li key={line} className="flex gap-2 text-[11.5px] lg:text-[12.5px] font-mono leading-relaxed text-[#141210]">
              <span aria-hidden="true" className="text-[#b3261e] flex-shrink-0">×</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <p className="mt-1">
          On the word: <strong>not partner, and not collective</strong>. A partner implies money and obligation
          neither side has agreed, and calling an institution a collective is the flattery that gets a first
          letter filed. If CEEW says yes to the room, the honest phrase is <em>the first body on the record</em>,
          and that is what it will say — in those words, with their name spelled right.
        </p>
      </Section>

      <Section n="09" title="The note, ready to send">
        <p>
          Short, courteous, one ask repeated in three small pieces, and no account of what any of this has cost.
          That last part is not modesty. She has thirty years in communications and will read a hard-luck letter
          as a hard-luck letter.
        </p>
        <pre className="whitespace-pre-wrap border-2 border-[#141210] bg-[#141210]/[0.03] px-3 py-3 text-[11px] lg:text-[11.5px] font-mono leading-relaxed text-[#141210] overflow-x-auto">
{NOTE}
        </pre>
        <div className="pt-1">
          <CopyLine text={NOTE} label="Copy the note" />
        </div>
        <p className="text-[11px] font-mono leading-relaxed text-[#5a5246] border-l-4 border-l-[#141210]/25 pl-3">
          Send it to the address on her staff page and nowhere else. One note, once. If nothing comes back in a
          fortnight, the answer is not yet, and the wall carries on being built either way — it does not depend on
          anybody's yes to keep standing.
        </p>
      </Section>
    </ClimateRecordShell>
  );
}