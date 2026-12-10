import React from 'react';
import { fieldClass, selectClass } from '@/components/climate/submit/Field';
import MarkedQuestion from '@/components/climate/submit/QuestionMark';

/* ── WHERE IT IS, AND WHO SAYS SO ────────────────────────────────────────────────
   One block, asked once. It stood inside the four-screen form and is lifted out here
   so a crisis or a solution can carry it on the same screen as its photograph — two
   screens for one thought instead of three — while an action keeps its own screen for
   how to join.

   The source link comes with the rule said out loud, because it is the one answer that
   decides whether an entry goes on the record at once or waits for a person. A sender
   should not have to find that out afterwards.

   ── AND ASKED IN A VOICE, NOT IN COLUMN NAMES ───────────────────────────────────
   "Category *", "Region (rough)", "Source author" are the names of columns. Brian,
   10 December: "why does it feel not us and old tech." Every line here asks the person
   something now, in the same voice the rest of the record uses, and nothing wears an
   asterisk: what has to be there is said in the one sentence under the box that needs it.
   The answers, and where they are stored, are exactly what they were.

   ── AND MARKED, NOT LABELLED ────────────────────────────────────────────────────
   The same day, on a phone: "not coolasfuck marks symbols bro it's scary haha." A column
   of ten-pixel uppercase labels is what made a warm sheet read as a customs form. Each
   question carries its own drawn mark in the margin now — a pin, a stamp, a link — and the
   two place answers share one line instead of stacking two labels on top of each other. */
export default function SourceAndPlace({ form, set, categories, entryType, showContact = false }) {
  const sourceHint = entryType === 'action'
    ? 'A link to the origin, or to the organiser. With one, a clear entry can go on the record at once.'
    : 'With a link, a clear entry can go on the record at once. Without one it waits for a person to find the link — or to leave it out.';

  return (
    <div className="space-y-4">
      {showContact && (
        <MarkedQuestion mark="source" ask="How do people join or reach you?" hint="Email, WhatsApp, Signal or a signup URL. The platform never sees the messages — people contact you directly.">
          <input value={form.contact_link} onChange={e => set('contact_link', e.target.value)} placeholder="Email, WhatsApp, Signal, or signup URL" className={fieldClass} />
        </MarkedQuestion>
      )}

      <MarkedQuestion mark="subject" ask="Which subject is it under?">
        <select value={form.category} onChange={e => set('category', e.target.value)} className={selectClass}>
          {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </MarkedQuestion>

      <MarkedQuestion mark="place" ask="Where is it?" hint="Country, then the part of it. Rough only — a coastline, a city. Never a street or an exact place.">
        <div className="grid grid-cols-2 gap-3">
          <input value={form.country} onChange={e => set('country', e.target.value)} placeholder="e.g. Uruguay" aria-label="Country" className={fieldClass} />
          <input value={form.region_rough} onChange={e => set('region_rough', e.target.value)} placeholder="e.g. West coast" aria-label="Which part of it" className={fieldClass} />
        </div>
      </MarkedQuestion>

      <MarkedQuestion mark="source" ask="Where did you get it?" hint={sourceHint}>
        <input value={form.source_url} onChange={e => set('source_url', e.target.value)} placeholder="https://…" className={fieldClass} />
      </MarkedQuestion>

      <details className="contribution-optional">
        <summary>Who says so, and when · if you have it</summary>
        <div className="space-y-3">
          <MarkedQuestion mark="source" ask="Who says so?" hint="The organisation, publication or person behind it.">
            <input value={form.source_name} onChange={e => set('source_name', e.target.value)} className={fieldClass} />
          </MarkedQuestion>
          <div className="grid grid-cols-2 gap-3">
            <MarkedQuestion mark="name" ask="Who wrote it">
              <input value={form.source_author} onChange={e => set('source_author', e.target.value)} placeholder="e.g. Jack Leitzell" className={fieldClass} />
            </MarkedQuestion>
            <MarkedQuestion mark="subject" ask="When">
              <input value={form.source_date} onChange={e => set('source_date', e.target.value)} placeholder="e.g. 21 April 2025" className={fieldClass} />
            </MarkedQuestion>
          </div>

          <MarkedQuestion mark="show" ask="A picture from somewhere else" hint="Optional. Only a picture you have permission to publish. Its link will be public if the entry is published.">
            <input value={form.image_url} onChange={e => set('image_url', e.target.value)} placeholder="https://…" className={fieldClass} />
          </MarkedQuestion>

          <MarkedQuestion mark="show" ask="A film from somewhere else" hint="Optional. A YouTube link, or a direct video file. It plays on the entry only when a reader taps it.">
            <input value={form.film_url} onChange={e => set('film_url', e.target.value)} placeholder="https://…" className={fieldClass} />
          </MarkedQuestion>
        </div>
      </details>
    </div>
  );
}