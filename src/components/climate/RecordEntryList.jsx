import React, { useEffect, useState } from 'react';
import SolutionCard from './SolutionCard';
import RecordEntryRow from '@/components/climate/RecordEntryRow';
import RecordPhoneEntry from '@/components/climate/RecordPhoneEntry';

// Render only the current layout. Restore the desktop picture-led entries;
// phone and tablet presentations stay unchanged.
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

  if (size === 'phone') return <div className="record-phone-entries">{items.map((item, index) => <RecordPhoneEntry key={item.id} item={item} priority={index < 2} />)}</div>;

  if (size === 'desk') {
    return (
      <div className="record-desktop-entry-grid">
        {items.map((item, i) => (
          <RecordEntryRow key={item.id} item={item} index={i} lead={i === 0} />
        ))}
      </div>
    );
  }

  return (
    <div className="record-card-grid grid grid-cols-1 gap-3">
      {items.map((item) => (
        <SolutionCard key={item.id} item={item} />
      ))}
    </div>
  );
}