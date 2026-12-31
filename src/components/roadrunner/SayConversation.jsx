import React, { useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { INTEL, OPENERS, SAY_CLOSE, holdLine, readIt } from '@/components/roadrunner/roadrunnerIntel';
import { matchIntel } from '@/components/roadrunner/readWithModel';
import { OPENER_MARKS } from '@/components/roadrunner/say/openerMarks';
import { pictureFaults } from '@/components/roadrunner/pod/pictureChecks';
import { savePod, shrinkPhoto } from '@/components/roadrunner/podStore';
import { flushCases, isSent, keepCase } from '@/components/roadrunner/caseOutbox';
import { CameraMark, GateMark, LockMark, PercentMark } from '@/components/roadrunner/RoadrunnerMarks';
import '@/components/roadrunner/say-conversation.css';

// ── HAVE YOUR SAY, AS A CONVERSATION RATHER THAN A FORM ───────────────────────
// Brian, 20 December: "make conversation within have your say so can sort out any issue in the
// slot, and maybe even prevent."
//
// A form asks a man to describe his problem and then waits. This answers him. He says what has
// gone wrong in the words he would use at the barrier, and the book comes straight back with the
// four things that matter: what it touches, what to do now, what to keep, and whether the money
// should be held. Then, if he wants, the pictures go with it and the whole case goes in.
//
// It is local and it is instant. The reading happens on the handset from a table in
// roadrunnerIntel.js — no request, no signal, nothing typed here leaves the phone until he
// presses send, and the photographs never leave it at all.
const newCase = () => `case-${Date.now().toString(36)}`;

export default function SayConversation() {
  const { t } = useRoadrunnerLanguage();
  const [text, setText] = useState('');
  const [answer, setAnswer] = useState(null);
  const [kept, setKept] = useState(0);
  const [id] = useState(newCase);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const shots = useRef(null);
  const [reading, setReading] = useState(false);
  // What the phone measured about the pictures, in the driver's words. Not a judgement of the
  // paper — a photograph nobody can read is a paper that was never sent.
  const [shotFaults, setShotFaults] = useState([]);
  // True when the answer on screen came from the machine placing his words against the book's
  // own table, rather than from the table recognising them by itself. Shown, because a reader
  // is owed the difference between what a person wrote and what a machine pointed at.
  const [placedByMachine, setPlacedByMachine] = useState(false);

  // ── WHEN THE BOOK DOES NOT KNOW THE WORDS ──────────────────────────────────
  // The table matches on words, so a man who says it his own way gets the generic page — the
  // one answer that helps nobody. This asks the model to place his sentence against the book's
  // own answers, and it is a press rather than a thing that happens by itself, because it is
  // the only moment on this page where his words leave the phone. What comes back is one of the
  // book's answers, written by a person; the machine only points at it.
  const readProperly = async () => {
    setReading(true);
    setError('');
    try {
      const key = await matchIntel(text, INTEL);
      const entry = INTEL.find((item) => item.key === key);
      if (entry) {
        setAnswer({ ...entry, placed: true });
        setPlacedByMachine(true);
      } else {
        setError(t('Even read properly, the book cannot place this one. Send it in — a person will read it, and that is the honest answer.'));
      }
    } catch {
      setError(t('That could not be read just now. It can still be sent in.'));
    } finally {
      setReading(false);
    }
  };

  const ask = (value) => {
    const words = String(value ?? text).trim();
    if (!words) return;
    setText(words);
    setAnswer(readIt(words));
    setPlacedByMachine(false);
    setSent(false);
    setError('');
  };

  // ── A TAPPED DOOR WENT NOWHERE, AND THIS IS WHY ──────────────────────────────
  // Brian, 31 December: "why in your say when click symbols go nowhere be?" He was right and it
  // was two faults stacked:
  //
  //   1. This emptied the text box. "Send the case in" begins by checking there are words to
  //      send, so it returned silently — no case, no message, no sign that anything had been
  //      pressed. A button that does nothing and says nothing is the worst control there is.
  //   2. The answer was worked out again by matching the door's trigger words against the table,
  //      instead of being the door he actually hit. Tap "the tunnel" and you could be handed the
  //      answer for a gate, because "tunnel" also appears in the gate's words.
  //
  // So the door now puts its own question in the box — the words he would have said — and the
  // answer is the door's own answer, not a re-reading of it. Press send and the case goes.
  const openWith = (key) => {
    const entry = INTEL.find((item) => item.key === key);
    if (!entry) return;
    setText(entry.ask);
    setAnswer({ ...entry, placed: true });
    setPlacedByMachine(false);
    setSent(false);
    setError('');
  };

  // The pictures are shrunk and kept in the phone's own store, under this case, next to the
  // book they belong to. Nothing is uploaded: (stored privately — on this device).
  const addShots = async (event) => {
    const files = Array.from(event.target.files || []);
    let count = kept;
    const found = [];
    for (const file of files) {
      // ── THE LIGHT IS MEASURED ON THE PHONE, BEFORE HE WALKS AWAY ────────────────
      // Brian, 31 December: "what if lighting etc is shit when drivers are taking photos of
      // documents". It is, often — a docket shot at a gate at six in the morning is a dark
      // rectangle. The measurement is arithmetic on the handset (pod/pictureChecks.js): no
      // model, no upload, no signal, ten milliseconds. It never blocks him and it never throws
      // the picture away: the only copy of a paper is worth more than a tidy one. It just says
      // what is wrong while the paper is still in his hand and can be shot again.
      if (String(file.type || '').startsWith('image/')) {
        try {
          found.push(...(await pictureFaults(file)));
        } catch {
          /* a picture the browser cannot open is still kept as it came */
        }
      }
      const blob = await shrinkPhoto(file);
      count += 1;
      await savePod(`${id}-${count}`, blob, { name: file.name, added_on: new Date().toISOString() });
    }
    setKept(count);
    if (found.length) setShotFaults((was) => Array.from(new Set([...was, ...found])));
    if (shots.current) shots.current.value = '';
  };

  // ── THE CASE GOES IN THE OUTBOX BEFORE IT IS OFFERED UP ────────────────────
  // A conversation at a barrier is the likeliest place on the whole product to lose a case:
  // one bar of signal, a gate opening, a phone going in a pocket. So the case is written to
  // the phone first, and only marked sent when a record id comes back. If it cannot go, it is
  // still here, and it goes by itself next time the page opens.
  const sendIt = async () => {
    if (!answer) return;
    // Never a silent return: if there is nothing to send, say so on the page.
    if (!text.trim()) {
      setError(t('Put it in your own words first — one line is enough.'));
      return;
    }
    setSending(true);
    setError('');
    const intel = [
      `what it touches: ${answer.title} (${answer.scope})`,
      `at the slot: ${answer.now}`,
      `keep: ${answer.keep.join('; ')}`,
      holdLine(answer),
    ].join('\n');
    const record = keepCase({ problem: text.trim(), intel, evidence_count: kept });
    try {
      await flushCases();
    } catch {
      /* the case is still in the outbox; the line below says so */
    }
    setSending(false);
    if (isSent(record.id)) {
      setSent(true);
      return;
    }
    setError(t('It is kept on this phone — nothing has been lost. It will go by itself the moment there is a signal.'));
  };

  return (
    <section className="rrf-say" aria-label={t('say what has gone wrong')}>
      <div className="rrf-say-turn rrf-say-book">
        <span className="rrf-say-who">{t('the book')}</span>
        <p>{t('Right. What has gone wrong? Say it how you would say it at the barrier.')}</p>
      </div>

      {/* ── A DOOR IS A MARK YOU CAN HIT, NOT A LINE YOU HAVE TO READ ──────────────
          Brian, 31 December: "why still feel loads of text and no custom coolasfuck icons to
          tap". Ten text buttons in a grid is a menu; the book already owns a set of cut marks
          for exactly these things, so each door is now its own mark with its own words under
          it. Nothing is dropped — all ten are still here, and the words stay, because a mark
          on its own is a guess and a mark with its words is a door. */}
      <div className="rrf-say-tiles">
        {OPENERS.map((key) => {
          const entry = INTEL.find((item) => item.key === key);
          if (!entry) return null;
          // No fallback mark on purpose: borrowing the barrier for a door that is not about a
          // barrier is a wrong answer said confidently. A door with no mark shows no mark.
          const Mark = OPENER_MARKS[key] || null;
          return (
            <button key={key} type="button" className="rrf-say-tile" onClick={() => openWith(key)}>
              {Mark ? <Mark size={26} tone="currentColor" /> : null}
              <span>{t(entry.ask)}</span>
            </button>
          );
        })}
      </div>

      <label className="rrf-say-field">
        <span>{t('or put it in your own words')}</span>
        <textarea
          rows={4}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={t('held at the gate in Calais, paperwork says one thing and the seal says another')}
        />
      </label>
      <button type="button" className="rrf-say-tell" onClick={() => ask()} disabled={!text.trim()}>
        {t('tell the book')}
      </button>
      {/* One short line instead of a paragraph, and it is now exactly true: the words leave the
          phone when he presses send, or when he presses to have it read properly. */}
      <p className="rrf-say-close">{t('Nothing leaves this phone until you press send.')}</p>

      {answer ? (
        <div className="rrf-say-answer" role="status">
          <span className="rrf-say-scope">{t(answer.scope)}</span>
          <h3 className="rrf-say-title">{t(answer.title)}</h3>

          {placedByMachine ? (
            <p className="rrf-say-close">{t('the machine placed your words against the yard’s own answers — the answer is still the yard’s, not the machine’s')}</p>
          ) : null}

          {/* ── THE ONE PLACE THE BOOK ADMITS IT DOES NOT KNOW ─────────────────────
              A generic page is worse than no page, so it says so out loud and offers the one
              press that might place it — and says exactly what that press sends. */}
          {!answer.placed ? (
            <div style={{ margin: '0 0 14px' }}>
              <button type="button" className="rrf-say-opener" onClick={readProperly} disabled={reading || !text.trim()}>
                {reading ? t('reading it…') : t('have it read properly')}
              </button>
              <p className="rrf-say-close">{t('this one sends your words up to be read — not the pictures, and nothing else')}</p>
            </div>
          ) : null}

          <div className="rrf-say-turn rrf-say-book rrf-say-inside">
            <span className="rrf-say-who"><GateMark size={17} tone="currentColor" />{t('at the slot')}</span>
            <p>{t(answer.now)}</p>
          </div>

          <div className="rrf-say-keep">
            <span className="rrf-say-who"><CameraMark size={17} tone="currentColor" />{t('keep, before anything moves')}</span>
            <ul>
              {answer.keep.map((line) => (
                <li key={line}>{t(line)}</li>
              ))}
            </ul>
          </div>

          <p className={answer.hold ? 'rrf-say-money is-hold' : 'rrf-say-money'}>
            <span className="rrf-say-moneyline">
              {answer.hold ? <LockMark size={18} tone="currentColor" /> : <PercentMark size={18} tone="currentColor" />}
              {answer.hold ? t('the money: hold it') : t('the money: it can go out')}
            </span>
            <em>{t(answer.holdWhy)}</em>
          </p>

          <div className="rrf-say-tools">
            <button type="button" className="rrf-say-photo" onClick={() => shots.current?.click()}>
              {kept ? t('{n} kept with it — add more', { n: kept }) : t('keep the pictures and the papers with it')}
            </button>
            {/* Pictures and papers both: a photograph of a signature, and the PDF of a
                weighbridge ticket are the same thing to a case — evidence. A PDF is stored
                whole and never shrunk, because a shrunk document is a document that can be
                argued with. Both stay in the phone's own store, in the case they belong to. */}
            <input
              ref={shots}
              type="file"
              accept="image/*,application/pdf"
              capture="environment"
              multiple
              hidden
              onChange={addShots}
            />
            <button type="button" className="rrf-say-send" onClick={sendIt} disabled={sending || sent}>
              {sent ? t('in — thank you') : sending ? t('sending it…') : t('send the case in')}
            </button>
          </div>

          {shotFaults.length ? (
            <div className="rrf-say-faults" role="status">
              <ul>
                {shotFaults.map((fault) => (
                  <li key={fault}>{t(fault)}</li>
                ))}
              </ul>
              <p>
                {t('Nothing is thrown away — it is kept exactly as it came. If the light was bad, put the paper under a lamp or switch the phone’s torch on and take it again: a dark picture cannot be read by the office, and a paper nobody can read is a paper that was never sent.')}
              </p>
            </div>
          ) : null}

          {sent ? (
            <p className="rrf-say-kept">
              {kept
                ? t('The case is in, and the {n} pictures stay on this phone where you took them.', { n: kept })
                : t('The case is in. Photographs stay on the phone that took them, always.')}
            </p>
          ) : null}
          {error ? <p className="rrf-say-error" role="alert">{error}</p> : null}
        </div>
      ) : null}

      <p className="rrf-say-close">{t(SAY_CLOSE)}</p>
    </section>
  );
}