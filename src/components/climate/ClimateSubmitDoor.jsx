import React, { lazy, Suspense } from 'react';
import ContributionLoading from '@/components/climate/submit/ContributionLoading';

const loadForm = () => import('@/components/climate/ClimateSubmitForm');
const ClimateSubmitForm = lazy(loadForm);

// ── THE DOOR IS WARM BEFORE IT IS TOUCHED ───────────────────────────────────────
// Brian, 10 December: "I clicked it and it was stuck a bit… then this came." He was
// describing something real and it was not the sheet's design: the editor is a separate
// bundle, and it was only fetched at the moment of the tap. So the record sat still for a
// beat and then a whole screen arrived at once — the worst possible first impression, and
// nothing to do with the words on it.
//
// The bundle is fetched while the page is being read now. A tap opens on the question.
export function prefetchSubmitForm() {
  loadForm().catch(() => {});
}

// Reading the record does not need the submission editor until its door is opened.
export default function ClimateSubmitDoor(props) {
  return (
    <Suspense fallback={<ContributionLoading {...props} />}>
      <ClimateSubmitForm {...props} />
    </Suspense>
  );
}