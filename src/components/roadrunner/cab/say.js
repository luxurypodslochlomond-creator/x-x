// ── THE CAB SAYS IT BACK ─────────────────────────────────────────────────────
// A man with both hands full of paperwork should not have to read a line to be told the score.
// So every reply is spoken as well as shown, through the phone's own voice: no service, no
// network, no account, nothing leaves the device. If the voice engine is missing or the man
// would rather have silence in the cab, the words are still on the screen and one tap turns the
// speaking off for good on this phone.
const SPOKEN_KEY = 'roadrunner:cab:spoken';

export const canSpeak = () =>
  typeof window !== 'undefined' && typeof window.speechSynthesis !== 'undefined';

export const spokenOn = () => {
  try {
    return localStorage.getItem(SPOKEN_KEY) !== 'off';
  } catch {
    return true;
  }
};

export const setSpoken = (on) => {
  try {
    localStorage.setItem(SPOKEN_KEY, on ? 'on' : 'off');
  } catch {
    /* The setting lasts for this session at least. */
  }
  if (!on && canSpeak()) window.speechSynthesis.cancel();
};

export const speak = (text) => {
  if (!text || !canSpeak() || !spokenOn()) return;
  try {
    const engine = window.speechSynthesis;
    engine.cancel();
    const voice = new SpeechSynthesisUtterance(String(text));
    voice.lang = 'en-GB';
    voice.rate = 1.02;
    voice.pitch = 1;
    engine.speak(voice);
  } catch {
    /* The answer is on the screen either way. */
  }
};