import React, { useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { FileSpreadsheet } from 'lucide-react';
import { RR } from './roadrunnerBrand';
import { btnQuiet, mono } from './roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE SHEET IS THE INVOICE ───────────────────────────────────────────────────
// A haulier does not retype his week into an invoice; the invoice IS his week. So the
// spreadsheet goes on the book and the book becomes exactly what the sheet says — every
// load on it, nothing that is not on it. That is the point: if a line is on the sheet it
// prints, if it is not on the sheet it does not, and there is no third state for anybody
// to argue about three weeks later.
//
// The sheet itself is kept with the invoice as a paper, because the person checking the
// figures will want to see the thing the figures came off, not a retyped version of it.
const SHEET = /\.(csv|xlsx|xls)$/i;

const COLUMNS = {
  type: 'object',
  properties: {
    jobs: {
      type: 'array',
      description: 'Every load on the sheet, in the order it appears. One entry per row of work.',
      items: {
        type: 'object',
        properties: {
          date: { type: 'string', description: 'The date on the row, as the sheet writes it.' },
          job_no: { type: 'string', description: "The customer's job or load number, if the row has one." },
          description: { type: 'string', description: 'What was done — the run, the load, the collection.' },
          goods: { type: 'string', description: 'What was carried, and any customs reference on the row.' },
          quantity: { type: 'number', description: 'How many. Use 1 when the row is a single load.' },
          unit: { type: 'string', description: 'loads, hours, miles or tonnes. Use loads when unclear.' },
          unit_price: { type: 'number', description: 'The rate or the amount for the row, in pounds, as a number.' },
        },
      },
    },
  },
};

const toNumber = (value) => {
  if (typeof value === 'number') return value;
  const cleaned = String(value ?? '').replace(/[^0-9.-]/g, '');
  return Number(cleaned) || 0;
};

const tidy = (row) => ({
  date: String(row?.date ?? '').trim(),
  job_no: String(row?.job_no ?? '').trim(),
  description: String(row?.description ?? '').trim(),
  goods: String(row?.goods ?? '').trim(),
  quantity: toNumber(row?.quantity) || 1,
  unit: String(row?.unit ?? '').trim() || 'loads',
  unit_price: toNumber(row?.unit_price),
});

export default function SheetImport({ existingCount, onReplace, onAdd, onKeepSheet }) {
  const { t } = useRoadrunnerLanguage();
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [read, setRead] = useState(null);

  const readSheet = async (file) => {
    setError('');
    setBusy(true);
    try {
      const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
      const result = await base44.integrations.Core.ExtractDataFromUploadedFile({
        file_url: file_uri,
        json_schema: COLUMNS,
      });

      if (result?.status === 'error') throw new Error(result.details || 'no rows');

      const output = result?.output;
      const rows = Array.isArray(output) ? output : output?.jobs;
      const jobs = (Array.isArray(rows) ? rows : [])
        .map(tidy)
        .filter((job) => job.description || job.job_no || job.unit_price);

      if (jobs.length === 0) throw new Error('no rows');

      // The sheet stays with the invoice whichever way the lines are taken.
      onKeepSheet({ name: file.name, file_uri, added_on: new Date().toISOString() });
      setRead({ jobs, name: file.name });
    } catch (e) {
      setError(
        SHEET.test(file.name)
          ? 'That sheet did not give up its rows. Try saving it as CSV and dropping it again.'
          : 'That is not a spreadsheet. Drop the .csv or .xlsx the runs are on.'
      );
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const take = (mode) => {
    if (mode === 'replace') onReplace(read.jobs);
    else onAdd(read.jobs);
    setRead(null);
  };

  return (
    <div style={{ marginBottom: 12 }}>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={busy}
        style={{ ...btnQuiet, padding: '6px 11px', fontSize: 12, borderColor: RR.amberDim, color: RR.amber }}
      >
        <FileSpreadsheet size={13} /> {t(busy ? 'Reading the sheet…' : 'Read the sheet')}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept=".csv,.xlsx,.xls"
        hidden
        onChange={(e) => e.target.files?.[0] && readSheet(e.target.files[0])}
      />

      {error ? <div style={{ fontSize: 12, color: '#E2602A', marginTop: 8 }}>{t(error)}</div> : null}

      {read ? (
        <div
          style={{
            marginTop: 10,
            border: `1px solid ${RR.amberDim}`,
            borderRadius: 5,
            padding: 12,
            background: RR.amberGlow,
          }}
        >
          <div style={{ fontFamily: mono, fontSize: 12, color: RR.bone, lineHeight: 1.6 }}>
            {t('{count} loads on {name}.', { count: read.jobs.length, name: read.name })}
            {existingCount > 0 ? ` ${t('The book has {count} lines on it now.', { count: existingCount })}` : ''}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
            <button type="button" onClick={() => take('replace')} style={{ ...btnQuiet, padding: '6px 11px', fontSize: 12, borderColor: RR.amber, color: RR.amber }}>
              {t('Put these on the book')}
            </button>
            <button type="button" onClick={() => take('add')} style={{ ...btnQuiet, padding: '6px 11px', fontSize: 12 }}>
              {t('Add them to the rest')}
            </button>
            <button type="button" onClick={() => setRead(null)} style={{ ...btnQuiet, padding: '6px 11px', fontSize: 12 }}>
              {t('Leave it')}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}