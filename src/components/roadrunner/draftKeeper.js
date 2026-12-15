// ── THE TICKET HE WAS ON WHEN THE PHONE WENT ──────────────────────────────────
// Until now the only place a half-priced invoice existed was the tab it was typed in.
// A call comes in, the phone clears the tab to save memory, a man taps back by mistake,
// or the signal drops in a lay-by and the page is thrown away — and the week he had just
// typed was gone. Nothing in the book was wrong; the book had never been told about it.
//
// So the ticket is kept on the device as he types, under one key, and offered back when
// he next opens the book. It is not a save: nothing goes to the book, no version is
// written, no figure becomes real until he presses save himself. It is the same courtesy
// as a pad of paper — the page you were writing on is still there when you come back.
//
// One ticket at a time on purpose. Two kept drafts would need a screen to choose between
// them, and a man on a tail-lift does not want a screen; he wants the one he was on.
const KEY = 'roadrunner:draft:v1';

export const keepDraft = (draft) => {
  if (!draft) return;
  try {
    localStorage.setItem(KEY, JSON.stringify({ kept_on: new Date().toISOString(), draft }));
  } catch {
    // A phone with no room left simply does not keep it. Nothing else stops working.
  }
};

export const readDraft = () => {
  try {
    const held = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!held?.draft) return null;
    // A ticket with no customer and no jobs on it is not worth offering back: it is the
    // blank page he opened, not work he would lose.
    const blank = !String(held.draft.customer_name || '').trim() && !(held.draft.jobs || []).length;
    return blank ? null : held;
  } catch {
    return null;
  }
};

export const dropDraft = () => {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Nothing kept, nothing to drop.
  }
};