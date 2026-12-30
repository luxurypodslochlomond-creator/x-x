import { useEffect } from 'react';
import { prefetchPath } from '@/lib/routePrefetch';

// ── THE ROOMS ARE FETCHED BEFORE THE THUMB ASKS ───────────────────────────────
// A tap on a door starts that room's file downloading at the same instant the room is asked
// for, so on a phone the pause is the download — which is why moving around the book felt
// slower than the book itself is. The prefetcher already starts a room on the touch, but the
// touch and the opening are the same moment; there is nothing to gain from it.
//
// So the rooms a man moves between in a shift are fetched after the first screen has painted
// and settled — one at a time, on idle, in the order he usually reaches for them. By the time
// his thumb lands, the room is already in the phone. Nothing is fetched before the page he is
// on is whole, nothing is fetched on a phone that asked to save data, and nothing is fetched
// on a connection slow enough that the download would compete with the screen he is reading.
const ROOMS = [
  '/roadrunner/book',
  '/roadrunner/jobs',
  '/roadrunner/trucks',
  '/roadrunner/readings',
  '/roadrunner/yard',
  '/roadrunner/digestion',
  '/roadrunner/crossing',
  '/RoadrunnerArchive',
];

const idle = (fn) => (window.requestIdleCallback
  ? window.requestIdleCallback(fn, { timeout: 2000 })
  : setTimeout(fn, 1200));

const cancel = (handle) => {
  if (!handle) return;
  if (window.cancelIdleCallback) window.cancelIdleCallback(handle);
  else clearTimeout(handle);
};

export default function useWarmRooms() {
  useEffect(() => {
    const connection = navigator.connection;
    // A hand that asked for less data, or a signal where a room would take a minute, keeps its
    // bandwidth for the room it is actually reading.
    if (connection?.saveData) return undefined;
    if (connection?.effectiveType && /(^|-)2g$/.test(connection.effectiveType)) return undefined;

    let stopped = false;
    let handle = null;
    let index = 0;

    const next = () => {
      if (stopped || index >= ROOMS.length) return;
      prefetchPath(ROOMS[index]);
      index += 1;
      handle = idle(next);
    };

    handle = idle(next);

    return () => {
      stopped = true;
      cancel(handle);
    };
  }, []);
}