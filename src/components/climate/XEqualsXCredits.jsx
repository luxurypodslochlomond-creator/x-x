import React from 'react';
import { Link } from 'react-router-dom';
import XEqualsXDoors from '@/components/climate/XEqualsXDoors';
import { MarkCovenant, MarkPrivacy, MarkRoll } from '@/components/climate/RecordFootMarks';

export default function XEqualsXCredits() {
  return (
    <div className="covenant-small-print">
      <details className="covenant-provenance covenant-credits">
        <summary>Built with BASE 1. People remain accountable.</summary>
        <div>
          <p>Janine’s work gives this record its direction. Researchers, communities and artists keep credit for their work. Brian Hughes built the platform with BASE 1, the AI assistant named wherever it contributed.</p>
          <p>BASE 1 assists drafting, organisation, link checks, search, screening and translation. Its output is not independent verification or a person’s sign-off. People remain accountable for publication; the method identifies automatically cleared and unsigned entries.</p>
          <Link to="/ClimateMethod">Who made what, and how it is checked →</Link>
          <p>A seal checks saved content, not truth. This is not a confidential whistleblowing service. Long-term stewardship needs people and agreements; open licences do not guarantee availability or prevent every misuse.</p>
          <XEqualsXDoors label="Accountability and origins" doors={[
            { name: 'What we keep', detail: 'Privacy, in plain words.', to: '/ClimatePrivacy', Mark: MarkPrivacy },
            { name: 'Our commitments', detail: 'The covenant.', to: '/ExtractionProofCovenant', Mark: MarkCovenant },
            { name: 'The people checking', detail: 'The roll, in their words.', to: '/ClimateRoll', Mark: MarkRoll },
          ]} />
          <p><a href="https://github.com/luxurypodslochlomond-creator/x-x" target="_blank" rel="noopener noreferrer">Public code ↗</a></p>
          <p>Our words: <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0 ↗</a>. Code: <a href="https://www.gnu.org/licenses/agpl-3.0.html" target="_blank" rel="noopener noreferrer">AGPL-3.0 ↗</a>. Other people’s work keeps its own rights and credits.</p>
        </div>
      </details>
    </div>
  );
}