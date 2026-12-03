import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import GestureMark from '@/components/climate/GestureMark';

// onAdd opens the record's own form with this gesture already named, so a person who has
// just done the thing — or a child Janine has asked to add something — can put it on the
// record in one press instead of finding the form and naming the gesture again.
//
// ── THE THING ITSELF IS ON THE PLATE, NOT BEHIND A PLUS SIGN ────────────────────
// Brian, 3 December, twice: the band still did not feel like the record, and the reason was
// not the drawings or the words — it was the shape. Every gesture was a closed <details>
// with a number, a label and a "+" on it, so a reader arriving at seven of them saw seven
// plus signs and a caption explaining where they came from. That is a settings screen and a
// museum label, whatever is drawn beside it, and it is the one shape this record uses
// nowhere else: everywhere else on it, the thing is open and the citation sits under it.
//
// So the plate is open. The mark, the gesture, the whole first move and the body it came
// from are all on the face of it, and nothing has to be pressed to read what the record is
// asking. The number is gone too: 01–07 was an inventory, and these are seven things you
// could do before lunch, not seven entries in a list.
export default function SmallGestureStep({ gesture, index, onAdd }) {
  const { hash } = useLocation();
  const ref = useRef(null);
  const id = `gesture-${gesture.slug}`;
  useEffect(() => {
    if (hash !== `#${id}`) return;
    const frame = requestAnimationFrame(() => ref.current?.scrollIntoView({ block: 'start' }));
    return () => cancelAnimationFrame(frame);
  }, [hash, id]);

  // The sixth gesture's door is a page of this record, so it opens here rather than in a
  // new tab. Everything else points at a page somebody else keeps and leaves the record.
  const isRecordPage = typeof gesture.href === 'string' && gesture.href.startsWith('/');
  const doorClass = 'mt-3 inline-flex min-h-11 items-center border-b border-record-mark font-body text-sm font-bold text-record-mark focus-visible:outline focus-visible:outline-2 focus-visible:outline-record-mark';

  return (
    <article
      ref={ref}
      id={id}
      /* ── A BEAT, NOT A CARD ──────────────────────────────────────────────────────
         Brian, 3 December: "why smallest gestures not feel like us?" Because fourteen of
         them were boxes. Seven plates and seven rail tiles, each one a bordered panel with
         a three-pixel red bar across its top — a red bar spent fourteen times on the same
         page to mean nothing, when this record's own rule is that the red is never
         decoration and only ever marks the part that matters. A grid of bordered panels
         with coloured caps is a product page, whatever face the words are set in.

         The record prints beats, not cards: a hairline across, the thing itself on the
         paper, the credit under it. So the box, its background and its red cap are gone,
         and what is left is what the page actually is — seven drawings, each with its name
         and its first move, standing on the same paper as everything else. */
      className={`flex flex-col border-t border-record-ink/30 pt-4 text-record-ink ${
        index === 0 ? 'md:col-span-2 xl:col-span-3' : ''
      }`}
      style={{ scrollMarginTop: 'calc(var(--record-masthead, 7rem) + 7rem)' }}
    >
      <div className="flex items-start gap-3">
        <span className="shrink-0" aria-hidden="true"><GestureMark slug={gesture.slug} size={index === 0 ? 64 : 44} /></span>
        <div className="min-w-0 flex-1">
          <h3 className={`mt-0.5 font-display font-bold uppercase leading-tight ${index === 0 ? 'text-2xl' : 'text-lg'}`}>{gesture.label}</h3>
          <p className={`mt-1 leading-relaxed text-record-muted ${index === 0 ? 'text-[15px]' : 'text-sm'}`}>{gesture.start}</p>
        </div>
      </div>

      <p className={`mt-3 leading-relaxed ${index === 0 ? 'max-w-[70ch] text-[17px]' : 'text-base'}`}>{gesture.step}</p>

      <div className="mt-auto pt-3">
        {gesture.href && (
          isRecordPage ? (
            <Link to={gesture.href} className={doorClass}>{gesture.guide} →</Link>
          ) : (
            <a href={gesture.href} target="_blank" rel="noopener noreferrer" className={doorClass}>
              {gesture.guide} ↗<span className="sr-only"> (opens a new tab)</span>
            </a>
          )
        )}
        <p className="mt-2 font-mono text-[11px] leading-relaxed text-record-muted">
          {gesture.href ? `Guide: ${gesture.source}.` : `Source: ${gesture.source}.`} First step written by the record.
        </p>
        {onAdd && (
          <button
            type="button"
            onClick={() => onAdd(gesture.label)}
            className="mt-3 inline-flex min-h-11 items-center gap-1.5 border-b border-record-ink/40 font-body text-sm font-bold text-record-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-record-mark"
          >
            <span aria-hidden="true" className="font-mono text-base leading-none text-record-mark">+</span>
            Add this to the record
          </button>
        )}
      </div>
    </article>
  );
}