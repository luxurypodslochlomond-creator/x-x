// ── THE HAZARDS ──────────────────────────────────────────────────────────────
// Gill, 16 December, through Brian: crossing a border begets legal, customs and red tape. She
// is right, and it is the one thing this book has been quiet about: the yard can price a load
// and hold a POD, and it has never once told a man what will stop the wagon before it is
// anywhere near the customer.
//
// So these are the five that actually do stop it, in the order a border meets them. Not a
// customs manual, and deliberately not one: a manual goes out of date the week it is printed
// and this book would then be confidently wrong, which is worse than being plainly partial.
// Each hazard is one tap, one plain paragraph, no form and nothing typed — a man reading this
// is standing next to a wagon, not sitting down.
//
// Every line is written to be read in the cab, so the titles are the words a driver says, not
// the words a form uses. The whole plate is translated like the rest of the yard: the strings
// below are also listed in roadrunnerWords, which is what carries them into every tongue.
//
// ── THE FIVE ARE ONE THING, AND NOW THEY SAY SO ──────────────────────────────
// Brian, 16 December: "are the hazards connected beyond cowboy mycelium?" They were four
// separate rows, which is how a manual lists them and not how a border meets them. Each one
// now carries the mark drawn for it (see HazardMarks) and the thread to the next: the T1 pulls
// the CMR in with it, the CMR carries a box for the ADR, the ADR is timed by the tunnel before
// anything else, a hold at a tunnel mouth spends the day's hours standing still, and the hours
// pull the T1 back round. Five, and it is a ring, which is why a man who fixes four of them
// still gets stopped by the fifth.
// The ring is not decoration. It is the reason a man who fixes one and not the others still
// gets stopped, and saying it out loud is the whole of the intelligence here.
export const HAZARDS = [
  {
    key: 't1',
    mark: 'gate',
    // ── EVERY HAZARD WEARS ITS OWN COLOUR ────────────────────────────────────
    // Brian, 20 December: "think hazards should be on a tile format and be most custom
    // coloured". Five identical rows of grey were a list; a tile is a thing on a wall, and
    // five different colours means a man looking for the tunnel finds the tunnel and not
    // the fourth paragraph down. The colour is the hazard's own and never a decoration:
    // it is the same colour on the tile, on the sheet that opens, and on the thread.
    hue: '#E2602A',
    carry: 'In the folder: the declaration, its MRN, an EORI for each end, and the port reference. All four before you reach the barrier, never after.',
    title: 'the T1',
    short: 'no declaration, no crossing',
    line:
      'The customs declaration, and the MRN is its number. It is the load’s permission to move. A wagon at a border without one is not late — it is stopped, and the load sits on your trailer while it waits.',
    ties: ['cmr'],
    thread:
      'A declaration with no note behind it is a load nobody can prove was carried, so the T1 pulls the CMR in with it.',
  },
  {
    key: 'cmr',
    mark: 'note',
    hue: '#0B4F8A',
    carry: 'In the folder: three copies, signed at collection, with the customer’s own reference written on them, and the signed copy that comes back at delivery.',
    title: 'the CMR',
    short: 'the note that proves the load',
    line:
      'The consignment note, stamped at both ends. The border reads it and the customer pays against it, so a CMR that never came back is a POD that never came back, and a POD that never came back is money that never lands.',
    ties: ['adr'],
    thread:
      'The note has a box on it for dangerous goods, so a classed load pulls the ADR in with it.',
  },
  {
    key: 'adr',
    mark: 'plate',
    hue: '#B3261E',
    carry: 'In the cab: the ADR vocational certificate, the orange plates on the wagon, and the instruction in writing for whatever is actually on board.',
    title: 'the ADR',
    short: 'if it is classed, it is checked',
    line:
      'Anything classed as dangerous travels under ADR: the orange plates on the wagon, the certificate in the cab, and a route that can be read by whoever stops you. The load does not change the law. The law changes how the load travels.',
    ties: ['tunnel'],
    thread:
      'A classed load is timed by the tunnel before it is timed by anything else, so the ADR pulls the tunnel in with it.',
  },
  {
    // ── THE ONE GILL FOUND BY THE FIRE ────────────────────────────────────────
    // Gill, 16 December, through Brian: "tunnel through Mont Blanc and blasted channel
    // through mountain, zero checkpoint". She had put her finger on the gap in the plate, and
    // it is the gap that catches men out: a tunnel is a border crossing with nothing in the
    // middle of it to stop at, so it reads as no checkpoint at all. It is the opposite. The
    // check is at the mouth, before the wagon is inside, it is run by the tunnel and not by
    // the two countries at either end, and it moves the classed loads in its own convoys at
    // its own hours. Mont Blanc, Fréjus, the Gotthard, the Channel: same shape, five
    // different control rooms.
    key: 'tunnel',
    mark: 'tunnel',
    hue: '#5FB894',
    carry: 'Before the mouth: the class of the load, the convoy hour the tunnel keeps, and the booking. A tunnel holds you at the gate, and there is nothing at the barrier to argue with.',
    title: 'the tunnel',
    short: 'the checkpoint with no border post in it',
    line:
      'Mont Blanc, Fréjus, the Gotthard, the Channel: a tunnel is a gate with its own control room and its own list. There is nothing to stop at in the middle of a mountain — the check is at the mouth, before you are in it, and the classed loads go through in convoys at the hours the tunnel keeps, not the hours you kept. Turning up is not the same as getting through.',
    ties: ['hours'],
    thread:
      'A tunnel runs its loads in its own convoys, so a hold at the mouth spends the day’s hours standing still — and the tunnel pulls the hours in with it.',
  },
  {
    key: 'hours',
    mark: 'dial',
    hue: '#9B6F28',
    carry: 'On the card: the day’s driving, the printout for the day you crossed, and the manual entries nobody remembers until a roadside asks for them.',
    title: 'the hours',
    short: 'the one they check at the roadside',
    line:
      'Nobody at the border asks, and the roadside does. The hours are on your own tacho and nowhere else — the readings page adds them up for you and sends them to nobody, which is the whole point of it.',
    ties: ['t1'],
    thread:
      'A wagon held at a border spends the day’s hours standing still, so the hours pull the T1 in with it.',
  },
];

// ── THE LINE THAT KEEPS IT HONEST ────────────────────────────────────────────
// Brian, 16 December: "bro could be taking shite." He could, and the page says so in his own
// voice rather than in a legal footer nobody reads. A yard that tells a man the rules must
// also tell him which of the two of them is signing, and it is not the yard.
export const HAZARD_CLOSE =
  'This is the yard’s reading of the rules, not a customs ruling. Your clearing agent signs it, not us. If we have one of these wrong, tell us and it gets changed.';

export const HAZARD_HEAD = 'what actually stops a wagon at a border, in plain words';

// ── WHAT IT CANNOT DO, SAID ON IT ────────────────────────────────────────────
// The plate makes no claim that costs anything to keep: it is four paragraphs of text, so it
// asks for no account, sets nothing on the device, measures nobody, and has nothing to send.
// Said out loud rather than left as an engineering note, because "we collect nothing" is worth
// nothing from a yard that does not tell you where the line is.
export const HAZARD_KEEP =
  'Nothing on this plate is typed in, measured or sent anywhere. It reads the loads already in your own book on this phone and answers from them, and nothing leaves the phone: no account, no signal, no tracking, and it works the same in aeroplane mode.';