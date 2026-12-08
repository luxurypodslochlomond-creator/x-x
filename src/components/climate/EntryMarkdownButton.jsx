import React, { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { recordAddress } from './recordAddress';
import { entryAddress, recordSlug } from './recordSlug';

// ── TAKE IT AWAY AS MARKDOWN ───────────────────────────────────────────────────
// Brian, 8 December: "mark down is best coolasfuck" and, before that, "fix any gaps".
// The gap was real: an entry could be read, quoted and screenshotted, and the only way
// to take a copy off the record was a JSON export that opens to a keeper's key. Markdown
// is the plainest thing that survives everywhere — a text file, a note, a letter, a
// printout — so a reader can now take the entry itself, with its origin attached.
//
// What it never does is take the entry without its source. The source, the date it was
// published, who signed it onto the record and the permanent address travel in the same
// file, because a copy that loses its origin is the one thing this record will not hand out.
const humanVerification = (value) => ({
  single_source: 'one origin says so',
  corroborated: 'two independent origins agree',
  official_record: 'the body itself has put this on the record',
}[value] || value || 'single source');

export function entryMarkdown(record, kindLabel = 'Entry') {
  if (!record) return '';
  const lines = [];
  lines.push(`# ${record.title || 'Untitled entry'}`, '');
  const place = [record.country, record.region_rough].filter(Boolean).join(' · ');
  lines.push(`**${kindLabel}**${place ? ` · ${place}` : ''}${record.category ? ` · ${record.category}` : ''}`, '');
  if (record.summary) lines.push(record.summary, '');
  if (record.details) lines.push(record.details, '');
  if (record.film_url) lines.push(`Film: ${record.film_url}`, '');

  lines.push('## Where this comes from', '');
  if (record.source_name) lines.push(`- Source: ${record.source_name}`);
  if (record.source_author) lines.push(`- Written by: ${record.source_author}`);
  if (record.source_date) lines.push(`- Published: ${record.source_date}`);
  if (record.source_url) lines.push(`- Link: ${record.source_url}`);
  if (!record.source_name && !record.source_url) lines.push('- This entry names no source on the record.');
  lines.push('');
  lines.push(`**Verification:** ${humanVerification(record.verification)}${record.corroborating_source ? ` — also: ${record.corroborating_source}` : ''}`);
  lines.push(`**Signed onto the record by:** ${record.editor || 'unsigned — nobody has put their name to it yet'}`);
  if (record.correction_note) lines.push(`**Correction:** ${record.correction_note}`);
  lines.push('');
  lines.push(`**Permanent address:** ${recordAddress(entryAddress(record))}`);
  lines.push(`**Taken as markdown on:** ${new Date().toISOString().slice(0, 10)}`);
  lines.push('');
  lines.push('_This copy is yours. The record asks only that the source above travels with it._');
  return lines.join('\n');
}

export default function EntryMarkdownButton({ record, kindLabel = 'Entry' }) {
  const [copied, setCopied] = useState(false);
  const markdown = entryMarkdown(record, kindLabel);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const download = () => {
    const name = `${recordSlug(record?.title, 44)}.md`;
    const url = URL.createObjectURL(new Blob([markdown], { type: 'text/markdown;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  return (
    <div className="flex flex-wrap items-center gap-2 font-record-ui text-[11px] uppercase tracking-[0.14em]">
      <span className="text-record-muted normal-case tracking-normal text-[11px]">Take it with you:</span>
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-1.5 border border-record-ink/25 px-2.5 py-1.5 text-record-ink hover:border-record-mark hover:text-record-mark transition-colors"
      >
        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
        {copied ? 'Copied' : 'Copy as markdown'}
      </button>
      <button
        type="button"
        onClick={download}
        className="inline-flex items-center gap-1.5 border border-record-ink/25 px-2.5 py-1.5 text-record-ink hover:border-record-mark hover:text-record-mark transition-colors"
      >
        <Download className="w-3.5 h-3.5" />
        .md
      </button>
    </div>
  );
}