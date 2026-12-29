import React, { useState } from 'react';
import { PasteMark, PlusMark, SkipMark } from './RoadrunnerMarks';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { field, btnQuiet, mono } from './roadrunnerUi';
import { lineAmount, money } from './invoiceTotals';
import SheetImport from './SheetImport';
import RateShelf from './invoice/RateShelf';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

const head = {
  fontFamily: mono,
  fontSize: 11,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: RR.amberDim,
  padding: '0 0 6px',
};

const tinyLabel = {
  display: 'block',
  fontFamily: mono,
  fontSize: 11,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: RR.amberDim,
  marginBottom: 4,
};

const blankJob = () => ({ date: '', job_no: '', description: '', goods: '', quantity: 1, unit: 'loads', unit_price: 0, vat_rate: '' });

const amountOf = (value) => Number(String(value || '').replace(/[^0-9.-]/g, '')) || 0;

export default function JobRows({ jobs, onChange, narrow, onKeepSheet }) {
  const { t } = useRoadrunnerLanguage();
  const [pasting, setPasting] = useState(false);
  const [raw, setRaw] = useState('');

  const set = (index, patch) =>
    onChange(jobs.map((job, i) => (i === index ? { ...job, ...patch } : job)));

  const add = () => onChange([...jobs, blankJob()]);
  const remove = (index) => onChange(jobs.filter((_, i) => i !== index));

  // Straight off the sheet, one load a line. The real shape is
  //   date · job no · what was done · amount
  // and if there is no job number in the second column it reads the older
  //   date · what was done · qty · unit · rate
  // instead, so either block pastes without anybody having to rearrange it.
  const applyPaste = () => {
    const parsed = raw
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const cols = line.split('\t').map((c) => c.trim());
        const secondIsJobNo = /^[A-Za-z]{0,3}\d{3,}$/.test(cols[1] || '');
        if (secondIsJobNo) {
          return {
            date: cols[0] || '',
            job_no: cols[1],
            description: cols[2] || '',
            quantity: 1,
            unit: 'loads',
            unit_price: amountOf(cols[3]),
          };
        }
        return {
          date: cols[0] || '',
          job_no: '',
          description: cols[1] || '',
          quantity: Number(cols[2]) || 0,
          unit: cols[3] || '',
          unit_price: amountOf(cols[4]),
        };
      });
    onChange([...jobs, ...parsed]);
    setRaw('');
    setPasting(false);
  };

  return (
    <div>
      {onKeepSheet ? (
        <SheetImport
          existingCount={jobs.length}
          onReplace={onChange}
          onAdd={(next) => onChange([...jobs, ...next])}
          onKeepSheet={onKeepSheet}
        />
      ) : null}

      {/* ── THE RATES HE ALREADY AGREED ──
          Above the lines, because it is the fastest way onto the sheet: a week of regular
          runs is a handful of taps rather than a handful of rates remembered. */}
      <RateShelf jobs={jobs} onChange={onChange} narrow={narrow} />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={head}>{t('the work — one load a line')}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button type="button" onClick={() => setPasting((v) => !v)} style={{ ...btnQuiet, padding: '6px 11px', fontSize: 12 }}>
            <PasteMark size={13} tone="currentColor" /> {t('Paste a block')}
          </button>
          <button type="button" onClick={add} style={{ ...btnQuiet, padding: '6px 11px', fontSize: 12 }}>
            <PlusMark size={13} tone="currentColor" /> {t('Add job')}
          </button>
        </div>
      </div>

      {pasting ? (
        <div style={{ marginBottom: 12 }}>
          <textarea
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            rows={4}
            placeholder={'06/10/2026\t902685\t1 LOAD EX SCRABSTER TO HEATHROW\t2,350.00'}
            style={{ ...field, fontFamily: mono, fontSize: 12, resize: 'vertical' }}
          />
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <button type="button" onClick={applyPaste} style={{ ...btnQuiet, padding: '6px 11px', fontSize: 12 }}>
              {t('Add these jobs')}
            </button>
            <button type="button" onClick={() => setPasting(false)} style={{ ...btnQuiet, padding: '6px 11px', fontSize: 12 }}>
              {t('Cancel')}
            </button>
          </div>
        </div>
      ) : null}

      {jobs.length === 0 ? (
        <div style={{ fontSize: 13, color: RR.dim, padding: '10px 0' }}>
          {t('No jobs yet. Add one, or paste the block straight off the spreadsheet.')}
        </div>
      ) : null}

      {narrow ? (
        // On a phone a job is a card, not an eight-column grid: one thing under
        // another, in the order a person would say it out loud.
        <div style={{ display: 'grid', gap: 10 }}>
          {jobs.map((job, i) => (
            <div key={i} style={{ border: `1px solid ${RR.steel}`, borderRadius: 5, padding: 11, display: 'grid', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input
                  value={job.date || ''}
                  onChange={(e) => set(i, { date: e.target.value })}
                  placeholder={t('date')}
                  style={{ ...field, fontSize: 12, flex: '1 1 auto', minWidth: 0 }}
                />
                <input
                  value={job.job_no || ''}
                  onChange={(e) => set(i, { job_no: e.target.value })}
                  placeholder={t('job no.')}
                  inputMode="numeric"
                  style={{ ...field, fontSize: 12, width: 84, flexShrink: 0 }}
                />
                <div style={{ fontFamily: mono, fontSize: 13, fontWeight: 700, color: RR.amber, whiteSpace: 'nowrap' }}>
                  {money(lineAmount(job))}
                </div>
                <button
                  type="button"
                  onClick={() => remove(i)}
                  title={t('Remove this job')}
                  aria-label={t('Remove this job')}
                  style={{ background: 'transparent', border: 'none', color: RR.faint, cursor: 'pointer', padding: 4, lineHeight: 0, flexShrink: 0 }}
                >
                  <SkipMark size={14} tone="currentColor" />
                </button>
              </div>
              <input
                value={job.description || ''}
                onChange={(e) => set(i, { description: e.target.value })}
                placeholder={t('1 load ex Scrabster to Heathrow')}
                style={{ ...field, fontSize: 13 }}
              />
              <input
                value={job.goods || ''}
                onChange={(e) => set(i, { goods: e.target.value })}
                placeholder={t('goods & customs — steel coil · T1 MRN…')}
                style={{ ...field, fontSize: 11 }}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 8 }}>
                <label>
                  <span style={tinyLabel}>{t('qty')}</span>
                  <input
                    value={job.quantity ?? ''}
                    onChange={(e) => set(i, { quantity: e.target.value })}
                    inputMode="decimal"
                    style={{ ...field, fontSize: 12 }}
                  />
                </label>
                <label>
                  <span style={tinyLabel}>{t('unit')}</span>
                  <input
                    value={job.unit || ''}
                    onChange={(e) => set(i, { unit: e.target.value })}
                    placeholder={t('loads')}
                    style={{ ...field, fontSize: 12 }}
                  />
                </label>
                <label>
                  <span style={tinyLabel}>{t('rate')}</span>
                  <input
                    value={job.unit_price ?? ''}
                    onChange={(e) => set(i, { unit_price: e.target.value })}
                    inputMode="decimal"
                    placeholder="0"
                    style={{ ...field, fontSize: 12 }}
                  />
                </label>
                {/* the rate this load is taxed at, on its own: a run abroad is zero-rated
                    and the domestic one beside it is not, on the same week */}
                <label>
                  <span style={tinyLabel}>{t('vat %')}</span>
                  <input
                    value={job.vat_rate ?? ''}
                    onChange={(e) => set(i, { vat_rate: e.target.value })}
                    inputMode="decimal"
                    placeholder="20"
                    style={{ ...field, fontSize: 12 }}
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 8 }}>
          {jobs.map((job, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '96px 76px 1fr 46px 62px 74px 52px 70px 26px', gap: 6, alignItems: 'start' }}>
              <input value={job.date || ''} onChange={(e) => set(i, { date: e.target.value })} placeholder={t('date')} style={{ ...field, fontSize: 12 }} />
              <input value={job.job_no || ''} onChange={(e) => set(i, { job_no: e.target.value })} placeholder={t('job no.')} style={{ ...field, fontSize: 12 }} />
              <div style={{ display: 'grid', gap: 4 }}>
                <input value={job.description || ''} onChange={(e) => set(i, { description: e.target.value })} placeholder={t('what was done')} style={{ ...field, fontSize: 13 }} />
                <input value={job.goods || ''} onChange={(e) => set(i, { goods: e.target.value })} placeholder={t('goods & customs — steel coil · T1 MRN…')} style={{ ...field, fontSize: 11 }} />
              </div>
              <input value={job.quantity ?? ''} onChange={(e) => set(i, { quantity: e.target.value })} inputMode="decimal" style={{ ...field, fontSize: 12, textAlign: 'right' }} />
              <input value={job.unit || ''} onChange={(e) => set(i, { unit: e.target.value })} placeholder={t('loads')} style={{ ...field, fontSize: 12 }} />
              <input value={job.unit_price ?? ''} onChange={(e) => set(i, { unit_price: e.target.value })} inputMode="decimal" placeholder={t('rate')} style={{ ...field, fontSize: 12, textAlign: 'right' }} />
              <input value={job.vat_rate ?? ''} onChange={(e) => set(i, { vat_rate: e.target.value })} inputMode="decimal" placeholder="20" title={t('vat %')} style={{ ...field, fontSize: 12, textAlign: 'right' }} />
              <div style={{ fontFamily: mono, fontSize: 12, color: RR.amber, textAlign: 'right' }}>{money(lineAmount(job))}</div>
              <button type="button" onClick={() => remove(i)} title={t('Remove this job')}
                  aria-label={t('Remove this job')} style={{ background: 'transparent', border: 'none', color: RR.faint, cursor: 'pointer', padding: 4 }}>
                <SkipMark size={14} tone="currentColor" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}