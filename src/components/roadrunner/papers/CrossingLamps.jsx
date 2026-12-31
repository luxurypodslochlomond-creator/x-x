import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, fieldPaper, mono } from '@/components/roadrunner/roadrunnerUi';
import { useNavigate } from 'react-router-dom';
import PaperViewer from '@/components/roadrunner/PaperViewer';
import useNarrow from '@/components/roadrunner/useNarrow';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import {
  ALL_PAPERS,
  CROSSING_GROUPS,
  LEGS,
  LOAD_GROUP_KEY,
  LOAD_PAPER_KEYS,
  loadsAndPapers,
  offLegReason,
  onThisLeg,
  readHeld,
  readLeg,
  readLoadHeld,
  writeHeld,
  writeLeg,
  writeLoadHeld,
} from '@/components/roadrunner/papers/crossingSet';
import { getPaperPhoto, listPaperKeys, savePaperPhoto } from '@/components/roadrunner/papers/crossingPapers';

// ── THE CROSSING, IN LAMPS ────────────────────────────────────────────────────
// One big lamp at the top for the whole crossing, one small lamp for every paper, and one for
// every load in his book. Tap a paper and its lamp goes green. Nothing else on the page: no
// paragraphs, no groups to open, no second screen. A man can read this at a barrier in about
// the time it takes to look at a set of traffic lights, which is the only budget there is.
//
// The ask line at the top is how anything is found. Type "cmr" and the list is the CMR and the
// loads with a CMR behind them; type a customer or a job number and the list is that load. It is
// a filter over what is already on the phone, not a search that goes anywhere — so it works in a
// lay-by with no signal, and it cannot come back with something that is not there.
const head = {
  fontFamily: condensed,
  fontSize: 12,
  fontWeight: 800,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: RR.ink,
  margin: '20px 0 4px',
};

