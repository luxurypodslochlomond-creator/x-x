import React, { lazy, Suspense } from 'react';
import ContributionLoading from '@/components/climate/submit/ContributionLoading';

const NewsSubmitForm = lazy(() => import('@/components/climate/NewsSubmitForm'));

export default function NewsSubmitDoor(props) {
  return (
    <Suspense fallback={<ContributionLoading {...props} wire />}>
      <NewsSubmitForm {...props} />
    </Suspense>
  );
}