import React from 'react';
import ClimateRecordShell from '@/components/climate/ClimateRecordShell';
import RecordInNumbers from '@/components/climate/RecordInNumbers';
import HostSheetOpening from '@/components/climate/hostsheet/HostSheetOpening';
import HostSheetAsk from '@/components/climate/hostsheet/HostSheetAsk';
import HostSheetGaps from '@/components/climate/hostsheet/HostSheetGaps';
import HostSheetChecks from '@/components/climate/hostsheet/HostSheetChecks';
import HostSheetNext from '@/components/climate/hostsheet/HostSheetNext';
import '@/components/climate/hostsheet/hostsheet.css';

// ── ONE SHEET A HOST CAN READ IN NINETY SECONDS ───────────────────────────────
// Brian, 4 December: "how we could help Janine find host bro… anything can do that will
// mean hosts won't be able to not support us… but must be inventions bro."
//
// It is not an invention, and it should not be. A host who can be talked into something by
// a clever page can be talked out of it by the next one. What a host cannot walk away from
// is a thing they have already checked for themselves — so this sheet is ordered the way a
// person actually decides: what is it, how much is really here, what am I being asked for,
// what have you not got, and how do I prove the last four answers are true.
//
// The gaps come before the ask is closed, not after. That order is the argument.
export default function ClimateHostSheet() {
  return (
    <ClimateRecordShell
      painted
      eyebrow="For a host"
      marker="Ninety seconds · then check it"
      title="Carry the record"
      statement="We keep a public record of the climate. Here is what it is, what it costs to keep, what we have not got, and how to check all of it without trusting us."
      returnTo="/TogetherChangeClimate"
      returnLabel="Back to the record"
      footer="Together we can change the course of climate change. Built in honour of Janine M. H. Selendy and Horizon International."
    >
      <div className="hostsheet">
        <HostSheetOpening />
        <RecordInNumbers />
        <HostSheetAsk />
        <HostSheetGaps />
        <HostSheetChecks />
        <HostSheetNext />
      </div>
    </ClimateRecordShell>
  );
}