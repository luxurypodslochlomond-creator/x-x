import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Send, ArrowLeft, ArrowRight } from 'lucide-react';
import { useClimateCategories } from '@/hooks/useClimateCategories';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import { createPageUrl } from '@/utils';
import SmartPaste from '@/components/climate/SmartPaste';
import Field, { fieldClass, selectClass, hintClass } from '@/components/climate/submit/Field';
import ForkPlates from '@/components/climate/submit/ForkPlates';
import SendInPlainWords from '@/components/climate/SendInPlainWords';
import RecordSheet from '@/components/climate/submit/RecordSheet';
import { stepsFor, nextLineFor } from '@/components/climate/submit/formSteps';
import recordKindOf from '@/components/climate/recordKinds';
import ContributionHeader from '@/components/climate/submit/ContributionHeader';
import ContributionReceipt from '@/components/climate/submit/ContributionReceipt';
import RecordShutter from '@/components/climate/submit/RecordShutter';

/* ── THE FORM IS FOUR SMALL QUESTIONS, NOT ONE LONG ONE ────────────────────────────
   Brian, 18 November: the forms are "old and off putting and black" and "too loose",
   and filling one in should be "easy as fuck". He was describing the same thing three
   times: a single black page carrying twenty-two boxes, every one of them on screen at
   once, so the first thing a person saw was the size of the job rather than the one
   sentence they had come to write. Nothing was hard; all of it was visible.

   So the same form, the same fields, the same door at the end — asked in four screens.
   What it is. What happened. Where it is and who says so. Who you are. Two to four boxes
   at a time, a line of three ticks at the top so nobody wonders how long this is, and
   the button under the thumb rather than at the foot of a scroll.

   The black went with it. The bar is paper now, the one action on each screen is the
   record's own red, and the space between the boxes is a breath instead of a gap. Not
   one field was dropped and not one rule was loosened: the validation at the end is the
   same validation it always was, and each screen refuses to move on until its own
   required boxes are filled, so nobody walks four screens to be told on the last one. */
// Four screens, named in the room's own words — see submit/formSteps.js for why a group
// was being asked "What happened".

// ── THE RECORD REMEMBERS THE HAND, SO THE HAND DOES NOT TYPE ITS NAME AGAIN ─────
// Brian, 9 December: "you sure easy as coolasfuck on mobile to report them bro… what we
// are easier than Facebook Instagram all that shite but for coolasfuck reasons."
// He was pointing at the last screen, and he was right about it. A person who adds a
// crisis on Saturday and a solution on Sunday was asked for their name and their email
// both times, on a phone, standing up — and no version of that is easier than the app they
// already have. The two answers are kept on this device alone, in this browser, and are
// used for one thing: to fill in this form the next time the same hand comes back.
// Nothing is sent anywhere by keeping them, nothing leaves the phone until a person presses
// send, and clearing them is one line in the browser's own settings.
const GIVER_KEY = 'climate_giver';

function rememberedGiver() {
  try {
    const held = JSON.parse(localStorage.getItem(GIVER_KEY) || 'null');
    if (held && typeof held.name === 'string' && typeof held.email === 'string') return held;
  } catch {
    // A browser with storage switched off simply asks again. Nothing is lost either way.
  }
  return { name: '', email: '' };
}

