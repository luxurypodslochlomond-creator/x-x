import { useCallback, useEffect, useRef } from 'react';

// ── THE MOTOR IS NOW THE MOTOR, AND IT IS BENJI'S ───────────────────────────
// 15 December. Not my recording and not Brian's: the V8 file came from Benji the cowboy, who
// sent it into the chat and handed it over to be the yard's motor. Said plainly here, because
// a sound that came from a man's own motor is his, and the next person to touch this file
// should know whose it is before they think about swapping it for something else.
//
// Every engine sound on the yard up to now was built out of oscillators in the browser, and
// the argument for that was honest: a synthesised motor cannot go missing, cannot be
// re-licensed, and works with no network. But a man who drives for a living knows what his
// own motor sounds like, and no oscillator stack is going to fool him.
//
// ── WHY THE OLD SOUND KEPT LEAKING THROUGH, AND WHY THE TAP FELT DEAD ───────
// Brian, 15 December: "sometimes the old sound goes through on mobile and desktop and not
// responsive when tap." Two faults, and both were mine:
//
// 1. The truck was still wired to the synthesised horn. The bird and the name had been moved
//    to Benji's recording; the painting — the biggest thing on a phone, the one a thumb
//    actually lands on — was left on the old sound. So the yard played two motors depending
//    on where you tapped. Every mark now plays this one file.
//
// 2. The file was being fetched at the moment of the tap. On a phone on a yard's signal that
//    is a second of nothing, which reads as a button that does not work. It is now loaded
//    when the sign appears, so the tap starts the motor that is already in memory, and a
//    second tap restarts it from the top instead of being swallowed.
//
// Nothing is re-encoded or processed here: the file Benji sent is served byte for byte from
// our own storage at full volume, because any loss would be ours, not his.
export const ROADRUNNER_V8_RECORDING =
  'https://base44.app/api/apps/6889f31e76713b9cd47e043c/files/mp/public/6889f31e76713b9cd47e043c/0c8df2455bb88cd64e6a701021e5dc9c_ScaniaV8.mp3';

// ── THE YARD IS TOLD WHEN THE MOTOR IS RUNNING ───────────────────────────────
// The painting's lamps come up while Benji's motor is actually turning and go out when it
// stops, which is a fact about the sound rather than an effect bolted next to it. It is passed
// as a window event and not as a return value on purpose: this file owns one Audio element and
// must go on owning exactly one, so every mark on the yard keeps playing the same recording
// from the same place. Nothing here touches the audio graph — no context, no analyser, no
// node — because a cross-origin file routed through Web Audio can come out silent, and a yard
// whose motor went quiet to make a lamp prettier would have its priorities the wrong way round.
const announceMotor = (playing) => {
  window.dispatchEvent(new CustomEvent('roadrunner:motor', { detail: { playing } }));
};

export default function useV8Audio() {
  const audio = useRef(null);

  // Loaded on mount, not on the tap: the motor is in memory before a thumb reaches it.
  useEffect(() => {
    const element = new Audio(ROADRUNNER_V8_RECORDING);
    element.preload = 'auto';
    element.volume = 1;
    element.load();
    audio.current = element;
    const stopped = () => announceMotor(false);
    element.addEventListener('ended', stopped);
    element.addEventListener('pause', stopped);
    return () => {
      element.removeEventListener('ended', stopped);
      element.removeEventListener('pause', stopped);
      element.pause();
      audio.current = null;
      announceMotor(false);
    };
  }, []);

  return useCallback(async () => {
    const element = audio.current;
    if (!element) return;
    try {
      element.pause();
      element.currentTime = 0;
    } catch {
      // not decoded yet — play() will start it from the top anyway
    }
    // A rejected promise means the browser refused to start audio; the caller shows the
    // same "tap again" line it shows for anything else that will not start.
    await element.play();
    announceMotor(true);
  }, []);
}