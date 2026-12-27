import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';

// ── SIGNING THE BACKLOG, ONE AT A TIME ────────────────────────────────────────
// This used to be a box: type a name, press once, twenty entries signed. That is not a
// signature. A signature is one person saying "I put this here", about one entry, after
// looking at it — and a name typed into a box can be anybody's, which makes all twenty
// worthless in the same instant.
//
// So: one entry on the screen, its claim, its origin beside it, opened with one tap. Read it,
// sign it, next. Twenty entries is twenty decisions, and that is the entire point.
//
// THE NAME IS NOT TYPED. It comes from the account that is signed in. That is what makes
// this zero-ego by construction rather than by good manners: you cannot sign as somebody
// else, and the record cannot be given a name the person did not stand behind themselves.
// If an entry was not yours, you leave it — it stays unsigned and says so, which is honest.
// `key` is the record's own name for the kind, because the signature is written by the
// record's own function rather than by this screen. One rule, in one place, so the desk and
// the custodian's room can never disagree about who may sign what.
// What is waiting comes from the record's own function, already narrowed to the entries that
// carry no name. This screen used to download every published entry and sort them out in the
// browser, which on a phone at a workshop meant hundreds of rows to find a few dozen — work
// nobody is paid for, spent before a single entry has been read.

export default function SignUnsignedEntries({ onSigned }) {
  const [queue, setQueue] = useState(null);
  const [user, setUser] = useState(null);
  const [busy, setBusy] = useState(false);
  const [signed, setSigned] = useState(0);
  const [left, setLeft] = useState(0);
  // Set only when the record refuses a signature because somebody else's is already on the
  // entry — said out loud, because a tap that quietly does nothing is the worst answer.
  const [already, setAlready] = useState('');
  const [failed, setFailed] = useState(false);

  const load = async () => {
    try {
      const { data } = await base44.functions.invoke('climateKeeperRoom', { action: 'unsigned' });
      if (!data || data.error) throw new Error(data?.error || 'The list did not come back');
      setQueue(data.rows || []);
      setFailed(false);
    } catch {
      // A list that could not be fetched is not a list that is finished. Saying "every entry
      // carries a name" here would be the one lie this screen can tell, and the easiest to
      // believe.
      setQueue([]);
      setFailed(true);
    }
    setSigned(0);
    setLeft(0);
    setAlready('');
  };

  useEffect(() => {
    let alive = true;
    // The record answers who this is, not the browser. A line on the record's own guest list
    // is enough to sign here — which is what lets a custodian sign her own entries without
    // being made an administrator of the whole building. An admin is accepted too, because
    // whoever built the record has to be able to test it.
    base44.functions
      .invoke('climateKeeperRoom', { action: 'whoami' })
      .then((res) => {
        if (alive) setUser({ name: res?.data?.name || '', isKeeper: Boolean(res?.data?.isKeeper) });
      })
      .catch(() => { if (alive) setUser({ name: '', isKeeper: false }); });
    load();
    return () => { alive = false; };
  }, []);

  // The name this person signs with. Not a field, not a choice: the record's own answer.
  const signer = (user?.name || '').trim();

  const current = queue && queue.length ? queue[0] : null;

  const put = async (write) => {
    if (!current) return;
    setBusy(true);
    setAlready('');
    try {
      if (write) {
        // Signed by the record, in the signer's own name — the same door the custodian's room
        // uses, so the name written here is the name on their line, not one typed into a box.
        // The record answers whether it took the name: if somebody's is already on the entry,
        // it is left exactly as it was and this screen says whose it is.
        const { data } = await base44.functions.invoke('climateKeeperRoom', {
          action: 'sign',
          type: current.type,
          id: current.id,
        });
        if (data?.success) setSigned((n) => n + 1);
        else if (data?.already) setAlready(data.already);
      } else {
        setLeft((n) => n + 1);
      }
      setQueue((q) => q.slice(1));
      onSigned?.();
    } finally {
      setBusy(false);
    }
  };

  if (!queue) return null;

  if (queue.length === 0) {
    return (
      <div className="mt-6 border-2 border-[#141210] bg-[#f7f1e5] p-4">
        <p className="text-[10px] font-black font-mono uppercase tracking-widest text-[#141210] mb-1">
          Signing · done for now
        </p>
        <p className="text-[11px] font-mono leading-relaxed text-[#5a5246]">
          {failed
            ? 'The list of unsigned entries could not be fetched just now. Nothing was signed and nothing has changed — open the room again in a moment.'
            : signed + left === 0
              ? 'Every published entry carries a name. Nothing to sign.'
              : `You signed ${signed} and left ${left} unsigned. What you left carries no name, and says so on the record.`}
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 border-2 border-[#141210] bg-[#f7f1e5]">
      <div className="px-4 py-3 border-b-2 border-[#141210] flex items-baseline justify-between gap-3">
        <p className="text-[10px] font-black font-mono uppercase tracking-widest text-[#141210]">
          Unsigned · {queue.length} left
        </p>
        <p className="text-[9px] font-mono text-[#8a8375]">
          {signed} signed · {left} left alone
        </p>
      </div>

      <div className="px-4 py-4">
        <p className="text-[9px] font-black font-mono uppercase tracking-[0.16em] text-[#8a8375]">
          {current.label}
        </p>
        <p className="text-[15px] font-black leading-snug text-[#141210] mt-1" style={{ fontFamily: 'var(--font-display)' }}>
          {current.title}
        </p>
        <p className="text-[11.5px] font-mono leading-relaxed text-[#141210] mt-2">{current.claim}</p>

        {/* The origin, right here, so the thing being signed can be opened before it is
            signed. A signature given without looking is the failure this whole screen exists
            to stop. */}
        <div className="mt-3 pt-3 border-t border-[#141210]/20">
          <p className="text-[9px] font-black font-mono uppercase tracking-[0.16em] text-[#8a8375]">
            {current.source_name || 'No origin named'}
            {current.verification ? ` · ${String(current.verification).replace(/_/g, ' ')}` : ''}
          </p>
          {current.source_url ? (
            <a
              href={current.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-mono text-[#b3261e] underline decoration-2 underline-offset-2 break-all"
            >
              Open the source
            </a>
          ) : (
            <p className="text-[10px] font-mono text-[#b3261e]">
              This entry carries no link to its origin. Sign it only if you know where it came from.
            </p>
          )}
        </div>

        <p className="mt-4 text-[10px] font-mono leading-relaxed text-[#5a5246]">
          {signer
            ? `Signing as ${signer} — the name the record knows you by. It cannot be changed here, which is what makes it worth something.`
            : 'You are not on this record’s list, so nothing can be signed in your name. Ask the custodian for a line, or add your name to your account first.'}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            onClick={() => put(true)}
            disabled={busy || !signer}
            className="px-4 py-2.5 border-2 border-[#141210] bg-[#141210] text-[#efe7d6] text-[10px] font-black font-mono uppercase tracking-widest disabled:opacity-40"
          >
            {busy ? 'Signing…' : `I put this here · sign as ${signer || '—'}`}
          </button>
          <button
            onClick={() => put(false)}
            disabled={busy}
            className="px-3 py-2 border-2 border-[#141210]/40 text-[10px] font-black font-mono uppercase tracking-widest text-[#5a5246] hover:border-[#141210] hover:text-[#141210] disabled:opacity-40"
          >
            Not mine · leave it
          </button>
        </div>

        {already && (
          <p className="mt-3 text-[10px] font-mono leading-relaxed text-[#b3261e]">
            {already} had already put their name on this one. It was left exactly as it was, and
            nothing of theirs was changed.
          </p>
        )}
      </div>
    </div>
  );
}