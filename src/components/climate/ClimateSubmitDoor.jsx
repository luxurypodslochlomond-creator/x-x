import React, { lazy, Suspense } from 'react';
import ContributionLoading from '@/components/climate/submit/ContributionLoading';

const ClimateSubmitForm = lazy(() => import('@/components/climate/ClimateSubmitForm'));

// Reading the record does not need the submission editor until its door is opened.
export default function ClimateSubmitDoor(props) {
  return (
    <Suspense fallback={<ContributionLoading {...props} />}>
      <ClimateSubmitForm {...props} />
    </Suspense>
  );
}