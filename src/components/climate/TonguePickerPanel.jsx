import React from 'react';
import { Search, X } from 'lucide-react';
import { LANGS } from '@/components/climate/useClimateLanguage';
import TonguePickerList from '@/components/climate/TonguePickerList';
import TonguePickerManual from '@/components/climate/TonguePickerManual';
import { MarkEveryTongue } from '@/components/climate/tongueMarks';
import AncientNameBand from '@/components/climate/ancient/AncientNameBand';
import { scriptFor } from '@/components/climate/ancient/inscriptionWriter';

export default function TonguePickerPanel({ theme, mobile, onClose, searchRef, query, setQuery, listProps, manualProps }) {
  const { panel, divide, dim, field } = theme;
  return (
    <div className={`flex flex-col min-h-0 overflow-hidden border-2 ${mobile ? 'h-full w-full' : 'w-[min(94vw,560px)] max-h-[min(82vh,640px)] shadow-2xl shadow-black/50'} ${panel}`}>
      <div className={`flex-shrink-0 flex items-center justify-between gap-2 px-3 py-2 border-b-2 ${divide}`}>
        {/* The label is set in the record's own bone rather than in the mark's red: the red is
            the rule and the ticks on this dark panel, and nine-pixel red on near-black is the
            one place the mark goes quiet. The colour stays where it reads. */}
        {/* The mark for the whole list: one stroke in eight hands, one of them lit. It sits
            before the words because it is what the words mean. */}
        {/* ── NOT "EVERY TONGUE ON EARTH" ──────────────────────────────────────────
            That is what this line said, and it was the one claim on the whole record a
            reader could check and find false in a second — because the count printed
            beside it said 190. There are something like seven thousand living tongues;
            this list is the ones the record can actually set. A page whose entire
            argument is "name the source, show the number" cannot open its own language
            door with a boast that does not survive one look at the figure next to it.
            What is true is better than what is grand: this is every tongue we can set,
            and a tongue that is not here can be typed in at the foot of the sheet. So
            the line says both, and points at that door rather than leaving a reader to
            scroll 190 rows to discover it exists. */}
        <span className={`flex items-center gap-1.5 min-w-0 text-[10px] sm:text-[9px] font-black font-mono uppercase tracking-[0.2em] ${dim}`}>
          <span className="shrink-0" aria-hidden="true"><MarkEveryTongue size={13} /></span>
          <span className="truncate">The tongues we can set</span>
        </span>
        <span className={`whitespace-nowrap text-[10px] sm:text-[9px] font-mono ${dim}`}><span>{LANGS.length + 1}</span>{' '}<span>· add yours</span></span>
        <button type="button" autoFocus onClick={onClose} aria-label="Close language picker"
          className="flex-shrink-0 flex items-center justify-center min-h-[44px] min-w-[44px] border border-current/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-record-signal">
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
      <div className={`flex-shrink-0 p-2 border-b ${divide}`}>
        <div className="relative">
          <Search aria-hidden="true" className={`absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 ${dim}`} />
          <input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a tongue or a place — Chile, Babylon" aria-label="Search a tongue or a place" autoComplete="off" autoCapitalize="none" spellCheck={false}
            className={`w-full border pl-8 pr-2 py-2 min-h-[38px] text-[16px] sm:text-[12px] font-mono outline-none ${field}`} />
        </div>
      </div>
      {/* An old script is not an empty promise any more: choosing one opens the one thing the
          record can do honestly in it — a name, cut by sound, in real signs, with the reading
          printed underneath. Rongorongo opens nothing, because there is nothing to check it
          against, and the record will not invent a tablet. */}
      {scriptFor(listProps?.chosen) && <AncientNameBand theme={theme} code={listProps?.chosen} />}
      <TonguePickerList theme={theme} query={query} {...listProps} />
      <TonguePickerManual theme={theme} {...manualProps} />
    </div>
  );
}