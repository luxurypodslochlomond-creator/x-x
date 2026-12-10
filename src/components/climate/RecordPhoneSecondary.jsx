import React from 'react';
import { useLocation } from 'react-router-dom';
import { PRIMARY_NAV } from '@/components/climate/recordFooterLinks';
import RecordNavDoor from '@/components/climate/RecordNavDoor';

const PATHS = ['/ClimateWire', '/ClimateMap', '/ClimateCartoons', '/ClimateSearch'];
const LABELS = ['Wire', 'Map', 'Wall', 'BASE 1'];

export default function RecordPhoneSecondary() {
  const { pathname } = useLocation();
  return (
    <nav className="record-phone-secondary" aria-label="Other ways into the Commons">
      {PATHS.map((path, index) => {
        const door = PRIMARY_NAV.find(({ to }) => to === path);
        const active = pathname === path ||
          (path === '/ClimateWire' && /^(\/ClimateWireEntry\/|\/wire\/)/i.test(pathname)) ||
          (path === '/ClimateCartoons' && pathname.startsWith('/ClimateCartoons/'));
        return <RecordNavDoor key={path} to={path} label={LABELS[index]} what={door.what}
          size={18} active={active} />;
      })}
    </nav>
  );
}