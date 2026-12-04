import React from 'react';
import { Play, Pause } from 'lucide-react';
import LivingRoomMark from '@/components/climate/music/LivingRoomMark';
import useMusicGlobe from '@/components/climate/music/useMusicGlobe';
import PresenceMark from '@/components/climate/music/PresenceMark';

export default function DeckVisual({ track, player }) {
  useMusicGlobe(player);
  return <div className="music-deck-visual">
    <header className="music-deck-heading">
      <p className="music-room-kicker"><LivingRoomMark size={16} animate={false} />{track.theme ? 'The record’s theme' : 'The living room'}</p>
      <h2 translate="no">{track.title}</h2>
      <p className="music-deck-artist" translate="no">{track.artist_name}</p>
    </header>
    <button type="button" className="music-deck-field" onClick={player.toggle} aria-label={`${player.playing ? 'Pause' : 'Play'} ${track.title}`}>
      <canvas ref={player.trailRef} aria-hidden="true" className="music-deck-trail" />
      <canvas ref={player.canvasRef} aria-hidden="true" className="music-deck-canvas" />
      <span className="music-deck-field-mark" aria-hidden="true">{player.playing ? <Pause size={28} /> : <Play size={28} />}</span>
    </button>
    <span className="music-deck-presence"><PresenceMark /></span>
    <p className="music-deck-visual-caption">{player.mode === 'reactive' && player.playing && !player.error ? 'A reading of this sound, on this device.' : 'Ambient light. Not a reading of the music.'}</p>
  </div>;
}