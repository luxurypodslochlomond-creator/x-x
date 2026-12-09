import React, { useState } from 'react';
import NewsIndex from '@/components/climate/NewsIndex';
import WireOpening from '@/components/climate/wire/WireOpening';
import NewsSubmitForm from '@/components/climate/NewsSubmitDoor';
import useRecordViewState from '@/components/climate/useRecordViewState';
import useSignalPage from '@/components/climate/useSignalPage';
import recordKindOf from '@/components/climate/recordKinds';
import '@/components/climate/wire/wire-sheet.css';
export default function ClimateWire() {
  const [filter, setFilter] = useRecordViewState('verification', 'all');
  const [kind, setKind] = useRecordViewState('kind', 'all');
  // ── THE SUBJECT IS A STATE OF THE ROOM, NOT A SEARCH ────────────────────────
  // Kept in the address like the kind and the standing, so a reader can send somebody
  // "the Wire, on seagrass" as a link rather than as an instruction.
  const [subject, setSubject] = useRecordViewState('subject', 'all');
  const [formOpen, setFormOpen] = useState(() => new URLSearchParams(window.location.search).get('submit') === '1');
  const [q, setQ] = useState(() => new URLSearchParams(window.location.search).get('q') || '');
  const signals = useSignalPage({ query: q, kind, verification: filter, subject });
  return <div id="record-wire" className="news-page text-record-ink" data-record-kind={recordKindOf(kind)}>
    <WireOpening onAdd={() => setFormOpen(true)} kind={kind} onKindChange={setKind} />
    <NewsIndex entries={signals.entries} keptDay={signals.keptDay} loading={signals.isPending || signals.searching} query={q} onQueryChange={setQ} kind={kind} onKindChange={setKind} verification={filter} onVerificationChange={setFilter} subject={subject} onSubjectChange={setSubject} hasMore={signals.hasNextPage} loadingMore={signals.isFetchingNextPage} onMore={() => signals.fetchNextPage()} />
    {formOpen && <NewsSubmitForm initialKind={kind} onClose={() => setFormOpen(false)} onSent={() => signals.refetch()} />}
  </div>;
}