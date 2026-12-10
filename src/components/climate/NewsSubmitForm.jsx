import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Send, ArrowLeft, ArrowRight } from 'lucide-react';
import { createPageUrl } from '@/utils';
import SmartPaste from '@/components/climate/SmartPaste';
import recordKindOf from '@/components/climate/recordKinds';
import Field, { fieldClass, hintClass } from '@/components/climate/submit/Field';
import SendInPlainWords from '@/components/climate/SendInPlainWords';
import RecordSheet from '@/components/climate/submit/RecordSheet';
import KindMarks from '@/components/climate/submit/KindMarks';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import ContributionHeader from '@/components/climate/submit/ContributionHeader';
import RecordShutter from '@/components/climate/submit/RecordShutter';
import ContributionReceipt from '@/components/climate/submit/ContributionReceipt';

// Sending an entry to the wire. The source is not an optional extra here — it is the
// entry's reason for existing. A hidden bot trap sits alongside it, same as the record.

const PUBLISHER_TYPES = [
  { id: 'official_body', label: 'Official body' },
  { id: 'journal', label: 'Journal' },
  { id: 'news_media', label: 'News media' },
  { id: 'ngo', label: 'Organisation on the ground' },
  { id: 'field_dispatch', label: 'A dispatch from someone there' },
  { id: 'document', label: 'A document' },
];

/* ── FOUR SCREENS, NOT SIXTEEN BOXES ───────────────────────────────────────────────
   Same treatment as the record's own form, for the same reason: this one was a single
   black-headed page carrying sixteen boxes at once, so the first thing a person met was
   the size of the job. What changed. Where it is and what others can copy. Who says so.
   Who you are. The bar is paper, the action is the record's red, and the source screen
   still says the one thing that matters: no link, no entry. */
const STEPS = ['What changed', 'Where it happened', 'Who says so', 'Who you are'];

