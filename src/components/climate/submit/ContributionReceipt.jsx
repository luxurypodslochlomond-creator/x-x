import React from 'react';
import RecordSheet from '@/components/climate/submit/RecordSheet';
import ContributionHeader from '@/components/climate/submit/ContributionHeader';
import ShareCardButton from '@/components/climate/ShareCardButton';
import { buildEntryShareCard, buildWireShareCard } from '@/components/climate/shareCardImage';
import { entryAddress } from '@/components/climate/recordSlug';
import { recordAddress } from '@/components/climate/recordAddress';

/* ── THE CARD, AT THE MOMENT SOMEBODY IS HOLDING THE THING THEY JUST MADE ────────
   Brian, 10 December: "once upload is easy to share coolasfuck card… study far and wide…
   so can bring attention all over the world." The card already existed on every entry,
   every story and every drawing — but the one moment a person has just finished making
   one, the receipt only offered a way back. That is the moment the card is worth most,
   and it was the one place it was not offered.

   It is offered only when the entry is actually on the record. A card for something a
   keeper is still holding would be the record printing a claim about itself that is not
   true yet, and the address on the card would open nothing. */
export default function ContributionReceipt({ kind, wire = false, published, entry, onClose, returnLabel }) {
  const destination = wire ? 'the Wire' : 'the record';
  const hasCard = published && entry && (entry.title || entry.headline);
  return (
    <RecordSheet data-record-kind={kind} onClose={onClose} resetKey="received">
      <ContributionHeader kind={kind} wire={wire} title="Received, thank you" onClose={onClose} returnLabel={returnLabel} />
      <div className="contribution-receipt" role="status">
        <h3>{published ? `It is on ${destination} now.` : 'It is waiting for a person to check.'}</h3>
        <p>{published ? 'Your contribution is published. Its source and credit stay with it.' : 'It has been received, but is not public yet. A person needs to look before it appears.'}</p>

        {hasCard && (
          <>
            <p className="mt-5">
              The card carries the entry's own address, who says so and the hand that took the
              picture — so it travels without you having to explain it.
            </p>
            <div className="mt-3">
              <ShareCardButton
                entry={entry}
                instant
                label="Send the card on"
                windowTitle={wire ? 'Send this story on' : 'Send this entry on'}
                build={wire ? buildWireShareCard : buildEntryShareCard}
                link={wire ? undefined : recordAddress(entryAddress(entry))}
              />
            </div>
          </>
        )}

        <p>You can go back to where you were reading.</p>
        <button type="button" className="record-kind-primary" onClick={onClose}>{returnLabel || `Back to ${destination}`}</button>
      </div>
    </RecordSheet>
  );
}