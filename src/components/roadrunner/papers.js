// ── ONE PAPER, ONE LINE ────────────────────────────────────────────────────────
// A POD attached twice is not two PODs, it is a book that looks careless. Two doors were
// feeding the same list — the paste-a-block box attaches the sheet it was given, and the
// attach door uploads whatever is chosen — so the same delivery note could sit on the
// invoice twice, with two different addresses in storage and no way to tell them apart.
//
// The rule is one line, and it is the rule a paper file uses: if a paper with that name is
// already on this invoice, it is already on this invoice. The name is the only thing a
// person recognises a document by, so it is the only thing worth matching on.
//
// tidyPapers is the smaller, safer job: it only collapses rows that point at the very same
// file in storage. It will not merge two different files that happen to share a name,
// because on a ledger of evidence a lost paper is a worse fault than a repeated one.
const nameKey = (doc) => (doc?.name || '').trim().toLowerCase();

export function addPapers(existing, incoming) {
  const list = [...(existing || [])];
  const seenNames = new Set(list.map(nameKey).filter(Boolean));
  const seenUris = new Set(list.map((doc) => doc?.file_uri).filter(Boolean));
  const skipped = [];

  for (const doc of incoming || []) {
    const key = nameKey(doc);
    if (!doc?.file_uri || (key && seenNames.has(key)) || seenUris.has(doc.file_uri)) {
      skipped.push(doc);
      continue;
    }
    if (key) seenNames.add(key);
    seenUris.add(doc.file_uri);
    list.push(doc);
  }

  return { documents: list, skipped };
}

export function tidyPapers(documents) {
  const seen = new Set();
  return (documents || []).filter((doc) => {
    const key = doc?.file_uri || nameKey(doc);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// What is already on the invoice, by name — so a file can be turned away before it is
// uploaded rather than after, which is the difference between a quiet "already on here"
// and a wasted upload the person cannot see.
export function namesOn(documents) {
  return new Set((documents || []).map(nameKey).filter(Boolean));
}