import { useEffect, useRef, useState } from 'react';

// Original bytes in both modes. Native playback is the default; the optional
// analyser uses the browser's AudioContext and may run at a different output rate.
export default function useMasterPlayback(track) {
  const audioRef = useRef(null);
  const canvasRef = useRef(null);
  const trailRef = useRef(null);
  const graphRef = useRef(null);
  const playingRef = useRef(false);
  const resumeRef = useRef(null);
  const [mode, setMode] = useState('original');
  const [plain, setPlain] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(track.seconds || 0);
  const [buffering, setBuffering] = useState(false);
  const [error, setError] = useState('');
  const [outputRate, setOutputRate] = useState(null);
  const audioKey = `${track.id}:${mode}:${plain}`;

  useEffect(() => { playingRef.current = playing; }, [playing]);
  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
      const graph = graphRef.current;
      graphRef.current = null;
      graph?.source.disconnect();
      graph?.analyser.disconnect();
      if (graph && graph.ctx.state !== 'closed') void graph.ctx.close();
    };
  }, [audioKey]);

  const start = async (audio = audioRef.current) => {
    if (!audio) return;
    setError('');
    setBuffering(true);
    try {
      if (mode === 'reactive' && !graphRef.current) {
        const Context = window.AudioContext || window.webkitAudioContext;
        if (!Context) throw new Error('Sound-reactive visuals are not supported here. Choose Original audio to listen.');
        const ctx = new Context();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 1024;
        analyser.smoothingTimeConstant = 0.6;
        // Keep the context reachable even if attaching the source fails, so it is closed.
        graphRef.current = { ctx, analyser, source: analyser };
        const source = ctx.createMediaElementSource(audio);
        graphRef.current.source = source;
        source.connect(analyser);
        analyser.connect(ctx.destination);
        setOutputRate(ctx.sampleRate);
      }
      if (graphRef.current) await graphRef.current.ctx.resume();
      await audio.play();
    } catch (failure) {
      setError(failure.name === 'NotAllowedError'
        ? 'Press play again to allow sound on this device.'
        : mode === 'reactive'
          ? 'This browser could not open the sound-reactive view. Choose Original audio to listen without it.'
          : 'This browser could not play the original file. Try play again or use a browser that supports this format.');
    } finally {
      setBuffering(false);
    }
  };

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) audio.pause();
    else {
      if (audio.error) audio.load();
      if (audio.ended) audio.currentTime = 0;
      void start(audio);
    }
  };

  const changeMode = (next) => {
    if (next === mode) return;
    const audio = audioRef.current;
    resumeRef.current = { time: audio?.currentTime || 0, playing: Boolean(audio && !audio.paused) };
    audio?.pause();
    setPlaying(false);
    setError('');
    setBuffering(false);
    setPlain(false);
    setOutputRate(null);
    setMode(next);
  };

  const loaded = (event) => {
    const audio = event.currentTarget;
    const length = Number.isFinite(audio.duration) ? audio.duration : track.seconds || 0;
    setDuration(length);
    const resume = resumeRef.current;
    resumeRef.current = null;
    if (!resume) return;
    audio.currentTime = Math.min(resume.time, Math.max(0, length));
    setTime(audio.currentTime);
    if (resume.playing) void start(audio);
  };

  const failed = () => {
    setPlaying(false);
    setBuffering(false);
    if (mode === 'original' && !plain) {
      resumeRef.current = { time, playing: false };
      setPlain(true);
      return;
    }
    setError(mode === 'reactive'
      ? 'The visualiser cannot read this source. Choose Original audio; the master is not converted.'
      : 'The original file is unavailable or this browser cannot decode it. No lower-quality copy has been substituted.');
  };

  const seek = (value) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration)) return;
    audio.currentTime = Math.min(audio.duration, Math.max(0, Number(value)));
    setTime(audio.currentTime);
  };

  return {
    audioRef, canvasRef, trailRef, graphRef, playingRef, audioKey,
    mode, plain, playing, muted, time, duration, buffering, error, outputRate,
    toggle, seek, changeMode, loaded, failed,
    toggleMute: () => setMuted((current) => !current),
    onPlay: () => { setPlaying(true); setBuffering(false); setError(''); },
    onPause: () => setPlaying(false),
    onEnded: () => { setPlaying(false); setTime(0); setBuffering(false); },
    onTime: (event) => setTime(event.currentTarget.currentTime),
    onWaiting: () => setBuffering(true),
    onReady: () => setBuffering(false),
  };
}