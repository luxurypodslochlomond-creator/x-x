import React, { useEffect, useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { X } from 'lucide-react';
import { RR } from './roadrunnerBrand';
import { condensed, mono } from './roadrunnerUi';
import { LoadMark } from './RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { useSiteLanguage } from '@/components/shared/SiteLanguage';

// ── ASK ABOUT THIS PAPER ──────────────────────────────────────────────────────
// A driver at a gate is holding a weighbridge ticket and does not know whether the tonnage
// on it matches the load he priced. He should not have to ring the office to find out, and
// he should not have to retype what is already on the paper in front of him.
//
// So the paper itself is the question. The document is handed over whole — it is his own
// paper, on his own invoice — and the answer is written to be checkable rather than
// confident: if a figure is not on the sheet, the answer says it is not there. That is the
// only kind of help worth having on a document somebody gets paid against.
const ASKS = [
  'What does this paper actually say?',
  'Is anything missing off it?',
  'Read me the dates and the figures',
];

const buildPrompt = (question, doc, invoice, language) => {
  const which = invoice?.invoice_number ? `invoice ${invoice.invoice_number}` : 'an invoice';
  const who = invoice?.customer_name ? ` for ${invoice.customer_name}` : '';
  return `You are helping a haulier who runs his invoices from the road. He has attached one paper to ${which}${who}: "${doc?.name || 'a document'}".

Read the attached document and answer his question in plain, clear language. Be short and specific — two or three sentences, unless he asks for a list.

The selected interface language is ${language}. Answer in that language unless the question explicitly requests another language. Keep document names, quoted references and figures exactly as printed.

Rules, and they matter more than being helpful:
- Never guess a figure. If a number, date, name or reference is not legible on the paper, say plainly that it is not there.
- Never invent a customer, a date, a total or a registration to fill a gap.
- If the paper is unreadable, sideways, or not the kind of document he thinks it is, say so in one line.
- He is checking whether the paperwork matches the load, so quote what the paper actually says rather than summarising it away.

His question: ${question}`;
};

export default function PaperHelp({ doc, invoice, onClose }) {
  const { t } = useRoadrunnerLanguage();
  const { chosen } = useSiteLanguage();
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const boxRef = useRef(null);

  // The panel opens underneath the docket, which on a phone is below the fold — so the tap
  // used to land a man at the bottom of the page with nothing to see but a stray bar. It
  // brings itself into view now, which is the whole of why it felt dead.
  useEffect(() => {
    boxRef.current?.scrollIntoView({ block: 'nearest' });
  }, []);

  const ask = async (text) => {
    const said = (text ?? question).trim();
    if (!said || busy) return;
    setBusy(true);
    setError('');
    setAnswer('');
    try {
      const reply = await base44.integrations.Core.InvokeLLM({
        prompt: buildPrompt(said, doc, invoice, chosen),
        file_urls: [doc.file_uri],
      });
      setAnswer(typeof reply === 'string' ? reply : String(reply ?? ''));
    } catch (e) {
      setError('Nothing came back from that one. Try it again.');
    } finally {
      setBusy(false);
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
        <span
          style={{
            flex: 1,
            minWidth: 0,
            fontFamily: mono,
            fontSize: 9,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: RR.signRed,
            fontWeight: 700,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {t('ask about {name}', { name: doc?.name || t('this paper') })}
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

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 9 }}>
        {ASKS.map((line) => (
          <button
            key={line}
            type="button"
            onClick={() => ask(t(line))}
            disabled={busy}
            style={{
              background: 'transparent',
              border: `1px solid rgba(26,22,18,0.22)`,
              borderRadius: 2,
              padding: '5px 8px',
              fontFamily: condensed,
              fontSize: 12,
              color: RR.ink,
              cursor: busy ? 'default' : 'pointer',
              opacity: busy ? 0.45 : 1,
            }}
          >
            {t(line)}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 6 }}>
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') ask();
          }}
          placeholder={t('or ask it your own way…')}
          style={{
            flex: 1,
            minWidth: 0,
            background: '#FFFFFF',
            border: '1px solid rgba(26,22,18,0.22)',
            borderRadius: 2,
            padding: '9px 10px',
            fontFamily: condensed,
            fontSize: 14,
            color: RR.ink,
            outline: 'none',
          }}
        />
        <button
          type="button"
          onClick={() => ask()}
          disabled={busy || !question.trim()}
          style={{
            background: question.trim() && !busy ? RR.ink : 'rgba(26,22,18,0.25)',
            color: RR.bone,
            border: 'none',
            borderRadius: 2,
            padding: '0 14px',
            fontFamily: mono,
            fontSize: 10,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            fontWeight: 700,
            cursor: question.trim() && !busy ? 'pointer' : 'default',
          }}
        >
          {t('ask')}
        </button>
      </div>

      {busy ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 10, fontFamily: mono, fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: RR.muted }}>
          <LoadMark size={13} tone={RR.muted} /> {t('reading the paper…')}
        </div>
      ) : null}

      {error ? (
        <div style={{ marginTop: 10, fontSize: 12.5, color: RR.signRed, fontFamily: condensed }}>{t(error)}</div>
      ) : null}

      {answer ? (
        <div
          style={{
            marginTop: 10,
            paddingTop: 10,
            borderTop: '1px solid rgba(26,22,18,0.15)',
            fontFamily: condensed,
            fontSize: 14,
            lineHeight: 1.5,
            color: RR.ink,
            whiteSpace: 'pre-wrap',
          }}
        >
          {answer}
        </div>
      ) : null}
    </div>
  );
}