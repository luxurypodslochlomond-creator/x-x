import { useCallback, useRef } from 'react';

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
// So the recording he sent is the motor now, played at zero compression from our own storage.
// The synthesised engine is still in the app and still reachable (useRoadrunnerBeep), because
// it is the fallback for a phone that cannot decode the file — the sound degrades, the yard
// never goes silent.
export const ROADRUNNER_V8_RECORDING =
  'https://base44.app/api/apps/6889f31e76713b9cd47e043c/files/mp/public/6889f31e76713b9cd47e043c/0c8df2455bb88cd64e6a701021e5dc9c_ScaniaV8.mp3';

export default function useV8Audio() {
  const audio = useRef(null);

  return useCallback(async () => {
    if (!audio.current) {
      const element = new Audio(ROADRUNNER_V8_RECORDING);
      element.preload = 'auto';
      element.volume = 1;
      audio.current = element;
    }
    const element = audio.current;
    try {
      element.currentTime = 0;
    } catch {
      // not decoded yet — play() will start it from the top anyway
    }
    // A rejected promise here means the browser refused to start audio; the caller shows
    // the same "tap again" line it shows for the synthesised engine.
    await element.play();
  }, []);
}