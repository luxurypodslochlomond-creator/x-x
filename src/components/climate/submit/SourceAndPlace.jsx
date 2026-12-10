import React from 'react';
import { fieldClass, selectClass } from '@/components/climate/submit/Field';
import Ask from '@/components/climate/submit/Ask';

/* ── WHERE IT IS, AND WHO SAYS SO ────────────────────────────────────────────────
   One block, asked once. It stood inside the four-screen form and is lifted out here so a
   crisis or a solution can carry it on the same screen as its photograph.

   ── AND NOW FOLDED AWAY, BECAUSE FILING IS NOT THE PERSON'S JOB ────────────────
   Brian, 10 December: "lots of fields bro… take away all headaches, heavy lifting, zero
   friction." A subject, a rough place, a source link and an author are the record's filing,
   and the person standing in front of the crisis does not owe us any of it. On a crisis or
   a solution this block now sits inside one folded line on the sheet, so the only thing
   asked of anybody is what they saw. An action still needs a way to join, so it keeps the
   contact line out in the open.

   The source link carries the rule out loud, because it is the one answer that decides
   whether an entry goes on at once or waits for a person. Nothing about where the answers
   are stored changed. */
export default function SourceAndPlace({ form, set, categories, entryType, showContact = false }) {
  const sourceHint = entryType === 'action'
    ? 'A link to the origin, or to the organiser. With one, a clear entry can go on the record at once.'
    : 'With a link, a clear entry can go on the record at once. Without one it waits for a person to find the link — or to leave it out.';

  return (
    <div className="space-y-4">
      {showContact && (
        <Ask ask="How do people join or reach you?" hint="Email, WhatsApp, Signal or a signup URL. The platform never sees the messages — people contact you directly.">
          <input value={form.contact_link} onChange={e => set('contact_link', e.target.value)} placeholder="Email, WhatsApp, Signal, or signup URL" className={fieldClass} />
        </Ask>
      )}

      <Ask ask="Which subject is it under?">
        <select value={form.category} onChange={e => set('category', e.target.value)} className={selectClass}>
          {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </Ask>

      <Ask ask="Where is it?" hint="Country, then the part of it. Rough only — a coastline, a city. Never a street or an exact place.">
        <div className="grid grid-cols-2 gap-3">
          <input value={form.country} onChange={e => set('country', e.target.value)} placeholder="e.g. Uruguay" aria-label="Country" className={fieldClass} />
          <input value={form.region_rough} onChange={e => set('region_rough', e.target.value)} placeholder="e.g. West coast" aria-label="Which part of it" className={fieldClass} />
        </div>
      </Ask>

      <Ask ask="Where did you get it?" hint={sourceHint}>
        <input value={form.source_url} onChange={e => set('source_url', e.target.value)} placeholder="https://…" className={fieldClass} />
      </Ask>

      <details className="contribution-optional">
        <summary>Who says so, and when · if you have it</summary>
        <div className="space-y-4 pt-1">
          <Ask ask="Who says so?" hint="The organisation, publication or person behind it.">
            <input value={form.source_name} onChange={e => set('source_name', e.target.value)} className={fieldClass} />
          </Ask>
          <div className="grid grid-cols-2 gap-3">
            <Ask ask="Who wrote it">
              <input value={form.source_author} onChange={e => set('source_author', e.target.value)} placeholder="e.g. Jack Leitzell" className={fieldClass} />
            </Ask>
            <Ask ask="When">
              <input value={form.source_date} onChange={e => set('source_date', e.target.value)} placeholder="e.g. 21 April 2025" className={fieldClass} />
            </Ask>
          </div>

          <Ask ask="A picture from somewhere else" hint="Optional. Only a picture you have permission to publish. Its link will be public if the entry is published.">
            <input value={form.image_url} onChange={e => set('image_url', e.target.value)} placeholder="https://…" className={fieldClass} />
          </Ask>

          <Ask ask="A film from somewhere else" hint="Optional. A YouTube link, or a direct video file. It plays on the entry only when a reader taps it.">
            <input value={form.film_url} onChange={e => set('film_url', e.target.value)} placeholder="https://…" className={fieldClass} />
          </Ask>
        </div>
      </details>
    </div>
  );
}