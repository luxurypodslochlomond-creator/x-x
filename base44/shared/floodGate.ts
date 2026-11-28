// ── A TURNSTILE IN FRONT OF THE DOORS THAT COST MONEY ─────────────────────────
// The record's expensive doors — the answer engine, the tongues, the screener, the
// machine's reading of a drawing — each call a model, and each call is paid for. A script
// pointed at any of them can empty the record's credits in an afternoon and leave the room
// unable to answer anybody, which on the morning of a workshop is the same thing as being
// down. This is not a security system and it does not pretend to be one: it is a turnstile,
// per caller, per door, per ten minutes.
//
// Two rules matter more than any limit:
//
//   1. IT FAILS OPEN. If the counter cannot be read or written — the table is slow, the
//      request is odd, the entity is not there — the door opens and the request goes
//      through untouched. A turnstile that can jam the room shut is a worse fault than the
//      one it is answering, and it would jam it for everybody at once.
//
//   2. THE LIMITS SIT WELL ABOVE A ROOMFUL OF PEOPLE. A workshop on one shared school
//      connection must never meet this. A script doing thousands of calls meets it on its
//      first burst, which is the whole point.

const WINDOW_MS = 10 * 60 * 1000;

function callerOf(req: Request) {
  const forwarded = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwarded || req.headers.get('x-real-ip') || 'unknown';
}

export async function allowRequest(base44: any, req: Request, door: string, limit: number): Promise<boolean> {
  try {
    const key = `${door}::${callerOf(req)}`;
    const found = await base44.asServiceRole.entities.FloodGate.filter(
      { key },
      { sort: '-created_date', limit: 1 },
    );
    const row = Array.isArray(found) ? found[0] : found?.items?.[0];
    const now = Date.now();

    if (!row) {
      await base44.asServiceRole.entities.FloodGate.create({
        key,
        window_start: new Date(now).toISOString(),
        count: 1,
      });
      return true;
    }

    const started = new Date(row.window_start).getTime();
    if (!Number.isFinite(started) || now - started > WINDOW_MS) {
      await base44.asServiceRole.entities.FloodGate.update(row.id, {
        window_start: new Date(now).toISOString(),
        count: 1,
      });
      return true;
    }

    const used = Number(row.count) || 0;
    if (used >= limit) return false;

    await base44.asServiceRole.entities.FloodGate.update(row.id, { count: used + 1 });
    return true;
  } catch (error) {
    // Fails open, on purpose. See rule 1 above.
    console.warn('[floodGate] open because the counter could not be kept:', (error as Error)?.message);
    return true;
  }
}