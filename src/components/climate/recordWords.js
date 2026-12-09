// ── THREE WORDS ABOUT PEOPLE, AND THREE JOBS ───────────────────────────────────
// Brian, 9 December 2026: "custodian and witness and host and checker? Need to simplify
// this make sure simple clear." He is right, and the fault was ours: the record had grown
// four nouns for three jobs, and the founder could not tell a reader which was which.
//
// The test for each word is not whether it sounds good. It is whether a host — Yale, the
// Salata Institute, Columbia, CEEW — can read it once and know who they would have to
// appoint. A host does not staff a "witness". It staffs a checker, because that is the
// word its own people already use for reading a source and saying whether it holds.
//
// ── THREE WORDS, THREE JOBS ────────────────────────────────────────────────────
// HOST      the institution that carries the record: the cost, the workspace, the people.
//           Janine's word, and the only one of the four that is not a person at a desk.
//           A host carries the record; it never gets a say in what stands on it.
//
// CUSTODIAN the named person who signs an entry onto the record and answers for it.
//           The archive word: somebody who looks after a thing that is not theirs, for
//           people they will never meet. In law, duties and no title. Kept, because it is
//           the one word here that cannot be read as ownership.
//
// CHECKER   the person who reads the source, says what they saw, and puts their name under
//           it. This replaces WITNESS. "Witness" was chosen on 17 November because it
//           sounded less harsh, and it was defended again on 26 November as the humblest
//           word on the page. The reasoning was sound and the word still failed the only
//           test that matters now: it is not the word the host uses, so every conversation
//           with a host began with a definition.
//
// WHAT IS NOT LOST. The rule that made "witness" safe is kept and now stated with the word:
// a checker checks the link, never the event. A checker who says "this page opened, on this
// date, and here is what it said" is telling the truth. A checker who says "this flood
// happened" would be telling a lie, and the record never asks them to. No vote, no veto, no
// say in what is true. The humility lived in the definition, not in the noun.
//
// WHAT THESE CONSTANTS ARE NOT. They are not the data. The code still says keeper and
// checker in field names, routes and function names (ClimateChecker.is_keeper,
// /ClimateKeeperRoom, checkerQueue …), because renaming stored fields is a migration and a
// migration is a day of risk for a word a reader never sees. This module is the one place
// the *reader's* words live, so the next change of mind is one file and not eighty.

export const HOST = 'host';
export const HOSTS = 'hosts';

export const CUSTODIAN = 'custodian';
export const CUSTODIANS = 'custodians';
export const CUSTODIANS_ROOM = 'Custodians’ room';
export const CUSTODIANS_TITLE = 'Custodians';

// "Signed by" is what an entry carries; "checker" is what the person is called in a
// sentence; "Checkers" heads the list on the guest list.
export const SIGNED_BY = 'Signed by';
export const CHECKER = 'checker';
export const CHECKERS = 'checkers';
export const CHECKERS_ROOM = 'Checkers’ room';
export const CHECKERS_TITLE = 'Checkers';

// Kept so older imports never break: the same role, wearing the words it used to wear.
// The retired nouns are aliases now — one job, one name in front of a reader.
export const WITNESS = CHECKER;
export const WITNESSES = CHECKERS;
export const WITNESSES_ROOM = CHECKERS_ROOM;
export const WITNESSES_TITLE = CHECKERS_TITLE;
export const SIGNATORY = CHECKER;
export const SIGNATORIES = CHECKERS;
export const SIGNATORIES_TITLE = CHECKERS_TITLE;