// ── THE OTHER ANCIENT SCRIPTS, AND WHERE EVERY SIGN COMES FROM ─────────────────
// Brian, 3 December: "can you do the same for all of it bro, so we can become the best
// coolasfuck tongue language on earth." So this is the same rule as the hieroglyphs, held
// for every old script the record carries: no sign is drawn by the record and none is typed
// from memory. Each one below was read out of the Unicode Character Database by its own
// Unicode name — PHOENICIAN LETTER BET, CUNEIFORM SIGN BA, OLD PERSIAN SIGN DA — and is
// written here as a code point, so what a reader sees is the character in the standard.
//
// Two of these scripts are alphabets of consonants (Phoenician, Aramaic, Ugaritic): they do
// not write vowels, and neither will this. Two are syllabaries (cuneiform, Old Persian):
// they write whole syllables, and a consonant with no vowel after it takes the sign with the
// inherent a, which is how the scribes themselves broke a cluster. What is written is a
// name, by sound — never a translation of a sentence, because the record will not invent an
// inscription, and a name is the one thing a scribe would happily cut for a stranger.
//
// Rongorongo is deliberately absent: it has no agreed encoding and no agreed reading, so
// there is nothing to check a sign against. The record says that plainly rather than making
// something up that looks like a tablet.

const parse = (pairs) => Object.fromEntries(
  pairs.trim().split(/\s+/).map((pair) => {
    const [name, cp] = pair.split(':');
    return [name.toLowerCase(), { name, ch: String.fromCodePoint(parseInt(cp, 16)) }];
  }),
);

// PHOENICIAN LETTER ALF … TAU — twenty-two consonants, U+10900–U+10915.
export const PHOENICIAN = parse(`
  ALF:10900 BET:10901 GAML:10902 DELT:10903 HE:10904 WAU:10905 ZAI:10906 HET:10907
  TET:10908 YOD:10909 KAF:1090A LAMD:1090B MEM:1090C NUN:1090D SEMK:1090E AIN:1090F
  PE:10910 SADE:10911 QOF:10912 ROSH:10913 SHIN:10914 TAU:10915
`);

// IMPERIAL ARAMAIC LETTER ALEPH … TAW — twenty-two consonants, U+10840–U+10855.
export const ARAMAIC = parse(`
  ALEPH:10840 BETH:10841 GIMEL:10842 DALETH:10843 HE:10844 WAW:10845 ZAYIN:10846
  HETH:10847 TETH:10848 YODH:10849 KAPH:1084A LAMEDH:1084B MEM:1084C NUN:1084D
  SAMEKH:1084E AYIN:1084F PE:10850 SADHE:10851 QOPH:10852 RESH:10853 SHIN:10854 TAW:10855
`);

// UGARITIC LETTER ALPA … SSU — thirty signs, U+10380–U+1039D.
export const UGARITIC = parse(`
  ALPA:10380 BETA:10381 GAMLA:10382 KHA:10383 DELTA:10384 HO:10385 WO:10386 ZETA:10387
  HOTA:10388 TET:10389 YOD:1038A KAF:1038B SHIN:1038C LAMDA:1038D MEM:1038E DHAL:1038F
  NUN:10390 ZU:10391 SAMKA:10392 AIN:10393 PU:10394 SADE:10395 QOPA:10396 RASHA:10397
  THANNA:10398 GHAIN:10399 TO:1039A I:1039B U:1039C SSU:1039D
`);

// OLD PERSIAN SIGN A … HA — the syllabary Darius had cut at Behistun, U+103A0–U+103C3.
// The long word-signs (AURAMAZDAA, DAHYAAUSH) are left out on purpose: they are whole words,
// not syllables, and a name is not spelled with somebody else's word.
export const OLD_PERSIAN = parse(`
  A:103A0 I:103A1 U:103A2 KA:103A3 KU:103A4 GA:103A5 GU:103A6 XA:103A7 CA:103A8 JA:103A9
  JI:103AA TA:103AB TU:103AC DA:103AD DI:103AE DU:103AF THA:103B0 PA:103B1 BA:103B2
  FA:103B3 NA:103B4 NU:103B5 MA:103B6 MI:103B7 MU:103B8 YA:103B9 VA:103BA VI:103BB
  RA:103BC RU:103BD LA:103BE SA:103BF ZA:103C0 SHA:103C1 SSA:103C2 HA:103C3
`);

// CUNEIFORM SIGN — the syllabary Sumerian, Akkadian, Babylonian and Hittite were written in,
// U+12000 onwards. Only the signs whose Unicode name is a syllable of three letters or fewer
// are kept here, because a name is spelled syllable by syllable and the long names in the
// block are whole words (LUGAL, ENLIL) that belong to a sentence, not to a stranger's name.
export const CUNEIFORM = parse(`
  A:12000 AB:1200A AD:1201C AK:1201D AL:12020 AN:1202D ASH:12038 BA:12040 BAD:12041
  BAL:12044 BAR:12047 BI:12049 BU:1204D BUR:12053 DA:12055 DAG:12056 DAM:1206E DAR:1206F
  DI:12072 DIB:12073 DIM:12074 DIN:12077 DISH:12079 DU:1207A DUB:1207E DUG:12081 DUH:12083
  DUN:12084 E:1208A EL:12096 EN:12097 GA:120B5 GAD:120F0 GAL:120F2 GAM:120F5 GAN:120F6
  GAR:120FB GI:12100 GU:12116 GUD:1211E GUL:12122 GUM:12123 GUR:12125 HA:12129 HAL:1212C
  HI:1212D HU:12137 I:1213F IB:12141 IG:12145 IL:1214B IM:1214E IN:12154 IR:12155
  ISH:12156 KA:12157 KAB:1218F KAK:12195 KAL:12197 KI:121A0 KID:121A4 KIN:121A5 KU:121AA
  KUL:121B0 KUN:121B2 KUR:121B3 LA:121B7 LAL:121F2 LAM:121F4 LI:121F7 LIL:121F8 LU:121FB
  LUH:1221B LUL:1221C LUM:1221D MA:12220 MAH:12224 MAR:12225 MASH:12226 ME:12228 MES:12229
  MI:1222A MIN:1222B MU:1222C MUG:1222E NA:1223E NAM:12246 NE:12248 NI:1224C NIM:1224F
  NU:12261 NUN:12263 PA:1227A PAD:1227B PAN:1227C PAP:1227D PI:1227F RA:1228F RAB:12290
  RI:12291 RU:12292 SA:12293 SAG:12295 SAL:122A9 SAR:122AC SHA:122AD SHE:122BA SHEN:122BF
  SHID:122C3 SHIM:122C6 SHIR:122D3 SHU:122D7 SI:122DB SIG:122DD SU:122E2 SUD:122E4 SUM:122E7
  SUR:122E9 TA:122EB TAB:122F0 TAG:122F3 TAR:122FB TE:122FC TI:122FE TIL:12300 TIR:12301
  TU:12305 TUK:12307 TUM:12308 TUR:12309 U:1230B UB:12312 UD:12313 UM:1231D UN:12326
  UR:12328 USH:12351 ZA:1235D ZAG:12360 ZI:12363 ZIB:12366 ZIG:12368 ZU:1236A ZUM:1236E
  GIG:1237C NIN:1238F
`);