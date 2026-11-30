import React from 'react';
import RecordSheet from '@/components/climate/submit/RecordSheet';
import ContributionHeader from '@/components/climate/submit/ContributionHeader';

export default function ContributionReceipt({ kind, wire = false, published, onClose, returnLabel }) {
  const destination = wire ? 'the Wire' : 'the record';
  return (
    <RecordSheet data-record-kind={kind} onClose={onClose} resetKey="received">
      <ContributionHeader kind={kind} wire={wire} title="Received, thank you" onClose={onClose} returnLabel={returnLabel} />
      <div className="contribution-receipt" role="status">
        <h3>{published ? `It is on ${destination} now.` : 'It is waiting for a person to check.'}</h3>
        <p>{published ? 'Your contribution is published. Its source and credit stay with it.' : 'It has been received, but is not public yet. A person needs to look before it appears.'}</p>
        <p>You can go back to where you were reading.</p>
        <button type="button" className="record-kind-primary" onClick={onClose}>{returnLabel || `Back to ${destination}`}</button>
      </div>
    </RecordSheet>
  );
}