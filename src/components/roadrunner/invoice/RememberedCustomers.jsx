import React, { useMemo } from 'react';
import useBookSignal from '@/components/roadrunner/useBookSignal';
import { bookInvoices } from '@/components/roadrunner/bookStore';
import { knownCustomers, fillFromCustomer } from '@/components/roadrunner/invoice/knownCustomers';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { mono, label as labelStyle } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

const chip = {
  fontFamily: mono,
  fontSize: 12,
  letterSpacing: '0.06em',
  color: RR.bone,
  background: 'transparent',
  border: `1px solid ${RR.steel}`,
  borderBottom: `2px solid ${RR.amberDim}`,
  borderRadius: 3,
  padding: '7px 10px',
  cursor: 'pointer',
  textAlign: 'left',
};

// ── WHO OWES IT, WITHOUT TYPING IT AGAIN ──────────────────────────────────────
// The names this book has already invoiced, newest first. One tap fills the blanks on the
// sheet below and changes nothing that was already written — see knownCustomers.js for the
// rule. Silent until there is a ticket to remember: an empty shelf of chips on a man's
// first invoice is a feature explaining itself before it has done anything.
export default function RememberedCustomers({ draft, onChange }) {
  const { t } = useRoadrunnerLanguage();
  const version = useBookSignal();
  const people = useMemo(() => knownCustomers(bookInvoices.list()).slice(0, 6), [version]);
  if (!people.length) return null;

  const take = (person) => {
    const patch = fillFromCustomer(draft, person);
    if (Object.keys(patch).length) onChange({ ...draft, ...patch });
  };

  return (
    <div style={{ display: 'grid', gap: 7 }}>
      <span style={labelStyle}>{t('invoiced before')}</span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {people.map((person) => (
          <button key={person.name} type="button" onClick={() => take(person)} style={chip}>
            {person.name}
            <span style={{ color: RR.faint }}>{`  ${person.count}`}</span>
          </button>
        ))}
      </div>
      <p style={{ margin: 0, fontFamily: mono, fontSize: 10, letterSpacing: '0.04em', color: RR.faint }}>
        {t('fills the empty lines from their last ticket — nothing you typed is changed')}
      </p>
    </div>
  );
}