// ── THE HAZARDS ──────────────────────────────────────────────────────────────
// Gill, 16 December, through Brian: crossing a border begets legal, customs and red tape. She
// is right, and it is the one thing this book has been quiet about: the yard can price a load
// and hold a POD, and it has never once told a man what will stop the wagon before it is
// anywhere near the customer.
//
// So these are the four that actually do stop it, in the order a border meets them. Not a
// customs manual, and deliberately not one: a manual goes out of date the week it is printed
// and this book would then be confidently wrong, which is worse than being plainly partial.
// Each hazard is one tap, one plain paragraph, no form and nothing typed — a man reading this
// is standing next to a wagon, not sitting down.
//
// Every line is written to be read in the cab, so the titles are the words a driver says, not
// the words a form uses. The whole plate is translated like the rest of the yard: the strings
// below are also listed in roadrunnerWords, which is what carries them into every tongue.
export const HAZARDS = [
  {
    key: 't1',
    title: 'the T1',
    short: 'no declaration, no crossing',
    line:
      'The customs declaration, and the MRN is its number. It is the load’s permission to move. A wagon at a border without one is not late — it is stopped, and the load sits on your trailer while it waits.',
  },
  {
    key: 'cmr',
    title: 'the CMR',
    short: 'the note that proves the load',
    line:
      'The consignment note, stamped at both ends. The border reads it and the customer pays against it, so a CMR that never came back is a POD that never came back, and a POD that never came back is money that never lands.',
  },
  {
    key: 'adr',
    title: 'the ADR',
    short: 'if it is classed, it is checked',
    line:
      'Anything classed as dangerous travels under ADR: the orange plates on the wagon, the certificate in the cab, and a route that can be read by whoever stops you. The load does not change the law. The law changes how the load travels.',
  },
  {
    key: 'hours',
    title: 'the hours',
    short: 'the one they check at the roadside',
    line:
      'Nobody at the border asks, and the roadside does. The hours are on your own tacho and nowhere else — the readings page adds them up for you and sends them to nobody, which is the whole point of it.',
  },
];

// ── THE LINE THAT KEEPS IT HONEST ────────────────────────────────────────────
// Brian, 16 December: "bro could be taking shite." He could, and the page says so in his own
// voice rather than in a legal footer nobody reads. A yard that tells a man the rules must
// also tell him which of the two of them is signing, and it is not the yard.
export const HAZARD_CLOSE =
  'This is the yard’s reading of the rules, not a customs ruling. Your clearing agent signs it, not us. If we have one of these wrong, tell us and it gets changed.';

export const HAZARD_HEAD = 'what actually stops a wagon at a border, in plain words';