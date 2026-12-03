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
  const doorClass = 'inline-flex min-h-11 items-center border-b border-record-mark font-body text-sm font-bold text-record-mark';

  // ── THE WHOLE PLATE IS THE DOOR ───────────────────────────────────────────────
  // Brian, 3 December: "mend one thing bro and use what you hasve and walk one trip etc why
  // not coolasfuck feel like us and not tappable?" He is right, and this was the last piece of
  // old technology left in the band: the drawing, the name, the first move and the whole step
  // were printed on the paper, and the only thing a thumb could actually hit was one thin
  // underlined line at the foot of it. On a phone that is a dead card with a link on it, and a
  // record that asks somebody to mend a jumper should not make them aim first.
  //
  // So the plate is the door. The drawing, the name, the first move, the step and its guide
  // are one tap target — the guide line stays where it was, as the thing that says where the
  // tap goes rather than the only place it works. The source and the record's own "add this"
  // button sit under it, outside the door, because a button inside a link is two doors in one
  // place and a thumb cannot tell them apart. A gesture with nothing outside the record to
  // point at — the phone switch — stays plain paper, because a plate that taps to nowhere is
  // the one kind of door this record does not hang.
  const Plate = gesture.href ? (isRecordPage ? Link : 'a') : 'div';
  const plateProps = gesture.href
    ? (isRecordPage
      ? { to: gesture.href }
      : { href: gesture.href, target: '_blank', rel: 'noopener noreferrer' })
    : {};
  const plateClass = 'flex flex-1 flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-record-mark';
  // A plate only looks tappable where it is tappable: the one gesture with nothing outside
  // the record to point at keeps a plain rule and no hover, because an invitation to press
  // something that does not open is worse than no invitation.
  const beatRule = gesture.href ? 'border-record-ink/30 hover:border-record-mark' : 'border-record-ink/30';
  const titleFeel = gesture.href ? 'group-hover:underline group-hover:decoration-record-mark group-hover:decoration-1 group-hover:underline-offset-4' : '';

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
      className={`group flex flex-col border-t pt-4 text-record-ink transition-colors ${beatRule} ${
        index === 0 ? 'md:col-span-2 xl:col-span-3' : ''
      }`}
      style={{ scrollMarginTop: 'calc(var(--record-masthead, 7rem) + 7rem)' }}
    >
      <Plate {...plateProps} className={`${plateClass} text-left`}>
        <div className="flex items-start gap-3">
          <span className="shrink-0" aria-hidden="true"><GestureMark slug={gesture.slug} size={index === 0 ? 64 : 44} /></span>
          <div className="min-w-0 flex-1">
            <h3 className={`mt-0.5 font-display font-bold uppercase leading-tight ${titleFeel} ${index === 0 ? 'text-2xl' : 'text-lg'}`}>{gesture.label}</h3>
            <p className={`mt-1 leading-relaxed text-record-muted ${index === 0 ? 'text-[15px]' : 'text-sm'}`}>{gesture.start}</p>
          </div>
        </div>

        <p className={`mt-3 leading-relaxed ${index === 0 ? 'max-w-[70ch] text-[17px]' : 'text-base'}`}>{gesture.step}</p>

        {gesture.href && (
          <span className="mt-auto pt-3">
            <span className={doorClass}>
              {gesture.guide} {isRecordPage ? '→' : '↗'}
              {!isRecordPage && <span className="sr-only"> (opens a new tab)</span>}
            </span>
          </span>
        )}
      </Plate>

      <div className={gesture.href ? 'pt-3' : 'mt-auto pt-3'}>
        <p className="font-mono text-[11px] leading-relaxed text-record-muted">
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