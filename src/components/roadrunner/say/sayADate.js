// ── WHAT HE SAID, TURNED INTO A LINE ────────────────────────────────────────
// Voice is only worth having in a yard if it does something a thumb cannot: a man in the
// rain with a torch in his mouth says "MOT due the fourteenth of March, every year" and the
// date is on the wagon before he has taken his glove off.
//
// ── WHY THIS IS ARITHMETIC AND NOT A MODEL ──────────────────────────────────
// It would be easy to hand the sentence to a language model and take back a date. It would
// also be uncheckable: the one number on this book that can cost a man his licence would be
// arriving from somewhere he cannot inspect. So the reading is a small, fixed set of rules,
// written down here in plain sight, and every rule can be argued with by reading the file.
// If it cannot find a date it says so by leaving the field empty — it never fills a date in
// from a guess, and it never sets an interval he did not say out loud.
//
// The year is the only place a guess is unavoidable, and it is a narrow one: a date with no
// year on it that has already gone means the next one — "March" said in December is next
// March, because a date in the past cannot be what he is telling you about.
import { iso, today } from '@/components/roadrunner/trucks/vehicleLamps';

const MONTHS = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december',
];

// Speech engines return whatever they like, so a month is matched by its stem: "mar", "march",
// "sept", "september" all land on the same month.
const MONTH_STEM = 'jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?';
const monthOf = (word) => MONTHS.findIndex((name) => name.startsWith(String(word).slice(0, 3).toLowerCase()));

const COUNT = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, a: 1, an: 1 };
const COUNT_WORDS = Object.keys(COUNT).join('|');
const countOf = (word) => (/^\d+$/.test(String(word)) ? Number(word) : COUNT[word] || 1);

// Ordinals, because that is how a man says a date out loud: "the fourteenth".
const UNIT = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth'];
const TEEN = ['tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth'];
const ORDINALS = (() => {
  const map = {};
  UNIT.forEach((word, n) => { if (word) map[word] = n; });
  TEEN.forEach((word, index) => { map[word] = 10 + index; });
  map.twentieth = 20;
  map.thirtieth = 30;
  for (let unit = 1; unit <= 9; unit += 1) {
    map[`twenty ${UNIT[unit]}`] = 20 + unit;
    map[`thirty ${UNIT[unit]}`] = 30 + unit;
  }
  map['thirty first'] = 31;
  return map;
})();

const WEEKDAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

// The names a man actually says. First match wins, so the more specific one is listed first.
const KNOWN = [
  { label: 'MOT', hit: /\bmot\b/ },
  { label: 'O-licence', hit: /o licence|operator licen|operators licen|o-licence/ },
  { label: 'safety inspection', hit: /inspect|six week|6 week|safety/ },
  { label: 'tacho calibration', hit: /tacho|calibrat/ },
  { label: 'tacho card', hit: /tacho card|digi ?card|driver card/ },
  { label: 'trailer test', hit: /trailer test/ },
  { label: 'waste carrier', hit: /waste carrier|waste licen/ },
  { label: 'insurance', hit: /insurance/ },
  { label: 'driver CPC', hit: /\bcpc\b/ },
  { label: 'driving licence', hit: /driving licen|licence|license/ },
  { label: 'medical', hit: /medical/ },
];

// A day that does not exist (31 February) comes back as nothing rather than as March.
const at = (year, month, day) => {
  const date = new Date(year, month, day);
  return date.getMonth() === month && date.getDate() === day ? date : null;
};

const spoken = (said) => {
  let text = ` ${String(said).toLowerCase().replace(/[.,;!?"'’]/g, ' ').replace(/\s+/g, ' ').trim()} `;
  Object.entries(ORDINALS).forEach(([word, number]) => { text = text.split(` ${word} `).join(` ${number} `); });
  return text.replace(/\b(\d{1,2})(?:st|nd|rd|th)\b/g, '$1');
};

