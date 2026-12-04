import React from 'react';
import useMasterPlayback from '@/components/climate/music/useMasterPlayback';
import DeckAudio from '@/components/climate/music/DeckAudio';
import DeckVisual from '@/components/climate/music/DeckVisual';
import DeckControls from '@/components/climate/music/DeckControls';
import TrackCompanion from '@/components/climate/music/TrackCompanion';
import '@/components/climate/music/living-room.css';

export default function MusicDeck({ track }) {
  const player = useMasterPlayback(track);
  if (!track.audio_url) return null;
  return <section className="music-deck" aria-label={`${track.title} by ${track.artist_name}`}>
    <DeckAudio track={track} player={player} />
    <div className="music-deck-main">
      <DeckVisual track={track} player={player} />
      <DeckControls track={track} player={player} />
    </div>
    <TrackCompanion key={track.id} track={track} />
  </section>;
}