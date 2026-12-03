import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, render } from '@testing-library/react';
import PerformanceOptimizer from '@/components/shared/PerformanceOptimizer';

afterEach(() => { cleanup(); document.body.innerHTML = ''; vi.restoreAllMocks(); });

describe('non-invasive image preparation', () => {
  it('preserves image files, credits, eager loading and explicit decoding', () => {
    const image = document.createElement('img');
    image.src = '/original.png'; image.alt = 'Drawing, credited to its artist';
    image.setAttribute('loading', 'eager'); image.setAttribute('decoding', 'sync');
    image.decode = vi.fn(); document.body.append(image);
    render(<PerformanceOptimizer />);
    expect(image.getAttribute('src')).toBe('/original.png');
    expect(image.alt).toBe('Drawing, credited to its artist');
    expect(image.getAttribute('loading')).toBe('eager');
    expect(image.getAttribute('decoding')).toBe('sync');
    expect(image.decode).not.toHaveBeenCalled();
    expect(document.querySelector('[data-uf51-performance]')).toBeNull();
  });
  it('processes only new image subtrees, never rescanning or decoding the whole page', async () => {
    const oldImage = document.createElement('img'); oldImage.decode = vi.fn(); document.body.append(oldImage);
    const scan = vi.spyOn(document, 'querySelectorAll');
    render(<PerformanceOptimizer />);
    const oldQuery = vi.spyOn(oldImage, 'querySelectorAll');
    const added = document.createElement('div'); const image = document.createElement('img'); image.decode = vi.fn(); added.append(image);
    await act(async () => { document.body.append(added); });
    expect(image.loading).toBe('lazy'); expect(image.decoding).toBe('async');
    expect(image.decode).not.toHaveBeenCalled(); expect(oldImage.decode).not.toHaveBeenCalled();
    expect(scan).not.toHaveBeenCalled(); expect(oldQuery).not.toHaveBeenCalled();
  });
  it('disconnects when leaving the product frame', async () => {
    const { unmount } = render(<PerformanceOptimizer />); unmount();
    const image = document.createElement('img');
    await act(async () => { document.body.append(image); });
    expect(image.loading).toBeUndefined(); expect(image.decoding).toBeUndefined();
  });
});