const leftovers = (text) =>
  text
    .replace(/\b(due|on|by|before|after|the|a|an|every|in|of|next|this|coming|is|it|its|my|his|her|our|out|runs|run|expires|expiring|expiry|renew|renewal|needs|need|doing|done|get|got|and|to|for|about)\b/g, ' ')
    .replace(new RegExp(`\\b(${MONTH_STEM})\\b`, 'g'), ' ')
    .replace(/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/g, ' ')
    .replace(/\b(days?|weeks?|months?|years?)\b/g, ' ')
    .replace(/\b\d{1,4}\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// ── THE READER ───────────────────────────────────────────────────────────────
// Returns the whole reading, including the words it heard, so a sheet can print them back
// beside the line. A man who can see the sentence the book acted on can catch a mishearing
// in a second; a man who is only shown the result cannot catch it at all.
export function readADate(said = '') {
  const heard = String(said).trim();
  const text = spoken(heard);
  const now = today();
  let due = null;

  // how often it comes round — only if he said it
  let repeat = 'none';
  let every = 1;
  const cycle = text.match(new RegExp(`every\\s+(?:(\\d{1,2}|${COUNT_WORDS})\\s+)?(day|week|month|year)s?`));
  if (cycle) {
    every = Math.max(1, countOf(cycle[1] || 'one'));
    repeat = `${cycle[2]}s`;
  } else if (/\b(annually|yearly)\b/.test(text)) {
    repeat = 'years';
  } else if (/\bmonthly\b/.test(text)) {
    repeat = 'months';
  } else if (/\bweekly\b/.test(text)) {
    repeat = 'weeks';
  }
  // A form that only counts weeks, months and years: a fortnightly line is two weeks.
  if (repeat === 'days') {
    repeat = 'weeks';
    every = Math.max(1, Math.round(every / 7));
  }

  const isoMatch = text.match(/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/);
  const slash = text.match(/\b(\d{1,2})[\/.](\d{1,2})(?:[\/.](\d{2,4}))?\b/);
  const dayMonth = text.match(new RegExp(`\\b(\\d{1,2})\\s+(?:of\\s+)?(${MONTH_STEM})(?:\\s+(\\d{4}))?\\b`));
  const monthDay = text.match(new RegExp(`\\b(${MONTH_STEM})\\s+(?:the\\s+)?(\\d{1,2})(?:\\s+(\\d{4}))?\\b`));
  const inCount = text.match(new RegExp(`\\bin\\s+(\\d{1,2}|${COUNT_WORDS})\\s+(day|week|month|year)s?\\b`));
  const weekday = text.match(/\b(?:next\s+|this\s+|coming\s+)?(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/);

  if (isoMatch) {
    due = at(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]));
  } else if (slash) {
    const rawYear = slash[3];
    const year = rawYear ? (rawYear.length === 2 ? 2000 + Number(rawYear) : Number(rawYear)) : now.getFullYear();
    due = at(year, Number(slash[2]) - 1, Number(slash[1]));
    if (due && !rawYear && due < now) due = at(year + 1, Number(slash[2]) - 1, Number(slash[1]));
  }

  if (!due && dayMonth) {
    const month = monthOf(dayMonth[2]);
    const day = Number(dayMonth[1]);
    const year = dayMonth[3] ? Number(dayMonth[3]) : now.getFullYear();
    due = at(year, month, day);
    if (due && !dayMonth[3] && due < now) due = at(year + 1, month, day);
  }

  if (!due && monthDay) {
    const month = monthOf(monthDay[1]);
    const day = Number(monthDay[2]);
    const year = monthDay[3] ? Number(monthDay[3]) : now.getFullYear();
    due = at(year, month, day);
    if (due && !monthDay[3] && due < now) due = at(year + 1, month, day);
  }

  if (!due && inCount) {
    const count = countOf(inCount[1]);
    const date = new Date(now);
    if (inCount[2] === 'day') date.setDate(date.getDate() + count);
    if (inCount[2] === 'week') date.setDate(date.getDate() + count * 7);
    if (inCount[2] === 'month') date.setMonth(date.getMonth() + count);
    if (inCount[2] === 'year') date.setFullYear(date.getFullYear() + count);
    due = date;
  }

  if (!due && weekday) {
    const target = WEEKDAYS.indexOf(weekday[1]);
    const date = new Date(now);
    let gap = (target - date.getDay() + 7) % 7;
    if (!gap) gap = 7;
    date.setDate(date.getDate() + gap);
    due = date;
  }

  if (!due && /\btomorrow\b/.test(text)) {
    const date = new Date(now);
    date.setDate(date.getDate() + 1);
    due = date;
  }
  if (!due && /\btoday\b/.test(text)) due = new Date(now);
  if (!due && /\bnext week\b/.test(text)) {
    const date = new Date(now);
    date.setDate(date.getDate() + 7);
    due = date;
  }
  if (!due && /\bnext month\b/.test(text)) {
    const date = new Date(now);
    date.setMonth(date.getMonth() + 1);
    due = date;
  }

  const known = KNOWN.find((row) => row.hit.test(text));
  const label = known
    ? known.label
    : leftovers(text).split(' ').filter(Boolean).slice(0, 6).join(' ');

  return {
    heard,
    label,
    due_on: due ? iso(due) : '',
    repeat,
    every,
    gotDate: Boolean(due),
  };
}