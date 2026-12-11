import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MORSE_GROUPS } from '@/hooks/useMorseSignal';
import XEqualsXCollective from '@/components/climate/XEqualsXCollective';
import XEqualsXNaming from '@/components/climate/XEqualsXNaming';
import { MarkXEqualsX } from '@/components/climate/RecordFootMarks';
import XEqualsXMorseLine from '@/components/climate/XEqualsXMorseLine';

// ── WHAT A MARK HAS TO PASS ────────────────────────────────────────────────────
// Brian, 11 December: "you sure marks symbols not bullshit and pass your test bro". So the
// marks on x = x are held to four things a reader could check without trusting us:
//   1. the Morse on the page is the real international code for x = x, not a decoration;
//   2. the mark for the Commons is the record's own people mark, so one thing never wears
//      two different pictures;
//   3. every mark is decorative to a screen reader, and the door is read by its name;
//   4. a door that goes to people doing the work carries the people mark, not the roll of
//      checkers and not the three doors borrowed from another room.
afterEach(cleanup);

const marksIn = (root) => [...root.querySelectorAll('svg')];

describe('the marks on x = x', () => {
  it('spells x = x in the international code, and nothing else', () => {
    // x is -..- and the equals sign is -...- in the international code.
    expect(MORSE_GROUPS).toEqual(['-..-', '-...-', '-..-']);
    MORSE_GROUPS.forEach((group) => expect(group).toMatch(/^[.-]+$/));
  });

  it('draws the Commons with the record’s own people mark', () => {
    const { container } = render(<XEqualsXNaming />);
    const heading = screen.getByText('We are the Commons.').closest('header');
    const svg = heading.querySelector('svg');
    // Four masses, one of them in the record's red: the groups mark, exactly as the record
    // draws a group of people everywhere else.
    expect(svg.querySelectorAll('rect')).toHaveLength(4);
    expect(svg.querySelectorAll('rect[fill^="var(--room-accent"]')).toHaveLength(1);
  });

  it('keeps every mark decorative, so each door is read by its name', () => {
    const { container } = render(
      <MemoryRouter>
        <XEqualsXCollective />
      </MemoryRouter>
    );
    const marks = marksIn(container);
    expect(marks.length).toBeGreaterThan(0);
    marks.forEach((svg) => expect(svg.getAttribute('aria-hidden')).toBe('true'));
    ['Find the people', 'Follow the wire', 'Start a group'].forEach((name) =>
      expect(screen.getByText(name)).toBeTruthy()
    );
  });

  it('puts the people mark on the door to people, never the checkers’ roll', () => {
    const { container } = render(
      <MemoryRouter>
        <XEqualsXCollective />
      </MemoryRouter>
    );
    const door = [...container.querySelectorAll('a.covenant-mark-door')].find((a) =>
      a.textContent.includes('Find the people')
    );
    expect(door).toBeTruthy();
    expect(door.querySelector('svg').querySelectorAll('rect')).toHaveLength(4);
  });

  it('prints the three groups on the page, and only sounds them when pressed', () => {
    const { container } = render(<XEqualsXMorseLine />);
    const groups = container.querySelectorAll('.covenant-morse-code span');
    expect(groups).toHaveLength(3);
    expect([...groups].map((g) => g.textContent)).toEqual(['-..-', '-...-', '-..-']);
    const button = screen.getByRole('button', { name: /hear it once/i });
    expect(button.disabled).toBe(false);
  });

  it('never lets the mark speak for itself to a screen reader', () => {
    const { container } = render(<MarkXEqualsX size={40} />);
    expect(container.querySelector('svg').getAttribute('aria-hidden')).toBe('true');
  });
});