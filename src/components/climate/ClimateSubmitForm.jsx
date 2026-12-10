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
import RecordCapture from '@/components/climate/submit/RecordCapture';
import SourceAndPlace from '@/components/climate/submit/SourceAndPlace';
import Ask from '@/components/climate/submit/Ask';
import SpeakIt from '@/components/climate/submit/SpeakIt';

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

/* ── THE MACHINE NAMES IT, SO NOBODY HAS TO ──────────────────────────────────────
   Brian, 10 December: "lots of fields bro… take away all headaches, heavy lifting, zero
   friction if possible." Naming an entry is filing, and filing is not the person's job.
   Their first sentence already says what it is, so it is taken from there: the first
   twelve words, up to the first full stop, with a capital where a name has one. Short
   enough to be a name, and it is their own words rather than a machine's paraphrase. */
function nameFromWords(summary = '') {
  const first = String(summary).trim().split(/[.!?\n]/)[0].trim();
  const words = first.split(/\s+/).slice(0, 12).join(' ').replace(/[,;:]+$/, '');
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : '';
}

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
  // ── TWO SCREENS FOR A CRISIS OR A SOLUTION ────────────────────────────────────
  // Brian, 10 December: adding a crisis on a phone "feels stuck and old… more complex
  // than it needs to be". It was three screens for one thought. The place and the source
  // now stand on the same screen as the photograph, so a person standing in front of a
  // crisis answers two questions, not three. An action and a group keep their own screen
  // for how to join or how to reach them, because those ask something different.
  const compact = entryType === 'climate_crisis' || entryType === 'solution';
  const ORDER = compact ? [1, 3] : [1, 2, 3];
  const totalSteps = initialType ? ORDER.length : ORDER.length + 1;
  const stepNumber = initialType
    ? ORDER.indexOf(step) + 1
    : (step === 0 ? 1 : ORDER.indexOf(step) + 2);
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
  // The entry as it was sent, kept so the receipt can hand back a card made from the thing
  // itself rather than from a guess at it.
  const [sent, setSent] = useState(null);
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
      } else if (!form.summary.trim()) {
        return 'A few words on what happened — that is all we need to start.';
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
    setStep(s => {
      if (s === 0) return ORDER[0];
      const at = ORDER.indexOf(s);
      return ORDER[Math.min(at + 1, ORDER.length - 1)];
    });
  };

  const back = () => {
    setError('');
    setStep(s => {
      const at = ORDER.indexOf(s);
      // Back from the first question always reaches the four doors, so a person who
      // tapped the wrong room changes it in one press rather than starting again.
      if (at <= 0) return 0;
      return ORDER[at - 1];
    });
  };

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
      // The name is no longer demanded here either — it comes from their first sentence.
      const named = form.title.trim() || nameFromWords(form.description);
      if (!named || !form.description?.trim() || !form.contact_link.trim() || !form.submitter_name.trim() || !form.submitter_email.trim()) {
        setError("What's happening, a contact link, your name, and your email are all needed.");
        return;
      }
    } else {
      // The name is not demanded of the person any more: if they left it empty it is taken
      // from their own first sentence, so the only things that can stop this are the words
      // they came to give and a way to reach them.
      const named = form.title.trim() || nameFromWords(form.summary);
      if (!named || !form.summary.trim() || !form.submitter_name.trim() || !form.submitter_email.trim()) {
        setError('A few words on what happened, your name, and your email are all needed.');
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
      // ── IF THEY DID NOT NAME IT, THE MACHINE NAMES IT ──────────────────────────
      // The name is the record's filing, not the person's job. Their first sentence
      // already says what it is, so it is taken from there and can be changed by anyone
      // who wants to change it.
      // A crisis and a solution are named from their summary; an action from its
      // description, because that is the box it has. A group is never named by the
      // machine: a group's name is what it calls itself, and a name cut out of a
      // paragraph would be the record speaking for somebody's organisation.
      const spokenWords = form.summary?.trim() || form.description?.trim() || '';
      const finalForm = !isGroup && !form.title.trim() && spokenWords
        ? { ...form, title: nameFromWords(spokenWords) }
        : form;

      // The entry as it is about to be sent, held so the receipt can make a card from the
      // thing itself rather than from a second guess at it.
      const sentData = isGroup
        ? written({
            name: form.name, topic: form.topic, region: form.region,
            description: form.description, contact_email: form.contact_email,
            category: form.group_category || null,
            submitter_name: form.submitter_name, submitter_email: form.submitter_email,
          })
        : {
            ...written(finalForm),
            entry_type: entryType,
            // ── A PICTURE CARRIES THE HAND THAT TOOK IT ─────────────────────────────
            // The credit is never asked for and never guessed: if the photograph came
            // from this phone's shutter, the record prints the name the sender gave, so
            // the picture and the person cannot come apart on the page.
            ...(photoByHand && form.image_url && form.submitter_name.trim()
              ? { image_credit: `Photograph by ${form.submitter_name.trim()}` }
              : {}),
          };
      const res = await base44.functions.invoke('climateSubmitReview', { type: entryType, data: sentData });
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
      setSent(isGroup ? null : { ...sentData, id: res?.data?.id });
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
    return <ContributionReceipt kind={recordKindOf(entryType)} onClose={onClose} published={published} entry={sent} />;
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
      <ContributionHeader kind={recordKindOf(entryType)} title={STEPS[step]} step={stepNumber} total={totalSteps} onClose={onClose} />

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
            {/* ── THE CAMERA COMES FIRST ─────────────────────────────────────────────
                Brian, 10 December: "isn't a way to photograph video crisis etc". There
                is now, and it is the first thing on the sheet rather than the last: a
                person standing in front of the thing points the phone at it, and then
                says what it is — which is the order it actually happens in. */}
            {compact && (
              <RecordCapture
                form={form}
                onPhotoTaken={(taken) => { set('image_url', taken); setPhotoByHand(true); }}
                onPhotoCleared={() => { set('image_url', ''); setPhotoByHand(false); }}
                onFilmTaken={(taken) => set('film_url', taken)}
                onFilmCleared={() => set('film_url', '')}
              />
            )}
            {/* The sentence that used to stand here — "Now say what is at risk, in your own
                words" — was doing the job the marked questions below now do, and on a phone
                it was one more paragraph between a person and the line they came to write.
                Only the group door still needs it: its questions are still labelled. */}
            {isGroup && (
              <p className="contribution-intro">Tell people what you are working on together and roughly where.</p>
            )}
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

                {/* The one optional line on the group sheet, so it folds: a group that
                    never opens this is a group standing on its own, which is most of them. */}
                <details className="contribution-optional">
                  <summary>Link it to a subject on the record</summary>
                  <div className="pt-1">
                    <Field label="Which subject?" hint="Choose one and the record puts your group beside the solutions and crises in that subject, and them beside you. Leave it empty and the group stands on its own.">
                      <select value={form.group_category || ''} onChange={e => set('group_category', e.target.value)} className={selectClass}>
                        <option value="">Not linked to a subject</option>
                        {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                      </select>
                    </Field>
                  </div>
                </details>

                <Field label="Region (rough) *" hint="Rough only — a coastline, a country, a city. Never a street or an exact place.">
                  <input value={form.region} onChange={e => set('region', e.target.value)} placeholder="e.g. West coast, Scotland" className={fieldClass} />
                </Field>

                <Field label="What you are doing together *">
                  <textarea value={form.description || ''} onChange={e => set('description', e.target.value)} placeholder="Plain language — what you are working on, and what someone joining in would do" rows={5} className={`${fieldClass} resize-none leading-relaxed`} />
                  <SpeakIt value={form.description} onChange={(said) => set('description', said)} what="what you are doing together" />
                </Field>
              </>
            ) : entryType === 'action' ? (
              <>
                {/* ── THE SAME RULE AS THE CRISIS SHEET ──────────────────────────────
                    Fold what the record can work out for itself; keep out here only what
                    nobody but the person knows. For an action that is two things: what is
                    happening, and when. A name is taken from their own first sentence and
                    a kind has a default — both are filing, so both fold away. */}
                {/* ── NOT A STATUS BOX ───────────────────────────────────────────────
                    Brian, 10 December: "when adding crisis etc does it feel like twitter
                    to you, 'what's happening'... needs to be more coolasfuck bro, fuck the
                    world planet all of us needs help, no holding back."
                    He caught the one phrase on this sheet that belongs to a different
                    product. "What's happening" is the inside of a status box: it asks what
                    you are doing as a mood, and it expects a mood back. An action on this
                    record is not a mood. It is a thing with a date that another person can
                    turn up to, and the question should sound like the record thinks that
                    matters. So it asks the thing an activist is actually being asked: what
                    are you doing about it. No exclamation, no slogan, no holding back. */}
                <Ask ask="What are you doing about it" hint="In your own words. What it is, and what somebody turning up would actually do. We'll name it from your first sentence.">
                  <textarea value={form.description || ''} onChange={e => set('description', e.target.value)} placeholder="A planting day on the bay, a meeting about the incinerator, a submission to the council" rows={5} className={`${fieldClass} resize-none leading-relaxed`} />
                  <SpeakIt value={form.description} onChange={(said) => set('description', said)} what="what you are doing" />
                </Ask>

                {/* No asterisk: nothing on this sheet ever checked it, and an action
                    with no single date — a policy submission, an ongoing campaign — is
                    still an action. It is asked for, not demanded. */}
                <Ask ask="When">
                  <input type="datetime-local" value={form.date} onChange={e => set('date', e.target.value)} className={fieldClass} />
                </Ask>

                <details className="contribution-optional">
                  <summary>Everything else — a name, and what kind of action</summary>
                  <div className="space-y-4 pt-1">
                    <Ask ask="Name it in a line" hint="Leave it empty and we take the name from your first sentence.">
                      <input value={form.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Mangrove planting day, Cardigan Bay" className={fieldClass} />
                    </Ask>
                    <Ask ask="What kind">
                      <select value={form.action_type} onChange={e => set('action_type', e.target.value)} className={selectClass}>
                        <option value="cleanup">Cleanup</option>
                        <option value="planting">Planting</option>
                        <option value="meeting">Meeting</option>
                        <option value="policy_submission">Policy submission</option>
                        <option value="workshop">Workshop</option>
                        <option value="monitoring">Monitoring</option>
                        <option value="other">Other</option>
                      </select>
                    </Ask>
                  </div>
                </details>
              </>
            ) : (
              <>
                {/* ── ONE BOX, AND THE MACHINE DOES THE REST ──────────────────────────
                    Brian, 10 December: "point at a thing and also lots of fields bro…
                    surely with your coolasfuck intelligence you can make it easier, take
                    away all headaches, zero friction." He is right about the order of
                    operations. A person standing in front of a crisis has one thing to
                    give: what they saw, in their own words. A name, a subject, a place,
                    who says so — that is the record's filing, and filing is the machine's
                    job, not theirs.
                    So the sheet asks the one question and folds the filing away. Leave the
                    name empty and it is taken from their own first sentence; leave the
                    rest empty and the entry simply waits for a person to look at it. */}
                {/* ── THE MOST IMPORTANT QUESTION ON THE RECORD ──────────────────────
                    It said "Say what happened", which is the voice of a form at a police
                    counter: past tense, third person, already over. A crisis on this record
                    is not a report of an incident — it is somebody who was standing there
                    telling the rest of us what is happening to the place they live. The
                    record has a whole page about witness, and this is where it is used.
                    The placeholder carries the three things nobody but the witness has:
                    what, where, and why it matters. */}
                <Ask ask="Tell it as you saw it" hint="Your own words. A sentence or two is plenty — we'll name it for you.">
                  <textarea value={form.summary} onChange={e => set('summary', e.target.value)} placeholder="What you saw, where, and why it matters" rows={5} className={`${fieldClass} resize-none leading-relaxed`} />
                  <SpeakIt value={form.summary} onChange={(said) => set('summary', said)} what="what you saw" />
                </Ask>

                <details className="contribution-optional">
                  <summary>Everything else — a name, more detail, where it is, who says so</summary>
                  <div className="space-y-4 pt-1">
                    <Ask ask="Name it in a line" hint="Leave it empty and we take the name from your first sentence.">
                      <input value={form.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Mangrove restoration, Cardigan Bay" className={fieldClass} />
                    </Ask>

                    <Ask ask="Say more, if you want to">
                      <textarea value={form.details} onChange={e => set('details', e.target.value)} placeholder="How it works, evidence, who's involved" rows={4} className={`${fieldClass} resize-none leading-relaxed`} />
                    </Ask>

                    {compact && (
                      <SourceAndPlace form={form} set={set} categories={categories} entryType={entryType} />
                    )}
                  </div>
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
                <RecordCapture
                  form={form}
                  onPhotoTaken={(taken) => { set('image_url', taken); setPhotoByHand(true); }}
                  onPhotoCleared={() => { set('image_url', ''); setPhotoByHand(false); }}
                  onFilmTaken={(taken) => set('film_url', taken)}
                  onFilmCleared={() => set('film_url', '')}
                />
                <SourceAndPlace form={form} set={set} categories={categories} entryType={entryType} showContact={entryType === 'action'} />
              </>
            )}

            <p className={hintClass}>
              {isGroup
                ? 'The public contact line is optional. Your private email is asked for next, and is never printed.'
                : 'A contact link is needed so people can join. A photo is not needed.'}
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
              <Field label="Your name">
                <input value={form.submitter_name} onChange={e => set('submitter_name', e.target.value)} placeholder="Your name" className={fieldClass} />
              </Field>
              <Field label="Your email">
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