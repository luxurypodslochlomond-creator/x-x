import React, { useEffect, useRef } from 'react';
import LivingRoomMark from '@/components/climate/music/LivingRoomMark';

// ── THE ROOM ITSELF, BREATHING ──────────────────────────────────────────────────
// A room with nothing playing in it is not an empty room: it is a quiet one, and quiet
// has a shape. This is that shape — dust turning in the light, on its own slow tide.
//
// Put a hand on it and the room answers: the dust is pushed aside where you touch, it
// drifts back when you let go, and the light stays a moment where your hand has been.
// Nothing is counted, nothing is stored, nothing leaves the device.
//
// It never pretends to be the music. It does not react to a sound that is not playing,
// and it is not a player: the moment a master stands, the deck takes the head of the
// page and this steps aside.

// ── THE LINE UNDER THE ARTWORK IS A FACT, NOT AN APOLOGY ────────────────────────
// It used to read "The room is quiet. No music is playing." — two sentences, both saying
// nothing is here, printed on the one surface of the page that is actually alive. The room
// passes in the count instead when it has one, because "twenty masters are here, waiting
// to be heard" is the most interesting true thing about a room with no music in it yet.
export default function RoomAlive({ line = 'Nothing is playing yet.' }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const tokens = window.getComputedStyle(document.documentElement);
    const colour = (token) => tokens.getPropertyValue(token).trim().split(/\s+/).join(',');
    const INK = colour('--record-bone');
    const BONE = colour('--record-ink');
    const SIGNAL = colour('--record-mark');

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0;
    let h = 0;
    let points = [];
    let frame = 0;
    let last = performance.now();
    const hand = { x: -999, y: -999, px: -999, py: -999, live: false };

    const build = () => {
      const count = Math.round(Math.min(210, Math.max(64, (w * h) / 4800)));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: 0,
        vy: 0,
        r: 0.6 + Math.random() * 1.6,
        warm: Math.random() < 0.15,
        phase: Math.random() * Math.PI * 2,
        sway: 0.1 + Math.random() * 0.28,
      }));
    };

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = `rgb(${INK})`;
      ctx.fillRect(0, 0, w, h);
      build();
    };

    const stir = (x, y) => {
      if (hand.live) {
        const dx = x - hand.px;
        const dy = y - hand.py;
        for (const p of points) {
          const ox = p.x - x;
          const oy = p.y - y;
          const d2 = ox * ox + oy * oy;
          if (d2 < 90 * 90) {
            const push = (1 - Math.sqrt(d2) / 90) * 0.85;
            p.vx += dx * push * 0.35 - ox * push * 0.06;
            p.vy += dy * push * 0.35 - oy * push * 0.06;
          }
        }
      }
      hand.px = x;
      hand.py = y;
      hand.x = x;
      hand.y = y;
      hand.live = true;
    };

    const release = () => {
      hand.live = false;
      hand.x = -999;
      hand.y = -999;
      hand.px = -999;
      hand.py = -999;
    };

    const onPointer = (e) => {
      const box = canvas.getBoundingClientRect();
      stir(e.clientX - box.left, e.clientY - box.top);
    };

    const draw = () => {
      // the room keeps a little of what just happened: a slow wash, not a clear
      ctx.fillStyle = `rgba(${INK},0.20)`;
      ctx.fillRect(0, 0, w, h);

      for (const p of points) {
        // its own drift, so the room is never a still photograph
        p.vx += Math.cos(p.phase) * p.sway * 0.02;
        p.vy += Math.sin(p.phase) * p.sway * 0.02;
        // and it settles when nothing is pushing it
        p.vx *= 0.965;
        p.vy *= 0.965;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;

        const speed = Math.min(1, Math.hypot(p.vx, p.vy) / 3.2);
        ctx.beginPath();
        ctx.fillStyle = p.warm
          ? `rgba(${SIGNAL},${0.35 + speed * 0.55})`
          : `rgba(${BONE},${0.22 + speed * 0.6})`;
        ctx.arc(p.x, p.y, p.r + speed * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (now) => {
      const dt = Math.min(48, now - last);
      last = now;
      // gentle breathing so the room is alive even untouched
      const breath = 0.6 + 0.4 * Math.sin(now / 2600);
      for (const p of points) p.phase += 0.00022 * dt * (0.6 + breath);
      draw();
      frame = requestAnimationFrame(loop);
    };

    size();
    window.addEventListener('resize', size);

    if (still) {
      draw();
    } else {
      frame = requestAnimationFrame(loop);
    }

    canvas.addEventListener('pointermove', onPointer);
    canvas.addEventListener('pointerdown', onPointer);
    canvas.addEventListener('pointerleave', release);
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', size);
      canvas.removeEventListener('pointermove', onPointer);
      canvas.removeEventListener('pointerdown', onPointer);
      canvas.removeEventListener('pointerleave', release);
      canvas.removeEventListener('pointerup', release);
      canvas.removeEventListener('pointercancel', release);
    };
  }, []);

  return (
    <section ref={wrapRef} className="music-room-idle" aria-label="The sound, waiting for music">
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="music-room-idle-copy">
        {/* The plate below opens with "The room is open" too, and two of them stacked is the
            same echo this page was just cleared of. This surface is the room's own body —
            the light and the dust — so it says that, and leaves the welcome to the plate. */}
        <p className="music-room-kicker"><LivingRoomMark size={16} animate={false} /> The room itself</p>
        <div>
          <p className="music-room-idle-title"><span>Sound.</span><span>Image.</span><span>Word.</span></p>
          <p className="music-room-idle-note">{line}</p>
        </div>
      </div>
    </section>
  );
}