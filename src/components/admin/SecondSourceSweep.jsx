import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { RefreshCw, Search, Check, Link2, Plus } from 'lucide-react';

// ── THE SECOND VOICE ────────────────────────────────────────────────────────────
// Janine, 3 December: "Remember always that everything we share has to be accurate."
// An entry that rests on one origin is honest, and it says so on its own page — but it is
// the weakest thing on a record that traces everything else. This panel goes and looks for
// a second, independent body saying the same fact.
//
// The machine never marks anything corroborated on its own. It proposes a link; a person
// reads it and presses. Where no second voice exists, the entry is left exactly as it is,
// still printed as resting on one origin — which is the truth, and the record would rather
// say it than dress it up.
export default function SecondSourceSweep() {
  const [report, setReport] = useState(null);
  const [busy, setBusy] = useState(false);

  const run = async (apply) => {
    setBusy(true);
    try {
      const res = await base44.functions.invoke('climateSweepSources', { mode: 'second_source', apply });
      const data = res?.data ?? res;
      if (data?.error) throw new Error(data.error);
      setReport(data);
    } finally {
      setBusy(false);
    }
  };

  const candidates = (report?.entries || []).filter((e) => e.candidate_url);

  return (
    <div className="mb-4 bg-[#efe7d6] border-2 border-[#1a1612]/25 p-3">
      <div className="flex items-center gap-2 mb-2">
        <Link2 className="w-3.5 h-3.5 text-[#1e3a2b] flex-shrink-0" />
        <span className="text-[10px] font-black font-mono uppercase text-[#1a1612]">Second voice</span>
        <span className="text-[9px] font-mono text-[#6b6258] ml-auto">one origin is not corroboration</span>
      </div>

      {!report && (
        <p className="text-[10px] font-mono text-[#6b6258] leading-relaxed mb-2">
          Find every published entry resting on a single origin, and go looking for a second,
          independent body saying the same thing. A different publisher — never the same one on
          another page, a reprint or a post about it. The machine proposes; you press.
        </p>
      )}

      {report && (
        <div className="mb-2">
          <p className="text-[10px] font-mono text-[#1a1612] leading-relaxed">
            <b className="font-black">{report.resting_total}</b> {report.resting_total === 1 ? 'entry rests' : 'entries rest'} on one origin
            {report.resting_total > 0 && <> · <b className="font-black">{candidates.length}</b> with a second voice found{report.remaining > 0 ? ` · ${report.remaining} still to look for` : ''}</>}
            {report.applied && <> · <b className="font-black text-[#1e3a2b]">{report.written}</b> now corroborated</>}
            {report.applied && report.noted > 0 && <> · <b className="font-black">{report.noted}</b> marked as looked at, still one voice</>}
          </p>

          {report.resting_total === 0 && (
            <p className="text-[10px] font-mono text-[#1e3a2b] mt-1 flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5" /> Every published entry carries more than one voice.
            </p>
          )}

          {report.resting_total > 0 && (
            <div className="mt-2 space-y-2 max-h-72 overflow-y-auto">
              {report.entries.map((e) => (
                <div key={e.id} className="border-l-2 border-l-[#1e3a2b] pl-2">
                  <p className="text-[10px] font-mono text-[#1a1612] leading-snug">{e.title}</p>
                  <p className="text-[9px] font-mono text-[#6b6258] uppercase">
                    {e.label} · one voice{e.first_name ? `: ${e.first_name}` : ''}
                  </p>
                  {e.candidate_url ? (
                    <>
                      <a href={e.candidate_url} target="_blank" rel="noopener noreferrer" className="text-[9px] font-mono text-[#0f5f7a] underline break-all">
                        second: {e.candidate_url}
                      </a>
                      {e.candidate_who && <p className="text-[9px] font-mono text-[#1a1612]">{e.candidate_who}</p>}
                      {e.candidate_why && <p className="text-[9px] font-mono text-[#6b6258] leading-snug">{e.candidate_why}</p>}
                    </>
                  ) : (
                    <p className="text-[9px] font-mono text-[#6b6258]">
                      no second voice found — stays printed as one origin{e.candidate_why ? ` (${e.candidate_why})` : ''}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-2">
        <button
          onClick={() => run(false)}
          disabled={busy}
          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] bg-[#efe7d6] border-2 border-[#1a1612] text-[#1a1612] text-[10px] font-black font-mono uppercase active:bg-[#1a1612] active:text-[#efe7d6] transition-colors disabled:opacity-50"
        >
          {busy ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />} Look for a second voice
        </button>
        {report && candidates.length > 0 && !report.applied && (
          <button
            onClick={() => run(true)}
            disabled={busy}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] bg-[#1e3a2b] border-2 border-[#1e3a2b] text-[#f4efe4] text-[10px] font-black font-mono uppercase active:bg-[#1a1612] active:border-[#1a1612] transition-colors disabled:opacity-50"
          >
            <Plus className="w-3.5 h-3.5" /> Write {candidates.length} and mark corroborated
          </button>
        )}
      </div>

      {report && candidates.length > 0 && !report.applied && (
        <p className="text-[9px] font-mono text-[#6b6258] mt-2 leading-relaxed">
          Read each link first. Pressing writes it beside the first origin and changes the
          entry's badge from one voice to corroborated — so only press for the ones you have
          opened and know say the same thing. The entries with no second voice are marked as
          looked at, so the next press moves on to the next five.
        </p>
      )}
    </div>
  );
}