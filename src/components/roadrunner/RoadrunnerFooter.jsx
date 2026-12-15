import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { mono } from '@/components/roadrunner/roadrunnerUi';

// ── THE FOOT IS NOT A MENU, ON THE BOOK'S PAGES EITHER ────────────────────────
// Brian, 15 December: "everything needed instead of going to footer — footer should just
// say COOLASFUCK COWBOY PRODUCTION™ or copyright". Every door the book needs is on the
// masthead above; a foot that repeated them was a second navigation nobody reads, and it
// still carried the oldest copy on the product ("roadrunner · haulage invoicing"). So this
// is the same one line the yard's foot carries, in the cab's own colours.
export default function RoadrunnerFooter({ narrow }) {
  return (
    <div style={{ borderTop: `1px solid ${RR.steel}`, paddingBottom: narrow ? 74 : 0 }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: narrow ? '16px 13px 22px' : '20px 18px 32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: RR.amberDim }}>
          © Coolasfuck Cowboy Production™
        </span>
      </div>
    </div>
  );
}