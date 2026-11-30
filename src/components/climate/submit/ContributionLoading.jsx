import React from 'react';
import RecordSheet from '@/components/climate/submit/RecordSheet';
import ContributionHeader from '@/components/climate/submit/ContributionHeader';
import recordKindOf from '@/components/climate/recordKinds';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';

export default function ContributionLoading({ onClose, initialType, wire = false, returnLabel }) {
  useBodyScrollLock(true);
  return (
    <RecordSheet data-record-kind={recordKindOf(initialType) || 'solution'} onClose={onClose}>
      <ContributionHeader kind={recordKindOf(initialType)} wire={wire} title="Opening…" onClose={onClose} returnLabel={returnLabel} />
      <p role="status" className="p-6 text-sm text-record-muted">Getting the contribution ready.</p>
    </RecordSheet>
  );
}