import React from 'react';
import Field from '@/components/climate/submit/Field';
import RecordShutter from '@/components/climate/submit/RecordShutter';

/* ── SHOW IT, THEN SAY WHAT IT IS ────────────────────────────────────────────────
   Brian, 10 December: "when I try to add a crisis on mobile it feels stuck and old…
   more complex than it needs to be." The camera was halfway down the second screen,
   under a category and a country, so the one thing a person standing in front of a
   crisis can actually do — point the phone at it — was the last thing offered.

   It is the first thing offered now, on the same screen as the words, so the sheet
   opens on the action rather than on a form. Nothing else about it changed. */
export default function RecordCapture({ form, onPhotoTaken, onPhotoCleared, onFilmTaken, onFilmCleared }) {
  return (
    <Field
      label="Show it"
      hint="Optional. A photograph or a short film you took yourself — it goes on the entry credited to you."
    >
      <RecordShutter
        url={form.image_url}
        filmUrl={form.film_url}
        onTaken={onPhotoTaken}
        onCleared={onPhotoCleared}
        onFilm={onFilmTaken}
        onFilmCleared={onFilmCleared}
      />
    </Field>
  );
}