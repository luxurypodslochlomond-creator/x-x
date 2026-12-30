// ── THE YARD'S ONE DOOR ───────────────────────────────────────────────────────
// A book kept on one phone cannot tell a man with four trucks where any of them is. This
// function is the smallest wire that fixes that, and it is deliberately one-way: a phone may
// push a packet, and only the keeper's signed-in account may read the road back. Nothing is
// ever sent down to a cab, so a phone left on a seat gives up nothing but what is already on
// it, and a board that carries a customer's paperwork cannot exist.
//
// The code is the whole of the phone's authority. It is a shared secret, and it is honest to
// say so: whoever holds it can report to that yard. They cannot read a single row, they cannot
// change one, and they cannot discover another yard's code — those three doors are shut here,
// not by the database, because the database only ever sees the service role.
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

// No I, no O, no 0, no 1: a code that gets read down a phone or typed off a card must not be
// able to become a different code.
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode = () =>
  Array.from({ length: 8 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');

const text = (value, max) => String(value ?? '').trim().slice(0, max);
const count = (value) => {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 && n < 10000 ? Math.floor(n) : 0;
};

// `filter` with options answers with a page on some SDK versions and a plain list on others.
// One small reader so neither shape can turn into a silent empty board.
const rowsOf = (page) => (Array.isArray(page) ? page : page?.items || []);

const LAMPS = ['red', 'amber', 'green', 'off'];

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));
    const action = text(body.action, 20);

    // ── A PHONE REPORTS ────────────────────────────────────────────────────────
    // No sign-in: a driver will not make an account to tick a box, and asking him to would be
    // the friction that stops the thing being used. The code is the check, and it is checked
    // against a real yard before a single row is written.
    if (action === 'push') {
      const code = text(body.code, 12).toUpperCase();
      const phoneKey = text(body.phone_key, 60);
      if (!code || !phoneKey) {
        return Response.json({ error: 'A code and a phone key are needed to report.' }, { status: 400 });
      }
      const { items: yards } = await base44.asServiceRole.entities.RoadrunnerYard.filter(
        { code, active: true },
        { limit: 1 }
      ).then((page) => ({ items: rowsOf(page) }));
      if (!yards.length) {
        return Response.json({ error: 'That code is not one this yard knows.' }, { status: 404 });
      }

      const packet = {
        yard_code: code,
        phone_key: phoneKey,
        driver: text(body.driver, 60),
        vehicle: text(body.vehicle, 20),
        job_no: text(body.job_no, 40),
        from: text(body.from, 60),
        to: text(body.to, 60),
        lamp: LAMPS.includes(body.lamp) ? body.lamp : 'off',
        pod: body.pod === true,
        invoiced: body.invoiced === true,
        paid: body.paid === true,
        jobs_today: count(body.jobs_today),
        seen_at: new Date().toISOString(),
      };

      const { items: held } = await base44.asServiceRole.entities.RoadrunnerRoad.filter(
        { yard_code: code, phone_key: phoneKey },
        { limit: 1 }
      ).then((page) => ({ items: rowsOf(page) }));

      const saved = held.length
        ? await base44.asServiceRole.entities.RoadrunnerRoad.update(held[0].id, packet)
        : await base44.asServiceRole.entities.RoadrunnerRoad.create(packet);

      return Response.json({ ok: true, seen_at: saved.seen_at });
    }

    // ── THE OFFICE END ────────────────────────────────────────────────────────
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const myYard = async () => {
      const { items } = await base44.asServiceRole.entities.RoadrunnerYard.filter(
        { keeper_email: user.email },
        { limit: 1 }
      ).then((page) => ({ items: rowsOf(page) }));
      return items[0] || null;
    };

    if (action === 'open') {
      const held = await myYard();
      if (held) return Response.json({ yard: held });
      const yard = await base44.asServiceRole.entities.RoadrunnerYard.create({
        code: newCode(),
        name: text(body.name, 60) || 'The yard',
        keeper_email: user.email,
        active: true,
      });
      return Response.json({ yard });
    }

    // ── A MAN LEAVES ──────────────────────────────────────────────────────────
    // Brian, 30 December: "what if he only has two one week and 5 next". Men come and go, and a
    // code that cannot be changed is a code still sitting on the phone of the man who walked.
    // This is the only revoke there is, and it says so rather than pretending to be a roster:
    // the old code stops opening the yard the moment this returns, and every phone has to be
    // given the new link once. The board is cleared with it, because a frozen row for a man who
    // is no longer on the firm is noise and not history — his own sheet stays on his phone.
    if (action === 'rotate') {
      const yard = await myYard();
      if (!yard) return Response.json({ error: 'There is no yard on this account.' }, { status: 404 });
      const updated = await base44.asServiceRole.entities.RoadrunnerYard.update(yard.id, {
        code: newCode(),
      });
      await base44.asServiceRole.entities.RoadrunnerRoad.deleteMany({ yard_code: yard.code });
      return Response.json({ yard: updated });
    }

    if (action === 'read') {
      const yard = await myYard();
      if (!yard) return Response.json({ yard: null, roads: [], now: new Date().toISOString() });
      const roads = rowsOf(
        await base44.asServiceRole.entities.RoadrunnerRoad.filter(
          { yard_code: yard.code },
          { sort: '-seen_at', limit: 40 }
        )
      );
      return Response.json({ yard, roads, now: new Date().toISOString() });
    }

    return Response.json({ error: 'Unknown action.' }, { status: 400 });
  } catch (error) {
    if (error.status === 429) {
      const { headers } = error.originalError?.response ?? error.response ?? error;
      return Response.json(
        { error: error.message },
        { status: 429, headers: { 'Retry-After': headers?.get?.('retry-after') ?? '60' } }
      );
    }
    return Response.json({ error: error.message }, { status: 500 });
  }
}