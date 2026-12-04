import React from 'react';
import { Loader2, Pause, Play, Volume2, VolumeX } from 'lucide-react';

const clock = (value) => `${Math.floor((value || 0) / 60)}:${String(Math.floor((value || 0) % 60)).padStart(2, '0')}`;

export default function DeckControls({ track, player }) {
  const percent = player.duration > 0 ? Math.min(100, player.time / player.duration * 100) : 0;
  return <div className="music-deck-controls">
    <div className="music-deck-transport">
      <button type="button" onClick={player.toggle} aria-label={`${player.playing ? 'Pause' : 'Play'} ${track.title}`} aria-pressed={player.playing} className="music-deck-play">
        {player.buffering ? <Loader2 size={25} className="animate-spin motion-reduce:animate-none" /> : player.playing ? <Pause size={25} fill="currentColor" /> : <Play size={25} fill="currentColor" />}
      </button>
      <div className="music-deck-state" role="status">
        <strong>{player.buffering ? 'Loading the original' : player.playing ? 'Playing the original' : 'Play the original'}</strong>
        <span>{player.mode === 'original' ? 'Native playback · no added effects' : 'Live sound field · no added effects'}</span>
      </div>
      <button type="button" onClick={player.toggleMute} className="music-deck-mute" aria-label={player.muted ? 'Unmute' : 'Mute'} aria-pressed={player.muted}>
        {player.muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>
    </div>
    <input type="range" min="0" max={Math.max(1, player.duration)} step="0.1" value={Math.min(player.time, Math.max(1, player.duration))} disabled={!player.duration} onChange={(event) => player.seek(event.target.value)} aria-label="Position in the track" aria-valuetext={`${clock(player.time)} of ${clock(player.duration)}`} className="music-deck-seek" style={{ '--music-progress': `${percent}%` }} />
    <div className="music-deck-times"><span>{clock(player.time)}</span><span>{clock(player.duration)}</span></div>
    <div className="music-deck-modes" role="group" aria-label="Audio and visual mode">
      <button type="button" onClick={() => player.changeMode('original')} aria-pressed={player.mode === 'original'}>Original audio</button>
      <button type="button" onClick={() => player.changeMode('reactive')} aria-pressed={player.mode === 'reactive'}>Sound-reactive view</button>
    </div>
    <p className="music-deck-format">{track.spec || 'Source resolution not recorded.'}</p>
    <p className="music-deck-disclosure">The original file, not a compressed substitute. {player.mode === 'reactive' && player.outputRate ? `Visualiser audio runs at ${player.outputRate / 1000} kHz. ` : ''}Your browser and output device determine playback resolution; bit-perfect output is not guaranteed.</p>
    {player.error && <p className="music-deck-error" role="alert">{player.error}</p>}
  </div>;
}