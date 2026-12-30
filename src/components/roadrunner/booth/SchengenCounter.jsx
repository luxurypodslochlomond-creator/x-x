import React, { useEffect, useMemo, useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, fieldPaper, label, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── NINETY DAYS IN A HUNDRED AND EIGHTY, COUNTED OFF THE PHONE ────────────────
// The one border question that costs a man his week is not a paper in the cab: it is whether
// he has any days left. Schengen counts days of presence in any rolling 180, both the day he
// went in and the day he came out, and the answer changes every single day he is away.
//
// So it is arithmetic, done here, from days he typed. No model, no lookup, no signal: the same
// rule the readings page keeps, for the same reason — a number that decides whether a man can
// work tomorrow must be one he can check with a pencil.
//
// What it does not do is said on the card rather than in a footnote: it counts the days you
// typed and nothing else. A residence permit, a visa, a national exemption or a bilateral
// agreement is not in this arithmetic, and a man who needs one of those needs it checked by
// somebody who can read it. It is a count, not an opinion.
const DAY = 86400000;
const WINDOW = 180;
const LIMIT = 90;
const KEY = 'roadrunner:schengen:v1';

const msOf = (iso) => {
  const [y, m, d] = String(iso || '').split('-').map(Number);
  if (!y || !m || !d) return null;
  return Date.UTC(y, m - 1, d);
};
const isoOf = (ms) => new Date(ms).toISOString().slice(0, 10);
const todayMs = () => {
  const now = new Date();
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
};

// Both ends of a stay are days of presence, which is the rule and not a rounding choice.
const daysIn = (stays, endMs) => {
  const from = endMs - (WINDOW - 1) * DAY;
  return stays.reduce((total, stay) => {
    const start = msOf(stay.in);
    if (start === null) return total;
    const finish = stay.out ? msOf(stay.out) : endMs;
    const low = Math.max(start, from);
    const high = Math.min(finish === null ? endMs : finish, endMs);
    if (high < low) return total;
    return total + Math.round((high - low) / DAY) + 1;
  }, 0);
};

const read = () => {
  try {
    const held = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(held) ? held : [];
  } catch {
    return [];
  }
};

export default function SchengenCounter() {
  const { t } = useRoadrunnerLanguage();
  const [stays, setStays] = useState([]);
  const [entry, setEntry] = useState('');
  const [exit, setExit] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => setStays(read()), []);

  const keep = (next) => {
    setStays(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* the count still shows for this session */ }
  };

  const today = todayMs();
  const used = useMemo(() => daysIn(stays, today), [stays, today]);
  const left = LIMIT - used;

  // The first day a new entry fits again: the earliest tomorrow on which the rolling window
  // holds fewer than ninety. This is the sentence a man actually needs — not "you are over",
  // but "you can go back on the fourteenth".
  const freeOn = useMemo(() => {
    if (left > 0) return null;
    for (let step = 1; step <= WINDOW + 1; step += 1) {
      const probe = today + step * DAY;
      if (daysIn(stays, probe) < LIMIT) return isoOf(probe);
    }
    return null;
  }, [stays, left, today]);

  // The same three inks the rails use: full is the prohibition red, running out is the ember,
  // days in hand are the green of a primary route.
  const tone = left <= 0 ? RR.signRed : left <= 10 ? RR.birdEmber : RR.signGreen;

  const add = () => {
    if (!entry) return;
    const next = [...stays, { id: `${Date.now()}`, in: entry, out: exit }].sort((a, b) => (a.in < b.in ? -1 : 1));
    keep(next);
    setEntry('');
    setExit('');
  };

  const drop = (id) => keep(stays.filter((stay) => stay.id !== id));

  return (
    <section style={{ marginTop: 26, borderTop: `1px solid ${RR.hair}`, paddingTop: 16 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10 }}>
        {/* The label takes the paper's ink rather than the cab's amber: on cream, amber is a
            colour you have to lean in for. */}
        <div style={{ ...label, color: RR.muted }}>{t('the ninety days')}</div>
        <button
          type="button"
          onClick={() => setOpen((held) => !held)}
          style={{
            background: 'transparent',
            border: 'none',
            padding: '2px 0',
            cursor: 'pointer',
            fontFamily: mono,
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: RR.birdEmber,
            textDecoration: 'underline',
          }}
        >
          {t(open ? 'done' : 'write the days in')}
        </button>
      </div>

      {/* The reading: days used out of ninety, and the one date that matters. */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
        <span style={{ fontFamily: condensed, fontSize: 34, fontWeight: 800, lineHeight: 1, color: tone }}>
          {Math.max(0, left)}
        </span>
        <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: RR.muted }}>
          {t('days left of ninety')}
        </span>
        <span style={{ flex: 1, minWidth: 120, textAlign: 'right', fontFamily: mono, fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: RR.muted }}>
          {t('{used} used in the last 180', { used })}
        </span>
      </div>

      {freeOn ? (
        <div style={{ marginTop: 8, fontSize: 13.5, lineHeight: 1.6, color: RR.ink }}>
          {t('Full. The next day that fits is {date}.', { date: freeOn })}
        </div>
      ) : null}

      {open ? (
        <div style={{ marginTop: 12 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <label style={{ flex: '1 1 130px', minWidth: 0 }}>
              <span style={{ ...label, color: RR.muted, display: 'block', marginBottom: 4 }}>{t('in')}</span>
              <input type="date" value={entry} onChange={(event) => setEntry(event.target.value)} style={fieldPaper} />
            </label>
            <label style={{ flex: '1 1 130px', minWidth: 0 }}>
              <span style={{ ...label, color: RR.muted, display: 'block', marginBottom: 4 }}>{t('out')}</span>
              <input type="date" value={exit} onChange={(event) => setExit(event.target.value)} style={fieldPaper} />
            </label>
            <button
              type="button"
              onClick={add}
              style={{
                flex: '0 0 auto',
                minHeight: 40,
                padding: '0 14px',
                background: RR.ink,
                color: RR.paper,
                border: 'none',
                borderRadius: 2,
                fontFamily: mono,
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              {t('stamp it')}
            </button>
          </div>

          <div style={{ marginTop: 6, fontFamily: mono, fontSize: 9, letterSpacing: '0.08em', color: RR.muted, lineHeight: 1.7 }}>
            {t('leave “out” empty while you are still there.')}
          </div>

          {stays.length ? (
            <div style={{ marginTop: 10, borderTop: `1px solid ${RR.hair}` }}>
              {stays.map((stay) => {
                const days = daysIn([stay], today);
                return (
                  <div
                    key={stay.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '7px 0',
                      borderBottom: `1px solid ${RR.hair}`,
                      fontFamily: mono,
                      fontSize: 11,
                      color: RR.ink,
                    }}
                  >
                    <span style={{ flex: 1, minWidth: 0 }}>
                      {stay.in}
                      <span style={{ color: RR.muted }}> → </span>
                      {stay.out || t('still there')}
                    </span>
                    <span style={{ color: RR.muted }}>{t('{days}d', { days })}</span>
                    <button
                      type="button"
                      onClick={() => drop(stay.id)}
                      aria-label={t('remove')}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        padding: '4px 2px',
                        cursor: 'pointer',
                        fontFamily: mono,
                        fontSize: 13,
                        lineHeight: 1,
                        color: RR.muted,
                      }}
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </div>
          ) : null}
        </div>
      ) : null}

      {/* The limit of the count, said where the count is. */}
      <div style={{ marginTop: 10, fontSize: 12, lineHeight: 1.6, color: RR.muted, maxWidth: '58ch' }}>
        {t('Counted from the days you typed, both ends of each stay. It is arithmetic, not advice: a residence permit, a visa, an exemption or an agreement with one country is not in this sum.')}
      </div>
    </section>
  );
}