import React from 'react';
import useFounderSourceChecks, { checkLine } from '@/components/climate/founder/useFounderSourceChecks';

export default function FounderEvidenceRow({ item }) {
  const checks = useFounderSourceChecks();
  const line = checkLine(checks.get(item.href));

  return (
    <div className="record-founder-evidence-row">
      <dt>
        <strong>{item.value}</strong>
        <span>{item.unit}</span>
      </dt>
      <dd>
        <h3>{item.title}</h3>
        <p>{item.claim}</p>
        <p className="record-founder-evidence-scope">{item.scope}</p>
        <a className="record-founder-evidence-source" href={item.href} target="_blank" rel="noopener noreferrer">
          {item.source} ↗<span className="sr-only"> (opens a new tab)</span>
        </a>
        {/* What the record found the last time it opened this address. Printed only once the
            record has actually knocked: a page that has not looked says nothing. */}
        {line && (
          <span className="record-founder-evidence-check" data-state={line.state}>{line.text}</span>
        )}
      </dd>
    </div>
  );
}