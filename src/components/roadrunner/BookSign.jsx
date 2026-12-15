import React from 'react';
import { Link } from 'react-router-dom';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE DOOR IS A SIGN ───────────────────────────────────────────────────────
// The way into the book was a red button, which is what every app has, and Brian asked
// the right question: can the way in be ours. A yard does not have buttons. It has a lit
// plate over a doorway, and the reason you can read it from the road is that it is gas in
// a tube behind glass. So the door is a plate: near-black ground, a hairline chrome edge,
// five marker lamps along the top lighting in turn, and the words in cream under a warm
// halo. It is still a link, it is still one tap, and it is the only thing on the page
// that glows — which is how a door is supposed to behave.
export default function BookSign() {
  const { t } = useRoadrunnerLanguage();
  return (
    <Link to="/AdminRoadrunnerInvoices" className="rr-sign">
      <span className="rr-sign-lamps" aria-hidden="true"><i /><i /><i /><i /><i /></span>
      <span className="rr-sign-word rrf-western">{t('open the book')}</span>
      <span className="rr-sign-arrow" aria-hidden="true">↗</span>
    </Link>
  );
}