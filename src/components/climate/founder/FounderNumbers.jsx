import React from 'react';
import FounderEvidenceRow from '@/components/climate/founder/FounderEvidenceRow';
import FounderCompactLedger from '@/components/climate/founder/FounderCompactLedger';
import { GLOBAL_EVIDENCE, HUMANITARIAN_EVIDENCE, POVERTY_EVIDENCE, WOMEN_EVIDENCE, MONEY_EVIDENCE, CHINA_INDIA_EVIDENCE } from '@/components/climate/founder/founderEvidence';

export default function FounderNumbers() {
  return (
    <section className="record-founder-numbers" aria-labelledby="founder-harm">
      <div className="record-founder-numbers-inner">
        <header className="record-founder-evidence-head">
          {/* The figures were read on the 28th. The links were not opened by anybody, and the
              header said "checked" as though they had been. It now says which of the two is
              which, and the state of each address is printed beside it. */}
          <p className="record-founder-kicker record-founder-kicker-light">The harm · figures read 28 November 2026 · sources opened by the record</p>
          <h2 id="founder-harm" className="record-founder-h2">This is not a future crisis.</h2>
          <p>Hunger. Unsafe water. Poverty. A heating planet. The connected concerns her life’s work confronts, at the scale the primary reports record.</p>
          <p className="record-founder-order"><strong>The order is the argument.</strong> The world’s totals. Then the two largest countries, because they are always named first and are usually left out. Then the wars. Then poverty. Then the women and girls, who are counted last everywhere. Then what the money bought instead.</p>
        </header>
        <dl className="record-founder-evidence">
          {GLOBAL_EVIDENCE.map(item => <FounderEvidenceRow key={item.id} item={item} />)}
        </dl>
        <FounderCompactLedger
          kicker="The ledger · the two largest countries"
          title="The harm is not only in the small places."
          intro="Two countries, 2.8 billion people, and the figures that belong to each. What is printed is what each one reports — not what is assumed about it, and not what would make the page easier to write."
          rows={CHINA_INDIA_EVIDENCE}
        />
        <div className="record-founder-humanitarian-head">
          <p className="record-founder-kicker">People, not collateral</p>
          <h3>War is not a weather event.</h3>
          <p>Palestine, Sudan, Ukraine, Yemen, Syria, the Democratic Republic of the Congo and Afghanistan must not disappear into a global average. These crises have distinct histories and causes. Climate stress does not explain away war, attacks on civilians, the targeting of women and girls, or the denial of rights. Nor does a war explain away a drought.</p>
        </div>
        <dl className="record-founder-evidence">
          {HUMANITARIAN_EVIDENCE.map(item => <FounderEvidenceRow key={item.id} item={item} />)}
        </dl>
        <FounderCompactLedger
          kicker="The ledger · poverty"
          title="Poverty is not only elsewhere."
          intro="Not a developing-world problem, and not a weather event. It is a decision about who is allowed to have enough, taken again every year, in every country."
          rows={POVERTY_EVIDENCE}
        />
        <FounderCompactLedger
          kicker="The ledger · women and girls"
          title="Half of humanity is not a footnote."
          intro="The violence is counted, named and dated. What is missing is not evidence. It is the will to act on it."
          rows={WOMEN_EVIDENCE}
          tone="ink"
        />
        <FounderCompactLedger
          kicker="The ledger · what was spent instead"
          title="The money was never missing."
          intro="Nothing on this page is a shortage of resources. It is a decision about what the resources are for."
          rows={MONEY_EVIDENCE}
        />
        <p className="record-founder-evidence-note">Not only these. The 2026 humanitarian appeal also names Haiti, Myanmar, South Sudan, Somalia, Lebanon, Chad, Mali, Burkina Faso and the Sahel — a few of the largest and best documented, not a ranking of who suffers most. <strong>And where the record will not guess, it prints nothing:</strong> no figure appears for the Democratic People’s Republic of Korea, Eritrea or Turkmenistan, because no 2026 figure exists that this record can check. A blank is not a zero.</p>
        <p className="record-founder-evidence-note">A dated evidence record, not a live counter: reference years differ and populations overlap, so do not add these figures together or read them all as deaths caused by climate change. Estimates, projections, assistance targets and verified minimums are labelled separately. Compiled for this page, not quotations from Janine or claims of endorsement by the organisations cited; where a figure has been revised, the later one is named rather than swapped in silently.</p>
      </div>
    </section>
  );
}