// ── ONE SAVE, EVERY ROOM ─────────────────────────────────────────────────────
// Each room read the book when it was opened and then held what it read. That is why a job
// written on the sheet was still missing from the trucks until a man walked out of the room
// and back into it: nothing ever told the other room that the book had changed.
//
// The book says so now when it changes, and a room that wants to stay current asks this for
// the count. One number, incremented on every write — no polling, no interval, no timer, so
// a phone in a pocket costs nothing and a lay-by with no signal behaves exactly the same.
import { useEffect, useState } from 'react';
import { subscribeToBook } from '@/components/roadrunner/bookStore';

export default function useBookSignal() {
  const [version, setVersion] = useState(0);
  useEffect(() => subscribeToBook(() => setVersion((n) => n + 1)), []);
  return version;
}