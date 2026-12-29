import React, { useEffect, useState } from 'react';
import RoadrunnerPageHead from '@/components/roadrunner/RoadrunnerPageHead';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, label } from '@/components/roadrunner/roadrunnerUi';
import { PlateMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import useBookSignal from '@/components/roadrunner/useBookSignal';
import { book } from '@/components/roadrunner/bookStore';
import ReadingsForm from '@/components/roadrunner/readings/ReadingsForm';
import ReadingsVerdict from '@/components/roadrunner/readings/ReadingsVerdict';
import DriversOnTheHours from '@/components/roadrunner/readings/DriversOnTheHours';
import { fortnightHours, hasLog, hoursOf, logOf, todayKey, weekHours } from '@/components/roadrunner/readings/hoursLog';

// ── THE READINGS ─────────────────────────────────────────────────────────────
// James's third note, built the only way this book can build it: no tacho feed, no tracker, no
// location, no office. The man types one figure — today's driving hours, off his own tacho — and
// the book does the sums he should not be doing at the wheel: the week and the fortnight added up
// from the days he has already typed, which of the three limits is tightest, what will stop the
// wagon first, and which jobs on the sheet would be caught if it did.
//
// It used to ask for three figures and two dates, and Brian said on 29 December that it felt
// cumbersome. It did, because it was asking twice for things it already knew: a week is a sum of
// days, and the MOT date was already on the wagon in the fleet room.
//
// That is surveillance turned on its head and it is not a slogan: every other system pointed at
// a driver tells somebody else what he has been doing. This one takes his numbers, hands him the
// answer, and has nowhere to send them — the readings live in the same device-local book as his
// invoices, and there is no account, no server and no counter.
const typed = (readings) =>
  Boolean(readings && ['today_h', 'week_h', 'fortnight_h', 'inspection_on', 'mot_on'].some((key) => String(readings[key] ?? '').trim()));

// ── THE TWO DATES, READ OFF THE WAGONS ──────────────────────────────────────
// The inspection and the MOT were fields on this form, so a man kept the same MOT date in
// two places and had to remember to change both. They live on the wagon now, where the rest
// of its dates live, and this reads the earliest of each across the fleet — the one that
// will stop something first.
const datesOffTheWagons = (vehicles = []) => {
  const pick = (pattern) =>
    vehicles
      .flatMap((vehicle) =>
        (vehicle.lines || [])
          .filter((line) => pattern.test(String(line.label || '')) && line.due_on)
          .map((line) => line.due_on)
      )
      .sort()[0] || '';
  return { inspection: pick(/inspect/i), mot: pick(/\bmot\b/i) };
};

export default function RoadrunnerReadings() {
  const { t } = useRoadrunnerLanguage();
  const narrow = useNarrow(760);
  const [readings, setReadings] = useState({});
  const [jobs, setJobs] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  const bookVersion = useBookSignal();
  useEffect(() => {
    // Both come off the device, not a network: the book is read synchronously, so there is
    // nothing to await and nothing that can fail on a bad signal in a lay-by.
    setReadings(book.RoadrunnerReadings.get() || {});
    const rows = book.RoadrunnerJob.list({ sort: '-created_date', limit: 300 });
    setJobs(Array.isArray(rows) ? rows : rows.items || []);
    // The other half of the fleet, read from the same device: his own hours here, and every
    // driver's dates from the fleet room underneath. Nothing is fetched to do it.
    const men = book.RoadrunnerDriver.list({ sort: '-created_date', limit: 200 });
    setDrivers(Array.isArray(men) ? men : men.items || []);
    // The wagons, for the two dates this room used to ask for twice.
    const wagons = book.RoadrunnerVehicle.list({ sort: 'reg' });
    setVehicles(Array.isArray(wagons) ? wagons : wagons.items || []);
    setLoading(false);
  }, [bookVersion]);

  // ── WHAT THE PAGE ACTUALLY READS ────────────────────────────────────────────
  // One typed figure a day, and everything else worked out: the week and the fortnight are
  // sums of the days in the log, and the two wagon dates come off the wagons. The verdict
  // underneath is handed the same five keys it always was, so nothing about the reading
  // changed — only how much of it a man has to type.
  const log = logOf(readings);
  const fleet = datesOffTheWagons(vehicles);
  const summed = hasLog(log);
  const shown = {
    ...readings,
    today_h: hoursOf(log[todayKey()]) || readings.today_h || '',
    week_h: summed ? weekHours(log) : readings.week_h,
    fortnight_h: summed ? fortnightHours(log) : readings.fortnight_h,
    inspection_on: fleet.inspection || readings.inspection_on || '',
    mot_on: fleet.mot || readings.mot_on || '',
  };

  const save = async () => {
    setSaving(true);
    try {
      const kept = book.RoadrunnerReadings.save({ ...readings, log, today_h: shown.today_h });
      setReadings(kept);
      setNotice('kept on this phone, and nowhere else.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ padding: narrow ? '20px 16px 28px' : '26px 18px 40px', color: RR.bone }}>
      <div style={{ maxWidth: 'var(--rr-page)', margin: '0 auto' }}>
        <RoadrunnerPageHead
          Mark={PlateMark}
          tone="cab"
          title="hours"
          standfirst="Today's hours, the dates off your wagons and your drivers' dates, added up, so you can see what will stop you first."
        />

        {loading ? (
          <div style={{ ...label, padding: '40px 0' }}>{t('loading the readings…')}</div>
        ) : (
          <>
            {typed(shown) ? (
              <div style={{ marginBottom: 26 }}>
                <ReadingsVerdict readings={shown} jobs={jobs} narrow={narrow} />
              </div>
            ) : (
              <div style={{ marginBottom: 26 }}>
                <div style={{ fontFamily: condensed, fontSize: narrow ? 20 : 22, fontWeight: 800, lineHeight: 1.3, maxWidth: '26ch' }}>
                  {t('the book cannot read a tacho. type today, and the week adds itself up.')}
                </div>
              </div>
            )}

            {notice ? (
              <div style={{ borderLeft: `2px solid ${RR.signal}`, paddingLeft: 11, fontSize: 12.5, lineHeight: 1.6, marginBottom: 18, color: RR.signalDim }}>
                {t(notice)}
              </div>
            ) : null}

            <ReadingsForm
              readings={shown}
              log={log}
              onLog={(next) => setReadings({ ...readings, log: next })}
              onSave={save}
              saving={saving}
              narrow={narrow}
            />

            <DriversOnTheHours drivers={drivers} />
          </>
        )}
      </div>
    </div>
  );
}