import React, { useCallback, useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import CeewRoomDoor from '@/components/climate/ceew/CeewRoomDoor';
import CeewRoomBench from '@/components/climate/ceew/CeewRoomBench';
import CeewRoomQr from '@/components/climate/ceew/CeewRoomQr';

// ── HER ROOM ──────────────────────────────────────────────────────────────────
// Alina asked for somewhere she could manage the cartoons from where she is. This is that
// room, and it is not a dashboard: it is the wall itself, with the one thing only she and
// Francis can supply — the drawer's own line, on the eighteen drawings still without one.
//
// Seamless is the whole point, so a card's square arrives with the code already in the
// address and the room opens without a keystroke. The code is kept on the device afterwards,
// so the next visit is one tap.
const STORE = 'ceew-room-code';

export default function CeewRoom() {
  const [code, setCode] = useState('');
  const [drawings, setDrawings] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [savingId, setSavingId] = useState('');

  const open = useCallback(async (given) => {
    const candidate = String(given || '').trim();
    if (!candidate) {
      setError('Enter the code.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const res = await base44.functions.invoke('ceewRoom', { code: candidate });
      const data = res?.data || {};
      if (data.error) {
        setDrawings(null);
        setError(data.error);
        return;
      }
      setDrawings(data.drawings || []);
      setCode(candidate);
      try {
        window.localStorage.setItem(STORE, candidate);
      } catch (err) {
        // A private window forgets it. The card still works.
      }
    } catch (err) {
      setError('The room did not answer. Try again in a moment.');
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    const fromLink = new URLSearchParams(window.location.search).get('k') || '';
    let saved = '';
    try {
      saved = window.localStorage.getItem(STORE) || '';
    } catch (err) {
      saved = '';
    }
    const candidate = (fromLink || saved).trim();
    if (candidate) open(candidate);
  }, [open]);

  const save = async (id, field, line) => {
    setSavingId(id);
    try {
      const res = await base44.functions.invoke('ceewRoom', {
        code,
        action: 'set_line',
        id,
        field,
        line,
      });
      const data = res?.data || {};
      if (data.error) {
        setError(data.error);
        return;
      }
      setDrawings(data.drawings || []);
      setError('');
    } catch (err) {
      setError('That did not save. Try again in a moment.');
    } finally {
      setSavingId('');
    }
  };

  const shut = () => {
    try {
      window.localStorage.removeItem(STORE);
    } catch (err) {
      // nothing to forget
    }
    setCode('');
    setDrawings(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#f4efe4] text-[#141210]">
      <style>{`
        @media print {
          body * { visibility: hidden; }
          .ceew-card, .ceew-card * { visibility: visible; }
          .ceew-card { position: absolute; left: 0; top: 0; width: 100%; border: 0; }
        }
      `}</style>

      {drawings === null ? (
        <CeewRoomDoor onOpen={open} busy={busy} error={error} />
      ) : (
        <div className="mx-auto max-w-[620px] px-4 pb-16 pt-8">
          <p className="font-mono text-[11px] font-black tracking-[0.3em] text-record-mark">x = x</p>
          <h1 className="mt-4 text-[24px] font-black leading-[1.12]">The wall, from where you are.</h1>
          <p className="mt-2 font-mono text-[11.5px] leading-relaxed text-[#3a342c]">
            Everything on the record, newest first. Tap an address to copy it. Where a drawing has no
            line from the artist, it is marked, and the line can be written here in their words — the
            record never writes that line for them.
          </p>

          {error ? (
            <p className="mt-3 border-2 border-[#b3261e] px-2.5 py-2 font-mono text-[11px] text-[#b3261e]">
              {error}
            </p>
          ) : null}

          <div className="mt-6">
            <CeewRoomBench drawings={drawings} onSave={save} savingId={savingId} />
          </div>

          <CeewRoomQr code={code} />

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#141210]/15 pt-4">
            <a
              href="/ClimateCartoons"
              className="font-mono text-[10px] font-black uppercase tracking-widest text-[#1e3a2b] underline decoration-dotted"
            >
              See the wall as a reader sees it
            </a>
            <button
              type="button"
              onClick={shut}
              className="font-mono text-[10px] font-black uppercase tracking-widest text-[#5a5246] underline decoration-dotted"
            >
              Close the room on this device
            </button>
          </div>
        </div>
      )}
    </div>
  );
}