import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import RoutePrefetcher from '@/components/shared/RoutePrefetcher';
import { prefetchPath } from '@/lib/routePrefetch';

vi.mock('@/lib/routePrefetch', () => ({ prefetchPath: vi.fn() }));
afterEach(() => { cleanup(); vi.clearAllMocks(); });

function mount() {
  render(<MemoryRouter initialEntries={['/ClimateWire']}><RoutePrefetcher /><a href="/ClimateMethod">Method</a><a href="/ClimateCartoons" target="_blank">New tab</a><a href="/ClimateSeals" download>Download</a><a href="https://example.org">External</a></MemoryRouter>);
  const firstCall = vi.mocked(prefetchPath).mock.calls[0][0];
  prefetchPath.mockClear();
  return firstCall;
}

describe('deliberate destination loading', () => {
  it('loads only the current address on mount', () => {
    expect(mount()).toBe('/ClimateWire');
    expect(prefetchPath).not.toHaveBeenCalled();
  });
  it('does not import rooms on hover or the beginning of a touch scroll', () => {
    mount();
    fireEvent.mouseOver(screen.getByText('Method'));
    fireEvent.touchStart(screen.getByText('Method'));
    expect(prefetchPath).not.toHaveBeenCalled();
  });
  it('starts the pressed destination and keyboard-focused destination', () => {
    mount();
    fireEvent(screen.getByText('Method'), new MouseEvent('pointerdown', { bubbles: true, button: 0 }));
    expect(prefetchPath).toHaveBeenLastCalledWith('/ClimateMethod');
    prefetchPath.mockClear();
    fireEvent.focusIn(screen.getByText('Method'));
    expect(prefetchPath).toHaveBeenCalledWith('/ClimateMethod');
  });
  it('does not load other tabs, downloads, external links or modified clicks here', () => {
    mount();
    for (const text of ['New tab', 'Download', 'External']) fireEvent.focusIn(screen.getByText(text));
    fireEvent(screen.getByText('Method'), new MouseEvent('pointerdown', { bubbles: true, button: 0, ctrlKey: true }));
    expect(prefetchPath).not.toHaveBeenCalled();
  });
  it('removes listeners when the shared helper unmounts', () => {
    mount(); cleanup();
    const link = document.createElement('a'); link.href = '/ClimateMethod'; document.body.append(link);
    fireEvent.focusIn(link);
    expect(prefetchPath).not.toHaveBeenCalled();
    link.remove();
  });
});