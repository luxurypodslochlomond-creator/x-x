import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { readJoin, saveJoin, leaveYard, joinLink, openYard, readYard, rotateYard } from '@/components/roadrunner/yard/yardJoin';
import YardRow from '@/components/roadrunner/yard/YardRow';
import YardPods from '@/components/roadrunner/yard/YardPods';
import { YARD, label, small, plate, primary, quiet, field, plateFont, numberFont } from '@/components/roadrunner/yard/yardInk';

// ── THE YARD: WHERE A MAN WITH FOUR TRUCKS SEES THE ROAD ─────────────────────
// James drives too, so this page has to work for both ends of the same firm. On a driver's
// phone it is a joining card: he types his name and his plate once, and from then on the book
// reports by itself and this page says when it last spoke. On the office machine it is the
// board: every phone, worst first, with the ones that have gone quiet said out loud.
//
// It is one address on purpose. A separate link for drivers is a link that gets sent wrong.
//
// ── AND IT IS AN INSTRUMENT, NOT A PAGE ──────────────────────────────────────
// Brian, 31 December: "the yard has lots of text looks like web page and not native
// coolasfuck app to me." He was right, and the fault was not the words — it was that the board
// was set in the record's paper voice, cream cards and paragraphs, on the one screen a keeper
// reads at night. So the plate is dark at every size, the code is the one lit figure, and each
// paragraph became the single line that carries the same fact. Nothing was dropped from what
// the page does: every press is where it was.

const codeFromAddress = () => {
  if (typeof window === 'undefined') return '';
  const code = new URLSearchParams(window.location.search).get('join') || '';
  return code.trim().toUpperCase();
};

// ── THE DRIVER'S SIDE ───────────────────────────────────────────────────────
function Joining({ code, onJoined }) {
  const [driver, setDriver] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [saved, setSaved] = useState(false);

  const join = () => {
    saveJoin({
      code,
      phone_key: crypto.randomUUID(),
      driver: driver.trim(),
      vehicle: vehicle.trim().toUpperCase(),
      joined_at: new Date().toISOString(),
    });
    setSaved(true);
    onJoined();
  };

  if (saved) {
    return (
      <p style={{ ...small, color: YARD.good, marginTop: 24 }}>
        On the yard. Write your sheet as always — it reports on its own.
      </p>
    );
  }

  return (
    <div style={{ marginTop: 22 }}>
      <p style={{ ...label, color: YARD.dim, marginBottom: 18 }}>Once, on this phone</p>
      <label style={label} htmlFor="yard-driver">
        Your name
      </label>
      <input
        id="yard-driver"
        style={field}
        value={driver}
        onChange={(event) => setDriver(event.target.value)}
        placeholder="Barry"
        autoComplete="off"
      />
      <label style={{ ...label, display: 'block', marginTop: 14 }} htmlFor="yard-vehicle">
        Your motor
      </label>
      <input
        id="yard-vehicle"
        style={field}
        value={vehicle}
        onChange={(event) => setVehicle(event.target.value.toUpperCase())}
        placeholder="SV72 KXT"
        autoComplete="off"
      />
      <button type="button" onClick={join} style={{ ...primary, marginTop: 20 }}>
        Put this phone on the yard
      </button>
      <p style={{ ...small, color: YARD.faint, marginTop: 14, textTransform: 'none', letterSpacing: '0.02em' }}>
        It sends the job, the two places and the three ticks. Never a customer, a rate or an invoice.
      </p>
    </div>
  );
}

function AlreadyOn({ join, onLeave }) {
  return (
    <div style={{ marginTop: 22 }}>
      <p style={{ ...small, color: YARD.ink, fontSize: 12, letterSpacing: '0.06em' }}>
        {join.driver || 'This phone'}
        {join.vehicle ? ` · ${join.vehicle}` : ''}
      </p>
      <p style={{ ...small, color: YARD.faint, marginTop: 6 }}>Reporting by itself</p>
      <button type="button" onClick={onLeave} style={{ ...quiet, marginTop: 18 }}>
        Take this phone off the yard
      </button>
    </div>
  );
}

