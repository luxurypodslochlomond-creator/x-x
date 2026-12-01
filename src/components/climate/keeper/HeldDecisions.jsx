import React from 'react';
import DecisionCard from '@/components/climate/DecisionCard';

export default function HeldDecisions({ items, busy, onDecide, compact }) {
  if (!items.length) return null;
  return (
    <details className="room-details mt-5 border-t border-record-ink/20 pt-3">
      <summary className="min-h-11 cursor-pointer font-semibold text-record-ink">Held for later · {items.length} shown</summary>
      <p className="mb-3 text-sm text-record-muted">These are still unpublished. Open an entry when you are ready to reconsider it.</p>
      {items.map((item) => (
        <DecisionCard key={`${item.type}-${item.id}`} item={item} busy={busy} onDecide={onDecide} compact={compact} />
      ))}
    </details>
  );
}