export default function CrossingLamps({ reload = 0 }) {
  const { t } = useRoadrunnerLanguage();
  const narrow = useNarrow(760);
  const [held, setHeld] = useState(readHeld);
  // Which way the wagon is pointing. Remembered on the phone, because a man does the same run
  // twice a week and should not have to tell the book twice.
  const [leg, setLeg] = useState(readLeg);
  // Which crossing the load's papers are being marked against. Empty until he says, because a
  // CMR marked against the wrong load is worse than an unmarked one: it looks like an answer.
  const [jobId, setJobId] = useState('');
  const [loadHeld, setLoadHeld] = useState({});
  const [ask, setAsk] = useState('');
  const [open, setOpen] = useState(null);
  const [limit, setLimit] = useState(8);
  const navigate = useNavigate();

  // ── THE PHOTOGRAPH BEHIND THE TICK ──────────────────────────────────────────
  // A tick says he believes the paper is in the cab. A photograph is the paper itself, and at
  // a barrier that is the difference between an answer and a claim. The camera sits on the
  // paper's own line so the two facts are never separated: what he has, and the thing itself.
  const shootRef = useRef(null);
  const [photos, setPhotos] = useState(new Set());
  const [shooting, setShooting] = useState(null);
  const [viewing, setViewing] = useState(null);

  useEffect(() => {
    let live = true;
    listPaperKeys()
      .then((keys) => {
        if (live) setPhotos(keys);
      })
      .catch(() => {
        /* No store on this handset: the ticks still work, which is what they always did. */
      });
    return () => {
      live = false;
    };
  }, [reload]);

  // The load's own ticks, read the moment he picks the load. Off the phone, so there is nothing
  // to wait for and nothing that can fail in a lay-by.
  useEffect(() => {
    setLoadHeld(jobId ? readLoadHeld(jobId) : {});
  }, [jobId]);

  const look = async (key) => {
    if (viewing?.key === key) {
      URL.revokeObjectURL(viewing.url);
      setViewing(null);
      return;
    }
    try {
      const found = await getPaperPhoto(key);
      if (!found?.blob) return;
      if (viewing?.url) URL.revokeObjectURL(viewing.url);
      setViewing({ key, url: URL.createObjectURL(found.blob) });
    } catch {
      /* The store refused. Nothing to show, and the tick still stands. */
    }
  };

  const shoot = (pkey, paperKey) => {
    setShooting({ pkey, paperKey });
    shootRef.current?.click();
  };

  const took = async (files) => {
    const file = Array.from(files || [])[0];
    const { pkey, paperKey } = shooting || {};
    if (shootRef.current) shootRef.current.value = '';
    setShooting(null);
    if (!file || !pkey) return;
    try {
      await savePaperPhoto(pkey, file, { taken_on: new Date().toISOString() });
      setPhotos((was) => new Set(was).add(pkey));
      // A photograph is not a verification — it can be the wrong paper in the wrong wallet —
      // but a man who has just shot it does have it, so the lamp goes on with the picture.
      if (paperKey && !isHeld(paperKey)) tick(paperKey);
    } catch {
      /* The phone would not keep it. The tick is still his to make by hand. */
    }
  };

  // Read once when the room opens: the book is on this phone, so there is nothing to wait for.
  const loads = useMemo(() => loadsAndPapers(Infinity), [reload]);

  // ── WHICH SET A PAPER BELONGS TO ────────────────────────────────────────────
  // A cab paper is marked on the phone, because there is one wagon and one man. A load paper is
  // marked against the load he picked, because there can be three crossings on at once and one
  // tick cannot honestly stand for all of them.
  const isHeld = (key) => Boolean((LOAD_PAPER_KEYS.has(key) ? loadHeld : held)[key]);

  // A load paper's photograph belongs to that load too, so its key carries the job. Two CMRs for
  // two crossings, two pictures, and neither one pretending to be the other.
  const photoKey = (key) => (LOAD_PAPER_KEYS.has(key) && jobId ? `${jobId}:${key}` : key);

  // ── THE COUNT IS THE COUNT FOR THIS LEG ────────────────────────────────────
  // "6 of 29" only means something if the 29 is what this leg actually asks for. Counting the
  // whole set on both legs would show a man a target he can never hit coming home, and a number
  // that can never be reached is a number nobody reads.
  const count = ALL_PAPERS.filter((paper) => onThisLeg(paper, leg) && isHeld(paper.key)).length;
  const legTotal = ALL_PAPERS.filter((paper) => onThisLeg(paper, leg)).length;
  const legName = LEGS.find((option) => option.key === leg)?.name || LEGS[0].name;

  const tick = (key) => {
    const onLoad = LOAD_PAPER_KEYS.has(key);
    // Nothing to mark it against yet. The line says so in words rather than quietly doing it.
    if (onLoad && !jobId) return;
    const current = onLoad ? loadHeld : held;
    const next = { ...current };
    if (next[key]) delete next[key];
    else next[key] = true;
    if (onLoad) {
      writeLoadHeld(jobId, next);
      setLoadHeld(next);
    } else {
      writeHeld(next);
      setHeld(next);
    }
  };

  const search = ask.trim().toLowerCase();
  const shows = (paper) => !search || `${paper.name} ${paper.said}`.toLowerCase().includes(search);
  const groups = CROSSING_GROUPS
    .map((group) => ({ ...group, items: group.items.filter((paper) => shows(paper) && onThisLeg(paper, leg)) }))
    .filter((group) => group.items.length);
  // The ones this leg does not ask for are NOT thrown away — they come off the list and sit
  // underneath it, named, with the one line that says why. Zero loss: a paper he still has in
  // the cab is still a paper he can find, and nothing disappears because of a switch.
  const parked = CROSSING_GROUPS.flatMap((group) =>
    group.items.filter((paper) => shows(paper) && !onThisLeg(paper, leg)),
  );

  const loadShows = ({ job }) =>
    !search ||
    `${job.job_no || ''} ${job.customer || ''} ${job.from || ''} ${job.to || ''} ${job.vehicle_reg || ''}`
      .toLowerCase()
      .includes(search);
  const shownLoads = loads.filter(loadShows);
  const found = groups.length > 0 || parked.length > 0 || shownLoads.length > 0;

  return (
    <section
      aria-label={t('over the water')}
      style={{
        border: `1px solid ${RR.hair}`,
        borderTop: `3px solid ${RR.birdEmber}`,
        borderRadius: 3,
        background: 'rgba(255,255,255,0.72)',
        padding: narrow ? '13px 13px 15px' : '17px 20px 20px',
      }}
    >
      {/* ── THE WHOLE CROSSING, IN ONE LAMP ─────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: RR.birdEmber, fontWeight: 700 }}>
            {t('over the water')}
          </div>
          <div style={{ fontFamily: condensed, fontSize: narrow ? 17 : 19, fontWeight: 800, letterSpacing: '0.02em', color: RR.ink, marginTop: 2 }}>
            {t('{n} of {m} manually marked', { n: count, m: legTotal })}
          </div>
        </div>
        {count > 0 ? (
          <button
            type="button"
            onClick={() => {
              // Only what is on screen is cleared: the cab's set, and the one load he has open.
              // Wiping the ticks of loads he is not looking at would be a press he did not mean.
              writeHeld({});
              setHeld({});
              if (jobId) {
                writeLoadHeld(jobId, {});
                setLoadHeld({});
              }
            }}
            style={{
              background: 'transparent',
              border: 'none',
              padding: 0,
              fontFamily: mono,
              fontSize: 9.5,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: RR.muted,
              textDecoration: 'underline',
              textUnderlineOffset: 3,
              cursor: 'pointer',
            }}
          >
            {t('start again')}
          </button>
        ) : null}
      </div>

      {/* ── WHICH WAY HE IS GOING, BEFORE WHICH PAPERS HE NEEDS ───────────────
          Two doors, because there are two legs and they are not the same list. One press, and
          the set underneath is the set for the leg he is on. It is remembered, because a man
          does the same run twice a week. */}
      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        {LEGS.map((option) => {
          const on = option.key === leg;
          return (
            <button
              key={option.key}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setLeg(option.key);
                writeLeg(option.key);
              }}
              style={{
                flex: 1,
                minWidth: 0,
                minHeight: 44,
                padding: '7px 9px',
                textAlign: 'left',
                borderRadius: 3,
                cursor: 'pointer',
                border: `1px solid ${on ? RR.birdEmber : RR.hair}`,
                background: on ? 'rgba(255,176,32,0.14)' : 'transparent',
                color: RR.ink,
              }}
            >
              <span style={{ display: 'block', fontFamily: condensed, fontSize: 13.5, fontWeight: 800, letterSpacing: '0.02em' }}>
                {t(option.name)}
              </span>
              <span style={{ display: 'block', fontFamily: mono, fontSize: 8.5, letterSpacing: '0.09em', textTransform: 'uppercase', color: RR.muted, marginTop: 2 }}>
                {t(option.said)}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── ASK, AND THE LIST IS THE ANSWER ─────────────────────────────────── */}
      <input
        value={ask}
        onChange={(event) => setAsk(event.target.value)}
        placeholder={t('find a paper, a load, a customer')}
        aria-label={t('find a paper, a load, a customer')}
        style={{ ...fieldPaper, marginTop: 12 }}
      />

      {/* ── HIS LOADS, AND WHICH OF THEM IS NAKED ───────────────────────────── */}
      {shownLoads.length ? (
        <>
          <div style={head}>{t('your loads')}</div>
          {shownLoads.slice(0, limit).map(({ job, papers }) => (
            <button
              key={job.id}
              type="button"
              onClick={() => papers.length === 1 ? setOpen(papers[0]) : navigate(papers.length > 1 ? `/roadrunner/book?invoice=${encodeURIComponent(papers[0].invoice.id)}` : `/roadrunner/jobs?job=${encodeURIComponent(job.id)}`)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 9,
                width: '100%',
                textAlign: 'left',
                background: 'transparent',
                border: 'none',
                borderBottom: `1px solid ${RR.hair}`,
                padding: '9px 2px',
                cursor: 'pointer',
                color: RR.ink,
              }}
            >

              <span style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: '0.06em', color: RR.ink, flexShrink: 0 }}>
                {job.job_no || t('a job with no number')}
              </span>
              <span style={{ flex: 1, minWidth: 0, fontFamily: condensed, fontSize: 13, color: 'rgba(18,19,15,0.72)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {job.from || '—'} → {job.to || '—'}
              </span>
              <span className="rr-crossing-fact">
                {papers.length ? t('{n} linked files', { n: papers.length }) : t('Check job')}
              </span>
            </button>
          ))}
          {shownLoads.length > limit ? <button type="button" className="rr-paper-more" onClick={() => setLimit((value) => value + 8)}>{t('Show more loads')} · {shownLoads.length - limit}</button> : null}
        </>
      ) : null}

      {/* ── THE SET ITSELF, THREE GROUPS, ONE LAMP A LINE ───────────────────── */}
      {groups.map((group) => (
        <div key={group.key}>
          <div style={head}>{t(group.name)}</div>

          {/* ── WHICH LOAD, BEFORE ITS PAPERS ─────────────────────────────────
              The load's papers are marked against one crossing, so the crossing is chosen first
              and the list underneath belongs to it. A native picker on purpose: it is the one
              control a thumb already knows, and it costs nothing on a bad signal. */}
          {group.key === LOAD_GROUP_KEY && loads.length ? (
            <div style={{ margin: '0 0 8px' }}>
              <select
                value={jobId}
                onChange={(event) => setJobId(event.target.value)}
                aria-label={t('which load')}
                style={{ ...fieldPaper, marginTop: 2 }}
              >
                <option value="">{t('which load?')}</option>
                {loads.map(({ job }) => (
                  <option key={job.id} value={job.id}>
                    {`${job.job_no || t('a job with no number')} · ${job.from || '—'} → ${job.to || '—'}`}
                  </option>
                ))}
              </select>
              {!jobId ? (
                <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.09em', textTransform: 'uppercase', color: RR.muted, marginTop: 6, lineHeight: 1.6 }}>
                  {t('pick the load, and its papers are marked against it')}
                </div>
              ) : null}
            </div>
          ) : null}

          {group.items.map((paper) => {
            const pkey = photoKey(paper.key);
            const lit = isHeld(paper.key);
            const needsLoad = LOAD_PAPER_KEYS.has(paper.key) && !jobId;
            const shot = photos.has(pkey);
            const showing = viewing?.key === pkey;
            return (
              <div key={paper.key} style={{ borderBottom: `1px solid ${RR.hair}` }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <button
                    type="button"
                    aria-pressed={lit}
                    onClick={() => tick(paper.key)}
                    style={{
                      flex: 1,
                      minWidth: 0,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 9,
                      textAlign: 'left',
                      background: 'transparent',
                      border: 'none',
                      padding: '9px 2px',
                      cursor: 'pointer',
                      color: RR.ink,
                    }}
                  >
                    <span className="rr-crossing-tick" aria-hidden="true">{lit ? '✓' : '−'}</span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: 'block', fontFamily: condensed, fontSize: 14.5, fontWeight: 800, letterSpacing: '0.02em', lineHeight: 1.25 }}>
                        {t(paper.name)}
                      </span>
                      <span style={{ display: 'block', fontFamily: mono, fontSize: 9, letterSpacing: '0.09em', textTransform: 'uppercase', color: RR.muted, marginTop: 2 }}>
                        {t(paper.said)}
                      </span>
                    </span>
                    <span className="rr-crossing-fact">
                      {needsLoad ? t('pick the load') : lit ? t('Marked held') : t('Not marked')}
                    </span>
                  </button>

                  {/* ── THE PAPER ITSELF ──────────────────────────────────────
                      One press to shoot it, one press to look at it again. It sits on the
                      paper's own line, because a photograph filed somewhere else is a
                      photograph nobody finds at a barrier. */}
                  <button
                    type="button"
                    onClick={() => (shot ? look(pkey) : shoot(pkey, paper.key))}
                    aria-label={shot ? t('look at the paper') : t('photograph the paper')}
                    style={{
                      minHeight: 44,
                      minWidth: 46,
                      marginLeft: 6,
                      padding: '0 8px',
                      border: 'none',
                      background: 'none',
                      color: shot ? RR.birdEmber : RR.muted,
                      fontFamily: mono,
                      fontSize: 8.5,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                    }}
                  >
                    {shot ? t('paper') : t('photo')}
                  </button>
                </div>

                {showing ? (
                  <img
                    src={viewing.url}
                    alt={t(paper.name)}
                    style={{ display: 'block', width: '100%', height: 'auto', margin: '0 0 10px', border: `1px solid ${RR.hair}` }}
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      ))}

      {/* ── NOT ASKED FOR ON THIS LEG, AND STILL ON THE PAGE ──────────────────
          The four that come off coming home. They are named, with the line that says why, so a
          man can see the list is not hiding anything from him. A paper taken off a list without
          a word is how a man stops trusting the list. */}
      {parked.length ? (
        <>
          <div style={head}>{t('not asked for {leg}', { leg: t(legName) })}</div>
          {parked.map((paper) => (
            <div
              key={paper.key}
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 10,
                padding: '7px 2px',
                borderBottom: `1px solid ${RR.hair}`,
                opacity: 0.7,
              }}
            >
              <span style={{ fontFamily: condensed, fontSize: 13.5, fontWeight: 800, letterSpacing: '0.02em', color: RR.ink }}>
                {t(paper.name)}
              </span>
              <span style={{ flex: 1, minWidth: 0, fontFamily: mono, fontSize: 8.5, letterSpacing: '0.09em', textTransform: 'uppercase', color: RR.muted, textAlign: 'right' }}>
                {t(offLegReason(paper))}
              </span>
            </div>
          ))}
        </>
      ) : null}

      {!found ? (
        <p style={{ margin: '16px 0 0', fontFamily: condensed, fontSize: 14, color: RR.ink }}>
          {t('nothing here by that name.')}
        </p>
      ) : null}

      {/* One line, and the only words on the page that are not a name: the rules move, and the
          person who settles them is the one who files his declarations. */}
      <p style={{ margin: '14px 0 0', paddingTop: 11, borderTop: `1px solid ${RR.hair}`, fontFamily: mono, fontSize: 9.5, lineHeight: 1.7, letterSpacing: '0.06em', textTransform: 'uppercase', color: RR.muted }}>
        {t('General reference checklist, not the required set for a specific journey. Manual ticks do not verify a file, customs clearance or payment. Confirm the actual requirements with whoever files your declarations.')}
      </p>

      {open ? <PaperViewer doc={open.doc} invoice={open.invoice} onClose={() => setOpen(null)} /> : null}

      {/* One camera for the whole set, aimed at whichever paper was pressed. The photo goes
          straight into the phone's own store and nowhere else. */}
      <input
        ref={shootRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={(e) => took(e.target.files)}
        style={{ position: 'absolute', width: 1, height: 1, opacity: 0, overflow: 'hidden', pointerEvents: 'none' }}
      />
    </section>
  );
}