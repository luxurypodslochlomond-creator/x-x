import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, field, label, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import SignButton from '@/components/roadrunner/SignButton';
import JobLamps from '@/components/roadrunner/jobs/JobLamps';
import PodCapture from '@/components/roadrunner/PodCapture';
import { jobStage, LAMP } from '@/components/roadrunner/jobs/jobTraffic';

// ── ONE JOB, IN SAM'S OWN ORDER ──────────────────────────────────────────────
// The fields are the columns on the page he sent, in the order he wrote them, because a sheet
// a man already knows how to read should not be rearranged to suit a screen. Two things are
// added and both are unavoidable: who the job is for (a job with nobody to invoice is not a
// job), and the day it was accepted as a real date rather than a written one.
const FIELDS = [
  { key: 'customer', label: 'who it is for', hint: 'the customer on the paperwork' },
  { key: 'from', label: 'from', hint: 'collection' },
  { key: 'to', label: 'to', hint: 'delivery' },
  { key: 'via', label: 'via', hint: 'anywhere in between, or the route' },
  { key: 'special_instructions', label: 'special instructions', hint: 'what the driver has to know', area: true },
  { key: 'custom_requirements', label: 'custom requirements', hint: 'what this customer always wants', area: true },
];

export default function JobSheetEditor({ draft, onChange, onSave, onBack, onDelete, saving, notice }) {
  const { t } = useRoadrunnerLanguage();
  const stage = jobStage(draft);
  const set = (key, value) => onChange({ ...draft, [key]: value });

  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          flexWrap: 'wrap',
          paddingBottom: 13,
          borderBottom: `1px solid ${RR.steel}`,
          marginBottom: 18,
        }}
      >
        <span style={{ fontFamily: mono, fontWeight: 800, fontSize: 15, letterSpacing: '0.03em', color: RR.amber }}>
          {draft.job_no || '—'}
        </span>
        <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.13em', textTransform: 'uppercase', color: LAMP[stage.lamp] }}>
          {t(stage.word)}
        </span>
      </div>

      {notice ? (
        <div style={{ borderLeft: `2px solid ${RR.amber}`, paddingLeft: 11, fontSize: 13, lineHeight: 1.55, marginBottom: 16, color: 'rgba(245,242,234,0.82)' }}>
          {t(notice)}
        </div>
      ) : null}

      <div style={{ display: 'grid', gap: 16 }}>
        <label style={{ display: 'block' }}>
          <span style={{ ...label, display: 'block', marginBottom: 5 }}>{t('date accepted')}</span>
          <input
            type="date"
            value={draft.date_accepted || ''}
            onChange={(event) => set('date_accepted', event.target.value)}
            style={{ ...field, colorScheme: 'dark' }}
          />
        </label>

        {FIELDS.map((item) => (
          <label key={item.key} style={{ display: 'block' }}>
            <span style={{ ...label, display: 'block', marginBottom: 5 }}>{t(item.label)}</span>
            {item.area ? (
              <textarea
                rows={2}
                value={draft[item.key] || ''}
                placeholder={t(item.hint)}
                onChange={(event) => set(item.key, event.target.value)}
                style={{ ...field, resize: 'vertical', minHeight: 54, lineHeight: 1.5 }}
              />
            ) : (
              <input
                type="text"
                value={draft[item.key] || ''}
                placeholder={t(item.hint)}
                onChange={(event) => set(item.key, event.target.value)}
                style={field}
              />
            )}
          </label>
        ))}

        {/* ── THE THREE TICKS, AS LAMPS ──
            The same three columns he draws by hand. Tapping one is the whole of the update, so
            the sheet is kept current from the back of a trailer rather than at a desk. */}
        <div>
          <span style={{ ...label, display: 'block', marginBottom: 8 }}>{t('how far along')}</span>
          <JobLamps job={draft} onToggle={(key, value) => set(key, value)} />
        </div>

        {/* ── THE POD, PHOTOGRAPHED WHERE IT IS SIGNED ──
            Sam's fourth note. One picture at the back of the trailer, kept on the phone, and
            the job's lamp ticks itself because the POD arriving is the tick. Nothing is sent
            anywhere — see podStore.js for what that costs and why it is still the right way
            round for a man's own paperwork. */}
        <PodCapture
          jobId={draft.id}
          pod={draft.pod}
          onCaptured={(pod) => onChange({ ...draft, pod, pod_returned: true })}
          onCleared={() => onChange({ ...draft, pod: null, pod_returned: false })}
        />
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginTop: 22 }}>
        <SignButton tone="lit" onClick={onSave} disabled={saving}>
          {saving ? t('saving…') : t('save the job')}
        </SignButton>
        <SignButton tone="quiet" onClick={onBack}>
          {t('back to the sheet')}
        </SignButton>
        {draft.id ? (
          <button
            type="button"
            onClick={onDelete}
            style={{
              marginLeft: 'auto',
              background: 'transparent',
              border: 'none',
              color: 'rgba(245,242,234,0.42)',
              fontFamily: condensed,
              fontSize: 11,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              padding: '6px 2px',
            }}
          >
            {t('take it off the sheet')}
          </button>
        ) : null}
      </div>
    </div>
  );
}