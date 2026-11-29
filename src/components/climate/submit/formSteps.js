// ── FOUR SCREENS, SPOKEN IN THE ROOM'S OWN WORDS ──────────────────────────────
// Brian, 29 November: starting a group was "clunky and not our coolasfuck", and the
// screenshot he sent said why in one line — a group was being asked "What happened".
// The four steps were written once for a crisis and only the boxes changed underneath
// them, so a gathering of people was handed the language of an emergency, and the form
// felt like somebody else's software wearing this record's paper.
//
// One list per room. Same four questions, each asked in the words the thing is actually
// made of. Nothing about the form's rules changed.
const STEPS_BY_TYPE = {
  climate_crisis: ['What it is', 'What happened', 'Where it is and who says so', 'Who you are'],
  solution: ['What it is', 'What it does', 'Where it is and who says so', 'Who you are'],
  action: ['What it is', 'What is happening', 'Where it is and how to join', 'Who you are'],
  group: ['What it is', 'What you are doing together', 'Where you are and how to reach you', 'Who you are'],
};

const NEXT_LINE = {
  group: 'Three more screens: what you are doing together, where you are, and how to reach you.',
  default: 'Three more screens after this one: what happened, where it is, and how to reach you.',
};

export function stepsFor(type) {
  return STEPS_BY_TYPE[type] || STEPS_BY_TYPE.solution;
}

export function nextLineFor(type) {
  return type === 'group' ? NEXT_LINE.group : NEXT_LINE.default;
}