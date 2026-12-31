import React, { useEffect, useRef, useState } from 'react';
import { mono, condensed } from '@/components/roadrunner/roadrunnerUi';
import { MicMark } from '@/components/roadrunner/RoadrunnerMarks';

// ── HANDS FREE, BECAUSE THE OTHER HAND IS ON THE WHEEL ───────────────────────
// Brian, 30 December: "what if driver busy and driving". That is not an accessibility note, it is
// the whole problem. A man at fifty-six miles an hour cannot look down, cannot read a label and
// cannot hit a button he has to find — so the only control that is genuinely safe in a moving cab
// is his voice, and the only honest way to give him one is to listen for a handful of words he
// would say anyway and do the thing they mean.
//
// ── WHAT THIS IS NOT ─────────────────────────────────────────────────────────
// It is not a conversation, it is not a machine that decides what he meant, and it never writes
// anything he did not say: a recognised phrase fires one named action, and every one of those
// actions is a tick, a clock or a shutter that he could also press with a thumb. If it mishears
// him the worst that happens is a tick he can see and take off again.
//
// It also does not pretend to work without a signal. On most phones the speech service lives in
// the cloud, so a cab in a tunnel gets nothing — and that is said here, on the screen, rather
// than discovered at the barrier. The buttons underneath always work.
const COMMANDS = [
  { key: 'off', say: ['off the bay', 'stop the clock', 'i am moving', 'on the road again', 'wheels are turning'] },
  // "held" is deliberately not in this list any more: a man held at a fence has been held at a
  // fence, and logging it as a bay wait would put the wrong word on the hours he is owed for.
  { key: 'clock', say: ['on the bay', 'on a bay', 'at the bay', 'waiting', 'on hold', 'in a queue'] },
  { key: 'border', say: ['held at the border', 'held at a border', 'at the border', 'at the fence', 'held on the border'] },
  { key: 'customs', say: ['pulled for customs', 'pulled in for customs', 'at customs', 'in the customs shed', 'customs hold'] },
  { key: 'cleared', say: ['border cleared', 'through the border', 'through customs', 'cleared customs', 'i am cleared'] },
  { key: 'loaded', say: ['loaded', 'on the load', 'picked up', 'collected'] },
  { key: 'tipped', say: ['tipped', 'delivered', 'dropped', 'i am empty', 'empty'] },
  { key: 'paper', say: ['paper', 'snap', 'photograph', 'photo', 'signature', 'pod'] },
  { key: 'note', say: ['note', 'say a note', 'make a note'] },
];

// Longest phrase first, so "off the bay" can never be swallowed by "on the bay".
const FLAT = COMMANDS.flatMap((command) => command.say.map((phrase) => ({ key: command.key, phrase })))
  .sort((a, b) => b.phrase.length - a.phrase.length);

export const heardCommand = (text = '') => {
  const said = String(text).toLowerCase();
  const hit = FLAT.find((entry) => said.includes(entry.phrase));
  return hit ? hit.key : '';
};

export default function SayToCab({ onCommand, onNote, ground }) {
  const [armed, setArmed] = useState(false);
  const [heard, setHeard] = useState('');
  const [trouble, setTrouble] = useState('');
  const [done, setDone] = useState('');
  const last = useRef(0);
  const fire = useRef(onCommand);
  fire.current = onCommand;

  const supported =
    typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  useEffect(() => {
    if (!armed) return undefined;
    const API = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!API) {
      setTrouble('this phone has no speech service. the buttons below still work.');
      setArmed(false);
      return undefined;
    }
    let live = true;
    let rec = null;

    const build = () => {
      rec = new API();
      rec.lang = 'en-GB';
      rec.continuous = true;
      rec.interimResults = true;
      rec.onresult = (event) => {
        let text = '';
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          text += event.results[i][0].transcript;
        }
        setHeard(text.trim());
        const key = heardCommand(text);
        // One word, one action. Two seconds of quiet afterwards, so a man repeating himself in
        // frustration does not toggle a tick straight back off again.
        if (key && Date.now() - last.current > 2200) {
          last.current = Date.now();
          setDone(key);
          fire.current?.(key);
        }
      };
      rec.onerror = (event) => {
        if (event?.error === 'not-allowed' || event?.error === 'service-not-allowed') {
          setTrouble('the microphone is not allowed. the buttons below still work.');
          setArmed(false);
        } else if (event?.error === 'network') {
          setTrouble('no signal for the speech service. the buttons below still work.');
        }
      };
      rec.onend = () => {
        if (live) {
          try {
            rec.start();
          } catch {
            /* Already restarted. */
          }
        }
      };
      try {
        rec.start();
      } catch {
        setTrouble('the microphone would not start. the buttons below still work.');
        setArmed(false);
      }
    };

    build();
    return () => {
      live = false;
      try {
        rec?.abort();
      } catch {
        /* Already stopped. */
      }
    };
  }, [armed]);

  return (
    <div style={{ border: `1px solid ${ground.rule}`, background: ground.panel, padding: '11px 12px' }}>
      <button
        type="button"
        onClick={() => {
          setTrouble('');
          setHeard('');
          setDone('');
          setArmed((held) => !held);
        }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 11,
          width: '100%',
          minHeight: 54,
          padding: '8px 12px',
          border: `1px solid ${armed ? ground.stop : ground.rule}`,
          background: armed ? 'rgba(255,90,78,0.14)' : 'transparent',
          color: armed ? ground.stop : ground.ink,
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <MicMark size={24} tone={armed ? ground.stop : ground.accent} />
        <span style={{ display: 'grid', gap: 2, minWidth: 0, flex: 1 }}>
          <span
            style={{
              fontFamily: condensed,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: '0.02em',
              textTransform: 'uppercase',
              lineHeight: 1.1,
            }}
          >
            {armed ? 'listening — say it' : 'hands free'}
          </span>
          <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: ground.faint }}>
            {armed ? 'loaded · tipped · cleared · paper · note · on the bay · moving' : 'one tap, then just say the word'}
          </span>
        </span>
      </button>

      {/* ── AND THE NOTE, FROM THE SAME MOUTH ───────────────────────────────────────
          There were two microphones on this screen: this one, and a plate above it called Say
          a note. Two mics doing the same job is the fault, not the feature — a man does not
          want to work out which of them hears him. The note lives here now, one line under the
          plate that is already listening, and saying "note" out loud reaches it too. */}
      {onNote ? (
        <button
          type="button"
          onClick={onNote}
          style={{
            width: '100%',
            minHeight: 40,
            marginTop: 8,
            padding: '0 2px',
            border: 'none',
            background: 'transparent',
            color: ground.dim,
            fontFamily: mono,
            fontSize: 9.5,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            textAlign: 'left',
            cursor: 'pointer',
          }}
        >
          or write a note — kept on this phone
        </button>
      ) : null}

      {heard ? (
        <p style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.05em', color: ground.dim, margin: '9px 0 0', lineHeight: 1.6 }}>
          heard: “{heard}”
          {done ? ` → ${done}` : ''}
        </p>
      ) : null}

      {trouble ? (
        <p style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.05em', color: ground.stop, margin: '9px 0 0', lineHeight: 1.6 }} role="alert">
          {trouble}
        </p>
      ) : null}

      {!supported ? (
        <p style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.05em', color: ground.faint, margin: '9px 0 0', lineHeight: 1.6 }}>
          this phone has no speech service. the buttons below still work.
        </p>
      ) : null}
    </div>
  );
}