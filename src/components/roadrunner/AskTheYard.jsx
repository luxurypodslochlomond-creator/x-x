import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { book } from '@/components/roadrunner/bookStore';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { MicMark } from '@/components/roadrunner/RoadrunnerMarks';
import RoadrunnerWorking from '@/components/roadrunner/RoadrunnerWorking';
import { money } from '@/components/roadrunner/invoiceTotals';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { useSiteLanguage } from '@/components/shared/SiteLanguage';
import useNarrow from '@/components/roadrunner/useNarrow';
import RecordQuestion from '@/components/roadrunner/front/RecordQuestion';
import { answerLocally } from '@/components/roadrunner/yardAnswers';

// ── ASK THE YARD ──────────────────────────────────────────────────────────────
// Brian, 29 December: "be able to ask you bro for all in for and report… check invoices… save
// hours." The book could already be asked about one ticket (AskTheBook, inside the book). What
// he is describing is the other thing: a man in a layby saying "what needs me today" and getting
// an answer about the whole yard — the jobs, the tickets, the wagons, the hours — without
// opening six rooms on a phone.
//
// ── IT READS. IT DOES NOT WRITE. ──────────────────────────────────────────────
// This is the line that keeps it a tool instead of a liability. The yard's question answers,
// lists and checks; it proposes nothing and changes nothing. Every figure it prints came out of
// his own book on this handset, and the arithmetic in the answer has to be shown so he can check
// it against the room. A change to a ticket is still made in the book, by him, with the version
// he replaced kept underneath it.
//
// It is also honest about what it cannot see: a tacho download, a bank balance, a photograph
// that is not on this phone. When the book has not got it, the answer says so.
const unwrap = (page) => (Array.isArray(page) ? page : page?.items || []);
const today = () => new Date().toISOString().slice(0, 10);

const ASKS = [
  'What needs me today?',
  'Who owes me money, and how late?',
  'What papers am I missing?',
  'What dates are coming up on the wagons?',
  'Draft a week I can send a customer',
];

const REPLY = {
  type: 'object',
  properties: {
    answer: {
      type: 'string',
      description: 'Two or three short sentences of plain language, in the haulier\'s own register. Show the arithmetic when you give a total.',
    },
    lines: {
      type: 'array',
      description: 'Up to six short lines that belong under the answer — the actual jobs, tickets or dates he asked about. Each line one fact. Empty when the answer needs no list.',
      items: { type: 'string' },
    },
  },
  required: ['answer'],
};

const briefOf = ({ jobs, invoices, vehicles, readings }) => {
  const work = jobs.slice(0, 40).map((job) =>
    `${job.job_no || 'no number'} · ${job.date_accepted || 'no date'} · ${job.customer || 'no customer'} · ${job.from || '?'} to ${job.to || '?'} · driver ${job.driver || 'unnamed'} · reg ${job.vehicle_reg || '—'} · POD ${job.pod_returned ? 'in' : 'OUT'} · invoice ${job.invoice_sent ? 'out' : 'not out'} · paid ${job.invoice_paid ? 'yes' : 'no'}`
  );
  const tickets = invoices.slice(0, 30).map((ticket) =>
    `${ticket.invoice_number || 'no number'} · ${ticket.customer_name || 'no customer'} · ${ticket.status || 'draft'} · issued ${ticket.issued_on || '—'} · due ${ticket.due_on || '—'} · total ${money(ticket.total)} · ${(ticket.jobs || []).length} lines`
  );
  const motors = vehicles.slice(0, 20).map((vehicle) =>
    `${vehicle.reg || vehicle.plate || vehicle.name || 'unnamed'} · ${(vehicle.lines || []).map((line) => `${line.name || line.label}: ${line.date || 'no date'}`).join('; ') || 'no dates on it'}`
  );
  const hours = readings ? JSON.stringify(readings).slice(0, 400) : 'nothing typed in';

  return `TODAY: ${today()}

JOBS ON THE SHEET (${jobs.length} in all, newest first)
${work.length ? work.join('\n') : 'the sheet is empty'}

TICKETS ON THE BOOK (${invoices.length} in all)
${tickets.length ? tickets.join('\n') : 'no tickets yet'}

WAGONS AND DRIVERS
${motors.length ? motors.join('\n') : 'no wagons on the book'}

THE READINGS HE TYPED
${hours}`;
};

