import React from 'react';

export default function GestureRationale() {
  return (
    <div className="mt-7 grid gap-5 text-sm leading-relaxed text-record-ink/85 lg:grid-cols-2 lg:gap-10">
      <details>
        {/* The band is called "Where everyone starts" now, so the question it opens with
            asks about the start rather than about smallness — same argument underneath. */}
        <summary className="min-h-11 cursor-pointer py-2 font-heading font-bold text-record-ink">Why the first move matters</summary>
        <p className="mt-2 max-w-[62ch]">
          The first move is the only one most people can make today, and the only one that
          survives a bad week. It is also the only thing that can grow without anybody being charged
          for it: a copy of an example costs nothing to make, so the second one and the billionth one
          are free — while anything that has to be sold must stay scarce to be worth paying for. That
          is why nothing here is ranked, counted as a competition or sold. Janine’s other half is the
          mechanism: people see what somebody else did, and are “encouraged to do what they themselves
          can do”.
        </p>
      </details>
      <details>
        <summary className="min-h-11 cursor-pointer py-2 font-heading font-bold text-record-ink">The Walls of Benin · the example and its sources</summary>
        <p className="mt-2 max-w-[62ch]">
          And it has already been proved once, in the city this biennial is held in. The Walls of
          Benin — Iya — run to an estimated 16,000 km in all, enclosing around 6,500 km², in a
          mosaic of hundreds of interconnected boundaries with ramparts reaching some twenty
          metres. That estimate is Patrick Darling’s, from his surveys of the earthworks, and it is
          still the one the archaeology cites; the Metropolitan Museum dates the work around Benin
          City from roughly the seventh to the fourteenth century. Nobody built that in one act,
          and it took the better part of a millennium — which is the one thing we have not got. It
          is one basket of earth, repeated at a scale no single act could produce — which is
          exactly Janine’s argument, made in Edo soil several centuries before anyone wrote it
          down, and the reason the small gesture is not a slow answer but the only fast one.
        </p>
        <p className="mt-3 text-xs text-record-muted">
          Sources: <a className="underline" href="https://link.springer.com/article/10.1007/s10437-025-09630-y" target="_blank" rel="noopener noreferrer">African Archaeological Review, 2025 — citing Darling’s survey estimate</a>{' · '}
          <a className="underline" href="https://www.metmuseum.org/perspectives/benin-city-earthworks" target="_blank" rel="noopener noreferrer">The Metropolitan Museum of Art</a>{' · '}
          <a className="underline" href="https://www.theguardian.com/cities/2016/mar/18/story-of-cities-5-benin-city-edo-nigeria-mighty-medieval-capital-lost-without-trace" target="_blank" rel="noopener noreferrer">The Guardian, on Benin City</a>{' · '}
          <a className="underline" href="https://en.wikipedia.org/wiki/Benin_Moat" target="_blank" rel="noopener noreferrer">Wikipedia’s Benin Moat</a>, sent by Janine Selendy, 27 November 2026
        </p>
      </details>
    </div>
  );
}