import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { readJoin, saveJoin, leaveYard, joinLink, openYard, readYard, rotateYard } from '@/components/roadrunner/yard/yardJoin';
import YardRow from '@/components/roadrunner/yard/YardRow';
import YardPods from '@/components/roadrunner/yard/YardPods';

// ── THE YARD: WHERE A MAN WITH FOUR TRUCKS SEES THE ROAD ─────────────────────
// James drives too, so this page has to work for both ends of the same firm. On a driver's
// phone it is a joining card: he types his name and his plate once, and from then on the book
// reports by itself and this page says when it last spoke. On the office machine it is the
// board: every phone, worst first, with the ones that have gone quiet said out loud.
//
// It is one address on purpose. A separate link for drivers is a link that gets sent wrong.
const LABEL = 'text-[11px] uppercase tracking-[0.18em] text-record-muted';
const FIELD =
  'mt-1 w-full rounded-sm border border-record-ink/20 bg-record-paper px-3 py-2.5 text-base text-record-ink outline-none focus:border-record-ink/50';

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
      <p className="mt-6 text-sm leading-relaxed text-record-ink">
        This phone is on the yard. Write your sheet as you always do — it reports on its own
        from now on, and you never have to send anything.
      </p>
    );
  }

  return (
    <div className="mt-6">
      <p className="max-w-[52ch] text-sm leading-relaxed text-record-ink">
        The office has put this phone on the yard. Tell it who is driving and which motor, once.
        After that it reports by itself — the job you are on, and what is still owed a POD.
      </p>
      <label className={`mt-5 block ${LABEL}`} htmlFor="yard-driver">
        Your name, as it is on the sheet
      </label>
      <input
        id="yard-driver"
        className={FIELD}
        value={driver}
        onChange={(event) => setDriver(event.target.value)}
        placeholder="Barry"
        autoComplete="off"
      />
      <label className={`mt-4 block ${LABEL}`} htmlFor="yard-vehicle">
        Your motor
      </label>
      <input
        id="yard-vehicle"
        className={FIELD}
        value={vehicle}
        onChange={(event) => setVehicle(event.target.value.toUpperCase())}
        placeholder="SV72 KXT"
        autoComplete="off"
      />
      <button
        type="button"
        onClick={join}
        className="mt-5 w-full rounded-sm bg-record-ink px-4 py-3 text-sm font-bold uppercase tracking-[0.16em] text-record-paper"
      >
        Put this phone on the yard
      </button>
      <p className="mt-4 text-xs leading-relaxed text-record-muted">
        What it sends by itself is the job number, the two places, the three ticks and when it
        last spoke. It never sends a customer, a rate or an invoice. The one thing that can leave
        this phone is a POD, and only when you press the button for it in the cab — nobody can
        take it from here.
      </p>
    </div>
  );
}

