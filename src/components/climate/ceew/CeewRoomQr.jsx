import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { RECORD_HOME } from '@/components/climate/recordAddress';

// ── THE SQUARE THAT MEANS SOMETHING ───────────────────────────────────────────
// Not a QR to a link shortener or a form tool. It decodes to the record's own address with
// her code on the end, so it opens the wall itself — and the address is printed underneath in
// words, because a card that only works when a camera works is not a card.
//
// The plate in the middle is safe because the code is written at the highest error correction:
// a fifth of it can be covered and still read. x = x is the record's own mark, so the square
// says whose wall it is before anybody scans it.
export default function CeewRoomQr({ code }) {
  const [qr, setQr] = useState('');
  const address = `${RECORD_HOME}/ceew/room?k=${encodeURIComponent(code)}`;

  useEffect(() => {
    let live = true;
    QRCode.toDataURL(address, {
      errorCorrectionLevel: 'H',
      margin: 1,
      width: 640,
      color: { dark: '#141210ff', light: '#f4efe4ff' },
    })
      .then((data) => {
        if (live) setQr(data);
      })
      .catch(() => {
        if (live) setQr('');
      });
    return () => {
      live = false;
    };
  }, [address]);

  return (
    <div className="ceew-card mt-8 border-2 border-[#141210] p-4">
      <p className="text-[9.5px] font-mono font-black uppercase tracking-widest text-[#5a5246]">
        The card
      </p>
      <div className="mt-3 flex flex-col items-center">
        <div className="relative border-2 border-[#141210] bg-[#f4efe4] p-2">
          {qr ? (
            <img src={qr} alt="Scan to open the wall" className="h-[190px] w-[190px]" />
          ) : (
            <div className="h-[190px] w-[190px] bg-[#141210]/5" />
          )}
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="bg-[#f4efe4] px-1 font-mono text-[11px] font-black tracking-[0.2em] text-record-mark">
              x = x
            </span>
          </span>
        </div>
        <p className="mt-3 max-w-[280px] text-center font-mono text-[11px] leading-relaxed text-[#3a342c]">
          One square, and the whole wall is in your hand. Nothing to install. No account. No
          password to forget.
        </p>
        <p className="mt-2 max-w-[300px] break-all text-center font-mono text-[10px] text-[#5a5246]">
          {address}
        </p>
        <button
          type="button"
          onClick={() => window.print()}
          className="mt-3 border-2 border-[#141210] px-3 py-1.5 text-[9.5px] font-mono font-black uppercase tracking-widest text-[#141210]"
        >
          Print this card
        </button>
      </div>
    </div>
  );
}