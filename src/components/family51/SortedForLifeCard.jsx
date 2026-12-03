import React from 'react';
import { motion } from 'framer-motion';

// ── THIS CARD USED TO ASK FOR MONEY ─────────────────────────────────────────
// It was a £9.99 "for life" checkout, shown to anyone who had not paid. Brian,
// 3 December: free forever, zero extraction, end of story. So the card keeps its
// place in the page and loses its price, its payment button and its pitch — it is
// now the plain statement of what SORTED is, with nothing to buy and no card to enter.
export default function SortedForLifeCard({ compact = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: compact ? 0 : 0.3 }}
      style={{
        padding: compact ? '24px 20px' : '28px 24px',
        border: '2px solid rgba(217,119,6,0.45)',
        borderRadius: 20,
        background: 'linear-gradient(150deg, rgba(217,119,6,0.06) 0%, rgba(217,119,6,0.02) 100%)',
        boxShadow: '0 4px 20px rgba(217,119,6,0.06)',
      }}
    >
      <div style={{ marginBottom: 20 }}>
        <p style={{ fontSize: 9, fontWeight: 800, letterSpacing: '0.2em', color: '#d97706', margin: '0 0 10px' }}>
          FREE · NOTHING TO BUY · NO CARD
        </p>
        <p style={{ fontSize: 24, fontWeight: 900, color: '#1a1208', letterSpacing: '-0.025em', margin: '0 0 8px', lineHeight: 1.1 }}>
          Every letter.<br />Every reply.<br />Free, always.
        </p>
        <p style={{ fontSize: 14, color: 'rgba(26,18,8,0.55)', margin: 0, lineHeight: 1.5 }}>
          No subscription, no contract, no catch — and nothing held back to make the free part look generous.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[
          { bold: 'Unlimited decodes', rest: 'paste, type, or snap a photo' },
          { bold: 'We write your reply', rest: 'professional, assertive, right tone' },
          { bold: 'Dispute plans', rest: 'when things go further' },
          { bold: 'Your cases stay yours', rest: 'saved privately on your device' },
          { bold: 'Free forever', rest: 'no payment, no upsell, no account' },
        ].map(({ bold, rest }, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <div style={{
              width: 20, height: 20, borderRadius: '50%',
              background: 'rgba(217,119,6,0.12)', border: '1.5px solid rgba(217,119,6,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1,
            }}>
              <svg width="10" height="10" viewBox="0 0 9 9" fill="none">
                <path d="M1.5 4.5L3.5 6.5L7.5 2.5" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span style={{ fontSize: 13, color: 'rgba(26,18,8,0.72)', lineHeight: 1.5 }}>
              <strong style={{ color: '#1a1208', fontWeight: 700 }}>{bold}</strong> — {rest}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}