import React from 'react';

// ── A FACT ON A LINE, NOT A BOX ON A FORM ────────────────────────────────────
// The job sheet had seven labelled boxes down a page, which is a web form wearing a
// docket's masthead. A haulier fills in a sheet: the name of the fact in small
// machine capitals, and a rule to write the answer on. This is that line, in one
// place, so the customer, the run, the wagon and the date are all the same object.
export default function JobWriteLine({
  label,
  hint,
  value,
  onChange,
  big = false,
  area = false,
  type = 'text',
  options,
  emptyLabel,
}) {
  const className = `rr-write-input${big ? ' is-big' : ''}`;

  return (
    <label className="rr-write-field">
      <span className="rr-write-label">{label}</span>
      {options ? (
        <span className="rr-write-select">
          <select className={className} value={value || ''} onChange={(event) => onChange(event.target.value)}>
            <option value="">{emptyLabel}</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </span>
      ) : area ? (
        <textarea
          className={className}
          rows={2}
          value={value || ''}
          placeholder={hint}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          className={className}
          type={type}
          value={value || ''}
          placeholder={hint}
          onChange={(event) => onChange(event.target.value)}
          style={type === 'date' ? { colorScheme: 'light' } : undefined}
        />
      )}
    </label>
  );
}