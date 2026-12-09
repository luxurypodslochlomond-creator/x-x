import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

// ── HER ROOM, FROM WHERE SHE IS ───────────────────────────────────────────────
// Alina asked for somewhere she could manage the cartoons from where she sits. A shared
// document would have been the obvious answer and the wrong one: it would put the wall in
// somebody else's tool, behind somebody else's account, and the drawings would leave the
// record to be edited. So the room is on the record, at the record's own address, and the
// only credential is one code she is handed on a card.
//
// A latch, not a vault. What sits behind it is a wall that is already public, plus the one
// field a stranger should not be able to write: the line in the artist's own words. The code
// is compared here on the server against a row the browser cannot read, and that row is
// never sent back.
//
// Two actions, and nothing else:
//   read     — the wall as it stands, with what is missing on each drawing.
//   set_line — the drawer's own line, written by the person the drawer sent it to.

const KEY_LABEL = 'CEEW room code';

const tidy = (value: unknown) => String(value ?? '').replace(/\s+/g, ' ').trim();
const codeKey = (value: unknown) => tidy(value).toLowerCase().replace(/\s+/g, '');

export default async function (req: Request) {
  try {
    const payload = await req.json().catch(() => ({}));
    const given = codeKey(payload.code);
    if (!given) return Response.json({ error: 'Enter the code.' }, { status: 400 });

    const base44 = createClientFromRequest(req);

    const { items: keys } = await base44.asServiceRole.entities.SecureVault.filter(
      { label: KEY_LABEL },
      { limit: 5 }
    );
    const key = keys.find((row: any) => tidy(row.value));
    if (!key) return Response.json({ error: 'The room has no key yet.' }, { status: 409 });
    if (codeKey(key.value) !== given) {
      return Response.json({ error: 'That code is not right.' }, { status: 403 });
    }

    if (payload.action === 'set_line') {
      const id = tidy(payload.id);
      const field = payload.field === 'who_line' ? 'who_line' : 'for_line';
      const line = tidy(payload.line).slice(0, 300);
      if (!id) return Response.json({ error: 'Which drawing?' }, { status: 400 });

      const target = await base44.asServiceRole.entities.ClimateCartoon.get(id).catch(() => null);
      if (!target) return Response.json({ error: 'That drawing is not on the wall.' }, { status: 404 });

      await base44.asServiceRole.entities.ClimateCartoon.update(id, { [field]: line });
    }

    const { items } = await base44.asServiceRole.entities.ClimateCartoon.filter(
      { status: 'published' },
      { sort: '-created_date', limit: 300 }
    );

    const drawings = items.map((c: any) => ({
      id: c.id,
      title: tidy(c.title),
      artist: tidy(c.artist_name),
      origin: tidy(c.origin),
      country: tidy(c.country),
      for_line: tidy(c.for_line),
      who_line: tidy(c.who_line),
      image_url: c.image_url || '',
      credit: tidy(c.credit),
    }));

    return Response.json({ drawings });
  } catch (error: any) {
    return Response.json({ error: error?.message || 'The room did not answer.' }, { status: 500 });
  }
}