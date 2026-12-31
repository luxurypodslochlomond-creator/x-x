// ── WHAT HE ACTUALLY SAID, WITHOUT HIM TYPING IT ─────────────────────────────
// A voice note is a signal with a sentence inside it, and until now this book kept the signal
// and threw the sentence away: a man said the useful thing in the cab, and three weeks later
// nobody played the tape, because nobody plays tapes.
//
// So the sentence is recovered — but only for the one note he points at, and it is labelled as
// the machine's reading everywhere it appears. That distinction is the whole design: his voice
// is the record and can always be played back to settle any argument; these are words the
// machine heard, which is a different thing and is shown as one.
//
// The cost is stated rather than hidden: the recording has to leave the phone for this, to
// private storage and to the transcriber, which is why it never happens by itself.
import { base44 } from '@/api/base44Client';

const extensionFor = (type = '') => {
  if (type.includes('mp4')) return 'm4a';
  if (type.includes('ogg')) return 'ogg';
  if (type.includes('wav')) return 'wav';
  if (type.includes('mpeg')) return 'mp3';
  return 'webm';
};

export async function transcribeNote(note) {
  if (!note?.blob) throw new Error('There is nothing recorded on that one.');
  const type = note.blob.type || 'audio/webm';
  const file = new File([note.blob], `note-${note.id}.${extensionFor(type)}`, { type });

  const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
  if (!file_uri) throw new Error('The recording did not go up. Try it again.');

  const heard = await base44.integrations.Core.TranscribeAudio({ audio_url: file_uri });
  const clean = String(heard || '').trim();
  if (!clean) throw new Error('Nothing was made out of that one. Play it back yourself.');
  return clean;
}