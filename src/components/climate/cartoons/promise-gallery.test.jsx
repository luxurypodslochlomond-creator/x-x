import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { readFileSync } from 'node:fs';
import PromiseGalleryFrame from '@/components/climate/cartoons/PromiseGalleryFrame';
import GoalDrawing from '@/components/climate/cartoons/GoalDrawing';
import GoalRail from '@/components/climate/cartoons/GoalRail';

// The longest published title when the gallery was added, not short demo copy.
const piece = {
  id: '6b09762a46aac6bd307ef4ae',
  title: 'Ladies and gentlemen, this is your Captain speaking, we are now flying straight into a break in the Ozone layer - I hope you remembered to carry along some radiation suits!',
  artist_name: 'Maddo (Paul Kelemba)',
  credit: '© Madd Studios Inc. · No. 1057 C · curated by Zahid Rajan (African Press Cartoon)',
  origin: "African Press Cartoon · Zahid Rajan's scan 0171 · sent 27 November 2026",
  image_url: 'https://base44.app/api/apps/6889f31e76713b9cd47e043c/files/mp/public/6889f31e76713b9cd47e043c/1fe56f8225af5d3c753bf7e9ad3e2387_maddo-ozone-layer-0171.jpg',
};
afterEach(cleanup);
describe('The artwork-led promises wall', () => {
  it('keeps the longest full title and complete credit on its real drawing link', () => {
    render(<MemoryRouter><PromiseGalleryFrame piece={piece} slot="portrait" /></MemoryRouter>);
    const frame = screen.getByRole('link');
    expect(frame.getAttribute('title')).toContain(piece.title);
    expect(frame.getAttribute('aria-label')).toContain(piece.credit);
    expect(frame.getAttribute('aria-label')).toContain(piece.origin);
    expect(frame.getAttribute('href')).toMatch(/^\/w\//);
    expect(screen.getByRole('img').getAttribute('src')).toBe(piece.image_url);
  });
  it('retains caption clamps, upward portrait clearance and uncropped originals', () => {
    const css = readFileSync('src/components/climate/cartoons/promise-gallery.css', 'utf8');
    expect(css).toContain('.g11-caption p:first-child { -webkit-line-clamp: 2; }');
    expect(css).toContain('.g11-caption p + p { -webkit-line-clamp: 1;');
    expect(css).toContain('.g11-caption p:first-child { -webkit-line-clamp: 1; }');
    expect(css).toContain('bottom: calc(93.463% + .243em)');
    expect(css).toContain('object-fit: contain');
  });
  it('keeps every goal reachable without presenting drawing counts as progress', () => {
    const select = vi.fn();
    render(<GoalRail selected={13} onSelect={select} />);
    expect(screen.getAllByRole('button', { pressed: false })).toHaveLength(16);
    fireEvent.click(screen.getByRole('button', { name: /No Poverty/ }));
    expect(select).toHaveBeenCalledWith(1);
  });
  it('does not invent an editorial reading for a sender’s choice', () => {
    render(<ul><GoalDrawing piece={piece} goal={{ drawings: [] }} onOpen={() => {}} /></ul>);
    expect(screen.getByText('The sender’s choice')).toBeTruthy();
    expect(screen.queryByText('The record’s reading')).toBeNull();
  });
});