import React, { useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { FileSpreadsheet } from 'lucide-react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { btnQuiet, mono } from './roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE SHEET IS THE INVOICE ───────────────────────────────────────────────────
// A haulier does not retype his week into an invoice; the invoice IS his week. So the
// sheet goes on the book and the book becomes exactly what the sheet says — every load
// on it, nothing that is not on it. That is the point: if a line is on the sheet it
// prints, if it is not on the sheet it does not, and there is no third state for
// anybody to argue about three weeks later.
//
// ── AND THE SHEET IS A PHOTOGRAPH ──────────────────────────────────────────────
// It only took a spreadsheet, which meant the one thing a haulier actually has — a photo
// of the sheet off the desk, or the printout with his thumb at the corner — could not be
// read at all. Now a photo, a scan or a PDF goes in the same door. A photograph is read
// by eye (a vision model) because that is what a photograph needs; a real .csv or .xlsx
// is still read as a table, because that is exact and a model would only get in the way.
//
// The rule that makes it safe: the sheet's own subtotals, its section headings and its
// TOTAL line are NOT loads and never become invoice lines. The only thing that prints is
// the work, and the invoice's total is worked out from those lines — never copied off the
// bottom of the sheet. That is the difference between recalculating and transcribing.
const SPREADSHEET = /\.(csv|xlsx|xls)$/i;
const PICTURE = /\.(png|jpe?g|webp|pdf)$/i;

const COLUMNS = {
  type: 'object',
  properties: {
    jobs: {
      type: 'array',
      description:
        'Every LOAD on the sheet, in the order it appears — one entry per row of work. Never include a subtotal row, a section heading, a blank row, or the sheet TOTAL.',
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

const READING = `You are reading a photograph of a haulier's weekly work sheet. Transcribe it exactly.

Rules, and they matter more than speed:
- One entry per ROW OF WORK. A row of work has a date, a job number and a description of a run.
- NEVER return a subtotal row, a week total, a section heading (such as "MISC HAULAGE LOADS"), a blank row, or the sheet's TOTAL line. Those are arithmetic, not work. If you return them the invoice will be wrong.
- The amount for a row is the money written on that row, as a plain number of pounds: 2,350.00 becomes 2350.00.
- The description is what the row says was done, e.g. "1 LOAD EX SCRABSTER TO HEATHROW". Copy it as written, in capitals if it is in capitals.
- The job number is the number in the job column, e.g. 902685. Digits only, no letters added.
- The date as the sheet writes it, e.g. 06/10/2026.
- If a row is partly illegible, still return the row with what you can read and leave the rest empty. Never invent a figure: an invented amount is worse than a blank one.
- Do not add anything that is not written on the sheet.`;

const toNumber = (value) => {
  if (typeof value === 'number') return value;
  const cleaned = String(value ?? '').replace(/[^0-9.-]/g, '');
  return Number(cleaned) || 0;
};

// A total or a heading will never survive this: a load has something to say about itself.
const isWork = (job) => Boolean(job.description || job.job_no) && Boolean(job.unit_price);

const tidy = (row) => ({
  date: String(row?.date ?? '').trim(),
  job_no: String(row?.job_no ?? '').trim(),
  description: String(row?.description ?? '').trim(),
  goods: String(row?.goods ?? '').trim(),
  quantity: toNumber(row?.quantity) || 1,
  unit: String(row?.unit ?? '').trim() || 'loads',
  unit_price: toNumber(row?.unit_price),
  vat_rate: '',
});

const rowsFrom = (output) => {
  const rows = Array.isArray(output) ? output : output?.jobs;
  return (Array.isArray(rows) ? rows : []).map(tidy).filter(isWork);
};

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

      // A photograph or a scan is read by eye; a real spreadsheet is read as a table.
      const result = PICTURE.test(file.name)
        ? await base44.integrations.Core.InvokeLLM({
            prompt: READING,
            file_urls: [file_uri],
            response_json_schema: COLUMNS,
          })
        : await base44.integrations.Core.ExtractDataFromUploadedFile({
            file_url: file_uri,
            json_schema: COLUMNS,
          });

      if (result?.status === 'error') throw new Error(result.details || 'no rows');

      const jobs = rowsFrom(result?.output ?? result);
      if (jobs.length === 0) throw new Error('no rows');

      // The sheet stays with the invoice whichever way the lines are taken.
      onKeepSheet({ name: file.name, file_uri, added_on: new Date().toISOString() });
      setRead({ jobs, name: file.name });
    } catch (e) {
      setError(
        SPREADSHEET.test(file.name)
          ? 'That sheet did not give up its rows. Try saving it as CSV and dropping it again.'
          : 'That photo did not give up its rows. Get the whole sheet in the frame, straight on, and try again.'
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
        accept=".csv,.xlsx,.xls,.pdf,image/*"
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