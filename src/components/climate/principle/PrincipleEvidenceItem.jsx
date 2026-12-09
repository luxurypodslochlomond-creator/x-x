import React, { useId } from 'react';
import { Plus, ArrowUpRight } from 'lucide-react';

export default function PrincipleEvidenceItem({ item, open, onToggle }) {
  const uid = useId();
  return (
    <div id={item.id} className={`principle-evidence-item${open ? ' is-open' : ''}`}>
      <h3 className="principle-evidence-heading">
        <button id={`${uid}-head`} type="button" className="principle-evidence-toggle" aria-expanded={open} aria-controls={`${uid}-panel`} onClick={onToggle}>
          <Plus className="principle-evidence-mark" aria-hidden="true" />
          <span>{item.title}</span>
        </button>
      </h3>
      <div id={`${uid}-panel`} role="region" aria-labelledby={`${uid}-head`} aria-hidden={!open} inert={open ? undefined : ''} className="principle-evidence-content" onTransitionEnd={event => { if (open && event.propertyName === 'grid-template-rows' && window.location.hash === `#${item.id}`) document.getElementById(item.id)?.scrollIntoView({ block: 'start' }); }}>
        <div className="principle-evidence-inner">
          <div className="principle-evidence-row">
            <figure className="principle-evidence-photo">
              <img src={item.image} alt={item.alt} loading="lazy" decoding="async" width="600" height="400" />
            </figure>
            <div className="principle-evidence-text">
              <p>{item.body}</p>
              <p className="principle-evidence-limit"><strong>The limit.</strong> {item.limit}</p>
              <a className="principle-evidence-citation" href={item.href} target="_blank" rel="noopener noreferrer">{item.label}<ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" /><span className="sr-only"> (opens a new tab)</span></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}