const buildPrompt = (data, question, language) =>
  `You are the clerk of a working haulier's own book. He runs his wagons from a phone, often standing beside one.

Answer in plain, short, spoken English — the way a good transport clerk talks, not the way software writes. No headings, no bullet symbols, no "as an AI".

The interface language is ${language}. Answer in that language unless he asked in another. Keep names, numbers, dates and registrations exactly as they are in the book.

Rules that matter more than being helpful:
- Every figure must be one you can see in the book below, or arithmetic on those figures. Show the sum when you give a total.
- Never invent a job, a ticket, a customer, a date or a rate. If the book has not got it, say plainly that it is not on the book.
- You cannot see a bank balance, a tachograph download, a photograph that is not on this phone, or anything that happened off this book. Say so when it matters.
- You are reading, not writing. Never say you have changed, sent or saved anything, and never offer to.
- If he asks for something you cannot know from the book, say what he would need to type in first.
- Keep it to two or three sentences, then the short list.

${briefOf(data)}

His words: ${question}`;

export default function AskTheYard({ record = false }) {
  const { t } = useRoadrunnerLanguage();
  // On a handset the card takes the column's own gutter, so its edge and the work record's
  // edge are the same line. On a desk it keeps the inset it was drawn with.
  const narrow = useNarrow(760);
  const { chosen } = useSiteLanguage();
  const [question, setQuestion] = useState('');
  const [said, setSaid] = useState('');
  const [answer, setAnswer] = useState('');
  const [lines, setLines] = useState([]);
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState('');
  const [local, setLocal] = useState(false);
  // ── A BUTTON THAT CANNOT WORK IS TAKEN AWAY ───────────────────────────────────
  // Set the moment the phone refuses the microphone. It was offering the same broken control
  // on every visit, which is how "the speak stuff" earned its reputation.
  const [micBlocked, setMicBlocked] = useState(false);

  // Typing is always the way in. A man who starts writing has stopped caring about the error.
  const type = (value) => {
    setQuestion(value);
    if (error) setError('');
  };

  const ask = async (text) => {
    const words = String(text ?? question).trim();
    if (!words || busy) return;
    setBusy(true);
    setError('');
    setAnswer('');
    setLines([]);
    setSaid(words);
    try {
      const [jobs, invoices, vehicles] = await Promise.all([
        book.RoadrunnerJob.list({ sort: '-created_date', limit: 200 }),
        book.RoadrunnerInvoice.list({ sort: '-created_date', limit: 200 }),
        book.RoadrunnerVehicle.list({ limit: 100 }),
      ]);
      const data = {
        jobs: unwrap(jobs),
        invoices: unwrap(invoices),
        vehicles: unwrap(vehicles),
        readings: book.RoadrunnerReadings.get(),
      };
      // The four standing questions are answered here, on this phone, with no network at
      // all — see yardAnswers.js for why that line matters. Only wording goes out.
      const here = answerLocally(words, data);
      if (here) {
        setAnswer(here.answer);
        setLines(Array.isArray(here.lines) ? here.lines.slice(0, 6) : []);
        setLocal(true);
        setQuestion('');
        return;
      }
      setLocal(false);

      const reply = await base44.integrations.Core.InvokeLLM({
        prompt: buildPrompt(data, words, chosen),
        response_json_schema: REPLY,
      });
      setAnswer(String(reply?.answer ?? reply ?? ''));
      setLines(Array.isArray(reply?.lines) ? reply.lines.slice(0, 6) : []);
      setQuestion('');
    } catch {
      setError('Nothing came back from that one. Try it again.');
    } finally {
      setBusy(false);
    }
  };

  const listen = () => {
    const Engine = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Engine) {
      setMicBlocked(true);
      setError('This browser will not listen. Type it instead.');
      return;
    }
    const ear = new Engine();
    ear.lang = chosen || 'en-GB';
    ear.interimResults = false;
    ear.maxAlternatives = 1;
    ear.onresult = (event) => {
      const heard = event.results?.[0]?.[0]?.transcript || '';
      setListening(false);
      setQuestion(heard);
      if (heard.trim()) ask(heard);
    };
    // ── A REFUSED MICROPHONE IS NOT A RETRY ──────────────────────────────────────
    // Every failure used to print "It did not catch that", including the one that can never
    // succeed: a phone — or the embedded view the app is often opened inside — that has blocked
    // the microphone outright. The button then stayed on screen, so a man tapped it again and
    // got the same red line. A refusal takes the control away and says what to do instead.
    ear.onerror = (event) => {
      setListening(false);
      const refusal = event?.error === 'not-allowed' || event?.error === 'service-not-allowed';
      if (refusal) {
        setMicBlocked(true);
        setError('The mic is blocked here. Type it instead.');
        return;
      }
      setError('It did not catch that. Say it again, or type it.');
    };
    ear.onend = () => setListening(false);
    setError('');
    setListening(true);
    // start() can throw on the spot — a phone that has refused the microphone once, or a
    // second listener already running. Unhandled, the button simply did nothing.
    try {
      ear.start();
    } catch {
      setListening(false);
      setMicBlocked(true);
      setError('The mic is blocked here. Type it instead.');
    }
  };

  if (record) return (
    <RecordQuestion
      {...{ t, question, setQuestion: type, ask, listen, busy, listening, error, answer, lines, said }}
      suggestions={ASKS}
      canListen={!micBlocked}
    />
  );

  return (
    <section
      aria-label={t('ask the yard')}
      className="bg-record-paper"
      style={{
        margin: narrow ? '0 0 16px' : '0 14px 16px',
        border: `1px solid ${RR.ink}`,
        borderTop: 'none',
        boxShadow: '0 10px 24px rgba(20,18,16,0.10)',
        padding: narrow ? '12px 0 13px' : '12px 13px 13px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 8 }}>
        <span style={{ fontFamily: mono, fontSize: 8.5, letterSpacing: '0.24em', textTransform: 'uppercase', color: RR.birdEmber, fontWeight: 700 }}>
          {t('ask the yard')}
        </span>
        <span style={{ flex: 1, height: 1, background: RR.hair }} />
        <span style={{ fontFamily: mono, fontSize: 8.5, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.muted }}>
          {t('reads, never writes')}
        </span>
      </div>

      <div style={{ fontFamily: condensed, fontSize: 20, fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.01em', color: RR.ink }}>
        {t('Say what you need. It reads the whole book.')}
      </div>

      <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
        <input
          value={question}
          onChange={(event) => type(event.target.value)}
          onKeyDown={(event) => { if (event.key === 'Enter') ask(); }}
          placeholder={t('who owes me money this week?')}
          aria-label={t('your question')}
          style={{
            flex: 1,
            minWidth: 0,
            minHeight: 48,
            padding: '9px 11px',
            background: 'rgba(255,255,255,0.72)',
            border: `1px solid ${RR.hair}`,
            borderBottom: `2px solid ${RR.birdEmber}`,
            borderRadius: 0,
            color: RR.ink,
            fontFamily: condensed,
            fontSize: 16,
            outline: 'none',
          }}
        />
        <button
          type="button"
          onClick={listen}
          disabled={busy || listening}
          hidden={micBlocked}
          aria-label={t('say it')}
          title={t('say it')}
          style={{
            width: 48,
            background: listening ? RR.signRed : 'rgba(255,255,255,0.72)',
            border: `1px solid ${listening ? RR.signRed : RR.hair}`,
            borderRadius: 0,
            cursor: busy || listening ? 'default' : 'pointer',
            lineHeight: 0,
            color: listening ? RR.onAccent : RR.ink,
          }}
        >
          <MicMark size={16} tone={listening ? RR.onAccent : RR.ink} />
        </button>
        <button
          type="button"
          onClick={() => ask()}
          disabled={busy || !question.trim()}
          style={{
            padding: '0 14px',
            background: question.trim() && !busy ? RR.ink : 'rgba(20,18,16,0.12)',
            color: question.trim() && !busy ? RR.paper : RR.muted,
            border: 'none',
            borderRadius: 0,
            fontFamily: mono,
            fontSize: 10,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            fontWeight: 800,
            cursor: question.trim() && !busy ? 'pointer' : 'default',
          }}
        >
          {t('ask')}
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 9 }}>
        {ASKS.map((line) => (
          <button
            key={line}
            type="button"
            onClick={() => ask(t(line))}
            disabled={busy}
            style={{
              background: 'transparent',
              border: `1px solid ${RR.hair}`,
              borderRadius: 0,
              padding: '5px 8px',
              fontFamily: condensed,
              fontSize: 12,
              color: RR.ink,
              cursor: busy ? 'default' : 'pointer',
              opacity: busy ? 0.45 : 1,
            }}
          >
            {t(line)}
          </button>
        ))}
      </div>

      {listening ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 10, fontFamily: mono, fontSize: 9.5, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.signRed }}>
          <MicMark size={12} tone={RR.signRed} /> {t('listening — say it')}
        </div>
      ) : null}

      {busy ? <RoadrunnerWorking line={t('reading the sheet, the tickets and the wagons…')} note={t('the figures are worked out on this phone')} /> : null}
      {error ? <div style={{ marginTop: 9, fontFamily: condensed, fontSize: 12.5, color: RR.signRed }}>{t(error)}</div> : null}

      {answer ? (
        <div style={{ marginTop: 11, paddingTop: 10, borderTop: `1px solid ${RR.hair}` }}>
          {said ? (
            <div style={{ fontFamily: mono, fontSize: 8.5, letterSpacing: '0.18em', textTransform: 'uppercase', color: RR.muted }}>
              {said}
            </div>
          ) : null}
          {/* Which of the two answered him. Not a badge, not decoration: a man is entitled
              to know whether the words he just read were worked out on his own phone or
              worded elsewhere from a summary of his book. */}
          <div style={{ marginTop: 4, fontFamily: mono, fontSize: 8.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: local ? RR.birdEmber : RR.muted }}>
            {local ? t('worked out here · nothing left this phone') : t('worded by a model from a summary of this book')}
          </div>
          <p style={{ margin: '5px 0 0', fontFamily: condensed, fontSize: 15.5, lineHeight: 1.5, color: RR.ink, whiteSpace: 'pre-wrap' }}>
            {answer}
          </p>
          {lines.length ? (
            <ul style={{ listStyle: 'none', margin: '9px 0 0', padding: 0, borderTop: `1px dashed ${RR.hair}` }}>
              {lines.map((line, index) => (
                <li
                  key={`${line}-${index}`}
                  style={{
                    display: 'flex',
                    gap: 8,
                    padding: '6px 0',
                    borderBottom: `1px dashed ${RR.hair}`,
                    fontFamily: mono,
                    fontSize: 11,
                    lineHeight: 1.5,
                    color: RR.ink,
                  }}
                >
                  <span style={{ color: RR.birdEmber }}>{String(index + 1).padStart(2, '0')}</span>
                  <span style={{ flex: 1, minWidth: 0 }}>{line}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}