// initialCategory comes from the index: a reader who taps an empty subject arrives on this
// form with the subject already chosen, so they never have to find it again in a dropdown.
// initialTitle lets a door that already knows what this is about — a smallest gesture, a
// room's own prompt — open the form with the title written, so a child adding "swapping
// sweaters" does not have to name it a second time in their own words before they start.
export default function ClimateSubmitForm({ onClose, initialCategory, initialType, initialTitle }) {
  const { categories } = useClimateCategories();
  // initialType lets the "Start a group" button open this same form with the group door
  // already open, so there is one door onto the record and no second form to drift out of step.
  const [entryType, setEntryType] = useState(initialType || 'solution');
  const isGroup = entryType === 'group';
  // ── IF THE DOOR ALREADY KNOWS, DO NOT ASK AGAIN ────────────────────────────────
  // The four doors on the record each open this form on their own room, so a person who
  // tapped "A crisis" has already answered the first question. Making them answer it a
  // second time, on a screen of its own, is one more tap between somebody standing in a
  // field and the thing they came to give. The screen is not gone — Back still reaches it,
  // so anyone who tapped the wrong door can change their mind in one press.
  const [step, setStep] = useState(initialType ? 1 : 0);
  // ── THE DOOR ALREADY ANSWERED THE FIRST QUESTION, SO DO NOT NUMBER IT ─────────
  // Brian, 29 November, two minutes before a walkthrough: "the forks don't work… one
  // opens on page 2". He was right about what he saw. Tapping Crisis does open on the
  // second screen — correct, because the door answered "what is it" for you — but the
  // header then read "2 / 4" as the first thing anybody saw, so the form looked like it
  // had started without them and one screen was already behind them. The first question
  // is counted only while the form is the one asking it; step back to it and it returns.
  const STEPS = stepsFor(entryType);
  const stepOffset = initialType && step > 0 ? 1 : 0;
  const visibleSteps = STEPS.slice(stepOffset);
  // The record behind the sheet must not drift while somebody is writing on it, and the
  // line they were reading must be the line they come back to when it closes.
  useBodyScrollLock(true);
  // Read once, when the sheet opens — never again, so a person changing the boxes does not
  // have them quietly overwritten on the next render.
  const [giver] = useState(rememberedGiver);
  const [form, setForm] = useState({
    title: initialTitle || '', summary: '', details: '', description: '', category: initialCategory || 'agriculture',
    // A group's subject is its own field and starts empty: the entry category above
    // defaults to agriculture, and a group quietly filed under a default would be a
    // connection nobody chose.
    group_category: initialCategory || '',
    country: '', region_rough: '', image_url: '', film_url: '', source_name: '', source_url: '',
    source_author: '', source_date: '',
    submitter_name: giver.name, submitter_email: giver.email,
    // Action-specific fields
    action_type: 'cleanup', date: '', contact_link: '',
    // Group fields — a gathering is an introduction, not a claim about the world.
    name: '', topic: '', region: '', contact_email: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [published, setPublished] = useState(false);
  const [error, setError] = useState('');
  const [honeypot, setHoneypot] = useState(''); // hidden bot trap — humans never see this
  // True when the picture came from this phone's own shutter. It is not decoration: the
  // record credits a photograph to the hand that took it, and this is how it knows whose.
  const [photoByHand, setPhotoByHand] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const RATE_LIMIT_KEY = 'climate_submit_times';
  // Three an hour was a family sharing one tablet adding recycling, a jumper and a walk,
  // then being told to wait: exactly the afternoon Janine asked for. Six still stops a
  // script filling the queue, and the record's own ceiling — a keeper looks at anything
  // past a handful from one address — is unchanged on the server.
  const MAX_PER_HOUR = 6;

  const checkRateLimit = () => {
    try {
      const now = Date.now();
      const times = JSON.parse(localStorage.getItem(RATE_LIMIT_KEY) || '[]')
        .filter(t => now - t < 3600000); // keep only last hour
      if (times.length >= MAX_PER_HOUR) return false;
      localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify([...times, now]));
      return true;
    } catch { return true; } // if localStorage fails, don't block real users
  };

  // Each screen answers for itself. The wording is the same wording the one-page form used
  // when it refused at the bottom, only now it is said on the screen that can fix it.
  const refuseHere = () => {
    if (step === 1) {
      if (isGroup) {
        if (!form.name.trim() || !form.topic.trim() || !form.region.trim() || !form.description?.trim()) {
          return 'A group name, a topic, a rough region, and a few words on what you are doing together.';
        }
      } else if (entryType === 'action') {
        if (!form.title.trim() || !form.description?.trim()) return "A title and what's happening.";
      } else if (!form.title.trim() || !form.summary.trim()) {
        return 'A title and a one-line summary.';
      }
    }
    if (step === 2 && entryType === 'action' && !form.contact_link.trim()) return 'Add a contact link so people can join.';
    if (step === 3) {
      if (!form.submitter_name.trim() || !form.submitter_email.trim()) return 'Your name and your email — that is how we reach you about it.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.submitter_email.trim())) return 'Please give a valid email.';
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

    // Honeypot — if filled, a bot did it. Silently pretend success.
    if (honeypot) {
      setSubmitted(true);
      return;
    }

    // The last screen is the last word: the whole form is checked again here, exactly as it
    // was when every field was on one page, so a field emptied by going back is still caught.
    const isAction = entryType === 'action';
    if (isGroup) {
      if (!form.name.trim() || !form.topic.trim() || !form.region.trim() || !form.description?.trim() || !form.submitter_name.trim() || !form.submitter_email.trim()) {
        setError('A group name, a topic, a rough region, a few words on what you are doing together, your name, and your email are all needed.');
        return;
      }
      if (form.contact_email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contact_email.trim())) {
        setError('The contact line must be an email address, or left empty.');
        return;
      }
    } else if (isAction) {
      if (!form.title.trim() || !form.description?.trim() || !form.contact_link.trim() || !form.submitter_name.trim() || !form.submitter_email.trim()) {
        setError("Title, what's happening, a contact link, your name, and your email are all needed.");
        return;
      }
    } else {
      if (!form.title.trim() || !form.summary.trim() || !form.submitter_name.trim() || !form.submitter_email.trim()) {
        setError('Title, summary, your name, and your email are all needed.');
        return;
      }
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.submitter_email.trim())) {
      setError('Please give a valid email.');
      return;
    }
    if (!checkRateLimit()) {
      setError('Too many submissions this hour. Please wait a bit and try again.');
      return;
    }

    setSubmitting(true);
    try {
      // ── AN EMPTY BOX IS NOT AN ANSWER ────────────────────────────────────────────
      // Everything the sheet holds used to be sent, including every box left blank as an
      // empty string. That is harmless for prose and not harmless for a date: an action
      // carries a date-time field, the sheet started it empty, and "When" was never asked
      // for by any of the four screens — so a perfectly good action could arrive with
      // nothing where its date belongs and be refused by the record rather than by a
      // person. Blank answers are dropped here now, and only what was actually written
      // travels. (Nothing required is lost: every required box is checked above.)
      const written = (source) => Object.fromEntries(
        Object.entries(source).filter(([, value]) => value !== '' && value !== null && value !== undefined)
      );

      // A group carries its own fields and no entry_type at all: a gathering is not a
      // solution, a crisis or an action, and filing it as one would be the small lie that
      // makes the rest of the record harder to believe.
      const res = await base44.functions.invoke('climateSubmitReview', {
        type: entryType,
        data: isGroup
          ? written({
              name: form.name, topic: form.topic, region: form.region,
              description: form.description, contact_email: form.contact_email,
              category: form.group_category || null,
              submitter_name: form.submitter_name, submitter_email: form.submitter_email,
            })
          : {
              ...written(form),
              entry_type: entryType,
              // ── A PICTURE CARRIES THE HAND THAT TOOK IT ─────────────────────────────
              // The credit is never asked for and never guessed: if the photograph came
              // from this phone's shutter, the record prints the name the sender gave, so
              // the picture and the person cannot come apart on the page.
              ...(photoByHand && form.image_url && form.submitter_name.trim()
                ? { image_credit: `Photograph by ${form.submitter_name.trim()}` }
                : {}),
            }
      });
      // Kept only once the record has actually taken it, so a person whose send failed is
      // never remembered as somebody who gave something they did not.
      try {
        localStorage.setItem(GIVER_KEY, JSON.stringify({
          name: form.submitter_name.trim(),
          email: form.submitter_email.trim(),
        }));
      } catch {
        // Storage refused. They type it again next time; nothing else changes.
      }
      setPublished(res?.data?.status === 'published');
      setSubmitted(true);
    } catch (err) {
      // The record's own refusal, in the record's own words. The door has a turnstile and
      // a keeper's queue has a ceiling, and both of them say something useful when they
      // stop you; "Something went wrong" threw that away and made an honest limit look
      // like a broken page. Nothing typed is lost either way — the sheet is still here.
      const said = err?.response?.data?.error || err?.data?.error || '';
      setError(typeof said === 'string' && said ? said : 'That did not send. Everything you wrote is still on this sheet — try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return <ContributionReceipt kind={recordKindOf(entryType)} onClose={onClose} published={published} />;
  }

  // ── THE FOUR FORKS WEAR THE SAME HAND AS THE DOORS ──────────────────────────────
  // Brian, 29 November, mid-walkthrough: "the symbols marks not the same coolasfuck symbols
  // in top bar for crisis solution and action… the fork marks don't feel like us bri."
  // He was looking at two hands again, and the second one was mine: the plate on the record
  // wears the four cut masses, and this bar was still wearing a leaf, a warning triangle, a
  // shoot and a pair of heads — four pictures of objects, four generic web-app icons, on the
  // one screen where somebody is deciding which room they are giving something to.
  // Same four marks, same four inks, same hand as the plate and the masthead rail.
  // The four forks are their own plates now — see submit/ForkPlates.jsx.

  return (
    /* ── IT RISES OVER THE RECORD; IT DOES NOT REPLACE IT ──────────────────────────
       Brian, 29 November: tapping "add one" "gets on to second page… doesn't feel right".
       He was describing a page swap in everything but name: the record disappeared and a
       whole new screen took its place, so somebody reading the wall lost the wall.
       On a phone the form is a sheet now — the record still standing behind it, dimmed and
       out of reach, the sheet's own edge a hard ink rule with the signal line under it —
       and the scroll lock keeps the reader's place, so closing the sheet puts them back on
       the line they were reading. On a desk it stays the full page it always was: a sheet
       on a wide screen is a postage stamp, and nothing there was ever the problem. */
    <RecordSheet data-record-kind={recordKindOf(entryType)} onClose={onClose} resetKey={step}>
      {/* The bar is paper, not a black band across the top of a warm page. What it carries
          is the one thing worth knowing at a glance: which of four questions this is. */}
      {/* The step announces itself in the record's own voice instead of a nine-pixel mono
          line: you are not on "screen 2 of 4", you are on the screen called What happened. */}
      <ContributionHeader kind={recordKindOf(entryType)} title={STEPS[step]} step={step + 1 - stepOffset} total={visibleSteps.length} onClose={onClose} />

      <form onSubmit={handleSubmit} className="record-kind-form px-4 pt-6 pb-4 max-w-[500px] md:max-w-[720px] mx-auto">
        {/* Honeypot — hidden from humans, bots auto-fill it */}
        <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', top: 'auto', width: 1, height: 1, overflow: 'hidden' }}>
          <label>Website (leave empty)</label>
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={e => setHoneypot(e.target.value)}
            name="website"
          />
        </div>

        {/* ── 1 · WHAT IT IS ────────────────────────────────────────────────────── */}
        {step === 0 && (
          <div>
            {/* The four doors stay one sentence split by hairlines: two-by-two made the bar
                twice as deep as the words inside it. */}
            {/* ── THE FOUR FORKS, AS THE RECORD'S OWN PLATES ────────────────────────
                Brian, 29 November: "forks feel old and not us bro… can't you make them the
                most coolasfuck forks every activist in world will love." See ForkPlates —
                four plates, each room's drawn mark, its name, and one plain sentence about
                what goes in it, filling with its own ink when chosen. */}
            <ForkPlates value={entryType} onChange={setEntryType} />

            <p className="text-[15px] text-[#141210] mt-4 leading-relaxed">
              {entryType === 'solution'
                ? 'A positive action that others can replicate — at any scale, from individuals to whole countries.'
                : entryType === 'climate_crisis'
                ? 'A climate crisis that the world needs to be alerted to.'
                : entryType === 'group'
                ? 'People working on the same thing in the same area. The record carries the introduction, never the conversation: one contact line you choose to publish, and what you say to each other afterwards is yours.'
                : 'Something happening on the ground — a cleanup, planting, meeting, or policy push. One contact link. The platform never sees the messages.'}
            </p>

            <p className={hintClass}>{nextLineFor(entryType)}</p>
            <SendInPlainWords />
          </div>
        )}

        {/* ── 2 · WHAT HAPPENED ─────────────────────────────────────────────────── */}
        {step === 1 && (
          <div className="space-y-3">
            <p className="contribution-intro">{isGroup ? 'Tell people what you are working on together and roughly where.' : entryType === 'action' ? 'Tell people what is happening and how they can take part.' : entryType === 'climate_crisis' ? 'Tell us what is at risk, in your own words. A link helps; you do not need a photo.' : 'Tell us what works and what someone else could learn from it. A link helps; you do not need a photo.'}</p>
            {/* Sent an email? The machine reads it and fills the form in. Not on the group
                door: a gathering has no article to paste. */}
            {!isGroup && (
              <SmartPaste
                compact
                kind={entryType === 'action' ? 'action' : entryType}
                categories={categories.map(c => ({ id: c.id, label: c.label }))}
                accept={['title', 'summary', 'details', 'source_name', 'source_url', 'source_author', 'source_date', 'category', 'country', 'region_rough']}
                note="Paste the link and the words you have. We read only what you paste, never the page behind the link, and fill the lines below in for you to check."
                onParsed={(f) => setForm(prev => entryType === 'action'
                  ? { ...prev, title: f.title || prev.title, description: f.details || f.summary || prev.description, country: f.country || prev.country }
                  : {
                      ...prev,
                      title: f.title || prev.title,
                      summary: f.summary || prev.summary,
                      details: f.details || prev.details,
                      source_name: f.source_name || prev.source_name,
                      source_url: f.source_url || prev.source_url,
                      source_author: f.source_author || prev.source_author,
                      source_date: f.source_date || prev.source_date,
                      category: f.category || prev.category,
                      country: f.country || prev.country,
                      region_rough: f.region_rough || prev.region_rough,
                    })}
              />
            )}

            {isGroup ? (
              <>
                <Field label="Group name *">
                  <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Seagrass Restorers — West Coast" className={fieldClass} />
                </Field>

                <Field label="Topic *" hint="What you and others are working on, in a few words. This is how someone finds you.">
                  <input value={form.topic} onChange={e => set('topic', e.target.value)} placeholder="e.g. Saving seagrasses" className={fieldClass} />
                </Field>

                <Field label="Which subject on the record?" hint="Optional. Choose one and the record puts your group beside the solutions and crises in that subject, and them beside you. Leave it empty and the group stands on its own.">
                  <select value={form.group_category || ''} onChange={e => set('group_category', e.target.value)} className={selectClass}>
                    <option value="">Not linked to a subject</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                  </select>
                </Field>

                <Field label="Region (rough) *" hint="Rough only — a coastline, a country, a city. Never a street or an exact place.">
                  <input value={form.region} onChange={e => set('region', e.target.value)} placeholder="e.g. West coast, Scotland" className={fieldClass} />
                </Field>

                <Field label="What you are doing together *">
                  <textarea value={form.description || ''} onChange={e => set('description', e.target.value)} placeholder="Plain language — what you are working on, and what someone joining in would do" rows={5} className={`${fieldClass} resize-none leading-relaxed`} />
                </Field>
              </>
            ) : entryType === 'action' ? (
              <>
                <Field label="Title *">
                  <input value={form.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Mangrove planting day, Cardigan Bay" className={fieldClass} />
                </Field>

                <div className="grid grid-cols-2 gap-2">
                  <Field label="Action type *">
                    <select value={form.action_type} onChange={e => set('action_type', e.target.value)} className={selectClass}>
                      <option value="cleanup">Cleanup</option>
                      <option value="planting">Planting</option>
                      <option value="meeting">Meeting</option>
                      <option value="policy_submission">Policy submission</option>
                      <option value="workshop">Workshop</option>
                      <option value="monitoring">Monitoring</option>
                      <option value="other">Other</option>
                    </select>
                  </Field>
                  {/* No asterisk: nothing on this sheet ever checked it, and an action
                      with no single date — a policy submission, an ongoing campaign — is
                      still an action. It is asked for, not demanded. */}
                  <Field label="When">
                    <input type="datetime-local" value={form.date} onChange={e => set('date', e.target.value)} className={fieldClass} />
                  </Field>
                </div>

                <Field label="What's happening *">
                  <textarea value={form.description || ''} onChange={e => set('description', e.target.value)} placeholder="What, why, and how to join — plain language" rows={5} className={`${fieldClass} resize-none leading-relaxed`} />
                </Field>
              </>
            ) : (
              <>
                <Field label="Title *">
                  <input value={form.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Mangrove restoration, Cardigan Bay" className={fieldClass} />
                </Field>

                {/* The hint used to repeat the placeholder word for word, so the screen said
                    the same sentence twice under one box. A hint that only repeats the grey
                    words above it is noise pretending to be help. */}
                <Field label="Summary *" hint="This is what most readers will see.">
                  <textarea value={form.summary} onChange={e => set('summary', e.target.value)} placeholder="One or two sentences — what and why" rows={2} className={`${fieldClass} resize-none leading-relaxed`} />
                </Field>

                <details className="contribution-optional">
                  <summary>More detail, if you want</summary>
                  <div><Field label="More details">
                    <textarea value={form.details} onChange={e => set('details', e.target.value)} placeholder="How it works, evidence, who's involved" rows={4} className={`${fieldClass} resize-none leading-relaxed`} />
                  </Field></div>
                </details>
              </>
            )}
          </div>
        )}

        {/* ── 3 · WHERE IT IS, AND WHO SAYS SO ──────────────────────────────────── */}
        {step === 2 && (
          <div className="space-y-3">
            {isGroup ? (
              <Field
                label="The one contact line you want shown"
                hint="A person reads every contact line before it goes up, so the address printed is the organiser's own and never somebody else's. Leave it empty and your group prints as an open one — “contact line being arranged” — never a made-up address. Your own email on the next screen is kept apart from it and is never published."
              >
                <input value={form.contact_email} onChange={e => set('contact_email', e.target.value)} placeholder="you@example.org — or leave empty" className={fieldClass} />
              </Field>
            ) : (
              <>
                {entryType === 'action' && (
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

                {/* ── THE PICTURE, TAKEN WHERE THE THING IS ────────────────────────────
                    Brian, 10 December: "if someone is going to record a crisis from a mobile
                    device, how best on the planet should they do that?" Until now they could
                    not: the sheet asked for a link, so a person standing in front of it could
                    only paste somebody else's photograph — which the record's own terms
                    forbid, because a borrowed picture standing in for an entry is the one
                    failure a reader cannot see. So the shutter is here, on the screen that
                    asks where it is, and it needs nothing typed. */}
                <Field
                  label="A photograph of it"
                  hint="Optional, and you do not need one. Take it here and it goes with the entry, credited to you. Only a photograph you took or have permission to publish."
                >
                  <RecordShutter
                    url={form.image_url}
                    onTaken={(taken) => { set('image_url', taken); setPhotoByHand(true); }}
                    onCleared={() => { set('image_url', ''); setPhotoByHand(false); }}
                  />
                </Field>

                <Field
                  label="Source link"
                  hint="Every entry on the record carries a link to its origin. Without one it waits for a person to find it — or it is left out."
                >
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

                {entryType !== 'action' && (
                  <Field label="Photo link" hint="Optional. Only a picture you have permission to publish. Its link will be public if the entry is published.">
                    <input value={form.image_url} onChange={e => set('image_url', e.target.value)} placeholder="https://…" className={fieldClass} />
                  </Field>
                )}

                {/* ── AND THE FILM, WHERE THERE IS ONE ──────────────────────────────
                    A crisis can be read about and still not be understood. If the sender
                    has a film of the thing itself — a YouTube link, or a file the record
                    can hold — it goes here, and a keeper sees it beside the entry before
                    anything is published. It never plays by itself. */}
                {entryType !== 'action' && (
                  <Field label="Film link" hint="Optional. A YouTube link, or a direct video file. It plays on the entry only when a reader taps it.">
                    <input value={form.film_url} onChange={e => set('film_url', e.target.value)} placeholder="https://…" className={fieldClass} />
                  </Field>
                )}
                  </div>
                </details>
              </>
            )}

            <p className={hintClass}>
              {isGroup
                ? 'The public contact line is optional. Your private email is asked for next, and is never printed.'
                : entryType === 'action' ? 'A contact link is needed so people can join. A photo is not needed.' : 'No source link to hand? You can still send this. It waits for a person to check before it can be published.'}
            </p>
          </div>
        )}

        {/* ── 4 · WHO YOU ARE ───────────────────────────────────────────────────── */}
        {step === 3 && (
          <div className="space-y-3">
            <SendInPlainWords />
            {/* ── TWO BOXES, ONE TO A LINE, ON A PHONE ─────────────────────────────
                Side by side on a 393px screen gives each of these about a hundred and
                seventy pixels, which is where an email address turns into a keyhole. They
                are stacked on a phone and paired only where there is room. */}
            {giver.name && giver.email && (
              <p className="text-[13px] font-bold text-[#1e3a2b] leading-snug">
                Already known on this device — change it below if you are somebody else.
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Field label="Your name *">
                <input value={form.submitter_name} onChange={e => set('submitter_name', e.target.value)} placeholder="Your name" className={fieldClass} />
              </Field>
              <Field label="Your email *">
                <input type="email" value={form.submitter_email} onChange={e => set('submitter_email', e.target.value)} placeholder="you@example.org" className={fieldClass} />
              </Field>
            </div>

            <p className={hintClass}>
              Your email is required. We use it only to reach you about this submission — to ask a question about it, or to tell you when it goes on the record. It is never published, never shared, never sold. Everything we hold, and everything we don't, is set out on the{' '}
              <a href={createPageUrl('ClimatePrivacy')} target="_blank" rel="noopener noreferrer" className="underline text-[#141210]">Privacy page</a>.
            </p>

            <div className="border-l-2 border-l-[#1e3a2b] pl-4 py-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#1e3a2b] mb-1">✓ Spam screened · Information flows</p>
              <p className="text-[13px] text-[#141210] leading-relaxed">
                Clear entries go on the record at once; anything unclear waits for a person. No advertising, no sponsorship — money never buys a place on this record.
              </p>
            </div>

            <p className={hintClass}>
              By submitting, your words stay yours — you give the record permission to publish and translate them, and you can ask us to take them down at any time.
            </p>
          </div>
        )}

        {error && <p role="alert" className="text-[13px] font-bold text-[#b3261e] mt-4 leading-snug">{error}</p>}

        {/* The one thing to press, under the thumb — not at the foot of a scroll. */}
        <div className="contribution-footer sticky bottom-0 z-10 -mx-4 mt-4 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] bg-[#efe7d6]/97 backdrop-blur border-t border-[#141210]/20 flex gap-2">
          {step > 0 && (
            <button
              type="button"
              onClick={back}
              className="flex shrink-0 items-center justify-center gap-1.5 border border-[#141210]/25 px-3 min-h-[52px] text-[#141210] text-[12px] font-bold uppercase tracking-[0.08em] active:bg-[#141210]/5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          )}
          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={next}
              className="record-kind-primary flex-1 flex items-center justify-center gap-2 px-4 py-3.5 min-h-[52px] text-[13px] font-bold uppercase tracking-[0.06em] transition-colors"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="record-kind-primary flex-1 flex items-center justify-center gap-2 px-4 py-3.5 min-h-[52px] text-[13px] font-bold uppercase tracking-[0.06em] transition-colors disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              {submitting ? 'Sending…' : 'Submit to the record'}
            </button>
          )}
        </div>
      </form>
    </RecordSheet>
  );
}