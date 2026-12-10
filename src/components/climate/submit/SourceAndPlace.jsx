import React from 'react';
import Field, { fieldClass, selectClass } from '@/components/climate/submit/Field';

/* ── WHERE IT IS, AND WHO SAYS SO ────────────────────────────────────────────────
   One block, asked once. It stood inside the four-screen form and is lifted out here
   so a crisis or a solution can carry it on the same screen as its photograph — two
   screens for one thought instead of three — while an action keeps its own screen for
   how to join.

   The source link comes with the rule said out loud, because it is the one answer that
   decides whether an entry goes on the record at once or waits for a person. A sender
   should not have to find that out afterwards. */
export default function SourceAndPlace({ form, set, categories, entryType, showContact = false }) {
  const sourceHint = entryType === 'action'
    ? 'A link to the origin, or to the organiser. With one, a clear entry can go on the record at once.'
    : 'With a link, a clear entry can go on the record at once. Without one it waits for a person to find the link — or to leave it out.';

  return (
    <>
      {showContact && (
        <Field label="One contact link *" hint="Email, WhatsApp, Signal or a signup URL. The platform never sees the messages — people contact you directly.">
          <input value={form.contact_link} onChange={e => set('contact_link', e.target.value)} placeholder="Email, WhatsApp, Signal, or signup URL" className={fieldClass} />
        </Field>
      )}

      <Field label="Category *">
        <select value={form.category} onChange={e => set('category', e.target.value)} className={selectClass}>
          {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </Field>

      <div className="grid grid-cols-2 gap-2">
        <Field label="Country">
          <input value={form.country} onChange={e => set('country', e.target.value)} placeholder="e.g. Uruguay" className={fieldClass} />
        </Field>
        <Field label="Region (rough)">
          <input value={form.region_rough} onChange={e => set('region_rough', e.target.value)} placeholder="e.g. West coast" className={fieldClass} />
        </Field>
      </div>

      <Field label="Source link" hint={sourceHint}>
        <input value={form.source_url} onChange={e => set('source_url', e.target.value)} placeholder="https://…" className={fieldClass} />
      </Field>

      <details className="contribution-optional">
        <summary>Source details or a photo link · optional</summary>
        <div className="space-y-3">
          <Field label="Who says so" hint="The organisation, publication or person behind it.">
            <input value={form.source_name} onChange={e => set('source_name', e.target.value)} className={fieldClass} />
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Source author">
              <input value={form.source_author} onChange={e => set('source_author', e.target.value)} placeholder="e.g. Jack Leitzell" className={fieldClass} />
            </Field>
            <Field label="Source date">
              <input value={form.source_date} onChange={e => set('source_date', e.target.value)} placeholder="e.g. 21 April 2025" className={fieldClass} />
            </Field>
          </div>

          <Field label="Photo link" hint="Optional. Only a picture you have permission to publish. Its link will be public if the entry is published.">
            <input value={form.image_url} onChange={e => set('image_url', e.target.value)} placeholder="https://…" className={fieldClass} />
          </Field>

          <Field label="Film link" hint="Optional. A YouTube link, or a direct video file. It plays on the entry only when a reader taps it.">
            <input value={form.film_url} onChange={e => set('film_url', e.target.value)} placeholder="https://…" className={fieldClass} />
          </Field>
        </div>
      </details>
    </>
  );
}