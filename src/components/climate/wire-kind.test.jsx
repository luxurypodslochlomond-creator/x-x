import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { readFileSync } from 'node:fs';
import NewsKindStamp from '@/components/climate/NewsKindStamp';
import NewsRegister from '@/components/climate/NewsRegister';

// The Wire stores `emergency`, `milestone` and `initiative`; the record names the same three
// things crisis, solution and action. A reader must never meet two vocabularies, and a mark
// must never vanish from the control built to choose between them.
const entry = {
  id: '6b0ff2ab484d8c727ceed3d6',
  kind: 'milestone',
  headline: 'Data centres will more than double their electricity use',
  when_label: 'April 2025',
  source_name: 'The source',
  source_url: 'https://example.org/report',
};

afterEach(cleanup);

describe('The Wire’s marks, words and colours', () => {
  it('draws the record’s own mark inside every kind stamp', () => {
    const { container } = render(<NewsKindStamp kind="emergency" withMark />);
    expect(screen.getByText('Crisis')).toBeTruthy();
    expect(container.querySelector('svg')).toBeTruthy();
  });

  it('says the record’s word for a kind stored under either vocabulary', () => {
    const first = render(<NewsKindStamp kind="milestone" />);
    expect(first.getByText('Solution')).toBeTruthy();
    first.unmount();
    const second = render(<NewsKindStamp kind="climate_crisis" />);
    expect(second.getByText('Crisis')).toBeTruthy();
  });

  it('prints a crisis as a crisis on the full account, not as an action', () => {
    const { container } = render(<MemoryRouter><NewsRegister entry={{ ...entry, kind: 'crisis' }} /></MemoryRouter>);
    expect(screen.getByText('Crisis')).toBeTruthy();
    expect(container.querySelector('.news-register--crisis')).toBeTruthy();
    expect(container.querySelector('.news-register--action')).toBeNull();
    expect(container.querySelector('.news-register-kind svg')).toBeTruthy();
  });

  it('colours an entry by what it is, not by the id it was stored under', () => {
    const css = readFileSync('src/components/climate/news-index.css', 'utf8');
    expect(css).toContain('.news-row[data-record-kind="crisis"]');
    expect(css).toContain('.news-row[data-record-kind="solution"]');
    expect(css).toContain('.news-row[data-record-kind="action"]');
  });

  it('never hides the record’s marks from the kind filter', () => {
    const desktop = readFileSync('src/components/climate/wire-desktop.css', 'utf8');
    const phone = readFileSync('src/components/climate/wire-mobile.css', 'utf8');
    expect(desktop).not.toMatch(/news-kinds button > svg \{ display: none/);
    expect(phone).not.toMatch(/news-kinds button > svg \{ display: none/);
    expect(desktop).toContain('data-record-kind="crisis"');
  });
});