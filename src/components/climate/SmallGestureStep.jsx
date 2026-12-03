import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import GestureMark from '@/components/climate/GestureMark';

// onAdd opens the record's own form with this gesture already named, so a person who has
// just done the thing — or a child Janine has asked to add something — can put it on the
// record in one press instead of finding the form and naming the gesture again.
export default function SmallGestureStep({ gesture, index, onAdd }) {
  const { hash } = useLocation();
  const ref = useRef(null);
  const id = `gesture-${gesture.slug}`;
  useEffect(() => {
    if (hash !== `#${id}`) return;
    ref.current.open = true;
    const frame = requestAnimationFrame(() => ref.current?.scrollIntoView({ block: 'start' }));
    return () => cancelAnimationFrame(frame);
  }, [hash, id]);
  return (
    <details ref={ref} id={id} className="group border-b border-record-ink/20 text-record-ink" style={{ scrollMarginTop: 'calc(var(--record-masthead, 7rem) + 7rem)' }}>
      <summary className="flex min-h-20 cursor-pointer list-none items-center gap-4 py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-record-mark [&::-webkit-details-marker]:hidden">
        {/* ── A GESTURE IS SOMETHING YOU PICK UP, NOT A LINE IN A MENU ──────────
            The number alone told a reader this was the third item in a list. The mark
            tells them it is a needle, a cupboard, a bus — and it is the same ink and the
            same red detail as every subject and room on the record, which is how seven
            small things stop being a settings screen and become part of the same book. */}
        <span className="mt-0.5 shrink-0" aria-hidden="true"><GestureMark slug={gesture.slug} size={30} /></span>
        <span className="flex-1">
          <span className="block font-heading text-lg font-bold leading-tight lg:text-xl">
            <span className="mr-2 align-middle font-mono text-[10px] font-normal tabular-nums tracking-[0.18em] text-record-muted">{String(index + 1).padStart(2, '0')}</span>
            {gesture.label}
          </span>
          <span className="mt-1 block text-sm leading-relaxed text-record-muted">{gesture.start}</span>
        </span>
        <span aria-hidden="true" className="font-mono text-2xl text-record-mark group-open:hidden">+</span>
        <span aria-hidden="true" className="hidden font-mono text-2xl text-record-mark group-open:block">−</span>
      </summary>
      <div className="pb-5 pl-[2.9rem]">
        <p className="max-w-[65ch] text-base leading-relaxed">{gesture.step}</p>
        {/* ── NOT EVERY GESTURE HAS SOMEBODY ELSE TO POINT AT ────────────────────
            Low power mode's only honest source is the phone's own settings screen, and a
            link invented to fill this slot would be the first lie on the record. So the
            door is drawn only where there is a page behind it. */}
        {gesture.href && (
          <a href={gesture.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center border-b border-record-mark font-body text-sm font-bold text-record-mark focus-visible:outline focus-visible:outline-2 focus-visible:outline-record-mark">
            {gesture.guide} ↗<span className="sr-only"> (opens a new tab)</span>
          </a>
        )}
        <p className="mt-2 font-mono text-xs text-record-muted">
          {gesture.href ? `Guide: ${gesture.source}.` : `Source: ${gesture.source}.`} First step written by the record.
        </p>
        {onAdd && (
          <button
            type="button"
            onClick={() => onAdd(gesture.label)}
            className="mt-3 inline-flex min-h-11 items-center gap-2 border-2 border-record-ink bg-record-paper px-3 py-2 font-body text-sm font-bold text-record-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-record-mark"
          >
            <span aria-hidden="true" className="font-mono text-base leading-none text-record-mark">+</span>
            Add this to the record
          </button>
        )}
      </div>
    </details>
  );
}