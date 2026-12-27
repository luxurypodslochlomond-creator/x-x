import React, { useRef, useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import SignButton from '@/components/roadrunner/SignButton';
import { readHandoff, takeInHandoff } from '@/components/roadrunner/jobHandoff';

// ── THE OTHER END OF THE SAME HAND-OFF ───────────────────────────────────────
// A driver's phone sent one file. This is where it comes in: a plate on the sheet, a file
// chosen from wherever the message put it, and the job is on the sheet with its POD attached
// and its lamp lit. No typing, which is the whole point — the week the office used to retype
// from memory now arrives finished.
//
// Nothing is accepted on trust: the file has to say what it is and carry a run, or it is
// refused with the reason. A book that swallows any file handed to it is not a book.
export default function TakeInJob({ onTaken, tone = 'quiet' }) {
  const { t } = useRoadrunnerLanguage();
  const input = useRef(null);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  const take = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setBusy(true);
    setNotice('');
    try {
      const record = await takeInHandoff(await readHandoff(file));
      setNotice(t('{number} is on the sheet.', { number: record.job_no }));
      onTaken?.(record);
    } catch (error) {
      setNotice(error?.message || t('that file could not be taken in.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9, flexWrap: 'wrap' }}>
      <SignButton size="sm" tone={tone} onClick={() => input.current?.click()} disabled={busy}>
        {busy ? t('taking it in…') : t('import a job')}
      </SignButton>
      <input
        ref={input}
        type="file"
        accept=".json,application/json"
        onChange={take}
        style={{ display: 'none' }}
        aria-hidden
        tabIndex={-1}
      />
      {notice ? (
        <span
          style={{
            fontFamily: mono,
            fontSize: 9,
            letterSpacing: '0.1em',
            lineHeight: 1.6,
            textTransform: 'uppercase',
            color: RR.amberDim,
          }}
        >
          {notice}
        </span>
      ) : null}
    </span>
  );
}