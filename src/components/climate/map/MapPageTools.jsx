import React from 'react';
import { Link } from 'react-router-dom';
import MapArtworkView from '@/components/climate/map/MapArtworkView';

export default function MapPageTools() {
  return (
    <footer className="record-map-tools">
      <nav aria-label="Use the record" className="flex flex-wrap gap-x-6 gap-y-1">
        <Link to="/ClimateAdding">Send an entry in →</Link>
        <Link to="/ClimateTakeAway">Take the record →</Link>
        <Link to="/ClimateFounder">Why Janine started it →</Link>
        <MapArtworkView />
      </nav>
      <p className="mt-4 text-sm leading-relaxed text-record-muted">
        Approximate places, not a complete map of climate activity. Drawings stand where they were made, not necessarily where their subject is.
        {' '}<Link to="/ClimateMethod">Method &amp; corrections →</Link>
      </p>
    </footer>
  );
}