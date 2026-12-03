import React from 'react';
import SubjectMark from '@/components/climate/SubjectMark';
import { useClimateCategories } from '@/hooks/useClimateCategories';

// ── EVERY SUBJECT, ON THE WIRE ────────────────────────────────────────────────
// Brian, 3 December: "you sure every subject right? shouldn't it be on the wire bro?"
//
// He had found a real hole. The record's home page lets a reader choose a subject and read
// it, and the Wire — the room where everything that has just arrived is listed — could only
// be narrowed by kind (crisis, solution, action) and by words. So a reader who came to the
// Wire to see what was happening to seagrass had to type "seagrass" and hope the word was in
// the headline, even though every entry already carries its subject in its own field.
//
// So the Wire carries the same doors the record does: the same marks, the same names, the
// same order, taken from the same managed list — which means a subject Janine adds in the
// desk appears here without anybody editing this file. It filters on the entry's own subject
// field rather than on its words, which is the difference between asking the record and
// searching it.
export default function WireSubjects({ subject, onSubjectChange }) {
  const { categories } = useClimateCategories();
  const doors = [{ id: 'all', label: 'Every subject' }, ...(categories || [])];
  return (
    <div className="wire-subjects">
      <ul aria-label="Narrow the Wire by subject">
        {doors.map(({ id, label }) => (
          <li key={id}>
            <button
              type="button"
              className="wire-subject"
              aria-pressed={subject === id}
              data-on={subject === id ? 'true' : undefined}
              onClick={() => onSubjectChange(id)}
            >
              <SubjectMark subject={id} size={21} />
              <span>{label}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}