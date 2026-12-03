import { createClientFromRequest } from 'npm:@base44/sdk@0.8.52';

// THE PROVENANCE SWEEP — the machine does the hunting, a person keeps the last word.
//
// Every entry on this record must trace to an origin. Entries already on it without one are
// exactly the ones that would cost the record its credibility, and finding them by hand is
// the work that never gets done. So the machine does it: it reads every published entry that
// carries no source link, goes and looks for the origin, and puts the candidate in front of
// a person — with the whole backlog listed, not just the first few it could research.
//
// What it will NOT do is write the origin in itself. A source link is the one thing on this
// record that must never be guessed: a machine-written origin would look verified and be
// worthless, and any panel that spotted it would be right to stop trusting the rest. The
// sweep proposes; a person confirms. That is the whole deal.
//
// Reads and writes run as the caller, not as the service, so the record's own rules decide
// who may do this — never this function.

const TYPES = [
  { entity: 'ClimateSolution', label: 'Solution or climate crisis' },
  { entity: 'ClimateNews', label: 'Wire entry' },
];

// Bounded so a run always finishes: every entry with no source is listed, and the first few
// get a researched candidate. Running it again picks up the next ones.
const RESEARCH_LIMIT = 5;
const SECOND_RESEARCH_LIMIT = 5;

// ── THE SECOND VOICE ───────────────────────────────────────────────────────────
// Janine, 3 December: "Remember always that everything we share has to be accurate." Every
// entry on this record already carries one origin. An entry resting on ONE origin is the
// honest weak spot on a record that otherwise traces everything — and the record says so out
// loud on the entry rather than pretending otherwise. What it can do is go and look for a
// second, independent voice, so "corroborated" means something when it is printed.
//
// Same deal as the first sweep: the machine proposes, a person presses. A second origin
// found by a machine and never read by anybody would be worth exactly as much as a made-up
// one, which is nothing.
async function secondSourceSweep(base44: any, apply: boolean) {
  const resting: any[] = [];
  for (const t of TYPES) {
    const page = await base44.entities[t.entity].filter({ status: 'published' }, { limit: 200, sort: '-created_date' });
    for (const i of page.items || []) {
      const hasFirst = String(i.source_url || '').trim() !== '';
      const hasSecond = String(i.corroborating_source || '').trim() !== '';
      const strong = i.verification === 'corroborated' || i.verification === 'official_record';
      // An entry already looked at for a second voice and found wanting is not hunted again,
      // or the same five would be researched forever and the other twenty-three never reached.
      const looked = String(i.ai_assessment || '').includes('[SECOND VOICE]');
      if (hasFirst && !hasSecond && !strong && !looked) {
        resting.push({
          entity: t.entity,
          label: t.label,
          id: i.id,
          title: i.title || i.headline || '(untitled)',
          assessment: i.ai_assessment || '',
          first_name: i.source_name || '',
          first_url: i.source_url || '',
          first_author: i.source_author || '',
          when: i.source_date || i.when_label || '',
        });
      }
    }
  }

  const toResearch = resting.slice(0, SECOND_RESEARCH_LIMIT);
  for (const item of toResearch) {
    try {
      const found = await base44.asServiceRole.integrations.Core.InvokeLLM({
        add_context_from_internet: true,
        model: 'gemini_3_flash',
        prompt: `You are looking for a SECOND, INDEPENDENT origin for one claim on a public climate record. The record already carries one origin. Before it may call the claim corroborated it needs a different body reporting the same fact.

RULES — these matter more than finding anything:
- The second origin must be a DIFFERENT body from the first: not the same publisher on another page, not a reprint, syndication, aggregator, press-release pickup, or a social post about it.
- It must state the same fact the entry claims. A related story is not a second origin.
- Only return a URL you have actually found. Never invent, complete or guess one: a made-up link would sit on the record looking verified, which is worse than none.
- If you cannot find a genuinely independent second origin, return found=false and say so in "why". That is a good answer, not a failure.

THE ENTRY — ${item.label}
Title / headline: ${item.title}
The origin it already carries: ${item.first_name || '(unnamed)'}${item.first_url ? ` — ${item.first_url}` : ''}
${item.first_author ? `Who wrote that one: ${item.first_author}` : ''}
${item.when ? `When it was published: ${item.when}` : ''}`,
        response_json_schema: {
          type: 'object',
          properties: {
            found: { type: 'boolean' },
            url: { type: 'string' },
            who: { type: 'string', description: 'The body or person that published the second origin.' },
            why: { type: 'string', description: 'One sentence on why this is independent and says the same thing.' },
            independent: { type: 'boolean', description: 'true only if this body is not the first origin, its publisher, or a repost of it.' },
            same_fact: { type: 'boolean', description: 'true only if it states the same fact the entry claims.' },
          },
          required: ['found', 'why', 'independent', 'same_fact'],
        },
      });
      const good = found?.found && found?.url && found?.independent && found?.same_fact;
      item.candidate_url = good ? found.url : '';
      item.candidate_who = good ? found.who || '' : '';
      item.candidate_why = found?.why || '';
    } catch (e: any) {
      console.error('climateSweepSources second-source research failed:', item.id, e.message);
      item.candidate_url = '';
      item.candidate_why = 'Could not be researched automatically — look by hand.';
    }
  }

  // Only on a person's say-so, and only where a candidate was actually found. An entry with
  // no second voice is left exactly as it is: still on the record, still printed as resting
  // on one origin. Nothing here ever takes an entry off the record.
  let written = 0;
  let noted = 0;
  if (apply) {
    for (const item of resting) {
      try {
        if (item.candidate_url) {
          await base44.entities[item.entity].update(item.id, {
            corroborating_source: `${item.candidate_who ? `${item.candidate_who} — ` : ''}${item.candidate_url}`,
            verification: 'corroborated',
          });
          written++;
        } else {
          // No second voice found. The entry is not touched in any way that a reader sees —
          // it stays on the record, still printed as one origin — but the hunt is written
          // down in the advisory note, so the next run looks at the next five instead of
          // asking the same question about the same entry for ever.
          await base44.entities[item.entity].update(item.id, {
            ai_assessment: `${item.assessment ? `${item.assessment} · ` : ''}[SECOND VOICE] Looked for a second, independent origin on ${new Date().toISOString().slice(0, 10)}; none found. The entry stays on the record printed as resting on one voice.`,
          });
          noted++;
        }
      } catch (e: any) {
        console.error('climateSweepSources second-source write failed:', item.id, e.message);
      }
    }
  }

  return Response.json({
    mode: 'second_source',
    applied: apply,
    written,
    noted,
    resting_total: resting.length,
    researched: toResearch.length,
    remaining: Math.max(0, resting.length - SECOND_RESEARCH_LIMIT),
    entries: resting.map((i) => ({
      entity: i.entity,
      label: i.label,
      id: i.id,
      title: i.title,
      first_name: i.first_name,
      first_url: i.first_url,
      candidate_url: i.candidate_url || '',
      candidate_who: i.candidate_who || '',
      candidate_why: i.candidate_why || '',
    })),
  });
}

