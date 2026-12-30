import React, { useState } from 'react';
import BoothCard from '@/components/roadrunner/booth/BoothCard';
import { BORDER_CODES, codeOf, presentCodes } from '@/components/roadrunner/booth/borderCodes';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE WALLET IN THE DOOR POCKET, WITHOUT THE WALLET ───────────────────────
// Three numbers, written once on the job they belong to, sitting on the sheet between the run
// and the motor because that is the order a man meets them: where it is going, then what the
// fence will ask for.
//
// It stays collapsed to a row of the codes he actually has, and the whole of it is one line
// tall when he has none. A man who is not crossing anything never sees a border field, and a
// man who is sees three chips he can hit with a thumb in the dark.
//
// "done" writes the job, the same way the standing-time stamp does: a number typed at a gate
// and then lost because the phone went back in a pocket is worse than no number at all.
export default function BorderWallet({ job, onChange, onSave }) {
  const { t } = useRoadrunnerLanguage();
  const [writing, setWriting] = useState(false);
  const [booth, setBooth] = useState(null);
  const present = presentCodes(job);

  const write = (key, value) => onChange({ ...job, [key]: value });

  const finish = async () => {
    setWriting(false);
    if (onSave) await onSave(job);
  };

  return (
    <div className="rr-booth">
      <div className="rr-booth-head">
        <span className="rr-write-label">{t('border codes')}</span>
        <button type="button" className="rr-booth-act" onClick={() => (writing ? finish() : setWriting(true))}>
          {writing ? t('done') : t('write them in')}
        </button>
      </div>

      {writing ? (
        <div className="rr-booth-fields">
          {BORDER_CODES.map((code) => (
            <label key={code.key} className="rr-booth-field">
              <span className="rr-booth-field-label">
                {code.label}
                <em>{t(code.said)}</em>
              </span>
              <input
                className="rr-booth-input"
                value={job[code.key] || ''}
                onChange={(event) => write(code.key, event.target.value)}
                autoCapitalize="characters"
                autoCorrect="off"
                spellCheck={false}
                placeholder="—"
              />
            </label>
          ))}
        </div>
      ) : null}

      {!writing && present.length > 0 ? (
        <div className="rr-booth-chips">
          {present.map((code) => (
            <button key={code.key} type="button" className="rr-booth-chip" onClick={() => setBooth(code)}>
              <span className="rr-booth-chip-label">{code.label}</span>
              <span className="rr-booth-chip-value">{codeOf(job, code.key)}</span>
            </button>
          ))}
        </div>
      ) : null}


      {booth ? (
        <BoothCard
          label={booth.label}
          value={codeOf(job, booth.key)}
          onClose={() => setBooth(null)}
        />
      ) : null}
    </div>
  );
}