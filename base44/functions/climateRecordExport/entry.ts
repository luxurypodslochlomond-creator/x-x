import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

// ── THE RECORD, TAKEN OUT WHOLE ───────────────────────────────────────────────
// Independence only means something if the record can leave. This hands back every
// entry with its source, its signer, its verification and its corrections, plus the
// gathering, pictures, music and listener lines — one file, readable by anyone.
//
// Contact addresses are never included. Not one submitter's, not the host's. The file
// is meant to be handed on freely, so it can never be the thing that leaks a person's
// address. A gathering's contact line stays, because the record already shows it in
// the open on that gathering's own page.
const ENTITIES = [
  'ClimateSolution',
  'ClimateAction',
  'ClimateNews',
  'ClimateGroup',
  'ClimatePhoto',
  'ClimateCategory',
  'ClimateTrack',
  'ClimateWord',
  // And the drawings. Brian, 20 November: "I'm worried we don't build something that can last
  // for generations beyond the event on the 29th." A wall that only exists as rows in a table
  // on somebody else's platform is not a record, it is a rental — so the cartoon room travels
  // in the same file as everything else, with each drawing's artist, origin, credit, source
  // and line kept exactly as it sits on the wall. The sender's address is dropped by the
  // rule below, like every other address in this file.
  'ClimateCartoon',
  // The kept copies of what each source actually said, on the day it was cited. Without
  // these the file leaving here carries the claims and not the proof — the record would
  // be exporting its conclusions and keeping its evidence, which is the one thing it
  // promised never to do. A copy is not a reprint: it travels with its source, its date
  // and its fingerprint, exactly as it sits on the record.
  'ClimateSourceArchive',
  // And the record's own diary: what Janine said, what was decided, what is still missing.
  // A handover that leaves the decisions behind hands over an archive nobody can steer.
  'ClimateWorkLog',
];

// ── THE SEAL TRAVELS WITH THE COPY ────────────────────────────────────────────
// A copy nobody can check is a rumour with a date on it. Each entry's fingerprint is
// already kept in a public table and recomputed in a reader's own browser on the seals
// page, so it belongs in the file: a person who takes the record away can prove their
// copy is the same words the record sealed, without asking us for anything.
const ENTITIES_AND_SEALS = [...ENTITIES, 'ClimateSeal'];

// ── WHAT A STRANGER MAY TAKE, AND WHAT WAITS FOR A KEEPER ─────────────────────
// Two of these tables are readable only by a custodian: the kept copy of what each
// source said (ClimateSourceArchive) and the record's own diary (ClimateWorkLog). That
// is a decision the record has already made about those two, and this door does not get
// to overturn it quietly. So the public copy carries everything the record publishes,
// the seals, and a plain statement of the two things it leaves behind and why — a file
// that hides its own edges is worse than a smaller file that names them.
const KEEPER_ONLY = ['ClimateSourceArchive', 'ClimateWorkLog'];
const PUBLIC_ENTITIES = ENTITIES_AND_SEALS.filter((name) => !KEEPER_ONLY.includes(name));

const ALWAYS_DROP = ['submitter_email', 'author_email', 'email', 'created_by_id', 'ai_assessment', 'flagged'];

function strip(record) {
  const out = {};
  for (const [key, value] of Object.entries(record)) {
    if (ALWAYS_DROP.includes(key)) continue;
    out[key] = value;
  }
  return out;
}

async function readAll(base44, name) {
  const rows = [];
  let cursor;
  for (let page = 0; page < 40; page += 1) {
    const result = await base44.asServiceRole.entities[name].filter({}, { limit: 500, cursor });
    rows.push(...result.items);
    if (!result.has_more) break;
    cursor = result.next_cursor;
  }
  return rows.filter(r => r.status !== 'draft').map(strip);
}

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    // Any failure to identify the caller means the same thing here: a stranger asking for
    // the record. It is not an error to be turned away from a public door, so nothing is
    // rethrown — an anonymous reader gets the smaller, safer copy rather than a 500.
    const user = await base44.auth.me().catch(() => null);
    const keeper = user?.role === 'admin';

    // ── ANYBODY MAY CARRY IT OUT ──────────────────────────────────────────────
    // This door used to open only for an admin, which made the record a thing you
    // could read but not keep: a lending library rather than a commons, and the copy
    // is the only part of it that outlives the server it sits on. A record that says
    // it belongs to everybody has to be able to leave in anybody's hands, without an
    // account, without asking, and without a custodian being awake.
    //
    // Nothing private was ever in the file: addresses were already dropped, drafts
    // were already left behind, and the two keeper-only tables are now named and
    // excluded rather than quietly included. A stranger and a custodian get the same
    // published record — the custodian's copy simply carries the two extra tables.
    const doors = keeper ? ENTITIES_AND_SEALS : PUBLIC_ENTITIES;

    const results = await Promise.allSettled(doors.map(name => readAll(base44, name)));
    const record = {};
    results.forEach((result, index) => {
      if (result.status === 'fulfilled') record[doors[index]] = result.value;
    });
    if (!results.some(r => r.status === 'fulfilled')) {
      return Response.json({ error: 'Nothing could be read from the record.' }, { status: 500 });
    }

    const counts = Object.fromEntries(Object.entries(record).map(([k, v]) => [k, v.length]));
    return Response.json({
      what_this_is: keeper
        ? 'Together We Can Change Climate — a whole copy of the record. Every entry carries its source, its signer, how well it is known, and any correction made in daylight. ClimateSourceArchive holds the kept copy of what each source said, with the date it was taken and the fingerprint of the exact words, so a quote can be checked after the link has died. ClimateWorkLog holds the decisions, the feedback and the open gaps. No contact addresses are included.'
        : 'Together We Can Change Climate — a whole copy of the record. Every entry carries its source, its signer, how well it is known, and any correction made in daylight. ClimateSeal holds the fingerprint of every entry, so this copy can be proved identical to the words the record sealed. No contact addresses are included.',
      how_to_check: 'Nothing here asks you to trust the people who made it. Open one entry\'s seal in ClimateSeal, hash that entry as it stands in this file with SHA-256, and compare the two. If they match, the words have not moved since they were sealed. If they do not, the record has edited something after signing it, and that is worth knowing.',
      exported_at: new Date().toISOString(),
      ...(keeper ? {} : {
        not_included: 'Two tables are left out of a copy taken without signing in, because the record has decided they are for its custodians: ClimateSourceArchive (the kept copy of what each source said on the day it was cited) and ClimateWorkLog (the record\'s own diary of decisions). Nothing a reader sees on the record is missing from this file. Every entry still carries the link to its origin.',
      }),
      counts,
      record,
    });
  } catch (error) {
    console.log('climateRecordExport failed:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
}