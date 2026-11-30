import React from 'react';
import WallChapterMark from '@/components/climate/cartoons/WallChapterMark';
import '@/components/climate/cartoons/cartoon-room-jump.css';

const SECTIONS = [
  { id: 'drawings', href: '#press-wall', label: 'The drawings' },
  { id: 'send', href: '#cartoon-your-turn', label: 'Send a drawing' },
  // Janine, 30 November: "remove the UN17… it is important that the focus be throughout on
  // climate change. Instead of taking viewers to UN17, take them to the crises and
  // solutions we have posted." So this door leaves the wall and opens the record's own two
  // rooms. The wall's reading against the goals is still on the wall, reached from the
  // drawings and the long read; it is simply no longer a front door out to the UN.
  { id: 'record', href: '/TogetherChangeClimate', label: 'Crises & solutions', route: true },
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