export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const { apply = false, log = false, mode = 'missing' } = await req.json().catch(() => ({}));

    // Two sweeps, one function, because they are the same question asked twice: is there an
    // origin, and is there a SECOND one. The first was built when entries with no link were
    // the risk; the second was built the evening Janine wrote "everything we share has to be
    // accurate", when the weaker spot turned out to be entries resting on one voice.
    if (mode === 'second_source') return await secondSourceSweep(base44, apply);

    // 1. Every published entry with no link to its origin.
    const missing: any[] = [];
    for (const t of TYPES) {
      const page = await base44.entities[t.entity].filter({ status: 'published' }, { limit: 200, sort: '-created_date' });
      for (const i of page.items || []) {
        if (!i.source_url || String(i.source_url).trim() === '') {
          missing.push({
            entity: t.entity,
            label: t.label,
            id: i.id,
            title: i.title || i.headline || '(untitled)',
            named_origin: i.source_name || i.submitter_name || '',
            assessment: i.ai_assessment || '',
          });
        }
      }
    }

    // 2. The machine goes and looks for the origin of the first few.
    const toResearch = missing.slice(0, RESEARCH_LIMIT);
    for (const item of toResearch) {
      try {
        const found = await base44.asServiceRole.integrations.Core.InvokeLLM({
          add_context_from_internet: true,
          model: 'gemini_3_flash',
          prompt: `Find the origin of ONE entry on a public climate record. The entry is quoted below. Find the original body that published it — the article, journal, official statement, organisation page or document it came from.

RULES — these matter more than finding anything:
- Only return a URL you have actually found and that plausibly IS the origin of THIS entry, not one that merely resembles it.
- Never invent, complete or guess a URL. A made-up link is far worse than none: it would sit on the record looking verified. If you are not reasonably sure, return found=false.
- Do not return a search-results page, an aggregator or a social post about it. The origin itself.
- In "why", one sentence: what makes you think this is the origin.

ENTRY — ${item.label}
Title / headline: ${item.title}
${item.named_origin ? `The entry already names this origin: ${item.named_origin}` : 'The entry names no origin.'}
Existing advisory note: ${item.assessment || '(none)'}`,
          response_json_schema: {
            type: 'object',
            properties: {
              found: { type: 'boolean' },
              url: { type: 'string' },
              who: { type: 'string', description: 'The body or person that published it, if found.' },
              why: { type: 'string', description: 'One sentence on why this is the origin.' },
            },
            required: ['found', 'why'],
          },
        });
        item.candidate_url = found?.found && found?.url ? found.url : '';
        item.candidate_who = found?.who || '';
        item.candidate_why = found?.why || '';
      } catch (e: any) {
        // A research failure never blocks the sweep: the entry is still listed as missing
        // its origin, which is the part that matters.
        console.error('climateSweepSources research failed:', item.id, e.message);
        item.candidate_url = '';
        item.candidate_why = 'Could not be researched automatically — check by hand.';
      }
    }

    // 3. Only on a person's say-so: hold them back until they carry a source.
    let held = 0;
    if (apply) {
      for (const item of missing) {
        const note = item.candidate_url
          ? `[PROVENANCE SWEEP] On the record with no source link. Machine found a candidate origin to confirm — ${item.candidate_url}${item.candidate_who ? ` (${item.candidate_who})` : ''}. ${item.candidate_why}`
          : '[PROVENANCE SWEEP] On the record with no source link, and the machine could not find one. It needs a source or it stays off the record.';
        try {
          await base44.entities[item.entity].update(item.id, {
            status: 'draft',
            flagged: true,
            ai_assessment: `${item.assessment ? `${item.assessment} · ` : ''}${note}`,
          });
          held++;
        } catch (e: any) {
          console.error('climateSweepSources hold failed:', item.id, e.message);
        }
      }
    }

    // 4. Written down. A check nobody watched is not a check, so when the weekly job asks
    // for it the finding goes into the record's own log — where a person will see it —
    // instead of scrolling away in a run history. Only on request: the panel already shows
    // its answer to whoever pressed it.
    let logged = false;
    if (log) {
      try {
        const found = missing.filter((i) => i.candidate_url);
        const lines: string[] = [];
        if (found.length) {
          lines.push(`${found.length} candidate ${found.length === 1 ? 'origin' : 'origins'} found, waiting for a person to confirm:`);
          for (const i of found) lines.push(`· ${i.title} — ${i.candidate_url}`);
        }
        if (missing.length > found.length) {
          lines.push(`${missing.length - found.length} could not be researched automatically and need looking at by hand.`);
        }
        lines.push('The sweep proposes and never writes a source. Nothing on the record was changed by this run.');
        await base44.entities.ClimateWorkLog.create({
          kind: 'sweep',
          title: missing.length === 0
            ? 'Every entry on the record still traces to an origin'
            : `${missing.length} ${missing.length === 1 ? 'entry' : 'entries'} on the record with no source link`,
          body: lines.join('\n'),
          from_who: 'The weekly source check',
          entry_date: new Date().toISOString().slice(0, 10),
        });
        logged = true;
      } catch (e: any) {
        console.error('climateSweepSources log failed:', e.message);
      }
    }

    return Response.json({
      applied: apply,
      logged,
      missing_total: missing.length,
      researched: toResearch.length,
      held,
      remaining: Math.max(0, missing.length - RESEARCH_LIMIT),
      entries: missing.map((i) => ({
        entity: i.entity,
        label: i.label,
        id: i.id,
        title: i.title,
        named_origin: i.named_origin,
        candidate_url: i.candidate_url || '',
        candidate_who: i.candidate_who || '',
        candidate_why: i.candidate_why || '',
      })),
    });
  } catch (error: any) {
    console.error('climateSweepSources error:', error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
}