export default function NewsSubmitForm({ onClose, onSent, initialKind, returnLabel }) {
  const [form, setForm] = useState({
    headline: '', what_changed: '', kind: ['emergency', 'milestone', 'initiative'].includes(initialKind) ? initialKind : 'initiative', when_label: '', where_label: '', country: '',
    publisher_type: 'news_media', source_name: '', source_url: '', source_author: '', corroborating_source: '',
    replicable: '', image_url: '', film_url: '', image_credit: '', submitter_name: '', submitter_email: '',
  });
  const [step, setStep] = useState(0);
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [published, setPublished] = useState(false);
  const [error, setError] = useState('');

  // True when the picture or film came from this phone's own shutter. It is how the record
  // knows whose hand to credit, and it is never asked for and never guessed.
  const [photoByHand, setPhotoByHand] = useState(false);
  // The story as it was sent, kept so the receipt can hand back a card made from it.
  const [sentEntry, setSentEntry] = useState(null);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  // The Wire behind the sheet must not drift while somebody is writing on it, and the line
  // they were reading must be the line they come back to when it closes.
  useBodyScrollLock(true);

  const refuseHere = () => {
    if (step === 0) {
      if (!form.headline.trim() || !form.what_changed.trim() || !form.when_label.trim()) {
        return 'The entry in one line, what changed, and when.';
      }
    }
    if (step === 2 && !form.source_name.trim()) return 'Who says so — the body, journal or person behind it.';
    if (step === 3) {
      if (!form.submitter_name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.submitter_email.trim())) {
        return 'Your name and a valid email are needed.';
      }
    }
    return '';
  };

  const next = () => {
    const refusal = refuseHere();
    if (refusal) { setError(refusal); return; }
    setError('');
    setStep(s => Math.min(s + 1, STEPS.length - 1));
  };

  const back = () => { setError(''); setStep(s => Math.max(s - 1, 0)); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (honeypot) { setSent(true); return; }

    if (!form.headline.trim() || !form.what_changed.trim() || !form.when_label.trim() || !form.source_name.trim()) {
      setError('A headline, what changed, when, and who says so are all needed.');
      return;
    }
    if (!form.submitter_name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.submitter_email.trim())) {
      setError('Your name and a valid email are needed.');
      return;
    }

    setSubmitting(true);
    try {
      // The credit is never asked for and never guessed: a picture taken here belongs to the
      // hand that took it, exactly as it does on the record's own doors.
      const data = {
        ...form,
        ...(photoByHand && form.image_url && form.submitter_name.trim()
          ? { image_credit: `Photograph by ${form.submitter_name.trim()}` }
          : {}),
      };
      const res = await base44.functions.invoke('climateSubmitReview', { type: 'news', data });
      setPublished(res?.data?.status === 'published');
      setSentEntry({ ...data, id: res?.data?.id });
      setSent(true);
    } catch (err) {
      // The record's own words, not ours — the same repair the record's own door had. The
      // turnstile and the keeper's ceiling both say something useful when they stop you,
      // and "something went wrong" turned an honest limit into a broken page.
      const said = err?.response?.data?.error || err?.data?.error || '';
      setError(typeof said === 'string' && said ? said : 'That did not send. Everything you wrote is still on this sheet — try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return <ContributionReceipt kind={recordKindOf(form.kind)} wire published={published} entry={sentEntry} returnLabel={returnLabel} onClose={() => { onSent?.(); onClose?.(); }} />;
  }

  return (
    <RecordSheet data-record-kind={recordKindOf(form.kind)} onClose={onClose} resetKey={step}>
      <ContributionHeader kind={recordKindOf(form.kind)} wire title={STEPS[step]} step={step + 1} total={STEPS.length} onClose={onClose} returnLabel={returnLabel} />

      <form onSubmit={handleSubmit} className="record-kind-form px-4 pt-4 pb-4 max-w-[500px] mx-auto">
        <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', top: 'auto', width: 1, height: 1, overflow: 'hidden' }}>
          <label>Website (leave empty)</label>
          <input type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={e => setHoneypot(e.target.value)} name="website" />
        </div>

        {/* ── 1 · WHAT CHANGED ──────────────────────────────────────────────────── */}
        {step === 0 && (
          <div className="space-y-3">
            <p className="contribution-intro">
              The Wire is the dated-news part of The Commons. Tell us what changed and when, in your own words. A source helps; a photo is optional.
            </p>

            <SmartPaste
              compact
              kind="news"
              accept={['title', 'summary', 'details', 'source_name', 'source_url', 'source_author', 'source_date', 'country', 'region_rough', 'publisher_type', 'kind']}
              note="Paste the relevant words and their source link, not a whole article or private correspondence. We read what you paste, not the linked page, then fill the answers for you to check."
              onParsed={(f) => setForm(prev => ({
                ...prev,
                headline: f.title || prev.headline,
                what_changed: f.details || f.summary || prev.what_changed,
                when_label: f.source_date || prev.when_label,
                where_label: f.region_rough || prev.where_label,
                country: f.country || prev.country,
                source_name: f.source_name || prev.source_name,
                source_url: f.source_url || prev.source_url,
                source_author: f.source_author || prev.source_author,
                publisher_type: f.publisher_type || prev.publisher_type,
                kind: f.kind || prev.kind,
              }))}
            />

            <Field label="Headline *">
              <input value={form.headline} onChange={e => set('headline', e.target.value)} placeholder="e.g. Eight hectares of seagrass restored in England" className={fieldClass} />
            </Field>

            <Field label="What changed *" hint="Two or three plain sentences. No spin, no opinion.">
              <textarea value={form.what_changed} onChange={e => set('what_changed', e.target.value)} placeholder="Two or three plain sentences — what happened, no spin" rows={5} className={`${fieldClass} resize-none leading-relaxed`} />
            </Field>

            <Field label="When *">
              <input value={form.when_label} onChange={e => set('when_label', e.target.value)} placeholder="e.g. 10 August 2026" className={fieldClass} />
            </Field>

            {/* The three rooms, worn in the record's own hand — the same marks as the
                record's form and the plate on the record, not a dropdown of three words. */}
            <Field label="What kind" hint="Crisis, Solution or Action — the same three rooms as the record.">
              <KindMarks value={form.kind} onChange={v => set('kind', v)} />
            </Field>
          </div>
        )}

        {/* ── 2 · WHERE, AND WHAT OTHERS CAN COPY ───────────────────────────────── */}
        {step === 1 && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <Field label="Where (rough)">
                <input value={form.where_label} onChange={e => set('where_label', e.target.value)} placeholder="e.g. Plymouth Sound, England" className={fieldClass} />
              </Field>
              <Field label="Country">
                <input value={form.country} onChange={e => set('country', e.target.value)} placeholder="e.g. England" className={fieldClass} />
              </Field>
            </div>

            <Field label="What others can copy" hint="What another person or community can use, and where they could start.">
              <textarea value={form.replicable} onChange={e => set('replicable', e.target.value)} placeholder="e.g. The seed-bag method and the two permits they needed" rows={4} className={`${fieldClass} resize-none leading-relaxed`} />
            </Field>

            {/* ── THE SAME PLATE AS THE THREE DOORS ────────────────────────────────
                Brian, 10 December: "this work everywhere else needed bro?" It did not.
                The Wire is the surface that travels furthest, and it was still asking a
                person standing in front of the thing for a photo LINK — so the only
                picture they could give was somebody else's, which is the one thing this
                record's own terms forbid. Same plate, same rule, same credit. */}
            <Field label="Show it" hint="Optional. A photograph or a short film taken here — it goes on the story credited to you.">
              <RecordShutter
                url={form.image_url}
                filmUrl={form.film_url}
                onTaken={(taken) => { set('image_url', taken); setPhotoByHand(true); }}
                onCleared={() => { set('image_url', ''); setPhotoByHand(false); }}
                onFilm={(taken) => set('film_url', taken)}
                onFilmCleared={() => set('film_url', '')}
              />
            </Field>

            <details className="contribution-optional">
              <summary>A picture or film from somewhere else · if you have one</summary>
              <div className="space-y-3">
                <Field label="A picture from somewhere else" hint="Only a picture you have permission to publish. Its link will be public if published.">
                  <input type="url" value={form.image_url} onChange={e => set('image_url', e.target.value)} placeholder="https://…" className={fieldClass} />
                </Field>
                <Field label="A film from somewhere else" hint="Optional. A YouTube link, or a direct video file. It plays only when a reader taps it.">
                  <input value={form.film_url} onChange={e => set('film_url', e.target.value)} placeholder="https://…" className={fieldClass} />
                </Field>
                <Field label="Picture credit" hint="Who made the picture, and where it came from. The credit stays with it.">
                  <input value={form.image_credit} onChange={e => set('image_credit', e.target.value)} placeholder="Source · photographer" className={fieldClass} />
                </Field>
              </div>
            </details>
          </div>
        )}

        {/* ── 3 · WHO SAYS SO ───────────────────────────────────────────────────── */}
        {step === 2 && (
          <div className="space-y-3">
            <Field label="Who says so *" hint="The body, journal, publisher or person behind the news. A source is required.">
              <input value={form.source_name} onChange={e => set('source_name', e.target.value)} placeholder="e.g. World Meteorological Organization" className={fieldClass} />
            </Field>

            <Field label="Link to the origin" hint="A working original link is needed for automatic publication. Without one, a person reads it first.">
              <input value={form.source_url} onChange={e => set('source_url', e.target.value)} placeholder="https://…" className={fieldClass} />
            </Field>

            <Field label="Who wrote it">
              <input value={form.source_author} onChange={e => set('source_author', e.target.value)} placeholder="e.g. Jack Leitzell" className={fieldClass} />
            </Field>

            <Field label="What kind of origin">
              <select value={form.publisher_type} onChange={e => set('publisher_type', e.target.value)} className={fieldClass}>
                {PUBLISHER_TYPES.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
              </select>
            </Field>

            <Field label="A second, independent origin (if any)">
              <input value={form.corroborating_source} onChange={e => set('corroborating_source', e.target.value)} placeholder="e.g. Reuters, 12 August 2026" className={fieldClass} />
            </Field>
          </div>
        )}

        {/* ── 4 · WHO YOU ARE ───────────────────────────────────────────────────── */}
        {step === 3 && (
          <div className="space-y-3">
            <SendInPlainWords />
            <div className="grid grid-cols-2 gap-2">
              <Field label="Your name *">
                <input value={form.submitter_name} onChange={e => set('submitter_name', e.target.value)} placeholder="Your name" className={fieldClass} />
              </Field>
              <Field label="Your email *">
                <input type="email" value={form.submitter_email} onChange={e => set('submitter_email', e.target.value)} placeholder="you@example.org" className={fieldClass} />
              </Field>
            </div>

            <p className={hintClass}>
              Your email is used only to reach you about this entry, never published, never shared. Details are on the{' '}
              <a href={createPageUrl('ClimatePrivacy')} target="_blank" rel="noopener noreferrer" className="underline text-[#141210]">Privacy page</a>.
            </p>

            <div className="bg-[#1e3a2b]/5 border-l-4 border-l-[#1e3a2b] px-3 py-2">
              <p className="text-[9.5px] font-black font-mono uppercase text-[#1e3a2b] mb-1">✓ Sourced · Screened · Never ranked</p>
              <p className="text-[10px] font-mono text-[#141210] leading-snug">
                Sourced entries go on at once; anything unclear, or without a source, waits for a person.
              </p>
            </div>
          </div>
        )}

        {error && <p role="alert" className="text-[11px] font-mono text-[#b3261e] mt-3 leading-snug">{error}</p>}

        <div className="contribution-footer sticky bottom-0 z-10 -mx-4 mt-4 px-4 py-3 bg-[#efe7d6]/97 backdrop-blur border-t border-[#141210]/20 flex gap-2">
          {step > 0 && (
            <button type="button" onClick={back} className="flex items-center justify-center gap-1.5 px-3 py-3.5 min-h-[52px] border border-[#141210]/40 text-[#141210] text-[11px] font-black font-mono uppercase active:bg-[#141210]/5 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          )}
          {step < STEPS.length - 1 ? (
            <button type="button" onClick={next} className="record-kind-primary flex-1 flex items-center justify-center gap-2 px-4 py-3.5 min-h-[52px] text-[12px] font-black font-mono uppercase border-2 transition-colors">
              Next
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button type="submit" disabled={submitting} className="record-kind-primary flex-1 flex items-center justify-center gap-2 px-4 py-3.5 min-h-[52px] text-[12px] font-black font-mono uppercase border-2 transition-colors disabled:opacity-50">
              <Send className="w-4 h-4" />
              {submitting ? 'Submitting…' : 'Submit to the Wire'}
            </button>
          )}
        </div>
      </form>
    </RecordSheet>
  );
}