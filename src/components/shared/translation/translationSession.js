import { getDictionary, pullDictionary, translateWords } from '@/components/shared/translation/translationCache';
import { eachWord, isOurWrite, scanWords, visitWord } from '@/components/shared/translation/translationDom';
import { isAncientScript } from '@/components/climate/ancientScripts';

// A page/language gets its own queue and lifetime. It never shares a busy flag with its replacement.
export default function translationSession(lang, update) {
  let active = true, working = false, ready = false, timer;
  // ── WHAT A READER IS TOLD WHEN A WORD HAS NO WORDING IN THEIR TONGUE ──────────
  // It used to say "Some words could not be translated. Original text is shown." — which
  // reads like a fault report from something that gave up. Brian, 3 December: "feel weird to
  // me bro … Babylonian not working". It is neither a fault nor an accident: in an ancient
  // script the record refuses to invent a word, and in a thinly written tongue the English is
  // the honest answer. So the line now says which of those it is, in the record's own voice.
  const unfinished = isAncientScript(lang)
    ? 'No one alive speaks this tongue, so these words stand in English rather than being invented.'
    : 'A few words have no wording in this tongue yet. They stand as they were written.';
  const dict = getDictionary(lang);
  const queue = new Set();
  const touched = new Set();
  const collect = () => scanWords(dict).forEach((word) => queue.add(word));

  async function drain() {
    if (!active || working || !ready) return;
    working = true;
    let incomplete = false;
    update(true, '');
    try {
      while (active && queue.size) {
        const words = [...queue];
        queue.clear();
        if (!navigator.onLine) { incomplete = true; break; }
        const result = await translateWords(lang, words, () => active);
        incomplete = incomplete || result.incomplete;
      }
      if (active) {
        // One final synchronous paint, rather than a reflow after every returned piece.
        scanWords(dict);
        update(false, incomplete ? unfinished : '');
      }
    } finally {
      working = false;
      if (active && queue.size) drain();
    }
  }

  const observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === 'childList') record.addedNodes.forEach((node) => eachWord(node, (word) => touched.add(word)));
      else if (!isOurWrite(record.target)) touched.add(record.target);
    }
    if (!touched.size) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      touched.forEach((node) => {
        const word = visitWord(node, dict);
        if (word) queue.add(word);
      });
      touched.clear();
      if (queue.size) drain();
    }, 100);
  });

  collect();
  observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder'] });
  update(true, '');
  pullDictionary(lang).catch(() => { /* Cached text is still usable; missing words get a normal request. */ }).finally(() => {
    if (!active) return;
    ready = true;
    collect();
    drain();
  });

  return () => { active = false; observer.disconnect(); clearTimeout(timer); };
}