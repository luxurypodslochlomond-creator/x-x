import React from 'react';

export default function DeckAudio({ track, player }) {
  return <audio
    key={player.audioKey}
    ref={player.audioRef}
    src={track.audio_url}
    crossOrigin={player.plain ? undefined : 'anonymous'}
    preload="none"
    muted={player.muted}
    onPlay={player.onPlay}
    onPause={player.onPause}
    onEnded={player.onEnded}
    onTimeUpdate={player.onTime}
    onLoadedMetadata={player.loaded}
    onWaiting={player.onWaiting}
    onPlaying={player.onReady}
    onCanPlay={player.onReady}
    onError={player.failed}
  />;
}