// ── THE OFFICE'S SIDE ───────────────────────────────────────────────────────
function Office() {
  const [state, setState] = useState({ loading: true, error: '', yard: null, roads: [], now: '' });
  const [copied, setCopied] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [rotating, setRotating] = useState(false);

  const read = () =>
    readYard()
      .then((answer) => setState({ loading: false, error: '', ...answer }))
      .catch((error) => setState({ loading: false, error: error.message, yard: null, roads: [], now: '' }));

  useEffect(() => {
    read();
    // A board that is looked at is a board that should be current. It re-reads when the tab
    // comes back to the front rather than on a timer, so a phone in a pocket costs nothing.
    const wake = () => {
      if (document.visibilityState === 'visible') read();
    };
    document.addEventListener('visibilitychange', wake);
    return () => document.removeEventListener('visibilitychange', wake);
  }, []);

  const start = () =>
    openYard()
      .then(() => read())
      .catch((error) => setState((held) => ({ ...held, error: error.message })));

  const changeCode = () => {
    setRotating(true);
    rotateYard()
      .then(() => {
        setConfirming(false);
        return read();
      })
      .catch((error) => setState((held) => ({ ...held, error: error.message })))
      .finally(() => setRotating(false));
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(joinLink(state.yard.code));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (state.loading) {
    return <p style={{ ...label, marginTop: 28 }}>Reading the road…</p>;
  }

  if (state.error) {
    return <p style={{ ...small, color: YARD.stop, marginTop: 28 }}>{state.error}</p>;
  }

  if (!state.yard) {
    return (
      <div style={{ marginTop: 22 }}>
        <button type="button" onClick={start} style={primary}>
          Open the yard
        </button>
        <p style={{ ...small, color: YARD.faint, marginTop: 12 }}>Makes one code for every phone</p>
      </div>
    );
  }

  // Worst first, and the quietest first among equals: a red lamp and a phone that has not
  // spoken since six this morning are the two things a keeper must see without reading.
  const rank = { red: 3, amber: 2, green: 1, off: 0 };
  const age = (road) => new Date(state.now).getTime() - new Date(road.seen_at || 0).getTime();
  const roads = [...state.roads].sort(
    (left, right) => (rank[right.lamp] || 0) - (rank[left.lamp] || 0) || age(right) - age(left)
  );
  const pods = state.pods || [];

  return (
    <div style={{ marginTop: 22 }}>
      {/* ── THE ONE FIGURE ── */}
      <div style={plate}>
        <p style={label}>Yard code</p>
        <p
          style={{
            fontFamily: numberFont,
            fontSize: 30,
            letterSpacing: '0.2em',
            color: YARD.amber,
            margin: '6px 0 0',
            lineHeight: 1.1,
          }}
        >
          {state.yard.code}
        </p>
        <button type="button" onClick={copy} style={{ ...primary, marginTop: 16 }}>
          {copied ? 'Link copied' : 'Copy the link for a driver'}
        </button>

        {/* ── THE DAY A MAN LEAVES ──────────────────────────────────────────────
            The one thing a code cannot do by itself is stop being on a phone that walked out
            of the gate. There is no per-driver revoke and pretending otherwise would be the
            sort of claim this book does not make, so the cut is the code itself — and the
            line above the button says exactly what it costs before it is pressed. */}
        {confirming ? (
          <div style={{ marginTop: 12, borderTop: `1px solid ${YARD.steel}`, paddingTop: 12 }}>
            <p style={{ ...small, color: YARD.dim, textTransform: 'none', letterSpacing: '0.02em' }}>
              A new code cuts off every phone on the yard. Each man opens the new link once.
            </p>
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <button
                type="button"
                onClick={changeCode}
                disabled={rotating}
                style={{ ...primary, flex: 1, padding: '12px 10px', fontSize: 13, opacity: rotating ? 0.6 : 1 }}
              >
                {rotating ? 'Changing…' : 'Change it'}
              </button>
              <button type="button" onClick={() => setConfirming(false)} style={{ ...quiet, width: 'auto', padding: '12px 14px' }}>
                Keep it
              </button>
            </div>
          </div>
        ) : (
          <button type="button" onClick={() => setConfirming(true)} style={{ ...quiet, marginTop: 10, border: 'none', color: YARD.faint }}>
            A driver has left
          </button>
        )}
      </div>

      {/* ── THE ROAD ── */}
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 26 }}>
        <p style={{ ...label, color: YARD.amberDim }}>
          {roads.length ? `${roads.length} on the road` : 'Nothing heard'}
        </p>
        <button
          type="button"
          onClick={read}
          style={{ background: 'none', border: 0, padding: 0, ...label, color: YARD.dim, textDecoration: 'underline' }}
        >
          Read again
        </button>
      </div>

      <div style={{ display: 'grid', gap: 10, marginTop: 10 }}>
        {roads.map((road) => (
          <YardRow key={road.id || road.phone_key} road={road} now={state.now} />
        ))}
      </div>

      {!roads.length && (
        <p style={{ ...small, color: YARD.faint, marginTop: 10 }}>Send the link to each driver</p>
      )}

      {/* ── WHAT THE FIRM IS ACTUALLY HOLDING ───────────────────────────────────
          The board above says where the road is. This says what has come in, which is the half
          an invoice depends on: a POD a driver sent himself, with the signature, the day it was
          taken and what he said about the drop. It is the one thing in the book that leaves a
          phone by hand, so the line underneath still holds — nothing here arrived by itself. */}
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 30 }}>
        <p style={{ ...label, color: YARD.amberDim }}>
          {pods.length ? `${pods.length} paper${pods.length === 1 ? '' : 's'} in` : 'No papers in'}
        </p>
      </div>
      <YardPods pods={pods} onChanged={read} />

      <p style={{ ...small, color: YARD.faint, marginTop: 24, textTransform: 'none', letterSpacing: '0.02em', lineHeight: 1.7 }}>
        A paper only travels when a driver presses send in the cab. Customer, rate and invoice stay in his book.
      </p>
    </div>
  );
}

