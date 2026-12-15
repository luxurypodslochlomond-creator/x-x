import React, { useEffect, useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { X } from 'lucide-react';
import { RR } from './roadrunnerBrand';
import { condensed, mono } from './roadrunnerUi';
import { LoadMark } from './RoadrunnerMarks';
import SignButton from './SignButton';
import PapersReadSheet from './PapersReadSheet';
import downloadInvoicePdf from './downloadInvoicePdf';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { useSiteLanguage } from '@/components/shared/SiteLanguage';

// ── THE WHOLE PILE, READ ONCE ─────────────────────────────────────────────────
// "Ask about it" reads one paper, and one paper is never the question. The question is
// what the SET says: is the weight on the weighbridge ticket the weight that was priced,
// does the POD name the same date as the CMR, is there a signature anywhere on any of
// them. So this door hands over every paper on the ticket in one go and asks for the
// reading of them together — and then lets that reading become a document, because a
// reading that lives only in a panel on a phone is a reading nobody can send to anybody.
const buildPrompt = (documents, invoice, language) => {
  const list = documents.map((doc, index) => `${index + 1}. ${doc.name}`).join('\n');
  const which = invoice?.invoice_number ? `invoice ${invoice.invoice_number}` : 'an invoice';
  const who = invoice?.customer_name ? ` for ${invoice.customer_name}` : '';

  return `You are reading the paperwork attached to ${which}${who}, for a haulier who runs his invoices from the road. ${documents.length} paper${documents.length === 1 ? ' is' : 's are'} attached, in this order:

${list}

Read them all and write the reading of them together. Use these headings, in this order, and keep them:

WHAT EACH PAPER IS
One short line per paper, numbered to match the list above: what kind of paper it is, its date, who it is between, and its own reference number (job, load, POD, CMR, consignment or weighbridge ticket number) exactly as printed.

THE FIGURES ON THEM
The numbers the papers actually carry — weights, tonnages, quantities, pallets, rates, totals — each one named with the paper it came from. Only numbers that are printed on a paper. Nothing calculated.

WHAT THE SET DOES NOT SETTLE
Anything that stops the paperwork answering a question: a paper that is unreadable, sideways or cropped, a signature missing, a date or weight that disagrees between two papers, a reference that does not match another paper. Say which paper and what is wrong. If the set is complete and consistent, say that in one line.

IN PLAIN WORDS
Three or four sentences a haulier could read at a gate: what these papers prove, and the one thing he should sort out before this ticket goes out.

The interface language is ${language}. Write in that language unless a paper is in another one. Keep every reference number, registration, name and figure exactly as printed.

Rules, and they matter more than being helpful:
- Never guess a figure, a date, a name or a reference. If it is not legible, say it is not there.
- Never invent a paper that was not attached, and never describe one paper as another.
- If a paper is not the kind of document the list implies, say so in one line.
- Do not summarise away a discrepancy: a disagreement between two papers is the most useful thing you can find.`;
};

export default function PapersRead({ documents, invoice, onNotes, onClose }) {
  const { t } = useRoadrunnerLanguage();
  const { chosen } = useSiteLanguage();
  const [reading, setReading] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [kept, setKept] = useState(false);
  const [saving, setSaving] = useState(false);
  const sheetRef = useRef(null);
  const boxRef = useRef(null);
  const started = useRef(false);
  const papers = documents || [];

  const read = async () => {
    if (!papers.length || busy) return;
    setBusy(true);
    setError('');
    setReading('');
    setKept(false);
    try {
      const reply = await base44.integrations.Core.InvokeLLM({
        prompt: buildPrompt(papers, invoice, chosen),
        file_urls: papers.map((doc) => doc.file_uri),
      });
      const said = typeof reply === 'string' ? reply : String(reply ?? '');
      if (!said.trim()) throw new Error('empty');
      setReading(said.trim());
    } catch (e) {
      setError('Nothing came back from that one. Try it again.');
    } finally {
      setBusy(false);
    }
  };

  // It reads as soon as it is opened. A door that opens onto another button is the thing
  // that made this feel dead in the first place.
  useEffect(() => {
    // Once, and only once: a double-mount must not read the same pile twice and charge
    // for it twice.
    if (started.current) return;
    started.current = true;
    read();
    // The door sits above the pile, so the panel it opens lands below it — bring it into
    // view rather than leaving a man looking at four dockets and no answer.
    boxRef.current?.scrollIntoView({ block: 'nearest' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const keep = () => {
    if (!reading || !onNotes) return;
    const stamp = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    // ── IT SAYS WHO WROTE IT ──
    // This reading is a machine's, and it goes on a document a man gets paid against. So it
    // carries that on its own first line: not in small print, not in a footnote, but where
    // the customer reading the invoice will see it. If it turns out to be wrong, the fault
    // is visible on the paper rather than buried in it.
    const line = `${t('read by machine from the papers on {date} — check it against the paper', { date: stamp })}:\n${reading}`;
    const existing = String(invoice?.notes || '').trim();
    onNotes(existing ? `${existing}\n\n${line}` : line);
    setKept(true);
  };

  const sheet = async () => {
    if (!reading) return;
    setSaving(true);
    try {
      const name = String(invoice?.invoice_number || 'ticket').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      await downloadInvoicePdf(sheetRef.current, `papers-${name}.pdf`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      ref={boxRef}
      style={{
        background: RR.bone,
        color: RR.ink,
        borderRadius: 3,
        borderLeft: `3px solid ${RR.signRed}`,
        boxShadow: '0 1px 0 rgba(0,0,0,0.45), 0 8px 18px rgba(0,0,0,0.35)',
        padding: '11px 11px 12px',
        marginTop: 8,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 9 }}>
        <span style={{ flex: 1, minWidth: 0, fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.signRed, fontWeight: 700 }}>
          {papers.length === 1 ? t('this paper, read') : t('all {n} papers, read together', { n: papers.length })}
        </span>
        <button
          type="button"
          onClick={onClose}
          title={t('Close')}
          aria-label={t('Close')}
          style={{ background: 'transparent', border: 'none', padding: 2, lineHeight: 0, cursor: 'pointer', color: RR.muted }}
        >
          <X size={14} />
        </button>
      </div>

      {busy ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontFamily: mono, fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: RR.muted }}>
          <LoadMark size={13} tone={RR.muted} /> {t('reading all of them…')}
        </div>
      ) : null}

      {error ? (
        <div style={{ fontSize: 12.5, color: RR.signRed, fontFamily: condensed }}>
          {t(error)}
          <div style={{ marginTop: 8 }}>
            <SignButton size="sm" tone="plate" onClick={read}>{t('read them again')}</SignButton>
          </div>
        </div>
      ) : null}

      {reading ? (
        <>
          <div style={{ fontFamily: condensed, fontSize: 14, lineHeight: 1.55, color: RR.ink, whiteSpace: 'pre-wrap', maxHeight: 340, overflowY: 'auto' }}>
            {reading}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginTop: 12, paddingTop: 10, borderTop: '1px solid rgba(26,22,18,0.15)' }}>
            <SignButton size="sm" tone="plate" onClick={keep} disabled={kept}>
              {kept ? t('on the ticket') : t('put it on the ticket')}
            </SignButton>
            <SignButton size="sm" tone="lit" onClick={sheet} disabled={saving}>
              {saving ? t('making it…') : t('make a sheet of it')}
            </SignButton>
            <SignButton size="sm" tone="quiet" onClick={read} disabled={busy}>
              {t('read them again')}
            </SignButton>
          </div>
        </>
      ) : null}

      {reading ? (
        <div aria-hidden style={{ position: 'fixed', left: -12000, top: 0, pointerEvents: 'none' }}>
          <PapersReadSheet invoice={invoice} documents={papers} reading={reading} sheetRef={sheetRef} />
        </div>
      ) : null}
    </div>
  );
}