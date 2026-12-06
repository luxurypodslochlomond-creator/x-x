import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

// ── KNOCKING ON EVERY DOOR THE RECORD PRINTS ──────────────────────────────────
// Janine, 3 December: "Remember always that everything we share has to be accurate."
// The record already hunts for entries that carry NO origin (climateSweepSources). What it
// never did was go back and open the origins it already prints. Links rot: journals move,
// pages vanish, a ministry reorganises its website, and the citation a reader was promised
// is a blank page. Nobody notices, because nobody opens forty links by hand.
//
// So this walks every address on the record, writes down what came back, and puts the broken
// ones where a person will see them.
//
// WHAT IT WILL NEVER DO: replace a dead link with one that looks right. A plausible wrong
// link is the single failure a reader cannot catch, and it would be worth less than no link
// at all. This function only reports. A person finds the real address or leaves the entry as
// it is, honestly missing its origin.
//
// AND IT DOES NOT OVER-CLAIM. A site that refuses a robot is not dead. A site that times out
// is not dead. Calling a good source broken is its own kind of lie, so only a page that has
// genuinely gone is marked dead, and the raw status is printed so a reader can judge it.

const TYPES = [
  { entity: 'ClimateSolution', type: 'solution', title: (r: any) => r.title },
  { entity: 'ClimateAction', type: 'action', title: (r: any) => r.title },
  { entity: 'ClimateNews', type: 'news', title: (r: any) => r.headline },
];

// A run has five minutes and six connections. Sixty addresses keeps a run to well under a
// minute, and running it again picks up the next sixty — starting with whichever link has
// gone longest unchecked, so pressing it a few times walks the whole record.
const LINKS_PER_RUN = 60;
const BATCH = 6;
const TIMEOUT_MS = 8000;

// Statuses that mean "there is a page here, it just will not talk to a machine". A sign-in
// wall, a robot block, a rate limit: the source is fine, our check is the thing being
// refused. This must never be printed as a broken link.
const BLOCKED = new Set([401, 403, 405, 418, 429, 451]);

async function checkOne(url: string) {
  const checkedAt = new Date().toISOString();
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: {
        // An honest name, not a pretend browser. If a site blocks this, that is a fact worth
        // recording rather than a fact worth hiding.
        'user-agent': 'TogetherChangeClimate-LinkCheck/1.0 (checking its own citations)',
        accept: 'text/html,application/xhtml+xml,application/pdf;q=0.9,*/*;q=0.8',
      },
    });
    const status = res.status;
    // The body is not wanted: close it so the connection is released.
    try { await res.body?.cancel(); } catch { /* already closed */ }

    if (status >= 200 && status < 400) {
      return { state: 'resolves', http_status: status, checked_at: checkedAt, note: '' };
    }
    if (BLOCKED.has(status)) {
      return {
        state: 'blocked',
        http_status: status,
        checked_at: checkedAt,
        note: 'The site answered but will not let a machine read it. The source itself is very likely fine.',
      };
    }
    if (status === 404 || status === 410) {
      return {
        state: 'dead',
        http_status: status,
        checked_at: checkedAt,
        note: status === 410
          ? 'The publisher has taken this page down and says so.'
          : 'No such page. The address no longer opens anything.',
      };
    }
    return {
      state: 'unreachable',
      http_status: status,
      checked_at: checkedAt,
      note: 'The site answered with an error. That may be temporary, so this is not called dead.',
    };
  } catch (e: any) {
    const timedOut = String(e?.name || '').includes('Timeout') || String(e?.message || '').toLowerCase().includes('timeout');
    return {
      state: 'unreachable',
      http_status: 0,
      checked_at: checkedAt,
      note: timedOut
        ? 'The site did not answer in time. That may be temporary, so this is not called dead.'
        : `Could not be reached: ${e?.message || 'unknown error'}`,
    };
  }
}

