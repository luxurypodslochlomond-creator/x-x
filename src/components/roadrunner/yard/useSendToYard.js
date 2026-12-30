// ── THE CAB TELLS THE YARD WITHOUT ANYBODY PRESSING ANYTHING ──────────────────
// The one rule this hook is built on: a driver must never have to remember to report. He
// writes his sheet as he always did, and this notices the write and sends what changed.
//
// Three seconds of quiet before it speaks, because a man filling in a job sets five fields in
// a row and five packets in a row is a phone working for the office instead of for him. It is
// a timer on the device only — nothing polls, nothing listens, and a lay-by with no signal
// simply leaves the last packet as the last thing the yard heard, which the board says out
// loud rather than showing as if it were now.
import { useEffect, useRef, useState } from 'react';
import useBookSignal from '@/components/roadrunner/useBookSignal';
import { readJoin, packetFromBook, sendToYard } from '@/components/roadrunner/yard/yardJoin';

export default function useSendToYard() {
  const signal = useBookSignal();
  const [state, setState] = useState({ sent: '', error: '' });
  const timer = useRef(null);
  const join = readJoin();
  const code = join?.code || '';

  useEffect(() => {
    if (!code) return undefined;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      sendToYard(join, packetFromBook(join))
        .then((data) => setState({ sent: data?.seen_at || new Date().toISOString(), error: '' }))
        .catch(() =>
          setState({ sent: '', error: 'Not sent. The yard still sees the last thing this phone sent.' })
        );
    }, 3000);
    return () => clearTimeout(timer.current);
  }, [signal, code]);

  return { join, ...state };
}