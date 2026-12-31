import React from 'react';
import { Link } from 'react-router-dom';
import RoadrunnerBadge from './RoadrunnerBadge';
import RoadrunnerWordmark from './RoadrunnerWordmark';
import RoadSign from './RoadSign';
import { ArchiveMark, PaperMark, TicketMark } from './RoadrunnerMarks';
// The tongue door carries the whole list of the world's tongues, the place search and the
// drawn panel — a lot of code to hang on a masthead that is otherwise a badge and two signs.
// It was making the book slow to come up on a phone, so the door is fetched once the page is
// already standing and the panel only when somebody actually taps it.
const LanguageButton = React.lazy(() => import('@/components/shared/LanguageButton'));
import useTruckHorn from '@/hooks/useTruckHorn';
import { RR } from './roadrunnerBrand';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE NAME IS THE FRONT OF THE YARD, THE PLATE IS THE BOOK ──────────────────
// /roadrunner is the public front now, so the badge and the drawn name take you there —
// that is what a name over a gate does. "the book" has to point at the book itself,
// otherwise the one plate a haulier taps to get back to his own invoices would take him
// out to the street.
const items = [
  // One room, one name. This said "the book" while the rail said "invoices" for the same
  // address, which reads as two different places — and "it doesn't feel like one app" is a
  // complaint Brian has made twice. "The book" stays in the copy, where it means the whole
  // thing; on a door, the word is what a man is going there to do.
  { key: 'book', label: 'invoices', to: '/roadrunner/book', Mark: TicketMark },
  // What the book keeps, kept somewhere you can go and look at it. A haulier's papers are
  // not a by-product of the job, they are the job: the POD is what gets him paid and the
  // CMR is what gets him through the border. So the record has its own drawer.
  { key: 'archive', label: 'the archive', to: '/RoadrunnerArchive', Mark: ArchiveMark },
  // "the conditions" — because that is what a haulier calls them: the conditions of
  // carriage. It is a nod rather than a joke, which is the only kind of trucking language
  // that does not sound daft coming out of a screen at a lay-by.
  { key: 'rules', label: 'the conditions', to: '/RoadrunnerTerms', Mark: PaperMark },
];

// ── THE GANTRY ────────────────────────────────────────────────────────────────
// The sign is lit, the plate you are standing at is the green one, and the edge of the
// whole thing is a tube you can see burning.
//
// Three faults fixed here, all found by using it on a phone:
//
// 1. THE NAME WAS NOT A DOOR. Brian, on the rules page: "can't click logo to go back."
//    The badge was a horn button and the wordmark was dead text, so the one thing every
//    hand reaches for did nothing. The whole lockup is now the way home. The horn has not
//    gone — it lives on the tube under the gantry, which is the part that looks like it
//    would make a noise anyway.
// 2. THERE WAS NO TONGUE. Every other surface on the platform has the record's own door
//    and this one had nothing, so a haulier who reads Welsh, Polish or Punjabi had no way
//    of saying so. It is on the rail now, in the record's own mark.
// 3. THE WAY OUT WAS PLAIN TEXT. "UF51" in grey monospace at the top right read like a
//    caption, not a door. It is an information plate now — black on white, the sign a
//    road actually uses to send you somewhere else.
//
// On a handset the gantry is two storeys: the name, the tongue and the way out on the
// top, and the two destinations on a full-width rail underneath where a thumb can reach
// them. Nothing is shrunk to the point of being unreadable, and nothing wraps.
export default function RoadrunnerMasthead({ current, narrow }) {
  const honk = useTruckHorn();
  const { t } = useRoadrunnerLanguage();

  const rail = (full) => (
    <nav style={{ display: 'flex', gap: 6, flex: full ? 1 : undefined }}>
      {items.map(({ key, label, to, Mark }) => {
        const active = current === key;
        return (
          <Link key={key} to={to} style={{ textDecoration: 'none', display: 'inline-flex', flex: full ? 1 : undefined }}>
            <RoadSign
              tone={active ? 'primary' : 'dark'}
              lit={active}
              size={narrow ? 'sm' : 'md'}
              style={full ? { width: '100%', justifyContent: 'center', padding: '9px 7px', whiteSpace: 'normal', textAlign: 'center', lineHeight: 1.2 } : undefined}
            >
              {!narrow ? <Mark size={13} tone={active ? RR.signWhite : RR.amberDim} /> : null}
              {t(label)}
            </RoadSign>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        // A blurred backdrop on a sticky bar is the single most expensive thing you can
        // put on a phone: every scrolled pixel is re-blurred, and the whole page feels
        // like it is dragging. It is a solid bar on a handset instead, which nobody can
        // tell apart from the blur because the bar is already 94% solid.
        background: narrow ? RR.cab : 'rgba(11,12,14,0.94)',
        backdropFilter: narrow ? undefined : 'blur(12px)',
      }}
    >
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: narrow ? '6px 12px 7px' : '10px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: narrow ? 8 : 14 }}>
          {/* the name is the door home */}
          <Link
            to="/roadrunner"
            aria-label={t('the book')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: narrow ? 9 : 12,
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            <RoadrunnerBadge size={narrow ? 23 : 30} />
            <RoadrunnerWordmark size={narrow ? 11 : 15} />
          </Link>

          <div style={{ flex: 1, minWidth: 6 }} />

          {!narrow ? rail(false) : null}

          <div style={{ display: 'flex', alignItems: 'center', gap: narrow ? 6 : 10, flexShrink: 0 }}>
            <React.Suspense
              fallback={<span style={{ display: 'inline-block', width: narrow ? 18 : 20, height: narrow ? 18 : 20 }} />}
            >
              <LanguageButton tone="dark" size={narrow ? 18 : 20} />
            </React.Suspense>
            <Link to="/" title={t('Back to UF51')} style={{ textDecoration: 'none', display: 'inline-flex' }}>
              <RoadSign tone="info" size="sm">
                UF51
              </RoadSign>
            </Link>
          </div>
        </div>

        {narrow ? <div style={{ marginTop: 6 }}>{rail(true)}</div> : null}
      </div>

      {/* the tube under the gantry — the sign is on, and the edge of it gives a honk */}
      <div
        onClick={honk}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            honk();
          }
        }}
        title={t('Give it a honk')}
        aria-label={t('Honk the horn')}
        style={{ height: 6, display: 'flex', alignItems: 'flex-end', cursor: 'pointer' }}
      >
        <div
          style={{
            height: 1,
            width: '100%',
            background: RR.neon,
            opacity: 0.9,
            boxShadow: `0 0 7px ${RR.glow}, 0 0 20px ${RR.glowWide}`,
          }}
        />
      </div>
    </div>
  );
}