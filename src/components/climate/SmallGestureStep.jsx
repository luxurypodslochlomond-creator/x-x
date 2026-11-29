import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export default function SmallGestureStep({ gesture, index }) {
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
        <span className="font-mono text-sm tabular-nums text-record-muted">{String(index + 1).padStart(2, '0')}</span>
        <span className="flex-1">
          <span className="block font-heading text-lg font-bold leading-tight lg:text-xl">{gesture.label}</span>
          <span className="mt-1 block text-sm leading-relaxed text-record-muted">{gesture.start}</span>
        </span>
        <span aria-hidden="true" className="font-mono text-2xl text-record-mark group-open:hidden">+</span>
        <span aria-hidden="true" className="hidden font-mono text-2xl text-record-mark group-open:block">−</span>
      </summary>
      <div className="pb-5 pl-9">
        <p className="max-w-[65ch] text-base leading-relaxed">{gesture.step}</p>
        <a href={gesture.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center border-b border-record-mark font-body text-sm font-bold text-record-mark focus-visible:outline focus-visible:outline-2 focus-visible:outline-record-mark">
          {gesture.guide} ↗<span className="sr-only"> (opens a new tab)</span>
        </a>
        <p className="mt-2 font-mono text-xs text-record-muted">Guide: {gesture.source}. First step written by the record.</p>
      </div>
    </details>
  );
}