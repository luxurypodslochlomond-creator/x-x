import React from 'react';
import SheetHead from '@/components/roadrunner/sheet/SheetHead';

// ── ONE HEAD, AND IT IS THE SHEET'S OWN HEAD ──────────────────────────────────
// Brian, 29 December: "why font in pages look differing pages and why balance and sizing
// wrong". He was right, and the fault was three titles in one product: the job sheet set
// its name huge and lowercase, the papers and the fleet set theirs small and uppercase in
// a condensed face, and the book introduced itself a third way. Three sizes, two faces,
// one product — which is exactly what a man sees as "not ours".
//
// So a working page is headed the way the job sheet is headed, because that is the page
// he works on: the door's own cut mark, the name of the work at one size on every glass,
// and one honest line under it. The tone prop is kept so no page has to change, but the
// ink is the record's own and the type is the product's, not a second voice's.
export default function RoadrunnerPageHead({ Mark, title, standfirst }) {
  return <SheetHead Mark={Mark} title={title} line={standfirst} />;
}