export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);

    // A keeper's work, and only a keeper's: this reads the record's whole body of entries and
    // writes the public table about them.
    const user = await base44.auth.me().catch((e: any) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

    // 2. Every link the record prints, on every published entry.
    const targets: any[] = [];
    for (const t of TYPES) {
      const page = await base44.entities[t.entity].filter({ status: 'published' }, { limit: 200, sort: '-created_date' });
      for (const r of page.items || []) {
        if (r.source_url && String(r.source_url).trim()) {
          targets.push({
            entry_type: t.type,
            entry_id: r.id,
            entry_title: t.title(r) || '(untitled)',
            source_name: r.source_name || '',
            kind: 'source',
            url: String(r.source_url).trim(),
          });
        }
        // The film is a promise too, and it rots the same way. Only the wire carries one.
        if (t.type === 'news' && r.film_url && String(r.film_url).trim()) {
          targets.push({
            entry_type: t.type,
            entry_id: r.id,
            entry_title: t.title(r) || '(untitled)',
            source_name: r.source_name || '',
            kind: 'film',
            url: String(r.film_url).trim(),
          });
        }
      }
    }

    // 3. What was found last time, so the stalest addresses are the ones knocked on next and
    // pressing this twice does not check the same sixty forever.
    const known = await base44.entities.ClimateLinkCheck.list('-checked_at', 2000);
    const lastSeen = new Map<string, any>();
    for (const row of known || []) {
      const key = `${row.entry_id}|${row.kind || 'source'}|${row.url}`;
      const current = lastSeen.get(key);
      if (!current || String(row.checked_at || '') > String(current.checked_at || '')) lastSeen.set(key, row);
    }

    const ordered = targets
      .map((t) => ({ ...t, previous: lastSeen.get(`${t.entry_id}|${t.kind}|${t.url}`) }))
      .sort((a, b) => String(a.previous?.checked_at || '').localeCompare(String(b.previous?.checked_at || '')));

    const batch = ordered.slice(0, 60);

    // 4. Knock. Six at a time, and one failure never stops the run.
    const results: any[] = [];
    for (let i = 0; i < batch.length; i += BATCH) {
      const slice = batch.slice(i, i + BATCH);
      const settled = await Promise.allSettled(slice.map((t) => checkOne(t.url)));
      settled.forEach((s, index) => {
        const target = slice[index];
        const answer = s.status === 'fulfilled'
          ? s.value
          : { state: 'unreachable', http_status: 0, checked_at: new Date().toISOString(), note: 'The check itself failed.' };
        results.push({ ...target, ...answer });
      });
    }

    // 5. Written down. One line per address, updated rather than duplicated, so this table
    // stays a list of the record's links and not a history of every time we looked.
    let written = 0;
    for (const r of results) {
      const fields = {
        entry_type: r.entry_type,
        entry_id: r.entry_id,
        entry_title: r.entry_title,
        source_name: r.source_name,
        kind: r.kind,
        url: r.url,
        state: r.state,
        http_status: r.http_status,
        checked_at: r.checked_at,
        note: r.note,
      };
      try {
        if (r.previous?.id) await base44.entities.ClimateLinkCheck.update(r.previous.id, fields);
        else await base44.entities.ClimateLinkCheck.create(fields);
        written++;
      } catch (e: any) {
        console.error('climateCheckLinks write failed:', r.url, e.message);
      }
    }

    const dead = results.filter((r) => r.state === 'dead');

    return Response.json({
      ok: true,
      checked: results.length,
      written,
      total_links: targets.length,
      remaining: Math.max(0, ordered.length - batch.length),
      dead: dead.length,
      blocked: results.filter((r) => r.state === 'blocked').length,
      unreachable: results.filter((r) => r.state === 'unreachable').length,
      broken: dead.map((r) => ({
        entry_type: r.entry_type,
        entry_id: r.entry_id,
        entry_title: r.entry_title,
        source_name: r.source_name,
        kind: r.kind,
        url: r.url,
        http_status: r.http_status,
      })),
    });
  } catch (error: any) {
    console.error('climateCheckLinks error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
}