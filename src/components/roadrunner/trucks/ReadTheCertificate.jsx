import React, { useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { CameraMark, ClipMark } from '@/components/roadrunner/RoadrunnerMarks';
import SignButton from '@/components/roadrunner/SignButton';
import { shrinkForWeb } from '@/components/climate/submit/shrinkPhoto';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { dateWords, dayWords, daysUntil } from '@/components/roadrunner/trucks/vehicleLamps';

// ── THE PAPER READS ITSELF ONTO THE WAGON ───────────────────────────────────
// Brian, 31 December: "you sure intelligence means filling in forms yourself? Does it feel like
// future to you and does it do the job zero bullshit". No. Typing a date off a certificate is
// not intelligence, it is a form, and a man standing in a yard in the rain with a test
// certificate in one hand is exactly the man a form wastes.
//
// So the paper goes on the glass. The certificate is photographed, the dates printed on it are
// read, and they are put in front of him to say yes to — the reading is shown as the paper's own
// words beside the date it became, so nothing arrives on the book that he did not see first.
//
// ── WHAT THE MACHINE IS ALLOWED TO DO, AND WHAT IT IS NOT ────────────────────
// It reads. It does not decide. It cannot invent a date, work out an interval, rule on whether a
// paper is legal or say when the next test is due — every one of those belongs to his undertaking
// and his maintenance provider, and the book's own rule is that a machine never types a number
// that decides whether he keeps his licence. If the paper prints no date, it says so and puts
// nothing on the wagon.
//
// A date it reads is not a fact until he presses: it lands on the sheet as a line he can change
// or take off, the same as one he typed. The picture is read and not kept — the dates are the
// record, and a photograph of a certificate sitting on a phone is one more thing to lose.
const READING_PROMPT = `You are reading a photograph of a British vehicle certificate or schedule for a lorry or trailer. It may be an MOT test certificate, a tachograph calibration certificate, an insurance schedule, a safety inspection sheet, a trailer test certificate or an O-licence document.

Write down ONLY the dates that are actually printed on the paper, and what each date is for.

Rules:
- Never work out, estimate, calculate or invent a date. If it is not printed on the paper, it does not exist.
- Where the paper carries both the date something was done and the date it runs out, take the date it runs out.
- One entry per thing the date is for. If two different papers are in the photograph, give both.
- label: the shortest name a haulier would call it — "MOT", "tacho calibration", "insurance", "safety inspection", "trailer test", "O-licence", "tax". Use the paper's own words where they are plain.
- due_on: that date as YYYY-MM-DD. Convert the printed format exactly, without shifting the day.
- printed: the date exactly as it appears on the paper, with the words next to it, so a man can check it against the paper in his hand.
- If the photograph carries no readable date at all, return an empty list.`;

const READING_SCHEMA = {
  type: 'object',
  properties: {
    dates: {
      type: 'array',
      description: 'One entry per date printed on the paper. Empty when no date could be read.',
      items: {
        type: 'object',
        properties: {
          label: { type: 'string', description: 'The shortest name a haulier would call this date.' },
          due_on: { type: 'string', description: 'The date as YYYY-MM-DD.' },
          printed: { type: 'string', description: 'The date and the words beside it, exactly as printed.' },
        },
        required: ['label', 'due_on'],
      },
    },
  },
  required: ['dates'],
};

const ROW = {
  display: 'flex',
  alignItems: 'baseline',
  gap: 10,
  padding: '7px 0',
  borderBottom: '1px solid rgba(18,19,15,0.10)',
};

const OFFSCREEN = { position: 'absolute', width: 1, height: 1, opacity: 0, overflow: 'hidden', pointerEvents: 'none' };

const key = (label) => String(label || '').trim().toLowerCase();

export default function ReadTheCertificate({ lines = [], onPut }) {
  const { t } = useRoadrunnerLanguage();
  const cameraRef = useRef(null);
  const fileRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [found, setFound] = useState(null);
  const [note, setNote] = useState('');

  const take = async (fileList) => {
    const file = Array.from(fileList || [])[0];
    if (!file) return;
    setNote('');
    setFound(null);
    setBusy(true);
    try {
      // Shrunk in the browser first, like every other picture the book takes, then read
      // privately: the photograph is never given a public address.
      let kept = file;
      if (/^image\//.test(file.type)) {
        try {
          kept = await shrinkForWeb(file);
        } catch {
          kept = file;
        }
      }
      const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file: kept });
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: READING_PROMPT,
        file_urls: [file_uri],
        response_json_schema: READING_SCHEMA,
      });
      const dates = (Array.isArray(result?.dates) ? result.dates : [])
        .filter((row) => row && row.label && /^\d{4}-\d{2}-\d{2}$/.test(String(row.due_on || '')))
        .map((row) => ({ label: String(row.label).trim(), due_on: String(row.due_on), printed: String(row.printed || '').trim() }));
      if (!dates.length) {
        setNote(t('no date could be read off that paper. try the whole page, flatter, in better light.'));
      } else {
        setFound(dates);
      }
    } catch (e) {
      setNote(t('that paper could not be read. try again, flatter and in better light.'));
    } finally {
      setBusy(false);
      if (cameraRef.current) cameraRef.current.value = '';
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  // ── ONE LINE PER THING, NEVER TWO FOR THE SAME THING ─────────────────────
  // A certificate for something already on the wagon replaces that line's date rather than
  // adding a second line with the same name — two MOTs on one motor is the sort of mess a
  // wall chart makes and this book exists to stop. Its interval is left exactly as he set it.
  const put = () => {
    const next = [...lines];
    (found || []).forEach((row) => {
      const at = next.findIndex((line) => key(line.label) === key(row.label));
      if (at >= 0) {
        next[at] = { ...next[at], due_on: row.due_on };
      } else {
        next.push({
          id: `vl_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`,
          label: row.label,
          due_on: row.due_on,
          repeat: 'none',
          every: 1,
          last_done: '',
        });
      }
    });
    onPut(next);
    setFound(null);
    setNote(t('on the wagon. change any date you like — they are lines, not locks.'));
  };

  return (
    <section
      style={{
        marginTop: 16,
        padding: '13px 13px 14px',
        background: 'rgba(255,255,255,0.5)',
        border: `1px solid ${RR.hair}`,
        borderRadius: 3,
      }}
    >
      <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8C5A1E', marginBottom: 7 }}>
        {t('or let the paper fill itself in')}
      </div>
      <p style={{ margin: '0 0 11px', fontSize: 13, lineHeight: 1.6, color: 'rgba(18,19,15,0.68)', maxWidth: '46ch' }}>
        {t('photograph the mot, the tacho certificate, the insurance schedule. the dates printed on it come back here and you say yes to them.')}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <SignButton size="sm" tone="paper" onClick={() => cameraRef.current?.click()} disabled={busy}>
          <CameraMark size={15} tone="currentColor" /> {t('photograph it')}
        </SignButton>
        <SignButton size="sm" tone="paper" onClick={() => fileRef.current?.click()} disabled={busy}>
          <ClipMark size={15} tone="currentColor" /> {t('a photo of it')}
        </SignButton>
      </div>

      <input ref={cameraRef} type="file" accept="image/*" capture="environment" onChange={(event) => take(event.target.files)} style={OFFSCREEN} aria-hidden="true" tabIndex={-1} />
      <input ref={fileRef} type="file" accept="image/*,application/pdf" onChange={(event) => take(event.target.files)} style={OFFSCREEN} aria-hidden="true" tabIndex={-1} />

      {busy ? (
        <p style={{ margin: '11px 0 0', fontFamily: mono, fontSize: 9.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8C5A1E' }}>
          {t('reading the paper…')}
        </p>
      ) : null}

      {note ? (
        <p role="status" style={{ margin: '11px 0 0', fontSize: 13, lineHeight: 1.6, color: 'rgba(18,19,15,0.7)' }}>
          {note}
        </p>
      ) : null}

      {found?.length ? (
        <div style={{ marginTop: 12 }}>
          <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(18,19,15,0.5)', marginBottom: 2 }}>
            {t('read off the paper')}
          </div>
          {found.map((row, index) => {
            const days = daysUntil(row.due_on);
            return (
              <div key={`${row.label}-${index}`} style={ROW}>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ display: 'block', fontFamily: condensed, fontSize: 15.5, fontWeight: 700, letterSpacing: '0.02em', color: RR.ink }}>
                    {row.label}
                  </span>
                  {row.printed ? (
                    <span style={{ display: 'block', fontFamily: mono, fontSize: 9, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(18,19,15,0.45)', marginTop: 3 }}>
                      “{row.printed}”
                    </span>
                  ) : null}
                </span>
                <span style={{ textAlign: 'right' }}>
                  <span style={{ display: 'block', fontFamily: mono, fontSize: 11.5, letterSpacing: '0.06em', color: RR.ink }}>
                    {dateWords(row.due_on)}
                  </span>
                  <span style={{ display: 'block', fontFamily: mono, fontSize: 9, letterSpacing: '0.08em', textTransform: 'uppercase', color: days !== null && days < 0 ? 'rgb(var(--rr-ui-stop))' : 'rgba(18,19,15,0.5)', marginTop: 3 }}>
                    {dayWords(days)}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setFound(found.filter((_, at) => at !== index))}
                  aria-label={t('not this one')}
                  style={{ border: 'none', background: 'transparent', color: 'rgba(18,19,15,0.4)', fontFamily: mono, fontSize: 15, lineHeight: 1, padding: '6px 2px', cursor: 'pointer' }}
                >
                  ×
                </button>
              </div>
            );
          })}
          <div style={{ marginTop: 12 }}>
            <SignButton size="sm" tone="paperLit" onClick={put}>
              {t(found.length === 1 ? 'put this date on the wagon' : 'put these dates on the wagon', { n: found.length })}
            </SignButton>
          </div>
        </div>
      ) : null}

      <p style={{ margin: '11px 0 0', fontFamily: mono, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(18,19,15,0.42)', lineHeight: 1.7 }}>
        {t('it reads the paper and nothing else. no interval is worked out and no next date is guessed — the picture is read and not kept.')}
      </p>
    </section>
  );
}