function AlreadyOn({ join, onLeave }) {
  return (
    <div className="mt-6">
      <p className="text-sm leading-relaxed text-record-ink">
        This phone reports to the yard
        {join.driver ? ` as ${join.driver}` : ''}
        {join.vehicle ? `, in ${join.vehicle}` : ''}. Nothing to do — it sends by itself when the
        sheet changes. If the office sends you a new link, open it once: that is how a new code
        reaches this phone.
      </p>
      <button
        type="button"
        onClick={onLeave}
        className="mt-5 rounded-sm border border-record-ink/20 px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-record-muted"
      >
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
    return <p className={`mt-8 ${LABEL}`}>Reading the road…</p>;
  }

  if (state.error) {
    return <p className="mt-8 text-sm text-record-red">{state.error}</p>;
  }

  if (!state.yard) {
    return (
      <div className="mt-6">
        <p className="max-w-[52ch] text-sm leading-relaxed text-record-ink">
          No yard on this account yet. Opening one makes a code — send it to each driver once
          and their phones report here from then on.
        </p>
        <button
          type="button"
          onClick={start}
          className="mt-5 w-full rounded-sm bg-record-ink px-4 py-3 text-sm font-bold uppercase tracking-[0.16em] text-record-paper"
        >
          Open the yard
        </button>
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

  return (
    <div className="mt-6">
      <div className="rounded-sm border border-record-ink/15 bg-record-paper p-4">
        <p className={LABEL}>The yard code</p>
        <p className="mt-1 font-mono text-2xl tracking-[0.28em] text-record-ink">{state.yard.code}</p>
        <button
          type="button"
          onClick={copy}
          className="mt-3 w-full rounded-sm border border-record-ink/20 px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-record-ink"
        >
          {copied ? 'Link copied' : 'Copy the link for a driver'}
        </button>
        <p className="mt-3 text-xs leading-relaxed text-record-muted">
          A driver opens that link once on his own phone, types his name and his plate, and is
          done. He never signs in and never sends anything by hand.
        </p>

        {/* ── THE DAY A MAN LEAVES ──────────────────────────────────────────────
            The one thing a code cannot do by itself is stop being on a phone that walked out
            of the gate. There is no per-driver revoke and pretending otherwise would be the
            sort of claim this book does not make, so the cut is the code itself — and the
            warning above the button says exactly what it costs before it is pressed. */}
        {confirming ? (
          <div className="mt-3 rounded-sm border border-record-red/40 p-3">
            <p className="text-xs leading-relaxed text-record-ink">
              A new code cuts off every phone on the yard, not just the one you want gone. The
              board clears, and each man has to open the new link once. Do it the day a man
              leaves, and send the link round again.
            </p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={changeCode}
                disabled={rotating}
                className="flex-1 rounded-sm bg-record-red px-3 py-2.5 text-xs uppercase tracking-[0.14em] text-record-paper disabled:opacity-60"
              >
                {rotating ? 'Changing…' : 'Change it'}
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="rounded-sm border border-record-ink/20 px-3 py-2.5 text-xs uppercase tracking-[0.14em] text-record-muted"
              >
                Keep it
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="mt-2 w-full rounded-sm border border-record-ink/15 px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-record-muted"
          >
            A driver has left — change the code
          </button>
        )}
      </div>

      <div className="mt-6 flex items-baseline justify-between">
        <p className={LABEL}>
          {roads.length ? `${roads.length} phone${roads.length === 1 ? '' : 's'} on the road` : 'Nothing heard yet'}
        </p>
        <button
          type="button"
          onClick={read}
          className="text-[11px] uppercase tracking-[0.16em] text-record-muted underline decoration-record-ink/20"
        >
          Read again
        </button>
      </div>

      <div className="mt-3 space-y-3">
        {roads.map((road) => (
          <YardRow key={road.id || road.phone_key} road={road} now={state.now} />
        ))}
      </div>

      {!roads.length && (
        <p className="mt-3 text-sm leading-relaxed text-record-muted">
          No phone has reported yet. Send the link above to each driver — the first thing they
          write on their sheet appears here.
        </p>
      )}

      {/* ── WHAT THE FIRM IS ACTUALLY HOLDING ───────────────────────────────────
          The board above says where the road is. This says what has come in, which is the half
          an invoice depends on: a POD a driver sent himself, with the signature, the day it was
          taken and what he said about the drop. It is the one thing in the book that leaves a
          phone by hand, so the sentence underneath still holds — nothing here arrived by itself. */}
      <div className="mt-8">
        <div className="flex items-baseline justify-between">
          <p className={LABEL}>
            {(state.pods || []).length
              ? `${(state.pods || []).length} paper${(state.pods || []).length === 1 ? '' : 's'} in`
              : 'No papers in yet'}
          </p>
        </div>
        <YardPods pods={state.pods || []} onChanged={read} />
      </div>

      <p className="mt-6 text-xs leading-relaxed text-record-muted">
        A driver sends a POD himself, from the cab, when he has photographed a signature — so a
        phone left in a seat still gives up nothing on its own. What travels with that paper is
        the job number, the two places, the plate, the name at the gate and his own words about
        the drop. The customer, the rate and the invoice stay in his book.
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
    <div className="mx-auto w-full max-w-[820px] px-4 pb-16 pt-6 lg:px-8">
      <p className={LABEL}>Roadrunner 19</p>
      <h1 className="mt-1 font-roadrunner-display text-3xl uppercase tracking-[0.04em] text-record-ink">
        The yard
      </h1>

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
        <p className={`mt-8 ${LABEL}`}>Opening the yard…</p>
      ) : me ? (
        <Office />
      ) : (
        <div className="mt-6">
          <p className="max-w-[52ch] text-sm leading-relaxed text-record-ink">
            The yard is the office end of the book, so it needs the office signed in. The phones
            on the road never do.
          </p>
          <button
            type="button"
            onClick={() => base44.auth.redirectToLogin(window.location.href)}
            className="mt-5 w-full rounded-sm bg-record-ink px-4 py-3 text-sm font-bold uppercase tracking-[0.16em] text-record-paper"
          >
            Sign in to the yard
          </button>
        </div>
      )}
    </div>
  );
}