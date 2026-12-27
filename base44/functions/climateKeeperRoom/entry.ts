import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { resolveChecker, requireKeeper } from '../../shared/checkerAccess.ts';
import { sealOf } from '../../shared/recordSeal.ts';

// ── THE KEEPER'S ROOM ─────────────────────────────────────────────────────────
// Where the founder of the record says yes or no, and nothing else happens.
//
// Everything here is decided on the server, against the record's own guest list, for one
// reason: the person who owns this record must not need to be an administrator of the whole
// building to use it. An app admin can read the vault, the finance and the personal paperwork
// that happen to live in the same place. The keeper of the record gets the record's keys and
// no others — so the permission is a line on the record, checked here, and a page that only
// ever shows what a keeper may touch.
//
// Three shapes only: what is waiting, the source for each one, and two buttons. Her yes puts
// the entry on the record, seals it in the same breath, and writes her name into the audit
// trail. Her hold is a not-yet: nothing is lost, nothing is marked rejected, and the decision
// is still written down, because a decision nobody can find later is not accountability.

const KIND = {
  solution: { entity: 'ClimateSolution', seal: 'solution' },
  action: { entity: 'ClimateAction', seal: 'action' },
  comment: { entity: 'ClimateComment', seal: null },
  news: { entity: 'ClimateNews', seal: 'news' },
  group: { entity: 'ClimateGroup', seal: 'group' },
  track: { entity: 'ClimateTrack', seal: 'track' },
  // A drawing waits here too, and is not sealed: a drawing is somebody's hand, not a
  // claim with a source that can be fingerprinted. See QUEUE below for why it was absent.
  cartoon: { entity: 'ClimateCartoon', seal: null },
};

// ── WHAT THIS ROOM ASKS HER TO DECIDE ────────────────────────────────────────
// Music is not on this list, deliberately. A track is a gift the record plays, and it
// arrives through its own door with its own screener — it is not an entry the founder
// of a climate record puts on a climate record. It was on the list, and twenty pieces
// waiting as drafts turned her queue into a scroll of song titles and her headline into
// "20 things waiting", which is a day of climate work that does not exist. A keeper who
// opened this room to decide whether a source holds up should never have to step past a
// tracklist to find it. The music room keeps its own door and its own keeper control, so
// nothing was taken away from the tracks: they simply stopped arriving here.
// ── AND THE DRAWINGS, WHICH WERE WAITING SOMEWHERE ELSE ─────────────────────
// The cartoon room was built for the 29 November workshop, after this queue was written,
// and it came with its own keeper strip on the wall itself. So a drawing sent in appeared
// on the wall page and nowhere else — and a keeper who opened this room on the morning of
// the workshop would read "The record is caught up" while the wall held drawings waiting
// for her. Two desks, and the one she reaches for by habit was the empty one.
//
// A drawing arrives here now with everything else. The strip on the wall still works
// exactly as it did; nothing was taken away from it.
const QUEUE = ['solution', 'action', 'comment', 'news', 'group', 'cartoon'];

// The kinds of entry that carry a person's name on them. A group, a comment and a track are
// signed by the record in other ways; these three carry the editor field.
const SIGNABLE = ['solution', 'action', 'news'];

const TITLE = (r) =>
  r.title || r.headline || r.name || (r.content ? r.content.slice(0, 70) : '') || 'Untitled';

const BODY = (r) =>
  r.summary || r.description || r.what_changed || r.statement || r.content || '';

async function reviewEvidence(entity, query) {
  const rows = [];
  let cursor = null;
  do {
    const page = await entity.filter(query, { sort: '-created_date', limit: 200, ...(cursor ? { cursor } : {}) });
    rows.push(...page.items);
    cursor = page.has_more ? page.next_cursor : null;
  } while (cursor);
  return rows;
}

