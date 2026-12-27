import React, { useEffect, useRef, useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono, label } from './roadrunnerUi';
import { money } from './invoiceTotals';
import { customerTotals } from './customerTotals';
import StatementSheet from './StatementSheet';
import downloadInvoicePdf from './downloadInvoicePdf';
import SignButton from './SignButton';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE DESK THE STATEMENT IS WRITTEN AT ──────────────────────────────────────
// One line per customer: who owes, how much of it is late, and one plate that opens the
// sheet. Nothing else on it — a man checking his money wants three numbers and a door,
// not a table of every ticket he has ever written.
//
// The sheet itself is printed off-screen at its real size and captured from there, so the
// PDF is the document and not a photograph of a phone. The copy on the screen is only a
// preview, and it is scaled to whatever glass it is being read on.
export default function StatementDesk({ invoices, narrow }) {
  const { t } = useRoadrunnerLanguage();
  const customers = customerTotals(invoices);
  const [openName, setOpenName] = useState(null);
  const [fit, setFit] = useState({ scale: 1, height: 0 });
  const [busy, setBusy] = useState(false);
  const sheetRef = useRef(null);
  const wrapRef = useRef(null);

  const openCustomer = customers.find((held) => held.name === openName) || null;

  useEffect(() => {
    if (!openName) return;
    const measure = () => {
      const el = sheetRef.current;
      if (!el) return;
      // ── MEASURE THE BOX, NOT THE WINDOW ────────────────────────────────────────
      // Brian, 15 December: "I can't see some of table on mobile". He could not, and this
      // was why. The sheet is 820 wide and has to be, because that is what gets made into
      // the PDF. The preview was scaled against the window, but the sheet does not sit in
      // the window: it sits inside this overlay's padding and inside the book's, so the
      // width it was given was always a little more generous than the room it had — and the
      // right-hand column, which is the money, ran off the edge and was clipped away.
      // So it is measured against the box it is actually in. Nothing wider than that box is
      // ever drawn, at any width of glass.
      const room = wrapRef.current?.clientWidth || window.innerWidth - 26;
      const scale = Math.min(1, room / 820);
      setFit({ scale, height: el.scrollHeight * scale });
    };
    const id = setTimeout(measure, 40);
    const observer = new ResizeObserver(measure);
    if (wrapRef.current) observer.observe(wrapRef.current);
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(id);
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [openName]);

  const download = async () => {
    if (!openCustomer) return;
    setBusy(true);
    try {
      const name = openCustomer.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      await downloadInvoicePdf(sheetRef.current, `statement-${name || 'account'}.pdf`);
    } finally {
      setBusy(false);
    }
  };

  if (!customers.length) return null;

  return (
    <div style={{ marginTop: narrow ? 26 : 34, borderTop: `1px solid ${RR.steel}`, paddingTop: 18 }}>
      <div style={{ ...label, marginBottom: 4 }}>{t('what each customer owes')}</div>
      <div style={{ fontSize: 13, lineHeight: 1.6, color: RR.dim, maxWidth: '52ch', marginBottom: 16 }}>
        {t('One sheet per customer: every ticket, what is paid, what is late. Print it, or send it on.')}
      </div>

      <div>
        {customers.map((held) => (
          <div
            key={held.name}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: narrow ? 8 : 14,
              padding: narrow ? '12px 0' : '13px 0',
              borderTop: `1px solid ${RR.steel}`,
            }}
          >
            <div style={{ flex: '1 1 160px', minWidth: 0 }}>
              <div style={{ fontSize: narrow ? 15 : 14.5, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {held.name}
              </div>
              <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.05em', color: RR.faint, marginTop: 4 }}>
                {t(held.invoices.length === 1 ? '1 ticket' : '{n} tickets', { n: held.invoices.length })}
                {held.drafts.length ? ` · ${t('{n} draft', { n: held.drafts.length })}` : ''}
              </div>
            </div>

            <div style={{ textAlign: 'right', marginLeft: 'auto' }}>
              <div style={{ fontFamily: mono, fontSize: narrow ? 16 : 15, fontWeight: 800, letterSpacing: '-0.02em', color: held.outstanding > 0 ? RR.amber : RR.dim }}>
                {money(held.outstanding)}
              </div>
              <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: held.overdue > 0 ? RR.signRed : RR.faint, marginTop: 3 }}>
                {held.overdue > 0 ? t('{amount} late', { amount: money(held.overdue) }) : t('nothing late')}
              </div>
            </div>

            <SignButton size="sm" tone="plate" onClick={() => setOpenName(held.name)}>
              {t('the sheet')}
            </SignButton>
          </div>
        ))}
      </div>

      {/* The document itself, off-screen and at its true size. This is what the PDF is
          taken from, so the sheet a customer receives is the sheet and not a phone photo
          of one. It is rendered only while a customer's sheet is open. */}
      {openCustomer ? (
        <div aria-hidden style={{ position: 'fixed', left: -12000, top: 0, pointerEvents: 'none' }}>
          <StatementSheet customer={openCustomer} sheetRef={sheetRef} />
        </div>
      ) : null}

      {openCustomer ? (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 60,
            background: RR.slate,
            overflowY: 'auto',
            padding: 'max(10px, env(safe-area-inset-top)) 10px 24px',
          }}
        >
          <div ref={wrapRef} style={{ maxWidth: 860, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 2px 12px', flexWrap: 'wrap' }}>
              <span style={{ fontFamily: condensed, fontSize: 15, fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: RR.bone, flex: '1 1 140px', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {openCustomer.name}
              </span>
              <SignButton size="sm" tone="lit" disabled={busy} onClick={download}>
                {busy ? t('making it…') : t('Download PDF')}
              </SignButton>
              <SignButton size="sm" tone="quiet" onClick={() => setOpenName(null)}>
                {t('Close')}
              </SignButton>
            </div>

            <div style={{ height: fit.height || undefined, overflow: 'hidden', borderRadius: 2 }}>
              <div style={{ transform: `scale(${fit.scale})`, transformOrigin: 'top left', width: 820 }}>
                <StatementSheet customer={openCustomer} />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}