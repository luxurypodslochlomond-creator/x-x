import React, { useEffect, useState } from 'react';
import RoadrunnerPageHead from '@/components/roadrunner/RoadrunnerPageHead';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, label } from '@/components/roadrunner/roadrunnerUi';
import { PlateMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { book } from '@/components/roadrunner/bookStore';
import ReadingsForm from '@/components/roadrunner/readings/ReadingsForm';
import ReadingsVerdict from '@/components/roadrunner/readings/ReadingsVerdict';
import DriversOnTheHours from '@/components/roadrunner/readings/DriversOnTheHours';

// ── THE READINGS ─────────────────────────────────────────────────────────────
// James's third note, built the only way this book can build it: no tacho feed, no tracker, no
// location, no office. The man types the three figures off his own tacho and the two dates off
// his own wagon, and the book does the sums he should not be doing at the wheel — which of the
// three limits is tightest, what will stop the wagon first, and which jobs on the sheet would be
// caught if it did.
//
// That is surveillance turned on its head and it is not a slogan: every other system pointed at
// a driver tells somebody else what he has been doing. This one takes his numbers, hands him the
// answer, and has nowhere to send them — the readings live in the same device-local book as his
// invoices, and there is no account, no server and no counter.
const typed = (readings) =>
  Boolean(readings && ['today_h', 'week_h', 'fortnight_h', 'inspection_on', 'mot_on'].some((key) => String(readings[key] ?? '').trim()));

export default function RoadrunnerReadings() {
  const { t } = useRoadrunnerLanguage();
  const narrow = useNarrow(760);
  const [readings, setReadings] = useState({});
  const [jobs, setJobs] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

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
    setLoading(false);
  }, []);

  const save = async () => {
    setSaving(true);
    try {
      setReadings(book.RoadrunnerReadings.save(readings));
      setNotice('kept on this phone, and nowhere else.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ padding: narrow ? '20px 16px 28px' : '26px 18px 40px', color: RR.bone }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <RoadrunnerPageHead
          Mark={PlateMark}
          tone="cab"
          title="hours"
          standfirst="The numbers off your tacho, the dates off your wagon and your drivers' dates, added up, so you can see what will stop you first."
        />

        {loading ? (
          <div style={{ ...label, padding: '40px 0' }}>{t('loading the readings…')}</div>
        ) : (
          <>
            {typed(readings) ? (
              <div style={{ marginBottom: 26 }}>
                <ReadingsVerdict readings={readings} jobs={jobs} narrow={narrow} />
              </div>
            ) : (
              <div style={{ marginBottom: 26 }}>
                <div style={{ fontFamily: condensed, fontSize: narrow ? 20 : 22, fontWeight: 800, lineHeight: 1.3, maxWidth: '24ch' }}>
                  {t('the book cannot read a tacho. type the numbers and it will do the rest.')}
                </div>
              </div>
            )}

            {notice ? (
              <div style={{ borderLeft: `2px solid ${RR.signal}`, paddingLeft: 11, fontSize: 12.5, lineHeight: 1.6, marginBottom: 18, color: RR.signalDim }}>
                {t(notice)}
              </div>
            ) : null}

            <ReadingsForm readings={readings} onChange={setReadings} onSave={save} saving={saving} />

            <DriversOnTheHours drivers={drivers} />
          </>
        )}
      </div>
    </div>
  );
}