// What a keeper is shown: enough to decide, and no more. A submitter's address is never
// sent — deciding whether an entry belongs on a record and knowing who sent it are two
// different things, and only one of them was handed over.
function shape(type, r) {
  const base = {
    type,
    id: r.id,
    title: TITLE(r),
    body: BODY(r),
    when: r.created_date || '',
    ai: r.ai_assessment || '',
    source_url: r.source_url || '',
    source_name: r.source_name || '',
    contact: '',
    label: '',
  };
  if (type === 'solution') {
    base.label = r.entry_type === 'climate_crisis' ? 'Crisis' : 'Solution';
  } else if (type === 'comment') {
    base.label = 'Comment';
    base.source_name = r.author_name || '';
    base.body = r.content || '';
  } else if (type === 'action') {
    base.label = 'Action';
    base.contact = r.contact_link || '';
  } else if (type === 'news') {
    base.label = 'Wire';
  } else if (type === 'group') {
    base.label = 'Groups';
    base.contact = r.contact_email || '';
    base.source_url = '';
    base.source_name = r.topic || '';
  } else if (type === 'track') {
    base.label = 'Music';
    base.source_url = r.audio_url || '';
    base.source_name = r.artist_name || '';
  } else if (type === 'cartoon') {
    // A drawing is decided by looking at it, so the card carries the picture. The name on
    // the wall belongs to the hand that drew it, so the artist leads and any title follows.
    base.label = 'Drawing';
    base.title = r.title ? `${r.title} — ${r.artist_name}` : r.artist_name || 'Untitled';
    base.body = r.for_line || '';
    base.image_url = r.image_url || '';
    base.source_name = r.origin || '';
    // The machine's own reading travels as the note-not-a-decision, which is exactly what
    // it is: the record's machine looked at the drawing and said one line about it.
    base.ai = r.machine_line || '';
  }
  return base;
}

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));
    const action = body?.action || 'queue';

    // Who am I here? Answered without needing the queue, so the record's own bar can ask
    // once and offer the door to the right person.
    // A keeper is a checker as well: the two are one person with two capacities, and the
    // record already answers yes to both. The reason for a refusal is returned so the
    // workroom can tell a stranger apart from someone who has been paused.
    if (action === 'whoami') {
      const who = await resolveChecker(base44);
      if (who.error) {
        return Response.json({
          isKeeper: false,
          isChecker: false,
          reason: who.error,
          paused: Boolean(who.paused),
        });
      }
      return Response.json({
        isKeeper: who.isKeeper,
        isChecker: who.isChecker,
        name: who.name,
      });
    }

    const who = await requireKeeper(base44);
    if (who.error) return Response.json({ error: who.error }, { status: who.status });

    if (action === 'summary') {
      // Held work is still unpublished, but is not a new decision or a second alarm.
      const heldHistory = await base44.asServiceRole.entities.ClimateAuditLog.aggregate({
        query: { action: 'held', entity_type: { $in: QUEUE } }, groupBy: 'entity_id',
      });
      const heldIds = heldHistory.rows.map((row) => row.entity_id).filter(Boolean);
      const numbers = await Promise.all(QUEUE.map((type) =>
        base44.asServiceRole.entities[KIND[type].entity].count({
          status: 'draft', ...(heldIds.length ? { id: { $nin: heldIds } } : {}),
        })
      ));
      const empty = [{ $exists: false }, '', null];
      const missingInvites = empty.flatMap((joined_at) => [
        ...empty.map((sign_in_sent_at) => ({ joined_at, sign_in_sent_at })),
        { joined_at, sign_in_error: { $regex: '.+' } },
      ]);
      // ── A SIGNATURE IS WORK, SO IT IS COUNTED AS WORK ──────────────────────────
      // The queue that writes a name onto an unsigned entry now stands inside the Decide
      // door. If the number over that door counted only drafts, a custodian would open the
      // room, read "0 to decide", and never find the thirty-four entries waiting behind it.
      // Counted from the entries themselves, never typed, never rounded down.
      const unsignedPages = await Promise.all(SIGNABLE.map((type) =>
        base44.asServiceRole.entities[KIND[type].entity].filter({ status: 'published' }, { limit: 500 })
      ));
      const unsigned = unsignedPages.reduce((sum, page) =>
        sum + (page.items || []).filter((row) => !String(row.editor || '').trim()).length, 0);

      const [keeperPage, checkers, invitations, approvals] = await Promise.all([
        base44.asServiceRole.entities.ClimateChecker.filter({ active: true, is_keeper: true }, { sort: 'created_date', limit: 100 }),
        base44.asServiceRole.entities.ClimateChecker.count({ active: true, is_keeper: false }),
        base44.asServiceRole.entities.ClimateChecker.count({ active: true, $or: missingInvites }),
        base44.asServiceRole.entities.ClimateAccessChange.count({ status: 'waiting' }),
      ]);
      return Response.json({
        decide: numbers.reduce((sum, value) => sum + value, 0) + unsigned,
        unsigned,
        people: approvals + invitations, approvals, invitations, checkers,
        keeper_names: keeperPage.items.map((row) => row.name || row.email),
        counted_at: new Date().toISOString(),
      });
    }

    if (action === 'queue') {
      const keys = QUEUE;
      const cursors = body.cursors && typeof body.cursors === 'object' ? body.cursors : null;
      const results = await Promise.all(
        keys.map((k) => cursors && !cursors[k]
          ? Promise.resolve({ items: [], has_more: false })
          : base44.asServiceRole.entities[KIND[k].entity].filter(
              { status: 'draft' },
              { sort: 'created_date', limit: 40, ...(cursors?.[k] ? { cursor: String(cursors[k]) } : {}) }
            )
        )
      );
      const nextCursors = Object.fromEntries(keys.flatMap((key, i) =>
        results[i]?.has_more && results[i]?.next_cursor ? [[key, results[i].next_cursor]] : []
      ));
      const waiting = [];
      keys.forEach((k, i) => {
        const rows = results[i]?.items || [];
        rows.forEach((r) => waiting.push(shape(k, r)));
      });
      waiting.sort((a, b) => String(a.when).localeCompare(String(b.when)));

      // ── THE NOTES AND WHAT WAS ALREADY SAID ──────────────────────────────────
      // A keeper used to decide with the entry in front of her and the checking nowhere
      // near it: the person who opened the source had written their finding on another
      // page, and the one making the decision had to remember it. So the notes travel with
      // the entry now — the whole point of a second pair of eyes is that they are beside
      // the yes.
      //
      // And a held entry is still a draft, so it came back into this queue looking exactly
      // like something new, which is how a keeper ends up re-deciding the same thing twice.
      // The date of her own hold is carried with it, so the entry says "you held this" and
      // sorts to the bottom instead of pretending to be new work.
      const ids = waiting.map((w) => w.id);
      if (ids.length) {
        const [notePages, holdPages] = await Promise.allSettled([
          reviewEvidence(base44.asServiceRole.entities.ClimateCheck, { entry_id: { $in: ids } }),
          reviewEvidence(base44.asServiceRole.entities.ClimateAuditLog, { entity_id: { $in: ids }, action: 'held' }),
        ]);

        if (notePages.status !== 'fulfilled' || holdPages.status !== 'fulfilled') {
          console.error('climateKeeperRoom: review history unavailable');
          return Response.json({ error: 'The review history could not be loaded. The queue has not been treated as new or unchecked. Try refreshing.' }, { status: 503 });
        }
        const noteRows =
          notePages.status === 'fulfilled' ? notePages.value?.items || notePages.value || [] : [];
        const holdRows =
          holdPages.status === 'fulfilled' ? holdPages.value?.items || holdPages.value || [] : [];

        const byEntry = new Map();
        noteRows.forEach((c) => {
          const list = byEntry.get(c.entry_id) || [];
          list.push({ verdict: c.verdict || '', name: c.checker_name || '', note: c.note || '' });
          byEntry.set(c.entry_id, list);
        });

        const heldAt = new Map();
        holdRows.forEach((h) => {
          if (!heldAt.has(h.entity_id)) heldAt.set(h.entity_id, h.created_date || '');
        });

        waiting.forEach((w) => {
          w.notes = (byEntry.get(w.id) || []).slice(0, 3);
          w.held_when = heldAt.get(w.id) || '';
        });

        // Never held comes first; something she has already said not-yet about waits below
        // the new work, and is still one tap from being reopened.
        waiting.sort((a, b) => Boolean(a.held_when) - Boolean(b.held_when));
      }

      return Response.json({
        isKeeper: true, name: who.name,
        waiting: waiting.filter((entry) => !entry.held_when),
        held: waiting.filter((entry) => Boolean(entry.held_when)),
        has_more: Object.keys(nextCursors).length > 0,
        next_cursors: nextCursors,
      });
    }

    if (action === 'decide') {
      const { type, id, decision, note } = body;
      const kind = KIND[type];
      if (!kind || !id) return Response.json({ error: 'Missing type or id' }, { status: 400 });
      if (decision !== 'publish' && decision !== 'hold') {
        return Response.json({ error: 'Unknown decision' }, { status: 400 });
      }

      const record = await base44.asServiceRole.entities[kind.entity].get(id)
        .catch((error) => error.status === 404 ? null : Promise.reject(error));
      if (!record) return Response.json({ error: 'That entry is no longer here' }, { status: 404 });
      // A stale review card must never unpublish an entry or publish it a second time.
      if (record.status !== 'draft') {
        return Response.json({ error: 'This entry is no longer awaiting a decision. Refresh the queue before continuing.' }, { status: 409 });
      }

      const publishing = decision === 'publish';
      const decidedAt = new Date().toISOString();
      const warnings = [];
      let recorded = false;
      // Her yes is also her signature. The name written on an entry is the person who put it
      // there — so when the keeper says yes in this room, her own name goes on the entry, from
      // the roster line she signed in with, never typed in and never borrowed from anyone.
      const patch = { status: publishing ? 'published' : 'draft' };
      if (publishing && SIGNABLE.includes(type)) patch.editor = who.name;
      await base44.asServiceRole.entities[kind.entity].update(id, patch);

      // Her decision, written down: who, what, and the note that sat beside it.
      try {
        await base44.asServiceRole.entities.ClimateAuditLog.create({
          entity_type: type,
          entity_id: id,
          entity_title: TITLE(record),
          action: publishing ? 'published' : 'held',
          reviewer_email: who.user.email,
          ai_assessment: note || record.ai_assessment || '',
        });
        recorded = true;
      } catch (auditError) {
        console.error('climateKeeperRoom: audit line failed:', auditError.message);
        warnings.push('The entry status changed, but its decision history could not be saved. Do not repeat the decision to repair the history.');
      }

      // A published entry is sealed in the same breath as the decision, so nothing can be
      // put on the record without a fingerprint of the words it was published with. A hold
      // takes no seal: the entry has not been said yet.
      let sealed = false;
      if (publishing && kind.seal) {
        try {
          const fresh = await base44.asServiceRole.entities[kind.entity].get(id);
          const prior = await base44.asServiceRole.entities.ClimateSeal.filter(
            { entry_id: id },
            { sort: '-version', limit: 1 }
          );
          const last = (prior?.items || prior || [])[0] || null;
          const hash = await sealOf(id, kind.seal, fresh);
          await base44.asServiceRole.entities.ClimateSeal.create({
            entry_type: kind.seal,
            entry_id: id,
            entry_title: TITLE(fresh),
            version: (last?.version || 0) + 1,
            hash,
            prev_hash: last?.hash || '',
            sealed_at: new Date().toISOString(),
            sealed_by_role: 'keeper',
          });
          sealed = true;
        } catch (sealError) {
          console.error('climateKeeperRoom: seal failed:', sealError.message);
          warnings.push('Published, but the integrity seal could not be saved. This entry is not confirmed as sealed.');
        }
      }

      return Response.json({ success: true, status: publishing ? 'published' : 'held', sealed, recorded, decided_at: decidedAt, warnings });
    }

    // ── HER NAME ON WHAT IS ALREADY UP ──────────────────────────────────────────
    // The name on an entry belongs to the person who put it there. Entries published before
    // signing existed — or signed on her behalf — can carry a name that is not true, and only
    // she can settle that. One line at a time: hers, or not hers. A no is not a deletion: the
    // entry stays exactly where it is and reads plainly "unsigned". Nothing is guessed here,
    // and nothing is written on a stranger's behalf.
    if (action === 'names') {
      const mine = String(who.name || '').trim().toLowerCase();
      const results = await Promise.allSettled(
        SIGNABLE.map((t) =>
          base44.asServiceRole.entities[KIND[t].entity].filter(
            { status: 'published' },
            { sort: '-created_date', limit: 100 }
          )
        )
      );
      const rows = [];
      results.forEach((settled, i) => {
        if (settled.status !== 'fulfilled') return;
        const list = settled.value?.items || settled.value || [];
        list.forEach((r) => {
          const signed = String(r.editor || '').trim();
          if (signed.toLowerCase() === mine) return;
          rows.push({ type: SIGNABLE[i], id: r.id, title: TITLE(r), editor: signed });
        });
      });
      return Response.json({ isKeeper: true, name: who.name, rows });
    }

    // ── ONLY WHAT IS WAITING, ASKED FOR ONCE ───────────────────────────────────────
    // The signing screen used to pull every published entry into the custodian's phone and
    // throw the signed ones away in the browser: hundreds of rows, over a workshop's wifi, to
    // find thirty-four. It asks here instead and gets back only the unsigned ones — one call,
    // and nothing on her handset that she is not being asked to look at.
    if (action === 'unsigned') {
      const pages = await Promise.all(SIGNABLE.map((type) =>
        base44.asServiceRole.entities[KIND[type].entity].filter(
          { status: 'published' },
          { sort: '-created_date', limit: 200 }
        )
      ));
      const rows = SIGNABLE.flatMap((type, i) =>
        (pages[i]?.items || [])
          .filter((r) => !String(r.editor || '').trim())
          .map((r) => ({
            type,
            id: r.id,
            label: type === 'news' ? 'Wire' : type === 'action' ? 'Action' : (r.entry_type === 'climate_crisis' ? 'Crisis' : 'Solution'),
            title: TITLE(r),
            claim: BODY(r),
            source_name: r.source_name || '',
            source_url: r.source_url || '',
            verification: r.verification || '',
          }))
      );
      return Response.json({ rows, count: rows.length });
    }

    if (action === 'sign') {
      const { type, id } = body;
      if (!SIGNABLE.includes(type) || !id) {
        return Response.json({ error: 'Missing type or id' }, { status: 400 });
      }
      let entry;
      try {
        entry = await base44.asServiceRole.entities[KIND[type].entity].get(id);
      } catch (e) {
        return Response.json({ error: 'That entry is no longer here' }, { status: 404 });
      }
      if (!entry) return Response.json({ error: 'That entry is no longer here' }, { status: 404 });

      // ── A NAME IS NEVER TAKEN OFF AN ENTRY ──────────────────────────────────────
      // This used to write whatever arrived, which meant a second custodian tapping sign on
      // an entry that already carried a name took that name off it — two people in one room
      // and the first of them silently un-signed. A name is only ever added to an entry that
      // has none, and when one is already there the function says whose, rather than guessing
      // or replacing. Nothing is cleared here: taking a signature off is an edit by hand, in
      // daylight, and not something one tap can do to somebody else's work.
      const onIt = String(entry.editor || '').trim();
      if (onIt) return Response.json({ success: false, already: onIt });

      const name = String(who.name || '').trim();
      if (!name) return Response.json({ error: 'The record has no name for you to sign with' }, { status: 400 });

      await base44.asServiceRole.entities[KIND[type].entity].update(id, { editor: name });
      return Response.json({ success: true, editor: name });
    }

    return Response.json({ error: 'Unknown action' }, { status: 400 });
  } catch (error) {
    console.error('climateKeeperRoom failed:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
}