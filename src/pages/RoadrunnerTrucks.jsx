import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import FleetJobs from '@/components/roadrunner/fleet/FleetJobs';
import RoadrunnerPageHead from '@/components/roadrunner/RoadrunnerPageHead';
import useNarrow from '@/components/roadrunner/useNarrow';
import useBookSignal from '@/components/roadrunner/useBookSignal';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { GateMark, WayMark } from '@/components/roadrunner/RoadrunnerMarks';
import QuickWagon from '@/components/roadrunner/trucks/QuickWagon';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { book } from '@/components/roadrunner/bookStore';
import VehicleLamp from '@/components/roadrunner/trucks/VehicleLamp';
import VehicleSheet from '@/components/roadrunner/trucks/VehicleSheet';
import { checkedToday, latestCheck, timeWords } from '@/components/roadrunner/trucks/checks';
import { defectStanding, openDefects } from '@/components/roadrunner/trucks/defects';
import { dayWords, driverHeld, drivenWords, lampFor, pairedWords, sortedByWorst, worstLamp, worstLine } from '@/components/roadrunner/trucks/vehicleLamps';
import Binnacle from '@/components/roadrunner/binnacle/Binnacle';
import DriversOnTheBook from '@/components/roadrunner/fleet/DriversOnTheBook';
import DriverSheet from '@/components/roadrunner/fleet/DriverSheet';
import { listPodIds } from '@/components/roadrunner/podStore';
import { workByVehicle, workWords } from '@/components/roadrunner/fleet/fleetWork';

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
  const { search } = useLocation();
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [draft, setDraft] = useState(null);
  const [drivers, setDrivers] = useState([]);
  const [man, setMan] = useState(null);
  const [missingRecord, setMissingRecord] = useState(false);
  // What each motor is carrying and what is holding its money. Read off the sheet and the
  // photo store, never stored again — see fleetWork.js.
  const [work, setWork] = useState(new Map());

  const load = () => {
    setVehicles(book.RoadrunnerVehicle.list({ sort: 'reg' }));
    setDrivers(book.RoadrunnerDriver.list());
  };

  useEffect(() => {
    let live = true;
    (async () => {
      const page = await book.RoadrunnerJob.list({ sort: '-created_date' });
      const jobs = Array.isArray(page) ? page : page.items || [];
      // Keys only — never a signature, never the pixels.
      const podIds = await listPodIds().catch(() => null);
      if (live) setWork(workByVehicle(jobs, podIds));
    })();
    return () => { live = false; };
  }, []);

  const bookVersion = useBookSignal();
  useEffect(() => {
    load();
    const params = new URLSearchParams(search);
    const vehicle = params.get('vehicle') ? book.RoadrunnerVehicle.get(params.get('vehicle')) : null;
    const driver = params.get('driver') ? book.RoadrunnerDriver.get(params.get('driver')) : null;
    setDraft(vehicle);
    setMan(driver);
    setMissingRecord(Boolean((params.get('vehicle') || params.get('driver')) && !vehicle && !driver));
  }, [search, bookVersion]);

  const closeRecord = () => {
    setDraft(null);
    setMan(null);
    if (search) navigate('/roadrunner/trucks', { replace: true });
  };

  // ── THE PLATE IS THE WAY IN ──────────────────────────────────────────────────
  // A wagon is written the moment its plate is known, and its own page opens so the first
  // date can go on it there and then. No empty record, no form to fill in first.
  const putOn = ({ reg, kind }) => {
    const record = book.RoadrunnerVehicle.create({ reg, kind, make: '', notes: '', lines: [] });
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
    closeRecord();
    load();
  };

  // ── AND THE MEN ─────────────────────────────────────────────────────────────
  // Brian, 29 December: "and drivers bro". Same way in as a wagon: a name, one tap, on the
  // book — then his own page for the number and the dates that stop him earning.
  const putMan = (data) => {
    const record = book.RoadrunnerDriver.create(data);
    load();
    setMan(record);
  };

  const saveMan = (next) => {
    book.RoadrunnerDriver.update(next.id, next);
    load();
    closeRecord();
  };

  const removeMan = () => {
    if (man?.id) {
      // A man taken off the book must come off the wagons that named him in the same breath,
      // or the motor goes on saying a name that is no longer anywhere and the count lies.
      const gone = man.id;
      book.RoadrunnerVehicle.list().forEach((vehicle) => {
        if ((vehicle.drivers || []).includes(gone)) {
          book.RoadrunnerVehicle.update(vehicle.id, { drivers: vehicle.drivers.filter((held) => held !== gone) });
        }
      });
      book.RoadrunnerDriver.delete(gone);
    }
    closeRecord();
    load();
  };

  const shown = sortedByWorst(vehicles);

  return (
    <div style={{ padding: narrow ? '20px 16px 28px' : '26px 18px 44px', color: RR.ink }}>
      <div style={{ maxWidth: 'var(--rr-page)', margin: '0 auto' }}>
        <RoadrunnerPageHead
          tone="paper"
          Mark={GateMark}
          title="wagons"
          standfirst="Your vehicles and drivers, their recorded dates and linked jobs."
        />

        {missingRecord ? <p className="rr-sheet-notice" role="status">{t('That driver or wagon is not on this phone.')}</p> : null}
        {draft ? (
          <>
            <VehicleSheet key={draft.id} vehicle={draft} vehicles={vehicles} drivers={drivers} onSave={save} onBack={closeRecord} onDelete={remove} />
            <FleetJobs key={`jobs-${draft.id}`} recordId={draft.id} kind="vehicle" />
          </>
        ) : man ? (
          <>
            <DriverSheet key={man.id} driver={man} vehicles={vehicles} onSave={saveMan} onBack={closeRecord} onDelete={removeMan} />
            <FleetJobs key={`jobs-${man.id}`} recordId={man.id} kind="driver" />
          </>
        ) : (
          <>
            {/* ── THE DASHBOARD, IN THE ROOM THAT FEEDS IT ────────────────────────
                Brian, 29 December: "we need front door but James needs a dashboard".
                Both, and not on the same page. A man who owns motors opens here and the
                cluster answers with his own figures — and every dial on it is the door into
                the room that holds the number, so a needle is never a claim he cannot check.
                On the front door it was a gauge nobody could fill; here it is fed by the two
                lists underneath it, one motor or one man at a time. */}
            <Binnacle />
            {shown.length === 0 ? (
          <>
            <div style={{ fontFamily: condensed, fontSize: narrow ? 23 : 20, fontWeight: 800, lineHeight: 1.25, letterSpacing: '-0.01em', maxWidth: '24ch' }}>
              {t('no wagons on the book yet')}
            </div>
            <div style={{ fontSize: 14, lineHeight: 1.65, color: 'rgba(18,19,15,0.7)', marginTop: 9, maxWidth: '40ch' }}>
              {t('Type the plate. That is the whole of it — the wagon is on, and its first date takes one tap.')}
            </div>
            <div style={{ marginTop: 18 }}>
              <QuickWagon onPut={putOn} />
            </div>
          </>
        ) : (
          <>
            <QuickWagon onPut={putOn} />

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8C5A1E', flex: 1 }}>
                {t('the wagons')}
              </span>
              <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.12em', color: 'rgba(18,19,15,0.45)' }}>
                {shown.length}
              </span>
            </div>

            <div style={{ borderTop: '1px solid rgba(18,19,15,0.12)' }}>
              {shown.map((vehicle) => {
                const near = worstLine(vehicle.lines || []);
                const { days } = lampFor(near?.due_on);
                // What it runs with: the trailers behind a unit, the units on a trailer.
                const paired = pairedWords(vehicle, vehicles);
                // And who is on it. A motor whose own papers are green can still stand still
                // all week because the man named on it has a card that ran out — two records,
                // one fact, and the one a wall chart never puts together.
                const men = drivenWords(vehicle, drivers);
                const held = driverHeld(vehicle, drivers);
                const heldLine = held ? worstLine(held.lines || []) : null;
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
                        {' · '}
                        <span style={{ color: work.get(vehicle.id)?.papers ? 'rgb(var(--rr-ui-stop))' : 'inherit' }}>
                          {workWords(work.get(vehicle.id), t)}
                        </span>
                        {near ? ` · ${t(near.label)} ${near.due_on ? dayWords(days) : t('no date set')}` : ` · ${t('no dates on it yet')}`}
                      </span>
                      {/* ── THE OTHER HALF OF THE MOTOR ──
                          A unit's row that does not say which trailer it works with leaves a
                          man to remember it, which is the whole job the book is doing. */}
                      {paired ? (
                        <span
                          style={{
                            display: 'block',
                            fontFamily: mono,
                            fontSize: 9,
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            color: '#8C5A1E',
                            marginTop: 4,
                          }}
                        >
                          {vehicle.kind === 'trailer' ? t('on') : t('pulls')} {paired}
                        </span>
                      ) : null}
                      {/* ── AND THE MAN ON IT ──
                          Every unit says who is named on it, and a unit with nobody named says
                          so in the same breath — an unnamed wagon is an O-licence point and a
                          gap a man should see rather than infer. Where the man himself has run
                          out, the line turns to the stop ink and names the paper that stopped
                          him, because that is the reason the wagon is not moving. */}
                      {vehicle.kind === 'trailer' ? null : (
                        <span
                          style={{
                            display: 'block',
                            fontFamily: mono,
                            fontSize: 9,
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            color: held ? 'rgb(var(--rr-ui-stop))' : men ? '#8C5A1E' : 'rgba(18,19,15,0.38)',
                            marginTop: 4,
                          }}
                        >
                          {men ? `${t('driven by')} ${men}` : t('no driver named')}
                          {heldLine ? ` · ${t(heldLine.name)} ${heldLine.due_on ? dayWords(lampFor(heldLine.due_on).days) : t('no date')}` : ''}
                        </span>
                      )}

                      {/* ── AND HAS ANYBODY LOOKED AT IT TODAY ──
                          The list is the yard, and the yard's first question in the morning is
                          which wagons have been walked round. So the answer is on the row, in
                          the one place a man already looks, and it says a time rather than a
                          tick — a tick is a claim, half past five is a fact. A wagon never
                          checked says nothing at all here: a new wagon is not a fault, and
                          the sheet is where he is told to walk round it. */}
                      {/* ── AND WHETHER ANYTHING IS WRONG WITH IT ──
                          A defect outranks the clock on this row, because "checked at half
                          five, brakes hanging off" is not the thing a keeper needs to read
                          first. One fact, raised once on the wagon's own page, read here
                          without anybody typing it twice. */}
                      {defectStanding(vehicle) === 'stop' ? (
                        <span
                          style={{
                            display: 'block',
                            fontFamily: mono,
                            fontSize: 9,
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            color: '#B3261E',
                            marginTop: 4,
                          }}
                        >
                          {t('off the road until signed off')}
                        </span>
                      ) : openDefects(vehicle).length ? (
                        <span
                          style={{
                            display: 'block',
                            fontFamily: mono,
                            fontSize: 9,
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            color: '#8C5A1E',
                            marginTop: 4,
                          }}
                        >
                          {t('{n} open defects', { n: openDefects(vehicle).length })}
                        </span>
                      ) : latestCheck(vehicle) ? (
                        <span
                          style={{
                            display: 'block',
                            fontFamily: mono,
                            fontSize: 9,
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            color: checkedToday(vehicle) ? '#336B38' : 'rgba(18,19,15,0.38)',
                            marginTop: 4,
                          }}
                        >
                          {checkedToday(vehicle)
                            ? `${t('checked')} ${timeWords(latestCheck(vehicle).at)}`
                            : t('not checked today')}
                        </span>
                      ) : null}
                    </span>
                    <WayMark size={17} tone="rgba(18,19,15,0.34)" />
                  </button>
                );
              })}
            </div>

            <p style={{ margin: '18px 0 0', fontSize: 13.5, lineHeight: 1.7, color: 'rgba(18,19,15,0.62)', maxWidth: '48ch' }}>
              {t('the book keeps the dates you give it and never invents an interval — your own undertaking and your maintenance provider decide those. it also cannot read a tachograph: what goes here is the calibration date, not the card.')}
            </p>
            </>
            )}

            {/* ── THE OTHER HALF OF A FLEET ────────────────────────────────────────
                Under the motors, worst date first, read the same way. A wagon with no
                driver is a trailer, and a driver with no card is a man who cannot legally
                move it — the room holds both or it holds half a fleet. */}
            <DriversOnTheBook drivers={drivers} vehicles={vehicles} onOpen={setMan} onPut={putMan} />

            {/* ── WHO IS OUT TODAY IS IN THE OTHER ROOM ─────────────────────────
                This room holds who and what exists — the wagon's dates, the man's card. It
                cannot say where either of them is this morning, because that is not a record,
                it is a state. That is the yard, and until now nothing on the product pointed at
                it: a man with five motors had no way of reaching the one page built to show him
                five motors. One line, one tap, from the room where the men are. */}
            <button
              type="button"
              onClick={() => navigate('/roadrunner/yard')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                width: '100%',
                marginTop: 20,
                padding: '14px 2px',
                background: 'transparent',
                border: 'none',
                borderTop: '1px solid rgba(18,19,15,0.12)',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <span style={{ flex: 1, minWidth: 0 }}>
                <span
                  style={{
                    display: 'block',
                    fontFamily: condensed,
                    fontSize: 17,
                    fontWeight: 800,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    color: RR.ink,
                    lineHeight: 1.2,
                  }}
                >
                  {t('who is out today')}
                </span>
                <span
                  style={{
                    display: 'block',
                    fontFamily: mono,
                    fontSize: 9,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'rgba(18,19,15,0.5)',
                    marginTop: 5,
                  }}
                >
                  {t('the yard — every phone on the road, and what it still owes')}
                </span>
              </span>
              <WayMark size={17} tone="rgba(18,19,15,0.34)" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}