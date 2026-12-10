import React from 'react';
import WallChapterMark from '@/components/climate/cartoons/WallChapterMark';
import '@/components/climate/cartoons/cartoon-room-jump.css';

const SECTIONS = [
  { id: 'drawings', href: '#press-wall', label: 'The drawings' },
  { id: 'send', href: '#cartoon-your-turn', label: 'Send a drawing' },
  // ── CRISES AND SOLUTIONS ARE NOT A CHAPTER OF THE WALL ────────────────────────
  // Janine, 30 November: "instead of taking viewers to UN17, take them to the crises and
  // solutions we have posted." This row answered that with one door of its own — and by
  // 10 December the record's own band stood directly above it carrying all three rooms, so
  // the wall printed "Crises" twice on one screen and the second time in a different hand.
  // Brian: "duplicates of crisis etc." The door is gone from here because the band above
  // does exactly what it did, for all three rooms and not two, and this row is now only what
  // it should always have been: the chapters of the wall itself. The wall's reading against
  // the goals is still on the wall, reached from the drawings and the long read.
  { id: 'about', href: '#wall-about', label: 'People & sources' },
];

export default function CartoonRoomJump({ active, onNavigate }) {
  return <nav className="cartoon-room-jump" aria-label="Explore the wall">
    <ul>{SECTIONS.map(({ id, href, label, route }) => <li key={id}>
      <a
        href={href}
        aria-current={active === id ? 'location' : undefined}
        onClick={(event) => {
          // A door that leaves the wall is a real link and is left alone; the wall's own
          // sections are scrolled to without the page reloading.
          if (route) return;
          event.preventDefault();
          onNavigate(href);
        }}
      >
        <WallChapterMark kind={id} /><span>{label}</span>
      </a>
    </li>)}</ul>
  </nav>;
}