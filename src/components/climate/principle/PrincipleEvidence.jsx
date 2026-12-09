import React, { useEffect, useState } from 'react';
import PrincipleEvidenceItem from '@/components/climate/principle/PrincipleEvidenceItem';
import { PRINCIPLE_SOURCES } from '@/components/climate/principle/principleSources';
import '@/components/climate/principle/principle-evidence.css';

export default function PrincipleEvidence() {
  const [openId, setOpenId] = useState('source-energy');
  useEffect(() => {
    const followSource = event => {
      const link = event?.target?.closest?.('a[href^="#source-"]');
      if (event?.type === 'click' && !link) return;
      const id = link ? link.getAttribute('href').slice(1) : window.location.hash.slice(1);
      if (PRINCIPLE_SOURCES.some(item => item.id === id)) setOpenId(id);
    };
    followSource();
    window.addEventListener('hashchange', followSource);
    document.addEventListener('click', followSource);
    return () => {
      window.removeEventListener('hashchange', followSource);
      document.removeEventListener('click', followSource);
    };
  }, []);
  return (
    <section className="principle-section principle-evidence" aria-labelledby="the-world">
      <div className="principle-inner">
        <p className="principle-eyebrow">05 / The receipts</p>
        <h2 id="the-world" className="principle-heading">Not on our word.</h2>
        <p className="principle-intro">The sources support the findings. The position we take from them is ours to defend.</p>
        <div className="principle-evidence-list">
          {PRINCIPLE_SOURCES.map(item => <PrincipleEvidenceItem key={item.id} item={item} open={item.id === openId} onToggle={() => setOpenId(current => current === item.id ? null : item.id)} />)}
        </div>
        <p className="principle-fineprint">Illustrations made for this record with BASE 1 (AI), not documentary evidence. Sources are not sponsors or endorsements. Read for this page on 9 December 2026.</p>
      </div>
    </section>
  );
}