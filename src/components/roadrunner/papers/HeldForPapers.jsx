import React from 'react';
import { heldForPapers } from '@/components/roadrunner/papers/paidPapers';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function HeldForPapers({ invoice, papers, jobs }) {
  const { t } = useRoadrunnerLanguage();
  const findings = heldForPapers({ invoice, papers, jobs });
  if (!findings.length) return null;
  return (
    <details className="mb-4 border-l-2 border-record-ochre pl-3 text-record-ink">
      <summary className="min-h-11 cursor-pointer py-2 text-sm font-bold">{t('Before sending')} · {findings.length}</summary>
      <p className="my-2 text-sm leading-relaxed text-record-muted">{t('Paperwork checks use only the recorded customer checklist. They do not establish why a customer has not paid.')}</p>
      <ul className="space-y-3 pb-2">
        {findings.map((finding) => <li key={finding.key} className="text-sm leading-relaxed">
          <strong className="block">{t(finding.title)}</strong>
          {finding.detail ? <span className="block" data-no-translate>{finding.detail}</span> : null}
          <span className="block text-record-muted">{t(finding.why)}</span>
          <span className="block">{t(finding.doThis)}</span>
        </li>)}
      </ul>
    </details>
  );
}