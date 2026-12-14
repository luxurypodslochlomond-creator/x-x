import React from 'react';

// Roadrunner's own marks. Drawn by hand in one language — a single line weight,
// rounded ends, nothing borrowed from an icon set — so the nav reads as a set of
// signs painted on a cab rather than a menu of generic pictures.

const base = {
  fill: 'none',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  strokeWidth: 1.6,
};

export function BookMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <rect x="4" y="4.5" width="16" height="16.5" rx="2" />
      <path d="M9 4.5v2h6v-2" />
      <path d="M8 11h8M8 14.5h8M8 18h5" />
    </svg>
  );
}

export function PaperMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <path d="M6 3.5h8l4 4v13H6z" />
      <path d="M14 3.5v4h4" />
      <path d="M9 8.5h2M9 12h6M9 15.5h6" />
    </svg>
  );
}

export function LoadMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <rect x="3.5" y="7" width="17" height="13" rx="1.5" />
      <path d="M12 7v13M3.5 12.5h17" />
    </svg>
  );
}

export function RoadMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <path d="M8 21L10.6 3h2.8L16 21" />
      <path d="M12 5.5v2M12 9.5v3M12 15v3.5" />
    </svg>
  );
}

// A drawer, not a folder: what the book keeps is filed away in something with a handle
// on it, and the handle is the whole point — a record you cannot pull out is not a record.
export function ArchiveMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <rect x="3.5" y="4" width="17" height="6" rx="1.2" />
      <path d="M5 10v9.5h14V10" />
      <path d="M9.5 13.5h5" />
    </svg>
  );
}

export function ClipMark({ size = 18, tone = '#FFB020' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={tone} aria-hidden="true">
      <path d="M16.5 7.5l-6.8 6.8a2.3 2.3 0 003.2 3.2l7-7a4 4 0 00-5.6-5.6l-7.6 7.6a5.6 5.6 0 007.9 7.9l4.4-4.4" />
    </svg>
  );
}