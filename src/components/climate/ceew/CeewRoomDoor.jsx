import React from 'react';

// The door, for the one time somebody types instead of scanning. One field, one button, no
// account, no email, no password to reset. If the code is wrong it says so and asks again.
export default function CeewRoomDoor({ onOpen, busy, error }) {
  return (
    <div className="mx-auto max-w-[520px] px-5 py-12">
      <p className="text-[11px] font-mono font-black tracking-[0.3em] text-record-mark">x = x</p>
      <h1 className="mt-6 text-[26px] font-black leading-[1.1] text-[#141210]">
        The wall, from where you are.
      </h1>
      <p className="mt-3 text-[13px] font-mono leading-relaxed text-[#3a342c]">
        Every drawing on the record, with its own address, and the one thing still missing from
        some of them. Nothing to install, nothing to sign up for.
      </p>

      <form
        className="mt-6"
        onSubmit={(event) => {
          event.preventDefault();
          const field = event.currentTarget.elements.namedItem('code');
          onOpen(field ? field.value : '');
        }}
      >
        <label
          htmlFor="code"
          className="block text-[10px] font-mono font-black uppercase tracking-widest text-[#5a5246]"
        >
          The code on the card
        </label>
        <input
          id="code"
          name="code"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          className="mt-1.5 w-full border-2 border-[#141210] bg-transparent px-3 py-3 font-mono text-[15px] text-[#141210] outline-none focus:border-record-mark"
          placeholder="the code you were given"
        />
        {error ? <p className="mt-2 font-mono text-[11.5px] text-[#b3261e]">{error}</p> : null}
        <button
          type="submit"
          disabled={busy}
          className="mt-3 w-full border-2 border-[#141210] bg-[#141210] px-4 py-3 text-[11px] font-mono font-black uppercase tracking-widest text-[#f4efe4] disabled:opacity-50"
        >
          {busy ? 'Opening…' : 'Open the wall'}
        </button>
      </form>

      <p className="mt-5 text-[11px] font-mono leading-relaxed text-[#5a5246]">
        If you were given a card, the square on it opens this page already unlocked. The code is
        only for the times you are on a machine that cannot scan.
      </p>
    </div>
  );
}