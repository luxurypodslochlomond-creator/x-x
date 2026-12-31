import React, { useState } from 'react';
import { book } from '@/components/roadrunner/bookStore';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

const plateKey = (reg) => String(reg || '').toUpperCase().replace(/\s/g, '');
export default function CabTrailer({ trailers, job, onSave, onDone }) {
  const { t } = useRoadrunnerLanguage();
  const [reg, setReg] = useState('');
  const [error, setError] = useState('');
  const choose = (trailer) => {
    const saved = onSave({ trailer_id: trailer.id, trailer_reg: trailer.reg || trailer.name || '' });
    if (saved) onDone();
    else setError(t('The trailer change did not save. Try again.'));
  };
  const submit = (event) => {
    event.preventDefault();
    const plate = reg.trim().toUpperCase();
    if (!plate) return;
    try {
      const existing = trailers.find((trailer) => plateKey(trailer.reg) === plateKey(plate));
      choose(existing || book.RoadrunnerVehicle.create({ reg: plate, kind: 'trailer' }));
    } catch (failure) { setError(failure.message || t('That did not save. Try it again.')); }
  };
  return <div className="rr-cab-form">
    {trailers.map((trailer) => <button key={trailer.id} type="button" className="rr-cab-option" aria-pressed={job.trailer_id === trailer.id} onClick={() => choose(trailer)}>
      {trailer.reg || trailer.name}{job.trailer_id === trailer.id ? ` · ${t('on it now')}` : ''}
    </button>)}
    <form onSubmit={submit} className="rr-cab-form">
      <label>{t('another trailer plate')}<input value={reg} required autoCapitalize="characters" autoComplete="off" spellCheck={false} onChange={(event) => setReg(event.target.value.toUpperCase())} /></label>
      <button type="submit" className="rr-cab-primary">{t('use this trailer')}</button>
    </form>
    {error && <p role="alert" className="rr-cab-error">{error}</p>}
  </div>;
}