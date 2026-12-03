import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { requireKeeper } from '../../shared/checkerAccess.ts';

// ── THE THREAD BETWEEN THE WIRE AND THE THREE DOORS ───────────────────────────
// Brian, 3 December: "the wire and the record's rooms share subjects but not entries — a
// story on seagrass and the seagrass solutions sit in two rooms with no thread between
// them." He is right, and it is the same fault the drawings had before 27 November: a story
// reports on something the record already holds, and neither page could reach the other.
//
// The record never guesses this thread. A machine cannot know that a story about Finland's
// housing policy is about the record's own entry on Housing First — that is a judgement, so a
// keeper makes it, one story at a time. And because it is a judgement, the entry is resolved
// HERE, against the record itself: an id that is not a published entry leaves the story
// standing on its own rather than printing a wrong headline under somebody's reporting.
//
// Two actions, both a keeper's:
//   search — find the entry a story is about, by its own title.
//   link   — make the thread, or take it away when a keeper says it was wrong.
const clean = (value, max) =>
  String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

const MATCHES = 400;

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));
    const action = String(body?.action || '');

    const who = await requireKeeper(base44);
    if (who.error) return Response.json({ error: who.error }, { status: who.status });

    // ── WHAT IS THE STORY ABOUT? ──────────────────────────────────────────────
    // Searched over the record's own published entries and nothing else, so a keeper cannot
    // thread a story onto a draft that no reader can open.
    if (action === 'search') {
      const q = clean(body?.q, 80).toLowerCase();
      if (q.length < 2) return Response.json({ items: [] });

      const [solutions, actions] = await Promise.all([
        base44.asServiceRole.entities.ClimateSolution
          .filter({ status: 'published' }, { sort: '-created_date', limit: MATCHES })
          .catch(() => []),
        base44.asServiceRole.entities.ClimateAction
          .filter({ status: 'published' }, { sort: '-created_date', limit: MATCHES })
          .catch(() => []),
      ]);

      const rows = [
        ...(solutions?.items || solutions || []).map((entry: any) => ({
          id: entry.id,
          title: clean(entry.title, 200),
          type: entry.entry_type === 'climate_crisis' ? 'climate_crisis' : 'solution',
        })),
        ...(actions?.items || actions || []).map((entry: any) => ({
          id: entry.id,
          title: clean(entry.title, 200),
          type: 'action',
        })),
      ];

      const items = rows
        .filter((entry) => entry.title && entry.title.toLowerCase().includes(q))
        .slice(0, 12);

      return Response.json({ items });
    }

    // ── MAKING THE THREAD ─────────────────────────────────────────────────────
    if (action === 'link') {
      const storyId = clean(body?.story_id, 60);
      const entryId = clean(body?.entry_id, 60);
      if (!storyId) return Response.json({ error: 'Which story?' }, { status: 400 });

      const story = await base44.asServiceRole.entities.ClimateNews.get(storyId).catch(() => null);
      if (!story) return Response.json({ error: 'That story is not on the wire.' }, { status: 404 });

      // Taking a thread away, when a keeper says it was wrong. Nothing is deleted: the
      // fields are emptied and the story stands on its own again.
      if (!entryId) {
        await base44.asServiceRole.entities.ClimateNews.update(storyId, {
          about_entry_id: '',
          about_entry_title: '',
          about_entry_type: '',
        });
        return Response.json({ ok: true, linked: false });
      }

      let kind = '';
      let title = '';
      const solution = await base44.asServiceRole.entities.ClimateSolution.get(entryId).catch(() => null);
      if (solution && solution.status === 'published') {
        kind = solution.entry_type === 'climate_crisis' ? 'climate_crisis' : 'solution';
        title = clean(solution.title, 200);
      } else {
        const act = await base44.asServiceRole.entities.ClimateAction.get(entryId).catch(() => null);
        if (act && act.status === 'published') {
          kind = 'action';
          title = clean(act.title, 200);
        }
      }
      if (!kind) return Response.json({ error: 'That entry is not on the record.' }, { status: 404 });

      await base44.asServiceRole.entities.ClimateNews.update(storyId, {
        about_entry_id: entryId,
        about_entry_title: title,
        about_entry_type: kind,
      });

      return Response.json({
        ok: true,
        linked: true,
        about_entry_id: entryId,
        about_entry_title: title,
        about_entry_type: kind,
      });
    }

    return Response.json({ error: 'Unknown action' }, { status: 400 });
  } catch (error) {
    console.error('climateWireLink failed', error?.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});