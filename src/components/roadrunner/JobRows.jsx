import React, { useState } from 'react';
import { Plus, Trash2, ClipboardPaste } from 'lucide-react';
import { RR } from './roadrunnerBrand';
import { field, btnQuiet, mono } from './roadrunnerUi';
import { lineAmount, money } from './invoiceTotals';

const head = {
  fontFamily: mono,
  fontSize: 9,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: RR.amberDim,
  padding: '0 0 6px',
};

const tinyLabel = {
  display: 'block',
  fontFamily: mono,
  fontSize: 9,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: RR.amberDim,
  marginBottom: 4,
};

const blankJob = () => ({ date: '', description: '', goods: '', quantity: 1, unit: 'loads', unit_price: 0 });

export default function JobRows({ jobs, onChange, narrow }) {
  const [pasting, setPasting] = useState(false);
  const [raw, setRaw] = useState('');

  const set = (index, patch) =>
    onChange(jobs.map((job, i) => (i === index ? { ...job, ...patch } : job)));

  const add = () => onChange([...jobs, blankJob()]);
  const remove = (index) => onChange(jobs.filter((_, i) => i !== index));

  // Straight off the spreadsheet: date, job, qty, unit, rate — tab separated, one job a line.
  const applyPaste = () => {
    const parsed = raw
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const cols = line.split('\t');
        return {
          date: (cols[0] || '').trim(),
          description: (cols[1] || '').trim(),
          quantity: Number(cols[2]) || 0,
          unit: (cols[3] || '').trim(),
          unit_price: Number(String(cols[4] || '').replace(/[^0-9.-]/g, '')) || 0,
        };
      });
    onChange([...jobs, ...parsed]);
    setRaw('');
    setPasting(false);
  };

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={head}>jobs — these print first</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button type="button" onClick={() => setPasting((v) => !v)} style={{ ...btnQuiet, padding: '6px 11px', fontSize: 12 }}>
            <ClipboardPaste size={13} /> Paste from spreadsheet
          </button>
          <button type="button" onClick={add} style={{ ...btnQuiet, padding: '6px 11px', fontSize: 12 }}>
            <Plus size={13} /> Add job
          </button>
        </div>
      </div>

      {pasting ? (
        <div style={{ marginBottom: 12 }}>
          <textarea
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            rows={4}
            placeholder={'14/12/2026\tGlasgow to Aberdeen\t2\tloads\t320'}
            style={{ ...field, fontFamily: mono, fontSize: 12, resize: 'vertical' }}
          />
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <button type="button" onClick={applyPaste} style={{ ...btnQuiet, padding: '6px 11px', fontSize: 12 }}>
              Add these jobs
            </button>
            <button type="button" onClick={() => setPasting(false)} style={{ ...btnQuiet, padding: '6px 11px', fontSize: 12 }}>
              Cancel
            </button>
          </div>
        </div>
      ) : null}

      {jobs.length === 0 ? (
        <div style={{ fontSize: 13, color: 'rgba(245,242,234,0.45)', padding: '10px 0' }}>
          No jobs yet. Add one, or paste the block straight off the spreadsheet.
        </div>
      ) : null}

      {narrow ? (
        // On a phone a job is a card, not a seven-column grid: one thing under another,
        // in the order a person would say it out loud.
        <div style={{ display: 'grid', gap: 10 }}>
          {jobs.map((job, i) => (
            <div key={i} style={{ border: `1px solid ${RR.steel}`, borderRadius: 5, padding: 11, display: 'grid', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input
                  value={job.date || ''}
                  onChange={(e) => set(i, { date: e.target.value })}
                  placeholder="date"
                  style={{ ...field, fontSize: 12, flex: '1 1 auto', minWidth: 0 }}
                />
                <div style={{ fontFamily: mono, fontSize: 13, fontWeight: 700, color: RR.amber, whiteSpace: 'nowrap' }}>
                  {money(lineAmount(job))}
                </div>
                <button
                  type="button"
                  onClick={() => remove(i)}
                  title="Remove this job"
                  style={{ background: 'transparent', border: 'none', color: 'rgba(245,242,234,0.4)', cursor: 'pointer', padding: 4, lineHeight: 0 }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <input
                value={job.description || ''}
                onChange={(e) => set(i, { description: e.target.value })}
                placeholder="what was done — Glasgow to Aberdeen, 2 loads"
                style={{ ...field, fontSize: 13 }}
              />
              <input
                value={job.goods || ''}
                onChange={(e) => set(i, { goods: e.target.value })}
                placeholder="goods & customs — steel coil · T1 MRN…"
                style={{ ...field, fontSize: 11 }}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
                <label>
                  <span style={tinyLabel}>qty</span>
                  <input
                    value={job.quantity ?? ''}
                    onChange={(e) => set(i, { quantity: e.target.value })}
                    inputMode="decimal"
                    style={{ ...field, fontSize: 12 }}
                  />
                </label>
                <label>
                  <span style={tinyLabel}>unit</span>
                  <input
                    value={job.unit || ''}
                    onChange={(e) => set(i, { unit: e.target.value })}
                    placeholder="loads"
                    style={{ ...field, fontSize: 12 }}
                  />
                </label>
                <label>
                  <span style={tinyLabel}>rate</span>
                  <input
                    value={job.unit_price ?? ''}
                    onChange={(e) => set(i, { unit_price: e.target.value })}
                    inputMode="decimal"
                    placeholder="0"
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
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '110px 1fr 60px 80px 90px 84px 32px', gap: 6, alignItems: 'start' }}>
              <input value={job.date || ''} onChange={(e) => set(i, { date: e.target.value })} placeholder="date" style={{ ...field, fontSize: 12 }} />
              <div style={{ display: 'grid', gap: 4 }}>
                <input value={job.description || ''} onChange={(e) => set(i, { description: e.target.value })} placeholder="what was done" style={{ ...field, fontSize: 13 }} />
                <input value={job.goods || ''} onChange={(e) => set(i, { goods: e.target.value })} placeholder="goods & customs — steel coil · T1 MRN…" style={{ ...field, fontSize: 11 }} />
              </div>
              <input value={job.quantity ?? ''} onChange={(e) => set(i, { quantity: e.target.value })} inputMode="decimal" style={{ ...field, fontSize: 12, textAlign: 'right' }} />
              <input value={job.unit || ''} onChange={(e) => set(i, { unit: e.target.value })} placeholder="loads" style={{ ...field, fontSize: 12 }} />
              <input value={job.unit_price ?? ''} onChange={(e) => set(i, { unit_price: e.target.value })} inputMode="decimal" placeholder="rate" style={{ ...field, fontSize: 12, textAlign: 'right' }} />
              <div style={{ fontFamily: mono, fontSize: 12, color: RR.amber, textAlign: 'right' }}>{money(lineAmount(job))}</div>
              <button type="button" onClick={() => remove(i)} title="Remove this job" style={{ background: 'transparent', border: 'none', color: 'rgba(245,242,234,0.4)', cursor: 'pointer', padding: 4 }}>
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}