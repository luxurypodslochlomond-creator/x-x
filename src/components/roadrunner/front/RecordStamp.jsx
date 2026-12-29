import React from 'react';

// A signature space, a ruled charge, and a payment landing on a receipt.
// These identify work stages, never certification, driving modes or measured hours.
const strokes = {
  paper: 'M6 4h13v15h-4M6 4v15h4M9 8h7M9 11h5M6 23h15M11 17v4m-2-2h4',
  price: 'M5 4h16v19H5zM5 10h16M15 4v19M8 14h4M8 18h4M18 14v5',
  money: 'M5 16v7h16v-7M8 19h10M13 3v11m-4-4 4 4 4-4',
};

export default function RecordStamp({ kind }) {
  return (
    <svg className="rr-record-stamp" width="27" height="27" viewBox="0 0 26 27" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
      <path d={strokes[kind]} />
    </svg>
  );
}