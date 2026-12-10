import React, { useEffect, useState } from 'react';
import SolutionCard from './SolutionCard';
import RecordLedger from './RecordLedger';
import RecordPhoneEntry from '@/components/climate/RecordPhoneEntry';

// Render only the current layout. Phones request thumbnail-sized pictures, a desk reads the
// ledger, and the tablet keeps the card it has always had.
export default function RecordEntryList({ items = [] }) {
  const [size, setSize] = useState(() => window.innerWidth >= 1024 ? 'desk' : window.innerWidth < 640 ? 'phone' : 'tablet');
  useEffect(() => {
    const desk = window.matchMedia('(min-width: 1024px)');
    const phone = window.matchMedia('(max-width: 639px)');
    const sync = () => setSize(desk.matches ? 'desk' : phone.matches ? 'phone' : 'tablet');
    sync();
    [desk, phone].forEach(mq => mq.addEventListener('change', sync));
    return () => [desk, phone].forEach(mq => mq.removeEventListener('change', sync));
  }, []);

  if (size === 'phone') return <div className="record-phone-entries">{items.map(item => <RecordPhoneEntry key={item.id} item={item} />)}</div>;

  // A desk reads the record as a ledger — one entry to a line, ruled across the sheet, and
  // each line's weight coming from the evidence the entry actually carries. See RecordLedger
  // for why the grid of cards was the thing making the record read like a magazine.
  if (size === 'desk') return <RecordLedger items={items} />;

  return (
    <div className="record-card-grid grid grid-cols-1 gap-3">
      {items.map((item) => (
        <SolutionCard key={item.id} item={item} />
      ))}
    </div>
  );
}