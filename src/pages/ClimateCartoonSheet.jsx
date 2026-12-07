import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import cartoonImageSource from '@/components/climate/cartoons/cartoonImageSources';
import { cartoonSlug } from '@/components/climate/cartoons/cartoonSlug';
import entryHref from '@/components/climate/cartoons/entryHref';
import ArtworkShareButton from '@/components/climate/ArtworkShareButton';
import { recordOrigin } from '@/components/climate/recordAddress';
import { MarkWall, MarkEqual } from '@/components/climate/RecordFootMarks';
import '@/components/climate/cartoons/sheet/sheet.css';

// ── THE DRAWING, ON ITS OWN SHEET ──────────────────────────────────────────────
// One drawing at its own address, laid out to be printed and hung: the picture whole, the hand
// that made it, where it came from, the drawer's own line, the credit, and the address that
// brings a reader back to it. It is the same record — nothing here is a copy — and it opens
// without a sign-in, because a workshop's sheet has to open on a school's printer.
//
// The credit line is copyable on screen and printed on the paper: the first thing a newspaper
// gets wrong about a cartoon is who drew it.
function creditLine(cartoon, address) {
  const parts = [cartoon.artist_name];
  if (cartoon.title) parts.push(`“${cartoon.title}”`);
  if (cartoon.origin) parts.push(cartoon.origin);
  if (cartoon.credit) parts.push(cartoon.credit);
  parts.push(`Together We Can Change Climate · ${address}`);
  return parts.join(' · ');
}

export default function ClimateCartoonSheet({ id: idProp }) {
  const { id: idParam } = useParams();
  // The short door (/w/rain-check) resolves the drawing and hands it in here, so the record
  // keeps one sheet rather than a second copy of one. The long address still opens it.
  const id = idProp || idParam;
  const [cartoon, setCartoon] = useState(null);
  const [state, setState] = useState('loading');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    base44.entities.ClimateCartoon
      .get(id)
      .then((record) => {
        if (cancelled) return;
        // Only a drawing a keeper has put on the wall has a sheet. An unpublished one answers
        // here exactly as it answers to the wall: it is not there yet.
        if (!record || record.status !== 'published') { setState('missing'); return; }
        setCartoon({ ...record, display_image_url: cartoonImageSource(record) });
        setState('ready');
      })
      .catch(() => { if (!cancelled) setState('missing'); });
    return () => { cancelled = true; };
  }, [id]);

  // A sheet that is not there is a real 404 for anyone following a link into the record.
  useEffect(() => {
    if (state !== 'missing') return;
    const meta = document.createElement('meta');
    meta.name = 'prerender-status-code';
    meta.content = '404';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, [state]);

  const copyCredit = () => {
    navigator.clipboard
      .writeText(creditLine(cartoon, address))
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 4000);
      })
      .catch(() => setCopied(false));
  };

  if (state === 'loading') {
    return (
      <div className="sheet-page">
        <p className="sheet-state" role="status">Opening the drawing…</p>
      </div>
    );
  }

  if (state === 'missing' || !cartoon) {
    return (
      <div className="sheet-page">
        <div className="sheet-state">
          <h1 className="sheet-artist">No sheet at this address.</h1>
          <p className="sheet-line">A drawing has a sheet here once a custodian has put it on the wall.</p>
          <Link className="sheet-tool" to="/ClimateCartoons">The Wall</Link>
        </div>
      </div>
    );
  }

  // The address printed on the paper is the short one, because it is the one a person
  // reads out, types into a phone, or copies off a printout in a classroom.
  const address = `${recordOrigin()}/w/${cartoonSlug(cartoon)}`;
  const printed = address.replace(/^https?:\/\//, '');

  // ── A SHEET THAT SAYS WHICH DAY IT IS ────────────────────────────────────────
  // Brian, 7 December: "shouldn't it be dated". It should. A printout outlives the screen it
  // came off, and a poster in a hall with no date on it is a picture; a picture with a date on
  // it is a record somebody can place. So the sheet carries the day it was made, and the day
  // the drawing was given to the record — the two dates that are actually known.
  const longDate = (value) => new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const madeOn = longDate(Date.now());
  const givenOn = cartoon.created_date ? longDate(cartoon.created_date) : null;

  return (
    <div className="sheet-page">
      <div className="sheet-tools">
        <Link className="sheet-tool" to="/ClimateCartoons">← The Wall</Link>
        <div className="sheet-tools-right">
          {/* ── THE DRAWING LEAVES AS ITSELF ────────────────────────────────────────
              New here, and the thing a cartoonist actually wants: one tap takes the picture
              whole — never cropped, never re-drawn — with their name, the origin and the
              record's address travelling beside it. No upload, no account, nothing sent
              anywhere until they choose where it goes. */}
          <ArtworkShareButton instant id={cartoon.id} imageUrl={cartoon.display_image_url} title={cartoon.title || `A drawing by ${cartoon.artist_name}`} credit={creditLine(cartoon, address)} link={address} />
          <button type="button" onClick={copyCredit}>{copied ? 'Credit copied' : 'Copy the credit line'}</button>
          <button type="button" onClick={() => window.print()}>Print or save as PDF</button>
        </div>
      </div>

      <article className="sheet-paper">
        {/* The room's own mark, the room's name, and the day the sheet was made: three things
            a printer keeps even when everything else about the page is stripped away. */}
        <header className="sheet-masthead">
          <span className="sheet-mark"><MarkWall size={14} aria-hidden="true" /> Together We Can Change Climate</span>
          <span>The record · the cartoon room</span>
          <span>Sheet dated {madeOn}</span>
        </header>

        <div className="sheet-art">
          <img
            src={cartoon.display_image_url}
            alt={cartoon.title ? `${cartoon.title}, by ${cartoon.artist_name}` : `A drawing by ${cartoon.artist_name}`}
          />
        </div>

        <div className="sheet-body">
          <p className="sheet-kicker">A drawing given to the record</p>
          <h1 className="sheet-artist">{cartoon.artist_name}</h1>
          {cartoon.title && <p className="sheet-title">{cartoon.title}</p>}
          {cartoon.for_line && <blockquote className="sheet-words" dir="auto">{cartoon.for_line}</blockquote>}

          {cartoon.crisis_id && (
            <p className="sheet-about">
              Drawn about:{' '}
              <Link to={entryHref(cartoon)}>
                {cartoon.crisis_title || 'an entry on the record'}
              </Link>
            </p>
          )}

          <dl className="sheet-facts">
            {cartoon.origin && (<><dt>Where it came from</dt><dd>{cartoon.origin}</dd></>)}
            {cartoon.country && (<><dt>Drawn in</dt><dd>{cartoon.country}</dd></>)}
            {cartoon.credit && (<><dt>Credit</dt><dd>{cartoon.credit}</dd></>)}
            {givenOn && (<><dt>Given to the record</dt><dd>{givenOn}</dd></>)}
            {cartoon.source_url && (<><dt>First published</dt><dd>{cartoon.source_url}</dd></>)}
          </dl>

          <footer className="sheet-foot">
            <p className="sheet-address">{printed}</p>
            <p className="sheet-note">
              Type that address in to find this drawing again. It is the record’s own page and it does not expire.
            </p>
            <span className="sheet-covenant" title="x = x"><MarkEqual size={15} aria-hidden="true" /></span>
          </footer>
        </div>
      </article>
    </div>
  );
}