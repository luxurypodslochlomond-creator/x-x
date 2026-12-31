// ── WHAT A MAN SAID, PLACED AGAINST WHAT THE BOOK ALREADY KNOWS ──────────────
// The conversation on "your say" reads a man's words against a hand-written table in
// roadrunnerIntel.js. That table is the right authority — a person wrote it, it can be read
// and argued with, and it works with no signal at all — but it matches on words, so a driver
// who says it his own way ("sat in a lay-by three hours while they found a stamp for the CMR")
// gets the generic page, and the generic page is the one thing on this product that helps
// nobody. That is the "zero intelligence" Brian felt on 31 December, and he was right.
//
// So the model does the one job a keyword table cannot: it understands the sentence and says
// which of the book's own answers this is. It is deliberately NOT asked to write the answer,
// give a rate, rule on the law or decide whether money is held — those live in the table, where
// a person put them, and a machine improvising them is exactly the confident-wrong thing this
// book refuses. The model only points. The book answers.
import { base44 } from '@/api/base44Client';

export async function matchIntel(text, entries) {
  const words = String(text || '').trim();
  if (!words) return '';
  const list = entries
    .map((entry) => `- key "${entry.key}": ${entry.ask} — ${entry.title}`)
    .join('\n');

  const result = await base44.integrations.Core.InvokeLLM({
    prompt: `A British lorry driver has described a problem at a delivery, a collection, a border or on the wagon itself. Below are the problems this book already has an answer for, each with a key.

Choose the single key whose problem is the same situation as his, even when he uses different words, slang, or describes a symptom rather than the cause. A seal that does not match the paperwork is the same problem as a load that has been tampered with. A queue that will not let him in is the same problem as a gate refusing a booking. Only choose a key when his situation genuinely matches it.

If nothing on the list is his situation, return an empty key. Do not guess, and do not choose the nearest thing if it is not the same thing — a wrong answer here sends him to the wrong paperwork.

The problems the book answers:
${list}

The driver's own words:
"${words}"

Return the key only.`,
    response_json_schema: {
      type: 'object',
      properties: {
        key: { type: 'string', description: 'One key from the list, or an empty string if none of them is his situation.' },
      },
      required: ['key'],
    },
  });

  const key = String(result?.key || '').trim().toLowerCase();
  return entries.some((entry) => entry.key === key) ? key : '';
}