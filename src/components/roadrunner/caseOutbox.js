import { base44 } from '@/api/base44Client';

// ── NOTHING TYPED IS EVER LOST ────────────────────────────────────────────────
// Brian, 21 December: "mind can't lose anything — Jane sends in cases, we miss anything, zero
// loss bro." He is right, and it is the one fault that cannot be argued away: a man writes out
// the thing that costs him most, the signal drops at the barrier, and the page is gone. He does
// not write it twice. The case is not late — it never existed.
//
// So a case is written down on the phone before it is ever sent. Two shelves, both on the
// device:
//
//   · the draft  — every keystroke of the written page, so a phone that dies mid-sentence opens
//                  again with the sentence still on it;
//   · the outbox — a case that has been handed in, held here until the server has answered with
//                  a record id. Only then is it marked sent. A case is never deleted from this
//                  phone until something else is holding it.
//
// The rule the whole file is built on: nothing leaves the outbox on a maybe. A send that times
// out, a flat battery, a closed tab — the case is still here in the morning, and the next time
// the page opens it goes again by itself. If that means the odd case arrives twice, then the
// odd case arrives twice: a duplicate can be deleted in a second, and a lost case cannot be
// recovered at all.
const OUTBOX = 'roadrunner:cases:v1';
const DRAFT = 'roadrunner:case:draft:v1';

// How many sent cases are kept as receipts on the phone. Enough for a man to see that his last
// few went, without the shelf growing for a year.
const KEEP_SENT = 20;

const read = () => {
  try {
    const held = JSON.parse(localStorage.getItem(OUTBOX) || '[]');
    return Array.isArray(held) ? held : [];
  } catch {
    return [];
  }
};

const write = (rows) => {
  try {
    localStorage.setItem(OUTBOX, JSON.stringify(rows));
    return true;
  } catch {
    // No room on the device. The caller says so out loud rather than pretending.
    return false;
  }
};

// ── THE DRAFT ────────────────────────────────────────────────────────────────
// Kept as the form itself, so reopening the page puts a man back exactly where he was.
export const readDraft = () => {
  try {
    const held = JSON.parse(localStorage.getItem(DRAFT) || 'null');
    return held && typeof held === 'object' ? held : null;
  } catch {
    return null;
  }
};

export const saveDraft = (form) => {
  try {
    localStorage.setItem(DRAFT, JSON.stringify(form));
  } catch {
    // A draft that will not save is not worth interrupting a man for; the outbox still holds
    // anything he actually hands in.
  }
};

export const clearDraft = () => {
  try {
    localStorage.removeItem(DRAFT);
  } catch {
    /* nothing to do */
  }
};

// ── THE OUTBOX ───────────────────────────────────────────────────────────────
export const waitingCases = () => read().filter((row) => row.state === 'pending');

export const isSent = (id) => read().some((row) => row.id === id && row.state === 'sent');

// A case is handed in here first and nowhere else. This call is what makes it impossible to
// lose: from this moment it is on the device, whether or not anything can be sent.
export const keepCase = (payload) => {
  const record = {
    id: `c_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
    payload,
    state: 'pending',
    tries: 0,
    error: '',
    created_date: new Date().toISOString(),
  };
  const rows = read();
  if (!write([record, ...rows])) {
    throw new Error('This phone has no room left to keep the case. Free some space and send it again.');
  }
  return record;
};

const settle = (id, patch) =>
  write(read().map((row) => (row.id === id ? { ...row, ...patch } : row)));

// ── THE SEND, AND THE ONE THING THAT MARKS IT DONE ──────────────────────────
// Every waiting case is offered to the server in the order it was written. A case is marked
// sent only when a record id comes back. Anything else — a timeout, a 500, no signal at all —
// leaves it exactly where it is, waiting, with the reason written beside it.
export const flushCases = async () => {
  const rows = waitingCases();
  for (const row of rows) {
    try {
      const created = await base44.entities.RoadrunnerWord.create(row.payload);
      if (!created?.id) throw new Error('no record came back');
      settle(row.id, { state: 'sent', server_id: created.id, sent_date: new Date().toISOString(), error: '' });
    } catch (error) {
      settle(row.id, { tries: (row.tries || 0) + 1, error: String(error?.message || 'not sent') });
    }
  }

  // Keep the shelf small and honest: everything still waiting, then the last few receipts.
  const after = read();
  const trimmed = [
    ...after.filter((row) => row.state === 'pending'),
    ...after.filter((row) => row.state === 'sent').slice(0, KEEP_SENT),
  ];
  write(trimmed);

  return {
    sent: trimmed.filter((row) => row.state === 'sent').length,
    waiting: trimmed.filter((row) => row.state === 'pending').length,
  };
};