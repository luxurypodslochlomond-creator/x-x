// ── THE RECORD'S OWN ADDRESS ──
// A citation is a promise: the address inside it has to resolve — for a reader now, for a
// research panel, for someone quoting the entry in fifty years. So the record never prints
// the address of the room it happens to be standing in while it is being edited: the
// platform's preview frame, or its temporary app address named after the app rather than
// the record. On the record's real home, the reader's own address is used exactly as it is.
//
// The record currently shares uf51.love with the wider family. Change this one line the day
// Janine's own domain is connected — every citation, card and share link follows it.

export const RECORD_HOME = 'https://uf51.love';
// Invitations and sign-in reminders use one working-room destination, matching the app invitation.
// Public citations and artwork retain the record's own address above.
export const RECORD_WORKROOM = 'https://uf51.love/CustodianRoom';

// The record has one home until Janine gives it its own address. This app also
// answers on other products' domains; visiting the record through one of those
// must never make citations, cards or shared links adopt that product's address.
export function recordOrigin() {
  return RECORD_HOME;
}

// The address of a page on the record: this page, unless another path is named.
export function recordAddress(path) {
  const where = path || (typeof window !== 'undefined' ? window.location.pathname : '/');
  return recordOrigin() + where;
}

// ── THE ADDRESS THAT CARRIES THE PICTURE ─────────────────────────────────────
// Brian, 13 December: "making most of images bro — as visually that's where it gets you".
// He was reading the highest-leverage fault on the record, and it was not a design one.
//
// Every unfurler that matters — WhatsApp, iMessage, Telegram, LinkedIn, Slack — reads
// index.html and never runs this app's JavaScript. index.html carries one card for the
// whole record: the painting. So a crisis in Benin and a solution in Bonaire both arrived
// in a message as the record's house picture with the record's own headline under it, and
// the photograph of the thing itself — the one thing a climate record cannot afford to
// leave behind — stayed in the browser where no crawler could see it.
//
// So an entry is handed out at the record's own unfurler, which answers a crawler with
// that entry's own photograph and its own line, and sends a reader straight on to the
// entry. The address is longer in a message than /e/<name>; what arrives in the message is
// the actual thing rather than a picture of the house.
export function entryShareLink(record) {
  if (!record?.id) return recordAddress();
  // A solution and a crisis live in one table and an action in another, and the two are told
  // apart by the field each one carries rather than by which screen is asking.
  const kind = record.action_type ? 'action' : 'solution';
  return recordAddress(`/functions/ogRedirect?page=ClimateEntry&id=${encodeURIComponent(record.id)}&k=${kind}`);
}