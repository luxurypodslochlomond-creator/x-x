import React, { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import RoadrunnerPageHead from '@/components/roadrunner/RoadrunnerPageHead';
import SignButton from '@/components/roadrunner/SignButton';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { GateMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { book } from '@/components/roadrunner/bookStore';
import VehicleLamp from '@/components/roadrunner/trucks/VehicleLamp';
import VehicleSheet from '@/components/roadrunner/trucks/VehicleSheet';
import { dayWords, lampFor, sortedByWorst, worstLamp, worstLine } from '@/components/roadrunner/trucks/vehicleLamps';

// ── THE YARD ─────────────────────────────────────────────────────────────────
// James's third note, 15 December, was the only one of his five that is not about a load:
// tachograph records, truck maintenance, trailer maintenance, compliance documents. He is the
// man who owns the trucks and has done it for twenty years, and he called the whole note the
// chassis — everything else grows from it. He is right, and the reason is simple: a job that
// goes wrong costs a morning, and a wagon that goes wrong costs the licence.
//
// So this page is the motors themselves, worst first. Not a fleet dashboard and not a chart:
// one row per wagon, the nearest date that matters under its name, and a lamp. Tap a row and it
// is the wagon's own page.
//
// ── WHAT IS NOT HERE, ON PURPOSE ─────────────────────────────────────────────
// No intervals. The book does not know whether his undertaking says four weeks or six, and it
// will not guess at the number that decides whether he keeps his licence. He types the date and
// the book counts the days.
//
// No tachograph reading either. A tachograph is a sealed instrument with its own card and its
// own download tool; nothing in a browser can read one, and a page that pretended to would be
// worse than no page. What a man can do here is keep the dates that say a calibration is due.
// If he wants the downloads themselves kept, that is a different build and a real decision about
// where the files live — not something to fake with a green tick.
export default function RoadrunnerTrucks() {
  const { t } = useRoadrunnerLanguage();
  const narrow = useNarrow(760);
  const [vehicles, setVehicles] = useState([]);
  const [draft, setDraft] = useState(null);

  const load = () => setVehicles(book.RoadrunnerVehicle.list({ sort: 'reg' }));

  useEffect(() => {
    load();
  }, []);

  const add = (kind) => {
    const record = book.RoadrunnerVehicle.create({ reg: '', kind, make: '', notes: '', lines: [] });
    load();
    setDraft(record);
  };

  const save = (next) => {
    book.RoadrunnerVehicle.update(next.id, next);
    load();
  };

  const remove = () => {
    if (!draft?.id) return;
    book.RoadrunnerVehicle.delete(draft.id);
    setDraft(null);
    load();
  };

  const shown = sortedByWorst(vehicles);

  return (
    <div style={{ padding: narrow ? '20px 16px 28px' : '26px 18px 44px', color: RR.ink }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <RoadrunnerPageHead
          tone="paper"
          Mark={GateMark}
          title="the wagon"
          standfirst="Every date that keeps a motor legal and earning — the test, the inspection, the calibration — with a lamp that goes amber at a month and red at a fortnight."
        />

        {draft ? (
          <VehicleSheet
            key={draft.id}
            vehicle={draft}
            onSave={save}
            onBack={() => setDraft(null)}
            onDelete={remove}
          />
        ) : shown.length === 0 ? (
          <>
            <div style={{ fontFamily: condensed, fontSize: narrow ? 23 : 20, fontWeight: 800, lineHeight: 1.25, letterSpacing: '-0.01em', maxWidth: '24ch' }}>
              {t('no wagons on the book yet')}
            </div>
            <div style={{ fontSize: 14, lineHeight: 1.65, color: 'rgba(18,19,15,0.7)', marginTop: 9, maxWidth: '38ch' }}>
              {t('put a motor on and give it its first date. the lamp does the rest, and nothing is ever sent anywhere.')}
            </div>
            <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <SignButton tone="paperLit" onClick={() => add('unit')}>
                {t('+ a unit')}
              </SignButton>
              <SignButton tone="paper" onClick={() => add('trailer')}>
                {t('+ a trailer')}
              </SignButton>
            </div>
          </>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8C5A1E', flex: 1 }}>
                {t('the motors')}
              </span>
              <SignButton size="sm" tone="paper" onClick={() => add('trailer')}>
                {t('+ trailer')}
              </SignButton>
              <SignButton size="sm" tone="paperLit" onClick={() => add('unit')}>
                {t('+ unit')}
              </SignButton>
            </div>

            <div style={{ borderTop: '1px solid rgba(18,19,15,0.12)' }}>
              {shown.map((vehicle) => {
                const near = worstLine(vehicle.lines || []);
                const { days } = lampFor(near?.due_on);
                return (
                  <button
                    key={vehicle.id}
                    type="button"
                    onClick={() => setDraft(vehicle)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      width: '100%',
                      padding: '13px 2px',
                      background: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid rgba(18,19,15,0.10)',
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <VehicleLamp state={worstLamp(vehicle.lines || [])} size={14} />
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span
                        style={{
                          display: 'block',
                          fontFamily: condensed,
                          fontSize: 19,
                          fontWeight: 800,
                          letterSpacing: '0.05em',
                          textTransform: 'uppercase',
                          color: RR.ink,
                          lineHeight: 1.15,
                        }}
                      >
                        {vehicle.reg || t('a wagon with no plate')}
                      </span>
                      <span
                        style={{
                          display: 'block',
                          fontFamily: mono,
                          fontSize: 9.5,
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          color: 'rgba(18,19,15,0.55)',
                          marginTop: 5,
                        }}
                      >
                        {vehicle.kind === 'trailer' ? t('trailer') : t('unit')}
                        {vehicle.make ? ` · ${vehicle.make}` : ''}
                        {near ? ` · ${t(near.label)} ${near.due_on ? dayWords(days) : t('no date set')}` : ` · ${t('no dates on it yet')}`}
                      </span>
                    </span>
                    <ChevronRight size={17} color="rgba(18,19,15,0.32)" />
                  </button>
                );
              })}
            </div>

            <p style={{ margin: '18px 0 0', fontSize: 13.5, lineHeight: 1.7, color: 'rgba(18,19,15,0.62)', maxWidth: '48ch' }}>
              {t('the book keeps the dates you give it and never invents an interval — your own undertaking and your maintenance provider decide those. it also cannot read a tachograph: what goes here is the calibration date, not the card.')}
            </p>
          </>
        )}
      </div>
    </div>
  );
}