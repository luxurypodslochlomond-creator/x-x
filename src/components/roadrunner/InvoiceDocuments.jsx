import React, { useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { X } from 'lucide-react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from './roadrunnerUi';
import { CameraMark, ClipMark, LoadMark, OfficeMark, PaperMark } from './RoadrunnerMarks';
import SignButton from './SignButton';
import PaperThumb from './PaperThumb';
import PaperViewer from './PaperViewer';
import PaperHelp from './PaperHelp';
import PapersRead from './PapersRead';
import { addPapers, tidyPapers, paperKind } from './papers';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE PAPERS THAT GO WITH THE JOB ───────────────────────────────────────────
// The signed POD, the CMR, the weighbridge ticket, a photograph of a delivery note with
// mud on it. They stay on the invoice they belong to, in private storage, so nobody has to
// go looking through a phone three weeks later.
//
// This was one amber button that opened two bone buttons. Three taps and a toggle to put
// a docket on a ticket, and the doors were the same grey web control as everywhere else.
// Now the two things a driver actually does at a gate are bolted to the section and lit:
// shoot the sheet in his hand, or take the file the office sent. No toggle, no "add a
// paper", nothing to open first.
//
// And the papers are paper. A POD is a piece of paper on a dash, not a row in a list of
// grey rectangles: each one is a bone docket with a print of the photograph on it, the
// newest sitting on top of the pile, tilted a half-degree so the stack reads as a stack.
// The docket says what the paper IS — POD, CMR, weighbridge ticket — because a man should
// never have to work out which docket IMG_4821.HEIC is. His file's own name is still
// printed underneath it, so nothing has been hidden from the person checking later.
const OFFSCREEN = {
  position: 'absolute',
  width: 1,
  height: 1,
  opacity: 0,
  overflow: 'hidden',
  pointerEvents: 'none',
};

const shortDate = (iso) => {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};

const smallLink = {
  background: 'transparent',
  border: 'none',
  padding: 0,
  cursor: 'pointer',
  fontFamily: mono,
  fontSize: 11,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: RR.muted,
};

export default function InvoiceDocuments({ documents, onChange, invoice, jobs = [], onNotes, onSort, onTakenOff }) {
  const { t } = useRoadrunnerLanguage();
  const fileRef = useRef(null);
  const cameraRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const [helpFor, setHelpFor] = useState(null);
  const [readOpen, setReadOpen] = useState(false);
  const [viewing, setViewing] = useState(null);

  const papers = tidyPapers(documents);
  const newestFirst = [...papers].reverse();

  const attach = async (fileList) => {
    const chosen = Array.from(fileList || []);
    if (!chosen.length) return;
    setNote('');

    // ── THE SAME PAPER IS NOT TWO PAPERS ────────────────────────────────────────
    // The comment at the top of papers.js has always claimed this, and the code never did it:
    // attaching one docket twice put two rows and two copies in storage on a ticket that goes to
    // a customer. A name alone cannot decide it — a phone calls every photograph IMG_4821 — so the
    // refusal is on the file itself: its name, its size and the moment it was taken. Two
    // different photographs never agree on all three, and the same file always does.
    const fingerprint = (file) => `${file.name || ''}|${file.size || 0}|${file.lastModified || 0}`;
    const already = new Set(papers.map((doc) => doc.file_key).filter(Boolean));
    const fresh = [];
    for (const file of chosen) {
      const key = fingerprint(file);
      if (already.has(key)) continue;
      already.add(key);
      fresh.push(file);
    }
    if (!fresh.length) {
      setNote('That paper is already on this ticket — it is the same file.');
      if (fileRef.current) fileRef.current.value = '';
      if (cameraRef.current) cameraRef.current.value = '';
      return;
    }

    setBusy(true);
    try {
      const added = [];
      for (const file of fresh) {
        const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
        // ── WHEN THE PAPER IS, NOT WHEN IT WAS UPLOADED ─────────────────────────
        // A POD photographed at the gate on Friday and put up on Monday is a Friday paper. The
        // browser hands over the file's own moment, so the docket carries the day it was signed
        // and the upload time is kept beside it rather than standing in for it.
        const taken = file.lastModified ? new Date(file.lastModified).toISOString() : '';
        added.push({
          name: file.name,
          file_uri,
          added_on: new Date().toISOString(),
          taken_on: taken,
          bytes: file.size || 0,
          file_key: fingerprint(file),
        });
      }
      onChange(addPapers(papers, added).documents);
    } catch (e) {
      setNote('That one did not go up. Try it again.');
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = '';
      if (cameraRef.current) cameraRef.current.value = '';
    }
  };

  // Held up in the book itself rather than sent to a second tab. A popup blocker on a
  // phone at a gate is the difference between reading the POD and going back to hunting.
  const open = (doc) => setViewing(doc);

  const remove = (doc) => {
    if (helpFor === doc) setHelpFor(null);
    onChange(papers.filter((paper) => paper !== doc));
    // ── TAKEN OFF IS NOT THE SAME AS NEVER THERE ────────────────────────────────
    // The paper is gone from the pile, and the ticket says one was taken off and when. A docket
    // that disappears without a word turns a proved load into an unproved one, and the man who
    // took it off is the only person who ever knew why.
    onTakenOff?.({ name: doc.name || '', kind: paperKind(doc), job_no: doc.job_no || '', removed_on: new Date().toISOString() });
  };
  const takenOff = Array.isArray(invoice?.papers_taken_off) ? invoice.papers_taken_off : [];

  // ── WHICH LOAD THIS PAPER IS FOR ──────────────────────────────────────────────
  // A POD on a ticket with eight loads on it proves one load, and until now nothing on the
  // paper said which one: a man reading the drawer in March had a docket and no line to put
  // it against. The link is stored on the paper itself and never guessed from its name, so
  // the reading can check the paper against the line it belongs to and the sheet can say so.
  const linkJob = (doc, value) => {
    const line = value === '' ? null : jobs[Number(value)];
    onChange(papers.map((paper) => paper === doc ? { ...paper, job_no: line?.job_no || '', source_job_id: line?.source_job_id || '' } : paper));
  };
  const selectedJob = (doc) => {
    const matches = jobs.map((line, index) => ({ line, index })).filter(({ line }) => doc.source_job_id ? line.source_job_id === doc.source_job_id : doc.job_no && String(line.job_no || '').trim() === String(doc.job_no).trim());
    return matches.length === 1 ? String(matches[0].index) : '';
  };

  return (
    <div style={{ borderTop: `1px solid ${RR.steel}`, paddingTop: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 12 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.amberDim }}>
          <ClipMark size={14} tone={RR.amberDim} />
          {t('papers — POD, CMR, weighbridge')}
        </span>
        {papers.length ? (
          <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.faint }}>
            {t(papers.length === 1 ? '1 paper' : '{n} papers', { n: papers.length })}
          </span>
        ) : null}
      </div>

      {/* The two things a driver actually does, bolted on and lit — never behind a toggle. */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <SignButton
          tone="lit"
          disabled={busy}
          onClick={() => cameraRef.current?.click()}
          style={{ flex: 1, justifyContent: 'center', padding: '15px 8px', fontSize: 13 }}
        >
          <CameraMark size={15} tone={RR.amber} /> {t('photograph it')}
        </SignButton>
        <SignButton
          tone="plate"
          disabled={busy}
          onClick={() => fileRef.current?.click()}
          style={{ flex: 1, justifyContent: 'center', padding: '15px 8px', fontSize: 13 }}
        >
          <OfficeMark size={15} tone={RR.bone} /> {t('office file')}
        </SignButton>
      </div>

      {/* ── THE WHOLE PILE, IN ONE DOOR ──
          One paper at a time was never the question. What a man needs is the set read
          together — the weight on the ticket against the weight that was priced, the date
          on the POD against the date on the CMR — and then that reading turned into
          something he can send. It sits here, above the pile, only once there is a pile. */}
      {papers.length ? (
        <SignButton
          tone="lit"
          onClick={() => {
            setHelpFor(null);
            setReadOpen((was) => !was);
          }}
          style={{ width: '100%', justifyContent: 'center', padding: '13px 8px', fontSize: 13, marginBottom: 12 }}
        >
          <PaperMark size={15} tone={RR.cab} />
          {readOpen
            ? t('close the reading')
            : papers.length === 1
              ? t('read the paper')
              : t('read all {n} papers together', { n: papers.length })}
        </SignButton>
      ) : null}

      {/* Not `hidden`. A display:none file input is refused by some phone browsers when the
          tap comes from the button beside it, which is exactly how a driver standing at a
          gate is trying to use it. Off-screen but present always works. */}
      <input
        ref={fileRef}
        type="file"
        multiple
        accept="image/*,application/pdf"
        onChange={(e) => attach(e.target.files)}
        style={OFFSCREEN}
      />
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={(e) => attach(e.target.files)}
        style={OFFSCREEN}
      />

      {busy ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, fontFamily: condensed, fontSize: 12.5, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: RR.neon }}>
          <LoadMark size={13} tone={RR.neon} /> {t('putting it up…')}
        </div>
      ) : null}

      {note ? (
        <div style={{ fontSize: 12.5, color: RR.neon, marginBottom: 9, fontFamily: condensed }}>{t(note)}</div>
      ) : null}

      {papers.length === 0 ? (
        <div style={{ fontSize: 13, color: RR.faint, fontFamily: condensed, lineHeight: 1.5 }}>
          {t('Nothing on here yet. A POD photographed at the gate is worth more than a memory of it three weeks later.')}
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 9, paddingTop: 2 }}>
          {newestFirst.map((doc, index) => (
            <div key={doc.file_uri || doc.name}>
              <div
                className="rr-invoice-paper"
                style={{
                  background: RR.paper,
                  color: RR.ink,
                  borderLeft: `3px solid ${RR.amber}`,
                  borderRadius: 2,
                  padding: '9px 10px 9px 9px',
                  transform: `rotate(${index % 2 ? 0.32 : -0.28}deg)`,
                  boxShadow: '0 1px 0 rgba(0,0,0,0.5), 0 10px 20px rgba(0,0,0,0.4)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <button
                    type="button"
                    onClick={() => open(doc)}
                    style={{
                      flex: 1,
                      minWidth: 0,
                      display: 'inline-flex',
                      alignItems: 'flex-start',
                      gap: 10,
                      background: 'transparent',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      textAlign: 'left',
                      color: RR.ink,
                    }}
                  >
                    <PaperThumb doc={doc} />
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span
                        style={{
                          display: 'block',
                          fontFamily: condensed,
                          fontSize: 15,
                          fontWeight: 800,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          lineHeight: 1.15,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {t(paperKind(doc))}
                      </span>
                      <span
                        style={{
                          display: 'block',
                          fontFamily: mono,
                          fontSize: 9.5,
                          color: RR.muted,
                          marginTop: 3,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {doc.name}
                      </span>
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(doc)}
                    title={t('Take this paper off')}
                    aria-label={t('Take this paper off')}
                    style={{ background: 'transparent', border: 'none', color: RR.muted, cursor: 'pointer', padding: 2, lineHeight: 0, flexShrink: 0 }}
                  >
                    <X size={14} />
                  </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6, paddingLeft: 54 }}>
                  {shortDate(doc.taken_on || doc.added_on) ? (
                    <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: RR.muted }}>
                      {shortDate(doc.taken_on || doc.added_on)}
                    </span>
                  ) : null}
                  {/* ── WHO SIGNED IT, ON THE ROW ─────────────────────────────────
                      The name travels with the paper from the gate, so the office can see
                      who took the load in without opening the picture — and a paper that
                      came across with no name on it says so, in the record's own red, rather
                      than looking as complete as the one beside it. */}
                  {doc.kind === 'POD' ? (
                    doc.signed_by ? (
                      <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: RR.muted }}>
                        {t('signed')} · {doc.signed_by}
                      </span>
                    ) : (
                      <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: RR.signRed }}>
                        {t('no name on it')}
                      </span>
                    )
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setHelpFor(helpFor === doc ? null : doc)}
                    style={{ ...smallLink, color: RR.signRed, fontWeight: 700 }}
                  >
                    {t('ask about it')}
                  </button>
                  {jobs.length ? (
                    <select
                      value={selectedJob(doc)}
                      onChange={(e) => linkJob(doc, e.target.value)}
                      aria-label={t('which load this paper is for')}
                      title={t('which load this paper is for')}
                      style={{
                        marginLeft: 'auto',
                        maxWidth: '48%',
                        background: 'transparent',
                        border: '1px solid rgba(26,22,18,0.22)',
                        borderRadius: 2,
                        padding: '3px 5px',
                        fontFamily: mono,
                        fontSize: 9.5,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: doc.job_no ? RR.ink : RR.muted,
                      }}
                    >
                      <option value="">{t('which load?')}</option>
                      {jobs.map((job, i) => (
                        <option key={i} value={String(i)}>
                          {[job.job_no, job.description].filter(Boolean).join(' · ') || t('load {n}', { n: i + 1 })}
                        </option>
                      ))}
                    </select>
                  ) : null}
                </div>
              </div>

              {helpFor === doc ? (
                <PaperHelp doc={doc} invoice={invoice} onClose={() => setHelpFor(null)} />
              ) : null}
            </div>
          ))}
        </div>
      )}

      {/* ── WHAT CAME OFF THIS TICKET ──────────────────────────────────────────
          Kept in the open at the foot of the pile rather than in a hidden log: a customer
          reading the ticket in March can see that a paper was here and was withdrawn, and the
          day it happened. Only the fact and the name are kept — the file itself is gone from
          the book, which is what taking it off means. */}
      {takenOff.length ? (
        <p style={{ margin: '10px 0 0', fontFamily: mono, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: RR.muted, lineHeight: 1.7 }}>
          {t(takenOff.length === 1 ? '1 paper taken off' : '{n} papers taken off', { n: takenOff.length })}:{' '}
          {takenOff
            .slice(-3)
            .map((paper) => `${paper.name || t('a paper')}${paper.removed_on ? ` (${shortDate(paper.removed_on)})` : ''}`)
            .join(' · ')}
        </p>
      ) : null}

      {readOpen && papers.length ? (
        <PapersRead
          documents={papers}
          invoice={invoice}
          onNotes={onNotes}
          onSort={onSort}
          onClose={() => setReadOpen(false)}
        />
      ) : null}

      {viewing ? (
        <PaperViewer doc={viewing} invoice={invoice} onClose={() => setViewing(null)} />
      ) : null}
    </div>
  );
}