export default function RoadrunnerYard() {
  const [join, setJoin] = useState(readJoin());
  const [me, setMe] = useState(undefined);
  const code = codeFromAddress();

  useEffect(() => {
    base44.auth
      .me()
      .then((user) => setMe(user || null))
      .catch((error) => {
        if (error.status === 401) {
          setMe(null);
          return;
        }
        throw error;
      });
  }, []);

  return (
    <div style={{ background: YARD.slate, minHeight: '100dvh', color: YARD.ink }}>
      {/* ── THE SAME PAGE AS EVERY OTHER ROOM ────────────────────────────────────
          This was maxWidth 820 with its own 22/16/64 padding: the third page width in a
          product that has exactly two, declared in roadrunner-sheet.css, with a comment
          saying nothing else gets to invent a number because a room that invents its own
          width is a room that looks like a different website. The yard was the one room
          doing it, so on a desk the board came up 60px wider than the sheet beside it and
          on a phone it sat 2px further down and 36px further off the bottom. It wears the
          shared page now — the sheet's own width and the sheet's own gutters, at both
          sizes — and nothing inside it moved. */}
      <div className="rr-sheet-inner" style={{ width: '100%' }}>
        <p style={label}>Roadrunner 19</p>
        {/* A div and not an h1: the record's global rule sets every h1 in the record's own
            grotesque with !important, and a works plate has to be able to say its own name.
            The heading is kept for a screen reader with the role, so nothing is lost. */}
        <div
          role="heading"
          aria-level={1}
          style={{
            fontFamily: plateFont,
            fontSize: 34,
            lineHeight: 1,
            letterSpacing: '0.03em',
            textTransform: 'uppercase',
            color: YARD.ink,
            margin: '6px 0 0',
          }}
        >
          The yard
        </div>

        {join ? (
          <AlreadyOn
            join={join}
            onLeave={() => {
              leaveYard();
              setJoin(null);
            }}
          />
        ) : code ? (
          <Joining code={code} onJoined={() => setJoin(readJoin())} />
        ) : me === undefined ? (
          <p style={{ ...label, marginTop: 28 }}>Opening the yard…</p>
        ) : me ? (
          <Office />
        ) : (
          <div style={{ marginTop: 22 }}>
            <button
              type="button"
              onClick={() => base44.auth.redirectToLogin(window.location.href)}
              style={primary}
            >
              Sign in to the yard
            </button>
            <p style={{ ...small, color: YARD.faint, marginTop: 12 }}>The office end. Phones on the road never sign in.</p>
          </div>
        )}
      </div>
    </div>
  );
}